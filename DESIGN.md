# Design

The portfolio is laid out as a **technical datasheet for an engineer**, written for software and AI engineers. Every section uses a datasheet convention: part band, Features, Specifications table, Revision history, Application notes with signal-flow figures, Supported interfaces, Ordering information.

## Tokens (src/index.css)
| Role | Token | Value |
| --- | --- | --- |
| Page ground | `--paper` | `#eef0ee` |
| Sheet | `--sheet` | `#fafbfa` |
| Ink | `--ink` / `--ink-2` / `--ink-3` | `#111318` / `#464b55` / `#6a707b` |
| Hairline | `--rule` | `#cfd3d8` |
| Signal colour (the only accent) | `--cobalt` / `--cobalt-deep` / `--cobalt-wash` | `#1d3bc9` / `#142a96` / `#e7ebfb` |
| Live status only | `--pass` | `#11703a` |

Type: **Archivo** (variable `wdth`; headings at wdth 78–85, weight 700–800) for all text; **Geist Mono** only for data, dates, ids and measurements. Spacing runs on a 4px base (`--s-1` to `--s-9`).

## Blueprint bands
The cover (hero) and the closing band (Ordering information) are drenched cobalt with a fine drafting grid (`.blueprint` in index.css): a drawing sheet with the system drawn on it in white linework. They bookend the paper sheet in between. Text on cobalt uses `--on-cobalt`, `--on-cobalt-2` and `--on-cobalt-3`. Section numbers sit in solid cobalt squares, and spec values are set at display weight in cobalt.

## Rules
- Cobalt marks signal: the part band, the selected diagram block, the active contents item, the output box of each pipeline, links. It is never used as decoration.
- Structure comes from rules and tables, not cards: a 3px ink rule opens each section, and hairlines separate rows.
- Diagrams are crisp SVG geometry: 1px ink strokes, 2px radius, small arrowheads. Wires draw in once on scroll (`.draw` + `.is-in`, `pathLength=1`), and the draw-in is disabled under reduced motion.
- Signature interaction: the KarFest block diagram in the hero. Hover, focus or click a block to highlight its connections and read its note in the readout. White pulses travel the wires (illustrative request flow); pipelines carry cobalt pulses. All pulses are off under reduced motion.
- All facts live in `src/data.js` and come from the resume. Update that file and the PDF in `public/` together.
