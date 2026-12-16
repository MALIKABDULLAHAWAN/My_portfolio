import { useState } from 'react'
import SectionHead from './SectionHead'
import { skills } from '../data'
import './Skills.css'

const FILTERS = [
  { label: 'All', groups: null },
  { label: 'Backend', groups: ['Web', 'Backend & data', 'Languages'] },
  { label: 'AI / ML', groups: ['Machine learning', 'Generative AI', 'Computer vision'] },
  { label: 'DevOps', groups: ['DevOps', 'Cloud & tools'] },
]

const count = skills.reduce((n, g) => n + g.items.length, 0)

export default function Skills() {
  const [active, setActive] = useState('All')
  const groups = FILTERS.find((f) => f.label === active).groups

  return (
    <section className="sec" id="interfaces" aria-labelledby="interfaces-title">
      <SectionHead n="5" id="interfaces" aside={`${count} technologies`}>Supported interfaces</SectionHead>
      <p className="lede">
        Tools I have shipped with, grouped the way a datasheet lists supported standards.
      </p>

      <div className="seg" role="group" aria-label="Highlight technologies by area">
        {FILTERS.map((f) => (
          <button
            key={f.label}
            type="button"
            className="seg__btn"
            aria-pressed={active === f.label}
            onClick={() => setActive(f.label)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <table className="dtable skills-table">
        <caption>Table 4. Supported interfaces</caption>
        <thead>
          <tr>
            <th scope="col">Group</th>
            <th scope="col">Supported</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((g) => {
            const dim = groups && !groups.includes(g.group)
            return (
              <tr key={g.group} className={dim ? 'is-dim' : undefined}>
                <th scope="row" className="skills-table__group">{g.group}</th>
                <td>
                  <ul className="chips">
                    {g.items.map((i) => (
                      <li key={i}><span className="chip">{i}</span></li>
                    ))}
                  </ul>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
