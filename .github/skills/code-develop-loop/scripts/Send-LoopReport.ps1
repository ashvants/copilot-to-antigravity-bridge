[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('prompt', 'request', 'heartbeat', 'message')]
    [string]$Kind,
    [Parameter(Mandatory = $true)]
    [ValidateSet('ceo', 'platform-manager', 'development-manager', 'lead-developer', 'senior-developer', 'developer', 'developer-agent-1', 'developer-agent-2', 'developer-agent-3', 'branch-synchronization-agent', 'test-specialist', 'secretary', 'research-analyst', 'documentation-analyst', 'content-to-agent-importer')]
    [string]$AgentId,
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$RequestId,
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$TaskId,
    [ValidateNotNullOrEmpty()]
    [string]$CaCertificatePath,
    [string]$Status,
    [string]$Title,
    [string]$Activity,
    [ValidateSet('ceo', 'platform-manager', 'development-manager', 'lead-developer', 'senior-developer', 'developer', 'developer-agent-1', 'developer-agent-2', 'developer-agent-3', 'branch-synchronization-agent', 'test-specialist', 'secretary', 'research-analyst', 'documentation-analyst', 'content-to-agent-importer')]
    [string]$To,
    [string]$Message,
    [ValidateSet('assigned', 'accepted', 'started', 'progress', 'blocked', 'returned', 'verified')]
    [string]$HandoffPhase,
    [object]$Progress,
    [string]$Risk
)

