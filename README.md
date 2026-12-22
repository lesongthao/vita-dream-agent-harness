# Inside Vita Dream: Reverse-Engineered Agent Harness (Day 2, Option A)

Live report: https://lesongthao.github.io/vita-dream-agent-harness/

Evidence-backed black-box reverse engineering of **Vita Dream** (`dream.vita.day`), based on a full read-only audit and 5 controlled live probes (`P1` to `P5`, `677 / 1,200` credits: `49,958 -> 49,281`) conducted on `22/12/2026`.

## UI Design System
Styled end-to-end with design tokens, palettes (`9` monochromatic + `5` duotone from `colors.ts`), hard-shadow geometry, `Star1`/`Star14` SVG shapes, `Marquee`, `Accordion`, `Tabs`, `Switch`, `Alert`, `Progress`, `Table`, `Dialog`, and square `Command Palette (Ctrl+K)` adapted from [`ekmas/neobrutalism-components`](https://github.com/ekmas/neobrutalism-components) (MIT).

## What is inside
- Interactive 4-layer **Harness Architecture Diagram** (13 clickable nodes syncing with active palette, evidence tags, and linked hypotheses).
- **14 falsifiable hypotheses (`H-01` to `H-14`)** inside searchable Neo-Brutalism accordions with layer/confidence filters and an expand-all switch.
- **Controlled Active Probe Lab (`P1` to `P5`)** with table/cards view tabs, exact credit deltas, latency, and sanitized tool traces.
- **Unit Economics & 69-model catalog surface** (`48` enabled, `21` org-disabled) with Neobrutalism progress bars.
- Live **Styling Customizer** (`14` palettes across Monochromatic and Duotone modes), **Ctrl+K Command Palette**, bilingual **EN / VI** toggle, lightbox viewer for `12` sanitized evidence screenshots, and JSON export.

## Submission one-liner (Option A)
`A: Two-tier shell (read-only resource shell vs ephemeral /workspace sandbox), implicit personal memory precedence (current turn > personal memory > brand guidelines), and uncapped self-QC loops causing 35.8x overhead on TTS and +26.7% unquoted overhead on direct Image mode (677 cr across 5 live probes).`
