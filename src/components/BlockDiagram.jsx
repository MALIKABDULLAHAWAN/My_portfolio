import { useState, useEffect } from 'react'
import { karfest } from '../data'
import useInView from '../hooks/useInView'
import useReducedMotion from '../hooks/useReducedMotion'
import './BlockDiagram.css'

const { blocks, links } = karfest
const byId = Object.fromEntries(blocks.map((b) => [b.id, b]))
const GROUPS = [
  { id: 'client', label: 'Clients', x: 8, y: 4, w: 174, h: 400 },
  { id: 'core', label: 'Core', x: 233, y: 4, w: 174, h: 282 },
  { id: 'data', label: 'Data', x: 458, y: 4, w: 174, h: 336 },
]

// Hand-routed orthogonal connectors (port offsets keep wires apart and off labels).
const ROUTES = {
  'buyer>api': 'M170 72 H207 V190 H245',
  'vendor>api': 'M170 210 H245',
  'admin>api': 'M170 362 H207 V230 H245',
  'buyer>ws': 'M170 58 H245',
  'ws>api': 'M320 86 V150',
  'api>pg': 'M395 190 H470',
  'api>redis': 'M395 165 H425 V58 H470',
  'api>s3': 'M395 235 H425 V298 H470',
}

export default function BlockDiagram() {
  const [ref, inView] = useInView()
  const reduced = useReducedMotion()
  const [hover, setHover] = useState(null)
  const [pinned, setPinned] = useState(null)
  const active = hover ?? pinned
  const block = active ? byId[active] : null

  useEffect(() => {
    if (!pinned && !hover) return
    const onKey = (e) => {
      if (e.key === 'Escape') { setPinned(null); setHover(null) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [pinned, hover])

  const linked = (a, b) => active && (a === active || b === active)

  return (
    <div className="bd">
      <div ref={ref} className={'bd__draw draw' + (inView ? ' is-in' : '')}>
        <svg
          className={'bd__svg' + (active ? ' has-active' : '')}
          viewBox="0 0 640 420"
          role="group"
          aria-label="KarFest system block diagram"
          onClick={() => setPinned(null)}
        >
          <defs>
            <marker id="bd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 1 L9 5 L0 9 Z" fill="context-stroke" />
            </marker>
          </defs>

          {GROUPS.map((g) => (
            <g key={g.id} className="bd__group" aria-hidden="true">
              <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="2" />
              <text x={g.x + 12} y={g.y + 14}>{g.label.toUpperCase()}</text>
            </g>
          ))}

          {links.map(([a, b], i) => {
            const on = linked(a, b)
            return (
              <path
                key={a + b}
                id={`bd-w-${a}-${b}`}
                d={ROUTES[`${a}>${b}`]}
                pathLength={1}
                className={'wire bd__link' + (on ? ' is-on' : active ? ' is-dim' : '')}
                style={{ '--i': i }}
                markerEnd="url(#bd-arrow)"
                fill="none"
              />
            )
          })}

          {inView && !reduced && (
            <g className="bd__pulses" aria-hidden="true">
              {links.map(([a, b], i) => (
                <circle
                  key={a + b}
                  r="3"
                  className={'bd__pulse' + (linked(a, b) ? ' is-on' : active ? ' is-dim' : '')}
                  opacity="0"
                >
                  <set attributeName="opacity" to="1" begin={`${1.2 + i * 0.27}s`} />
                  <animateMotion
                    dur={`${1.6 + (i % 3) * 0.35}s`}
                    begin={`${1.2 + i * 0.27}s`}
                    repeatCount="indefinite"
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="linear"
                  >
                    <mpath href={`#bd-w-${a}-${b}`} />
                  </animateMotion>
                </circle>
              ))}
            </g>
          )}

          {blocks.map((b) => {
            const sel = active === b.id
            const rel = active && (sel || links.some(([x, y]) => (x === active && y === b.id) || (y === active && x === b.id)))
            return (
              <g
                key={b.id}
                className={'bd__block' + (sel ? ' is-sel' : active && !rel ? ' is-dim' : '')}
                role="button"
                tabIndex={0}
                aria-pressed={pinned === b.id}
                aria-label={`${b.label}, ${b.sub}`}
                onMouseEnter={() => setHover(b.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(b.id)}
                onBlur={() => setHover(null)}
                onClick={(e) => { e.stopPropagation(); setPinned(pinned === b.id ? null : b.id) }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setPinned(pinned === b.id ? null : b.id)
                  }
                }}
              >
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="2" />
                <text className="bd__label" x={b.x + 12} y={b.y + (b.h > 80 ? 26 : 24)}>{b.label}</text>
                <text className="bd__sub" x={b.x + 12} y={b.y + (b.h > 80 ? 44 : 42)}>{b.sub}</text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="bd__readout" aria-live="polite">
        {block ? (
          <>
            <span className="bd__pin mono">{block.label}</span>
            <p className="bd__note">{block.note}</p>
          </>
        ) : (
          <>
            <span className="bd__pin mono">Readout</span>
            <p className="bd__note bd__note--idle">Hover, tap or tab to a block to see what it does. The moving dots illustrate requests flowing through it.</p>
          </>
        )}
      </div>
    </div>
  )
}
