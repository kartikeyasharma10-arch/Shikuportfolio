---
name: token-efficiency
description: Reduce unnecessary context and model usage in multi-step tasks through focused prompts, retrieval, batching, concise state, and low-rework execution. Use when a task is long, spans many files or sources, or the user asks to save usage.
---

# Token-Efficient Work and Context Management

Use when a task spans many steps, files, sources, or tool calls, or when the user asks to conserve usage. Optimize for successful completion and low rework, not minimum tokens at any cost.

## Core rule

Spend context only where it changes a decision or result. Keep compact state: goal, constraints, completed work, evidence, open questions, next action. Retrieve details from files or sources when needed instead of repeatedly restating them.

## Before acting

- Convert the request into a short checklist of outcomes and constraints.
- Identify what is already known from the workspace/session; do not ask for it again.
- Batch independent reads/searches. Keep dependent actions sequential.
- Use targeted searches and excerpts rather than dumping whole repositories or long files.
- For broad research, define the question, use primary sources where possible, and stop when evidence is sufficient for a defensible answer.

## During execution

- Make the smallest complete change and inspect only affected files plus relevant context.
- Prefer scripts or deterministic transformations for repetitive work, but review the script and its scope first.
- Avoid repeated status commentary that contains no new finding; communicate meaningful progress and blockers.
- Summarize tool output into facts, decisions, and next steps; keep raw output only when it is diagnostic evidence.
- Keep source material in files and load only the section needed. Use a concise index and deeper references on demand.
- Do not ask the model to regenerate large content already available in a file; make targeted edits.
- Use short, precise prompts that specify goal, context, constraints, desired output, and stopping condition. Remove politeness padding and repeated background, but keep safety-critical context.
- Avoid unnecessary parallel work, extra tests, speculative research, and duplicate tool calls.

## Prompt compression without loss

Preserve: objective, audience, essential facts, constraints, exact decisions, acceptance criteria, and risk information. Compress repeated prose, examples that do not affect the result, and already-known history. Use headings and bullet lists when they improve retrieval. Define acronyms once; do not invent cryptic abbreviations. A short prompt that omits a critical constraint often costs more through rework.

## Context carry-forward

When a task needs a handoff or resume note, record only:

```text
Goal:
Constraints:
Completed (with file/source evidence):
Decisions and assumptions:
Open questions or blockers:
Next concrete action:
```

Do not use an opaque shorthand that another person or model cannot reconstruct. Link to artifacts instead of pasting them.

## Tool and model choice

Use the least expensive capable method available: local inspection for local facts, a relevant connected source for private workspace information, and web research for current external claims. Use a more capable model or broader search when ambiguity, high consequence, or repeated failure warrants it. Token saving must not bypass required verification, source attribution, privacy, or user intent.

## When the context is getting large

Stop adding background. Write a compact carry-forward note, identify the one next action, and resume from the authoritative files. Do not re-read the whole history if the current state is documented. If compression could remove important details, preserve those details explicitly.