function Invoke-LoopReportHttp {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory = $true)]
        [ValidateNotNullOrEmpty()]
        [string]$Uri,
        [Parameter(Mandatory = $true)]
        [ValidateNotNullOrEmpty()]
        [string]$Json,
        [Parameter(Mandatory = $true)]
        [ValidateNotNullOrEmpty()]
        [string]$CaCertificatePath
    )

    Add-Type -AssemblyName System.Net.Http
    if (-not ('StoiqLoopReportTlsValidation' -as [type])) {
        Add-Type -TypeDefinition @'
using System;
using System.Net.Http;
using System.Net.Security;
using System.Security.Cryptography.X509Certificates;

public static class StoiqLoopReportTlsValidation
{
    public static Func<HttpRequestMessage, X509Certificate2, X509Chain, SslPolicyErrors, bool>
        Create(X509Certificate2 pinnedCa)
    {
        return (request, certificate, serverChain, policyErrors) =>
        {
            if (certificate == null ||
                (policyErrors & SslPolicyErrors.RemoteCertificateNameMismatch) != 0 ||
                (policyErrors & SslPolicyErrors.RemoteCertificateNotAvailable) != 0)
            {
                return false;
            }

            using (var verificationChain = new X509Chain())
            {
                verificationChain.ChainPolicy.VerificationFlags =
                    X509VerificationFlags.AllowUnknownCertificateAuthority;
                verificationChain.ChainPolicy.RevocationMode = X509RevocationMode.NoCheck;
                verificationChain.ChainPolicy.ApplicationPolicy.Add(
                    new System.Security.Cryptography.Oid("1.3.6.1.5.5.7.3.1"));
                verificationChain.ChainPolicy.ExtraStore.Add(pinnedCa);
                if (serverChain != null)
                {
                    foreach (var element in serverChain.ChainElements)
                    {
                        if (!String.Equals(element.Certificate.Thumbprint, pinnedCa.Thumbprint,
                            StringComparison.OrdinalIgnoreCase))
                        {
                            verificationChain.ChainPolicy.ExtraStore.Add(element.Certificate);
                        }
                    }
                }
                if (!verificationChain.Build(certificate))
                {
                    return false;
                }

                foreach (var status in verificationChain.ChainStatus)
                {
                    if (status.Status != X509ChainStatusFlags.NoError &&
                        status.Status != X509ChainStatusFlags.UntrustedRoot)
                    {
                        return false;
                    }
                }

                if (verificationChain.ChainElements.Count == 0)
                {
                    return false;
                }
                var root = verificationChain.ChainElements[
                    verificationChain.ChainElements.Count - 1].Certificate;
                return String.Equals(root.Thumbprint, pinnedCa.Thumbprint,
                    StringComparison.OrdinalIgnoreCase);
            }
        };
    }
}
'@ -ReferencedAssemblies @(
            [System.Collections.CollectionBase].Assembly.Location
            [System.Net.Http.HttpClientHandler].Assembly.Location
            [System.Net.Security.SslPolicyErrors].Assembly.Location
            [System.Security.Cryptography.X509Certificates.X509Certificate2].Assembly.Location
            [System.Security.Cryptography.X509Certificates.X509Chain].Assembly.Location
            [System.Security.Cryptography.Oid].Assembly.Location
        )
    }

    $caCertificate = $null
    $handler = $null
    $client = $null
    $request = $null
    $response = $null
    try {
        $resolvedCaPath = (Resolve-Path -LiteralPath $CaCertificatePath -ErrorAction Stop).Path
        $caCertificate = New-Object System.Security.Cryptography.X509Certificates.X509Certificate2($resolvedCaPath)
        $basicConstraints = $caCertificate.Extensions |
            Where-Object { $_.Oid.Value -eq '2.5.29.19' } |
            Select-Object -First 1
        if (-not $basicConstraints -or
            -not ([System.Security.Cryptography.X509Certificates.X509BasicConstraintsExtension]$basicConstraints).CertificateAuthority) {
            throw 'Pinned certificate must be a CA certificate.'
        }
        $keyUsage = $caCertificate.Extensions |
            Where-Object { $_.Oid.Value -eq '2.5.29.15' } |
            Select-Object -First 1
        if ($keyUsage -and
            -not (([System.Security.Cryptography.X509Certificates.X509KeyUsageExtension]$keyUsage).KeyUsages -band
                [System.Security.Cryptography.X509Certificates.X509KeyUsageFlags]::KeyCertSign)) {
            throw 'Pinned CA certificate does not permit certificate signing.'
        }

        $handler = New-Object System.Net.Http.HttpClientHandler
        $handler.AllowAutoRedirect = $false
        $handler.ServerCertificateCustomValidationCallback =
            [StoiqLoopReportTlsValidation]::Create($caCertificate)
        $client = New-Object System.Net.Http.HttpClient($handler)
        $client.Timeout = [TimeSpan]::FromSeconds(10)
        $request = New-Object System.Net.Http.HttpRequestMessage(
            [System.Net.Http.HttpMethod]::Post,
            $Uri
        )
        $request.Content = New-Object System.Net.Http.StringContent(
            $Json,
            [System.Text.Encoding]::UTF8,
            'application/json'
        )
        $response = $client.SendAsync($request).GetAwaiter().GetResult()
        $responseText = $response.Content.ReadAsStringAsync().GetAwaiter().GetResult()
        if (-not $response.IsSuccessStatusCode) {
            throw "HTTP $([int]$response.StatusCode) $responseText"
        }
        if ([string]::IsNullOrWhiteSpace($responseText)) { return $null }
        try {
            return ConvertFrom-Json -InputObject $responseText
        } catch {
            return $responseText
        }
    } finally {
        if ($response) { $response.Dispose() }
        if ($request) { $request.Dispose() }
        if ($client) { $client.Dispose() }
        if ($handler) { $handler.Dispose() }
        if ($caCertificate) { $caCertificate.Dispose() }
    }
}

# Dot-sourcing exposes the request transport to the isolated TLS contract test without posting.
if ($MyInvocation.InvocationName -eq '.') { return }

