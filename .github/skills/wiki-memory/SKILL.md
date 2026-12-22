---
name: wiki-memory
description: "Maintain linked Markdown wiki memory in Brain/wiki with source separation, supersession, consolidation, temporal metadata, compact context packages, and PI-data refusal."
argument-hint: "Describe the documentation task or context package needed."
user-invocable: true
disable-model-invocation: false
---
# Wiki Memory

Use `Brain/wiki/` as persistent organizational memory.

## Rules
- Keep source documents separate from synthesized pages.
- Prefer one concise entity or workflow page over repeated conversation context.
- Link pages with Obsidian `[[wikilinks]]`.
- Keep every important page on at least one MOC.
- Add `source_paths`, `status`, `created`, `updated`, `supersedes`, and `superseded_by` when known.
- Preserve temporal relationships and effective dates.
- Consolidate duplicates. Mark replaced knowledge as superseded.
- Do not add a confidence scale yet.
- Never store secrets, passwords, or PI data.
- Ask Research Analyst when source excerpts versus paths and summaries are unclear.
- Ask Platform Manager before retention or deletion policy changes.

## Page contract
```yaml
---
title: ""
type: ""
source_paths: []
related: []
status: active
supersedes: []
superseded_by: []
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
```

Return compact summaries with relevant wiki links. Mark assumptions and unresolved questions.
