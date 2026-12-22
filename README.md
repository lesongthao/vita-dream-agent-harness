# Inside Vita Dream: Reverse-Engineered Agent Harness (Day 2, Option A)

Live report: https://lesongthao.github.io/vita-dream-agent-harness/

Evidence-backed black-box reverse engineering of **Vita Dream** (`dream.vita.day`), based on a full read-only audit and 5 controlled live probes (`P1` to `P5`, `677 / 1,200` credits: `49,958 -> 49,281`) conducted on `22/12/2026`.

## What is inside
- Interactive 4-layer **Harness Architecture Diagram** (13 clickable nodes with evidence tags and linked hypotheses).
- **14 falsifiable hypotheses (`H-01` to `H-14`)** covering orchestration loop, two-tier shell tools (`read-only shell` vs ephemeral `/workspace` sandbox), context/memory precedence, guardrails/audit chain, human-in-the-loop gates, and contract drift.
- **Controlled Active Probe Lab (`P1` to `P5`)** with exact credit deltas, latency, and sanitized tool traces.
- **Unit Economics & 69-model catalog surface** (`48` enabled, `21` org-disabled).
- Bilingual **EN / VI** toggle, lightbox viewer for 12 sanitized evidence screenshots, and JSON export.

## Submission one-liner (Option A)
`A: Two-tier shell (read-only resource shell vs ephemeral /workspace sandbox), implicit personal memory precedence (current turn > personal memory > brand guidelines), and uncapped self-QC loops causing 35.8x overhead on TTS and +26.7% unquoted overhead on direct Image mode (677 cr across 5 live probes).`
