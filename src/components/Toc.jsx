import { useEffect, useState } from 'react'
import { toc, person } from '../data'
import './Shell.css'

// Datasheet contents column. Marks the section currently being read.
export default function Toc() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean)
    const visible = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting))
        const first = toc.find((t) => visible.get(t.id))
        if (first) setActive(first.id)
      },
      { rootMargin: '-20% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <aside className="toc" aria-label="Contents">
      <div className="toc__inner">
        <p className="toc__title">Contents</p>
        <ol className="toc__list">
          {toc.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className={active === t.id ? 'is-active' : undefined}
                aria-current={active === t.id ? 'location' : undefined}
              >
                <span className="toc__n mono">{t.n}</span>
                <span className="toc__label">{t.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <dl className="toc__meta">
          <div><dt>Part</dt><dd className="mono">{person.partNo}</dd></div>
          <div><dt>Status</dt><dd><span className="dot" aria-hidden="true" />Engineer at DSIT</dd></div>
          <div><dt>Base</dt><dd>{person.location}</dd></div>
        </dl>
      </div>
    </aside>
  )
}
