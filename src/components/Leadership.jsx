import SectionHead from './SectionHead'
import { leadership } from '../data'
import './Leadership.css'

function withNumbers(text) {
  return text.split(/(\d[\d,]*\+?)/).map((part, i) =>
    i % 2 ? <strong className="num" key={i}>{part}</strong> : part
  )
}

export default function Leadership() {
  return (
    <section className="sec" id="field-record" aria-labelledby="field-record-title">
      <SectionHead n="6" id="field-record">Field record</SectionHead>
      <div className="field">
        {leadership.map((l) => (
          <article className="field__col" key={l.org}>
            <h3 className="field__org">{l.org}</h3>
            <p className="field__meta">
              {l.role} · <span className="mono">{l.date}</span>
            </p>
            <p className="field__text">{withNumbers(l.text)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
