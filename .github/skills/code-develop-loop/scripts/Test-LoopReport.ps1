$ErrorActionPreference = 'Stop'
$global:LoopReportTest = @{ Captured = @(); FailTransport = $false }
$script:checks = 0
function global:Invoke-RestMethod {
    param($Method, $Uri, $ContentType, $Body, $TimeoutSec, $MaximumRedirection)
    if ($global:LoopReportTest.FailTransport) { throw 'Simulated transport failure' }
    $global:LoopReportTest.Captured += @{
        Method = $Method
        Uri = $Uri
        Payload = ([System.Text.Encoding]::UTF8.GetString($Body) | ConvertFrom-Json)
        Json = [System.Text.Encoding]::UTF8.GetString($Body)
        ContentType = $ContentType
        MaximumRedirection = $MaximumRedirection
    }
    return @{ ok = $true }
}
function Assert-True($Condition, $Name) {
    if (-not $Condition) { throw "FAILED: $Name" }
    $script:checks++
}
function Test-SerializedProgressInteger($Capture, [int]$Expected) {
    $pattern = '"progress"\s*:\s*' + [regex]::Escape($Expected.ToString([System.Globalization.CultureInfo]::InvariantCulture)) + '(?=\s*[,}])'
    return ($Expected -ge 0 -and $Expected -le 100 -and $Capture.Json -match $pattern -and $Capture.Payload.progress -eq $Expected)
}
function Assert-Rejected([scriptblock]$Action, $Expected) {
    $before = $global:LoopReportTest.Captured.Count
    $failure = $null
    try { & $Action | Out-Null } catch { $failure = $_.Exception.Message }
    Assert-True ($failure -and $failure.Contains($Expected)) "Rejected: $Expected"
    Assert-True ($global:LoopReportTest.Captured.Count -eq $before) 'Rejected input never sent'
}
function Start-FixtureHttpsServer($CertificateName, $KeyName) {
    $repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..\..')).Path
    $fixtures = Join-Path $repoRoot 'tests\fixtures'
    $portReservation = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, 0)
    $portReservation.Start()
    $port = $portReservation.LocalEndpoint.Port
    $portReservation.Stop()

    $serverSource = @'
