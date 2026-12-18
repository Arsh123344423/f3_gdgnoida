# F3 (F Cube) — Design Contract & Direction

## Product Identity
- **Name:** F3 (`F Cube`) — Fastest Finger First
- **Context:** GDG Noida Data & AI Live Quiz Race
- **Concept:** Three synchronized web surfaces backed by one authoritative server state:
  1. **Host's Page (`/host`):** Race Control — one primary state-machine action button, live telemetry, question/lap config, broadcast ticker, and bonus buzzer judging.
  2. **Big Screen (`/screen`):** Auditorium TV Display — pre-race QR join card, 5-red-light F1 start sequence, live leaderboard tower (position, 3-letter driver code, lap progress, pit-stop status, fastest lap), live broadcast ticker, buzzer stage, and podium.
  3. **Player's Phone (`/play`):** Mobile Racer Console — join grid with name (generates 3-letter code), start-lights sync, 4 question mechanics (words MCQ, picture/diagram, order-sequence, true/false), 3-second pit stop penalty with eliminated wrong choice on retry, chequered flag finish, and top-5 buzzer button.

## Visual Direction (Motorsport Telemetry on Pitch Obsidian)
- **Palette (Core Neutrals + Functional Racing Accents):**
  - `--bg-void`: `#07080A` (base canvas)
  - `--bg-surface`: `#0E1015` (card / panel surface)
  - `--bg-elevated`: `#151821` (interactive controls, hover)
  - `--border-hairline`: `rgba(255, 255, 255, 0.09)`
  - `--border-strong`: `rgba(255, 255, 255, 0.18)`
  - `--text-primary`: `#F5F7FA`
  - `--text-secondary`: `#9CA3B4`
  - `--text-muted`: `#636B7D`
  - `--accent-red`: `#EA4335` (F3 wordmark, 5 red start lights, danger/wrong)
  - `--accent-blue`: `#4285F4` (key hero highlight `FIRST.`, active telemetry focus)
  - `--accent-amber`: `#FBBC04` (`PIT STOP` 3s lock, fastest lap indicator)
  - `--accent-green`: `#34A853` (lights-out GO state, verified correct answer, ready state)
  - Spectrum rule: single `2px` GDG spectrum gradient bar (`#EA4335 -> #FBBC04 -> #34A853 -> #4285F4`) strictly as the header divider rule.
- **Typography:**
  - Display / Race Headers: `'Barlow Condensed', 'Arial Narrow', sans-serif` (700/800 italic uppercase for `FASTEST FINGER FIRST.`, `READY`, `PODIUM`)
  - UI Body: `'Plus Jakarta Sans', system-ui, sans-serif`
  - Telemetry & Clock: `'IBM Plex Mono', ui-monospace, monospace` (`font-variant-numeric: tabular-nums`) for race clock (`0.0`), 3-letter driver codes (`ANA`), and lap/step counters.
- **Anti-Slop Constraints:**
  - Matte carbon surfaces; no backdrop blur soup or multi-color glowing orbs.
  - Glow is strictly reserved for the 5 start lights when lit and active buzzer hit.
  - Zero decorative emoji anywhere in UI copy or buttons.
  - Flat container hierarchy (single border layer + hairline dividers, no nested boxes).
  - Real functional states only: empty states state the cause and next action; status dots mark real server phase without endless pulse loops.
