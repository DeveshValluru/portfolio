# Design system: Desert Dusk · Arcade Night · Pixel Desert

One site, one world (an Arizona desert), three modes. The mode lives on
`<html data-mode="day|night|play">`. It is set before paint by the inline
script in `app/layout.tsx`, from localStorage or else from `prefers-color-scheme`,
and changed with `components/ModeSwitch.tsx` (`useMode()`).

## Modes
| Mode  | Feel | Display type | Accent |
|-------|------|--------------|--------|
| Day   | hand-drawn dusk, sticker outlines | Fredoka + Pacifico sign + Caveat notes | terracotta / sun yellow |
| Night | same desert after dark: stars, neon sign, teal grid, scanlines | Fredoka + Press Start 2P numbers | amber / teal |
| Play  | pixel redraw, square corners, 3px borders, handheld project browser | Press Start 2P | orange / brick |

## Tokens (`app/globals.css`)
Colors are space-separated RGB vars, redefined per mode, and mapped in
`tailwind.config.ts` (`bg-canvas`, `text-ink-3`, `border-line-strong`, ...).
Scene vars: `--sun --mesa-1 --mesa-2 --ground --cactus --sky-1 --neon --sign-bg
--tile-1..4 --band --band-ink --shadow`. Use `rgb(var(--x))` in arbitrary values.

## Building blocks
- `.sticker`: ink outline + 5px offset shadow (a glow at night, square corners in play)
- `.btn-primary` / `.btn-secondary`: pressable buttons (they sink on :active)
- `.pill`, `.chip`, `.tag`, `.t-note` (handwritten by day, pixel caption otherwise)
- `.only-day / .only-night / .only-play / .not-play`: copy and elements for specific modes
- `.flip` / `.flip-inner` / `.flip-face` / `.flip-back`: project cards
- Fonts: Fredoka, Nunito and JetBrains Mono are preloaded; Caveat, Pacifico and Press Start 2P load lazily.

## Sections
Hero (sign, polaroid / handheld, `DesertScene`) → Work (flip cards, filter chips)
→ Open source (dusk band, PR trail) → About → Contact.

## Rules
- Motion is transform/opacity only, and everything respects `prefers-reduced-motion`.
- No horizontal overflow at 375px in any mode.
- Every project needs `metric` + `metricLabel` (the front of its card).
- Leave learning repos out.