const fs = require("node:fs");
const https = require("node:https");
const [cert, key, port] = process.argv.slice(1);
const server = https.createServer({
  cert: fs.readFileSync(cert),
  key: fs.readFileSync(key)
}, (request, response) => {
  if (request.url === "/redirect") {
    response.writeHead(302, { location: "/" });
    response.end();
    return;
  }
  let body = "";
  request.setEncoding("utf8");
  request.on("data", chunk => { body += chunk; });
  request.on("end", () => {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({
      ok: true,
      method: request.method,
      contentType: request.headers["content-type"],
      body
    }));
  });
});
server.listen(Number(port), "127.0.0.1");
'@
    $encodedSource = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($serverSource))
    $node = (Get-Command node.exe -ErrorAction Stop).Source
    $startInfo = New-Object System.Diagnostics.ProcessStartInfo
    $startInfo.FileName = $node
    $startInfo.Arguments = '-e "eval(Buffer.from(''' + $encodedSource + ''',''base64'').toString())" "' +
        (Join-Path $fixtures $CertificateName) + '" "' +
        (Join-Path $fixtures $KeyName) + '" ' + $port
    $startInfo.UseShellExecute = $false
    $startInfo.CreateNoWindow = $true
    $process = New-Object System.Diagnostics.Process
    $process.StartInfo = $startInfo
    if (-not $process.Start()) { throw 'Could not start fixture HTTPS server.' }

    $ready = $false
    for ($attempt = 0; $attempt -lt 50 -and -not $ready; $attempt++) {
        if ($process.HasExited) { throw 'Fixture HTTPS server exited before listening.' }
        $probe = New-Object System.Net.Sockets.TcpClient
        try {
            $probe.Connect('127.0.0.1', $port)
            $ready = $true
        } catch {
            Start-Sleep -Milliseconds 100
        } finally {
            $probe.Close()
        }
    }
    if (-not $ready) {
        Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
        throw 'Fixture HTTPS server did not start listening.'
    }
    return @{ Process = $process; Port = $port; Uri = "https://127.0.0.1:$port/" }
}
function Stop-FixtureHttpsServer($Server) {
    if ($Server -and -not $Server.Process.HasExited) {
        Stop-Process -Id $Server.Process.Id -Force
        $Server.Process.WaitForExit(5000) | Out-Null
    }
}

try {
    $helper = Join-Path $PSScriptRoot 'Send-LoopReport.ps1'
    $fixtureCa = Join-Path (Resolve-Path (Join-Path $PSScriptRoot '..\..\..\..')).Path 'tests\fixtures\test-ca.pem'
    . $helper -Kind prompt -AgentId developer -RequestId 'transport-test' -TaskId 'transport-test' -Activity 'initialize'
    $id = 'issue-8-delivery-2026-11-23'
    $task = 'issue-8-agent3-loop-skill-report-helper'
    $base = @{ AgentId = 'test-specialist'; RequestId = $id; TaskId = $task }
    $assignedTask = 'issue-8-reporting-helper'
    foreach ($kind in @('prompt', 'request', 'heartbeat', 'message')) {
        $arguments = @{ Kind = $kind; AgentId = 'developer'; RequestId = $id; TaskId = $assignedTask }
        if ($kind -eq 'message') {
            $arguments.To = 'lead-developer'
            $arguments.Message = 'Assigned task result'
        } else {
            $arguments.Activity = 'Assigned task activity'
            if ($kind -eq 'request') { $arguments.Status = 'working' }
        }
        $before = $global:LoopReportTest.Captured.Count
        & $helper @arguments | Out-Null
        Assert-True ($global:LoopReportTest.Captured.Count -eq ($before + 1)) "$kind sends exactly one mock payload"
        $capture = $global:LoopReportTest.Captured[-1]
        $payload = $capture.Payload
        Assert-True ($capture.Method -ceq 'Post' -and $capture.ContentType -ceq 'application/json; charset=utf-8' -and $payload.requestId -ceq $id -and $payload.taskId -ceq $assignedTask -and $capture.MaximumRedirection -ceq 0) "$kind method, encoding, exact request/task IDs and no redirects"
        if ($kind -eq 'message') {
            $inner = $payload.message | ConvertFrom-Json
            Assert-True ($capture.Uri -ceq 'https://localhost:4173/api/messages' -and $payload.from -ceq 'developer' -and $payload.to -ceq 'lead-developer' -and -not ($payload.PSObject.Properties.Name -contains 'handoffPhase') -and -not ($payload.PSObject.Properties.Name -contains 'progress') -and -not ($payload.PSObject.Properties.Name -contains 'risk')) 'Assigned message endpoint, roles and omitted optional fields'
            Assert-True ($inner.requestId -ceq $id -and $inner.taskId -ceq $assignedTask -and $inner.owner -ceq 'developer' -and $inner.message -ceq 'Assigned task result') 'Assigned message content and IDs'
            Assert-True (@($inner.PSObject.Properties.Name | Sort-Object) -join ',' -ceq 'message,owner,requestId,taskId') 'Assigned message JSON shape remains unchanged'
        } else {
            Assert-True ($capture.Uri -ceq 'https://localhost:4173/api/agent-events' -and $payload.kind -ceq $kind -and $payload.agentId -ceq 'developer' -and $payload.activity -ceq "[$assignedTask] Assigned task activity" -and -not ($payload.PSObject.Properties.Name -contains 'handoffPhase') -and -not ($payload.PSObject.Properties.Name -contains 'progress') -and -not ($payload.PSObject.Properties.Name -contains 'risk')) "$kind assigned lifecycle payload omits optional fields"
        }
        if ($kind -eq 'request') {
            Assert-True ($payload.status -ceq 'working') 'Assigned request status'
        } else {
            Assert-True (-not ($payload.PSObject.Properties.Name -contains 'status')) "$kind assigned payload has no status"
        }
    }
    foreach ($kind in @('prompt', 'heartbeat')) {
        & $helper @base -Kind $kind -Activity 'quoted "text", backslash \ and newline' | Out-Null
        $event = $global:LoopReportTest.Captured[-1]
        Assert-True ($event.Payload.kind -ceq $kind) "$kind serialized"
        Assert-True ($event.Uri -ceq 'https://localhost:4173/api/agent-events' -and $event.Method -ceq 'Post') "$kind lifecycle endpoint and method"
        Assert-True ($event.ContentType -ceq 'application/json; charset=utf-8') "$kind UTF-8 content type"
        Assert-True ($event.Payload.requestId -ceq $id -and $event.Payload.taskId -ceq $task -and $event.Payload.activity -ceq "[$task] quoted `"text`", backslash \ and newline") "$kind exact IDs and activity"
        Assert-True (-not ($event.Payload.PSObject.Properties.Name -contains 'status')) "$kind has no status"
    }
    foreach ($status in @('idle', 'working', 'processing', 'blocked', 'retry', 'review', 'busy', 'dnd', 'completed', 'stale')) {
        & $helper @base -Kind request -Status $status -Activity 'lifecycle' | Out-Null
        Assert-True ($global:LoopReportTest.Captured[-1].Payload.status -ceq $status) "Status $status"
        $event = $global:LoopReportTest.Captured[-1]
        Assert-True ($event.Uri -ceq 'https://localhost:4173/api/agent-events' -and $event.Payload.kind -ceq 'request' -and $event.Payload.requestId -ceq $id -and $event.Payload.taskId -ceq $task -and $event.Payload.activity -ceq "[$task] lifecycle") "Request $status envelope and IDs"
    }
    $message = "TESTING PASSED: `"quotes`", \paths\ and`nnewlines; $([char]0x00e9)"
    & $helper @base -Kind message -To platform-manager -Message $message | Out-Null
    $last = $global:LoopReportTest.Captured[-1]
    $inner = $last.Payload.message | ConvertFrom-Json
    Assert-True ($last.Uri -ceq 'https://localhost:4173/api/messages') 'Communication endpoint'
    Assert-True ($last.Method -ceq 'Post' -and $last.ContentType -ceq 'application/json; charset=utf-8' -and -not ($last.Payload.PSObject.Properties.Name -contains 'kind')) 'Message method, content type and envelope'
    Assert-True ($inner.message -ceq $message) 'UTF-8 and quoted message roundtrip'
    Assert-True ($inner.requestId -ceq $id -and $inner.taskId -ceq $task -and $last.Payload.requestId -ceq $id -and $last.Payload.taskId -ceq $task) 'Both exact IDs inside message and envelope'
    Assert-True ($last.Payload.from -eq 'test-specialist' -and $last.Payload.to -eq 'platform-manager') 'Canonical sender and recipient'
    Assert-True (-not ($last.Payload.PSObject.Properties.Name -contains 'status')) 'Message has no status'
    Assert-True (-not ($last.Payload.PSObject.Properties.Name -contains 'handoffPhase')) 'Message without phase omits optional envelope field'
    Assert-True (-not ($last.Payload.PSObject.Properties.Name -contains 'progress') -and -not ($last.Payload.PSObject.Properties.Name -contains 'risk')) 'Message without optional fields preserves omission'
    Assert-True (@($inner.PSObject.Properties.Name | Sort-Object) -join ',' -ceq 'message,owner,requestId,taskId') 'UTF-8 message keeps its existing JSON shape'

    foreach ($progress in @(0, 57, 100)) {
        & $helper @base -Kind message -To lead-developer -Message 'validated progress' -Progress $progress | Out-Null
        $progressCapture = $global:LoopReportTest.Captured[-1]
        Assert-True (Test-SerializedProgressInteger $progressCapture $progress) "Progress integer $progress is serialized"
    }
    $explicitNullProgress = @{ Kind = 'message'; AgentId = $base.AgentId; RequestId = $base.RequestId; TaskId = $base.TaskId; To = 'lead-developer'; Message = 'explicitly unknown progress'; Progress = $null }
    & $helper @explicitNullProgress | Out-Null
    $nullProgressPayload = $global:LoopReportTest.Captured[-1].Payload
    Assert-True (($nullProgressPayload.PSObject.Properties.Name -contains 'progress') -and $null -eq $nullProgressPayload.progress) 'Explicit null progress is preserved as JSON null'

    foreach ($risk in @('none', 'low', 'medium', 'high', 'critical', 'unreported')) {
        & $helper @base -Kind message -To lead-developer -Message 'validated risk' -Risk $risk | Out-Null
        Assert-True ($global:LoopReportTest.Captured[-1].Payload.risk -ceq $risk) "Risk enum $risk is serialized"
    }
    & $helper @base -Kind message -To lead-developer -Message 'Caveman status' -Progress 42 -Risk 'UNREPORTED' | Out-Null
    $cavemanCapture = $global:LoopReportTest.Captured[-1]
    $cavemanPayload = $cavemanCapture.Payload
    Assert-True ((Test-SerializedProgressInteger $cavemanCapture 42) -and $cavemanPayload.risk -ceq 'unreported') 'Message payload carries normalized optional progress and risk'
    $cavemanInner = $cavemanPayload.message | ConvertFrom-Json
    Assert-True (@($cavemanInner.PSObject.Properties.Name | Sort-Object) -join ',' -ceq 'message,owner,requestId,taskId') 'Optional Caveman fields do not alter message content shape'
    $combinedMessage = "Message fields UTF-8 $([char]0x00e9)"
    & $helper @base -Kind message -To lead-developer -Message $combinedMessage -HandoffPhase progress -Progress 42 -Risk medium | Out-Null
    $combinedCapture = $global:LoopReportTest.Captured[-1]
    $combinedPayload = $combinedCapture.Payload
    $combinedInner = $combinedPayload.message | ConvertFrom-Json
    Assert-True ((@($combinedPayload.PSObject.Properties.Name | Sort-Object) -join ',') -ceq 'from,handoffPhase,message,progress,requestId,risk,taskId,to') 'Combined message fields have the exact top-level JSON shape'
    Assert-True ($combinedPayload.requestId -ceq $id -and $combinedPayload.taskId -ceq $task -and $combinedPayload.handoffPhase -ceq 'progress' -and (Test-SerializedProgressInteger $combinedCapture 42) -and $combinedPayload.risk -ceq 'medium') 'Combined message fields serialize with exact IDs and contract values'
    Assert-True ($combinedPayload.from -ceq 'test-specialist' -and $combinedPayload.to -ceq 'lead-developer' -and $combinedInner.requestId -ceq $id -and $combinedInner.taskId -ceq $task -and $combinedInner.owner -ceq 'test-specialist' -and $combinedInner.message -ceq $combinedMessage) 'Combined UTF-8 payload preserves canonical roles and nested message identity'

    foreach ($phase in @('assigned', 'accepted', 'started', 'progress', 'blocked', 'returned', 'verified')) {
        & $helper @base -Kind message -To lead-developer -Message 'Phase contract message' -HandoffPhase $phase | Out-Null
        $phasePayload = $global:LoopReportTest.Captured[-1].Payload
        $phaseMessage = $phasePayload.message | ConvertFrom-Json
        Assert-True ($phasePayload.requestId -ceq $id -and $phasePayload.taskId -ceq $task -and $phasePayload.handoffPhase -ceq $phase) "Message top-level IDs and phase $phase"
        Assert-True (@($phaseMessage.PSObject.Properties.Name | Sort-Object) -join ',' -ceq 'message,owner,requestId,taskId' -and $phaseMessage.requestId -ceq $id -and $phaseMessage.taskId -ceq $task -and $phaseMessage.owner -ceq 'test-specialist' -and $phaseMessage.message -ceq 'Phase contract message') "Message JSON remains unchanged for phase $phase"
    }
    Assert-True ($global:LoopReportTest.Captured[0].Payload.requestId -ceq $id) 'Lifecycle request threading'
    Assert-True ($global:LoopReportTest.Captured[0].Payload.activity.StartsWith("[$assignedTask]")) 'Task ID in lifecycle activity'
    foreach ($role in @('development-manager', 'lead-developer', 'senior-developer', 'developer-agent-1', 'developer-agent-2', 'developer-agent-3', 'branch-synchronization-agent')) {
        & $helper -AgentId $role -RequestId $id -TaskId 'report-contract' -Kind request -Status working -Activity 'Scoped role work' | Out-Null
        Assert-True ($global:LoopReportTest.Captured[-1].Payload.agentId -ceq $role) "Lifecycle sender $role"
        & $helper @base -Kind message -To $role -Message 'Same-task handoff' | Out-Null
        Assert-True ($global:LoopReportTest.Captured[-1].Payload.to -ceq $role) "Handoff recipient $role"
        & $helper -AgentId $role -RequestId $id -TaskId $task -Kind message -To senior-developer -Message 'Same-task result' | Out-Null
        $roleMessage = $global:LoopReportTest.Captured[-1]
        $roleInner = $roleMessage.Payload.message | ConvertFrom-Json
        Assert-True ($roleMessage.Payload.from -ceq $role -and $roleInner.owner -ceq $role) "Message sender $role"
    }
    $exactId = "  Arbitrary-ID / `"quoted`" \ path`n$([char]0x00e9)  "
    $exactTask = "  Task / `"quoted`" \ path`n$([char]0x00e9)  "
    foreach ($kind in @('prompt', 'request', 'heartbeat')) {
        $arguments = @{ Kind = $kind; AgentId = 'developer-agent-3'; RequestId = $exactId; TaskId = $exactTask; Activity = 'exact' }
        if ($kind -eq 'request') { $arguments.Status = 'working' }
        & $helper @arguments | Out-Null
        $event = $global:LoopReportTest.Captured[-1].Payload
        Assert-True ($event.requestId -ceq $exactId -and $event.taskId -ceq $exactTask -and $event.activity -ceq "[$exactTask] exact") "$kind preserves arbitrary ID strings"
    }
    & $helper -Kind message -AgentId developer-agent-3 -To senior-developer -RequestId $exactId -TaskId $exactTask -Message $message | Out-Null
    $event = $global:LoopReportTest.Captured[-1].Payload
    $inner = $event.message | ConvertFrom-Json
    Assert-True ($event.requestId -ceq $exactId -and $event.taskId -ceq $exactTask -and $inner.requestId -ceq $exactId -and $inner.taskId -ceq $exactTask -and $inner.message -ceq $message) 'Message preserves arbitrary ID strings and content'
    $zeroId = '00000000-0000-0000-0000-000000000000'
    & $helper -Kind prompt -AgentId developer-agent-3 -RequestId $zeroId -TaskId $task -Activity 'exact' | Out-Null
    Assert-True ($global:LoopReportTest.Captured[-1].Payload.requestId -ceq $zeroId) 'GUID-shaped string preserved without GUID validation'
    Assert-Rejected { & $helper -AgentId unknown-role -RequestId $id -TaskId 'report-contract' -Kind prompt -Activity 'invalid' } 'AgentId'
    Assert-Rejected { & $helper @base -Kind message -To unknown-role -Message 'invalid' } 'To'
    foreach ($bad in @('accepted', 'APPROVED', 'TESTING PASSED', 'BLOCKED', 'running', 'in_progress', 'needs-decision', '')) {
        Assert-Rejected { & $helper @base -Kind request -Status $bad -Activity 'invalid' } 'Invalid lifecycle status'
    }
    Assert-Rejected { & $helper @base -Kind prompt -Status working -Activity 'invalid' } 'status is only valid'
    Assert-Rejected { & $helper @base -Kind prompt -Status '' -Activity 'invalid' } 'status is only valid'
    Assert-Rejected { & $helper @base -Kind heartbeat -Status '' -Activity 'invalid' } 'status is only valid'
    Assert-Rejected { & $helper @base -Kind heartbeat -Status working -Activity 'invalid' } 'status is only valid'
    Assert-Rejected { & $helper @base -Kind message -Status working -To senior-developer -Message 'invalid' } 'status is only valid'
    Assert-Rejected { & $helper @base -Kind message -Status '' -To senior-developer -Message 'invalid' } 'status is only valid'
    Assert-Rejected { & $helper @base -Kind request -Activity 'invalid' } 'Invalid lifecycle status'
    Assert-Rejected { & $helper @base -Kind request -Status working } 'Lifecycle events require Activity'
    Assert-Rejected { & $helper @base -Kind message -To platform-manager } 'Messages require'
    Assert-Rejected { & $helper @base -Kind message -Message 'missing recipient' } 'Messages require'
    $blankRecipient = @{ Kind = 'message'; AgentId = $base.AgentId; RequestId = $base.RequestId; TaskId = $base.TaskId; To = ' '; Message = 'blank recipient' }
    Assert-Rejected { & $helper @blankRecipient } 'To'
    Assert-Rejected { & $helper -AgentId test-specialist -RequestId '' -TaskId $task -Kind prompt -Activity 'invalid' } 'RequestId'
    Assert-Rejected { & $helper -AgentId test-specialist -RequestId $id -TaskId '' -Kind prompt -Activity 'invalid' } 'TaskId'
    Assert-Rejected { & $helper -AgentId test-specialist -RequestId '   ' -TaskId $task -Kind prompt -Activity 'invalid' } 'RequestId must not be empty or whitespace'
    Assert-Rejected { & $helper -AgentId test-specialist -RequestId $id -TaskId "`t " -Kind prompt -Activity 'invalid' } 'TaskId must not be empty or whitespace'
    Assert-Rejected { & $helper @base -Kind message -To lead-developer -Message '   ' } 'Messages require'
    Assert-Rejected { & $helper @base -Kind unknown -Activity 'invalid' } 'Kind'
    Assert-Rejected { & $helper @base -Kind message -To lead-developer -Message 'invalid phase' -HandoffPhase 'invalid' } 'HandoffPhase'
    foreach ($badProgress in @(-1, 101, 2.5, '50', $true, @('50'))) {
        Assert-Rejected { & $helper @base -Kind message -To lead-developer -Message 'invalid progress' -Progress $badProgress } 'Progress must be an integer from 0 to 100 or null'
    }
    Assert-Rejected { & $helper @base -Kind message -To lead-developer -Message 'invalid risk' -Risk 'extreme' } 'Risk must be one of'
    Assert-Rejected { & $helper @base -Kind message -To lead-developer -Message 'null risk' -Risk $null } 'Risk must be one of'
    foreach ($kind in @('prompt', 'request', 'heartbeat')) {
        $arguments = @{ Kind = $kind; AgentId = 'test-specialist'; RequestId = $id; TaskId = $task; Activity = 'message-only fields' }
        if ($kind -eq 'request') { $arguments.Status = 'working' }
        Assert-Rejected { & $helper @arguments -Progress 42 } 'Progress and Risk are only valid for kind message'
        Assert-Rejected { & $helper @arguments -Progress $null } 'Progress and Risk are only valid for kind message'
        Assert-Rejected { & $helper @arguments -Risk none } 'Progress and Risk are only valid for kind message'
    }
    foreach ($kind in @('prompt', 'request', 'heartbeat')) {
        $arguments = @{ Kind = $kind; AgentId = 'test-specialist'; RequestId = $id; TaskId = $task; Activity = 'invalid phase kind'; HandoffPhase = 'assigned' }
        if ($kind -eq 'request') { $arguments.Status = 'working' }
        Assert-Rejected { & $helper @arguments } 'HandoffPhase is only valid for kind message'
    }
    $global:LoopReportTest.FailTransport = $true
    $failure = $null
    try { & $helper @base -Kind request -Status working -Activity 'offline' | Out-Null } catch { $failure = $_.Exception.Message }
    Assert-True ($failure -and $failure.Contains('Loop reporting failed:') -and $failure.Contains('Simulated transport failure')) 'Transport failure is explicit and terminating'

    $strictJson = '{"kind":"request","requestId":"tls-contract","agentId":"developer","activity":"[tls-contract] pinned request","status":"working"}'
    $trustedServer = Start-FixtureHttpsServer 'localhost-cert.pem' 'localhost-key.pem'
    try {
        $trustedResponse = Invoke-LoopReportHttp -Uri $trustedServer.Uri -Json $strictJson -CaCertificatePath $fixtureCa
        $trustedBody = $trustedResponse.body | ConvertFrom-Json
        Assert-True ($trustedResponse.ok -and $trustedResponse.method -ceq 'POST') 'Pinned trusted CA completes a strict TLS POST'
        Assert-True ($trustedResponse.contentType -ceq 'application/json; charset=utf-8' -and $trustedBody.requestId -ceq 'tls-contract' -and $trustedBody.status -ceq 'working') 'Pinned TLS preserves JSON request contract'

        $redirectRejected = $false
        try {
            Invoke-LoopReportHttp -Uri ($trustedServer.Uri + 'redirect') -Json $strictJson -CaCertificatePath $fixtureCa | Out-Null
        } catch {
            $redirectRejected = $_.Exception.Message.Contains('HTTP 302')
        }
        Assert-True $redirectRejected 'Pinned TLS does not follow redirects'
    } finally {
        Stop-FixtureHttpsServer $trustedServer
    }

    $wrongHostServer = Start-FixtureHttpsServer 'wrong-host-cert.pem' 'wrong-host-key.pem'
    try {
        $wrongHostRejected = $false
        try {
            Invoke-LoopReportHttp -Uri $wrongHostServer.Uri -Json $strictJson -CaCertificatePath $fixtureCa | Out-Null
        } catch {
            $wrongHostRejected = $true
        }
        Assert-True $wrongHostRejected 'Pinned CA does not bypass hostname validation'
    } finally {
        Stop-FixtureHttpsServer $wrongHostServer
    }

    $untrustedServer = Start-FixtureHttpsServer 'untrusted-cert.pem' 'untrusted-key.pem'
    try {
        $untrustedRejected = $false
        try {
            Invoke-LoopReportHttp -Uri $untrustedServer.Uri -Json $strictJson -CaCertificatePath $fixtureCa | Out-Null
        } catch {
            $untrustedRejected = $true
        }
        Assert-True $untrustedRejected 'Pinned CA rejects an untrusted server certificate'
    } finally {
        Stop-FixtureHttpsServer $untrustedServer
    }

    $invalidCaRejected = $false
    try {
        Invoke-LoopReportHttp -Uri $trustedServer.Uri -Json $strictJson -CaCertificatePath (
            Join-Path (Split-Path $fixtureCa) 'untrusted-cert.pem'
        ) | Out-Null
    } catch {
        $invalidCaRejected = $_.Exception.Message.Contains('Pinned certificate must be a CA certificate')
    }
    Assert-True $invalidCaRejected 'Strict TLS rejects a non-CA pin'
    Write-Output "PASS: $script:checks reporting contract checks; local fixture HTTPS only, no live API writes."
} finally {
    Remove-Item Function:\Invoke-RestMethod
    Remove-Variable LoopReportTest -Scope Global
}