$ErrorActionPreference = 'Stop'
$Kind = $Kind.ToLowerInvariant()
$AgentId = $AgentId.ToLowerInvariant()
if ($To) { $To = $To.ToLowerInvariant() }
if ([string]::IsNullOrWhiteSpace($RequestId)) { throw 'RequestId must not be empty or whitespace.' }
if ([string]::IsNullOrWhiteSpace($TaskId)) { throw 'TaskId must not be empty or whitespace.' }
$statuses = @('idle', 'working', 'processing', 'blocked', 'retry', 'review', 'busy', 'dnd', 'completed', 'stale')
if ($Kind -ceq 'request') {
    if (-not $PSBoundParameters.ContainsKey('Status') -or $statuses -cnotcontains $Status) {
        throw 'Invalid lifecycle status. Put approval decisions and test verdicts inside the message, not status.'
    }
} elseif ($PSBoundParameters.ContainsKey('Status')) {
    throw 'status is only valid for kind request.'
}
if ($PSBoundParameters.ContainsKey('HandoffPhase') -and $Kind -cne 'message') {
    throw 'HandoffPhase is only valid for kind message.'
}
if ($PSBoundParameters.ContainsKey('HandoffPhase')) {
    $HandoffPhase = $HandoffPhase.ToLowerInvariant()
}
if (($PSBoundParameters.ContainsKey('Progress') -or $PSBoundParameters.ContainsKey('Risk')) -and
    $Kind -cne 'message') {
    throw 'Progress and Risk are only valid for kind message.'
}
if ($PSBoundParameters.ContainsKey('Progress') -and $null -ne $Progress) {
    $integerTypeCodes = @(
        [System.TypeCode]::SByte,
        [System.TypeCode]::Byte,
        [System.TypeCode]::Int16,
        [System.TypeCode]::UInt16,
        [System.TypeCode]::Int32,
        [System.TypeCode]::UInt32,
        [System.TypeCode]::Int64,
        [System.TypeCode]::UInt64
    )
    $progressTypeCode = [System.Type]::GetTypeCode($Progress.GetType())
    if ($integerTypeCodes -cnotcontains $progressTypeCode -or $Progress -lt 0 -or $Progress -gt 100) {
        throw 'Progress must be an integer from 0 to 100 or null.'
    }
}
if ($PSBoundParameters.ContainsKey('Risk')) {
    if ([string]::IsNullOrWhiteSpace($Risk)) {
        throw 'Risk must be one of: none, low, medium, high, critical, unreported.'
    }
    $Risk = $Risk.ToLowerInvariant()
    if (@('none', 'low', 'medium', 'high', 'critical', 'unreported') -cnotcontains $Risk) {
        throw 'Risk must be one of: none, low, medium, high, critical, unreported.'
    }
}

$payload = @{ kind = $Kind; requestId = $RequestId; taskId = $TaskId }
$uri = 'https://localhost:4173/api/agent-events'
if ($Kind -ceq 'message') {
    if (-not $To -or [string]::IsNullOrWhiteSpace($Message)) {
        throw 'Messages require To and Message.'
    }
    $uri = 'https://localhost:4173/api/messages'
    $payload.Remove('kind')
    $payload.from = $AgentId
    $payload.to = $To
    $payload.message = ConvertTo-Json -InputObject @{
        requestId = $RequestId
        taskId = $TaskId
        owner = $AgentId
        message = $Message
    } -Depth 10 -Compress
    if ($PSBoundParameters.ContainsKey('HandoffPhase')) {
        $payload.handoffPhase = $HandoffPhase
    }
    if ($PSBoundParameters.ContainsKey('Progress')) { $payload.progress = $Progress }
    if ($PSBoundParameters.ContainsKey('Risk')) { $payload.risk = $Risk }
} else {
    if ([string]::IsNullOrWhiteSpace($Activity)) { throw 'Lifecycle events require Activity.' }
    $payload.agentId = $AgentId
    $payload.activity = "[$TaskId] $Activity"
    if ($Title) { $payload.title = $Title }
    if ($Kind -ceq 'request') { $payload.status = $Status }
}

$json = ConvertTo-Json -InputObject $payload -Depth 10 -Compress
$body = [System.Text.Encoding]::UTF8.GetBytes($json)
try {
    if ($CaCertificatePath) {
        Invoke-LoopReportHttp -Uri $uri -Json $json -CaCertificatePath $CaCertificatePath
    } else {
        Invoke-RestMethod -Method Post -Uri $uri -ContentType 'application/json; charset=utf-8' -Body $body -TimeoutSec 10 -MaximumRedirection 0
    }
} catch {
    $statusCode = ''
    if ($_.Exception.Response) { $statusCode = [string][int]$_.Exception.Response.StatusCode }
    throw "Loop reporting failed: HTTP $statusCode $($_.Exception.Message) $($_.ErrorDetails.Message)"
}
