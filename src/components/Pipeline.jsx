import { useId } from 'react'
import useInView from '../hooks/useInView'
import useReducedMotion from '../hooks/useReducedMotion'
import './Pipeline.css'

const BOX_W = 150
const BOX_H = 60
const GAP = 30
const PAD = 2

// Left-to-right signal flow (SVG) on wide screens; stacked boxes (HTML list) on phones.
export default function Pipeline({ stages }) {
  const [ref, inView] = useInView()
  const reduced = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const markerId = `arrow-${uid}`
  const n = stages.length
  const width = n * BOX_W + (n - 1) * GAP + PAD * 2
  const height = BOX_H + PAD * 2
  const label = stages.map((s) => s.label).join(', then ')
  const mid = PAD + BOX_H / 2

  return (
    <div ref={ref} className={`pipeline draw${inView ? ' is-in' : ''}`}>
      <svg
        className="pipeline__h"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={label}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0.5 0.5 L7 4 L0.5 7.5 Z" fill="context-stroke" />
          </marker>
        </defs>
        {stages.map((s, i) => {
          const x = PAD + i * (BOX_W + GAP)
          const last = i === n - 1
          return (
            <g key={s.label}>
              <rect
                x={x}
                y={PAD}
                width={BOX_W}
                height={BOX_H}
                rx="2"
                className={last ? 'pl-box pl-box--out' : 'pl-box'}
              />
              <text x={x + BOX_W / 2} y={mid - 4} textAnchor="middle" className={last ? 'pl-label pl-label--out' : 'pl-label'}>
                {s.label}
              </text>
              <text x={x + BOX_W / 2} y={mid + 14} textAnchor="middle" className={last ? 'pl-sub pl-sub--out' : 'pl-sub'}>
                {s.sub}
              </text>
              {!last && (
                <path
                  id={`${markerId}-w${i}`}
                  className="wire pl-wire"
                  pathLength={1}
                  style={{ '--i': i }}
                  d={`M${x + BOX_W + 1} ${mid} H${x + BOX_W + GAP - 1}`}
                  markerEnd={`url(#${markerId})`}
                />
              )}
            </g>
          )
        })}
        {inView && !reduced && (
          <g aria-hidden="true">
            {stages.slice(0, -1).map((s, i) => (
              <circle key={s.label} r="2.5" className="pl-pulse" opacity="0">
                <animate attributeName="opacity" dur="2.4s" begin={`${1 + i * 0.8}s`} repeatCount="indefinite" values="1;1;0;0" keyTimes="0;0.33;0.36;1" />
                <animateMotion dur="2.4s" begin={`${1 + i * 0.8}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.35;1" calcMode="linear">
                  <mpath href={`#${markerId}-w${i}`} />
                </animateMotion>
              </circle>
            ))}
          </g>
        )}
      </svg>

      <ol className="pipeline__v" aria-label={label}>
        {stages.map((s, i) => (
          <li key={s.label} className={i === n - 1 ? 'pl-item pl-item--out' : 'pl-item'}>
            <span className="pl-item__label">{s.label}</span>
            <span className="pl-item__sub">{s.sub}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
