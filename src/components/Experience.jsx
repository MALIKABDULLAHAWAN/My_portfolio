import SectionHead from './SectionHead'
import { experience, education } from '../data'
import './Experience.css'

function DateCell({ date }) {
  const live = date.includes('Present')
  if (!live) return <>{date}</>
  const [from] = date.split('Present')
  return (
    <>
      {from}
      <span className="rev-live">
        <span className="rev-live__dot" aria-hidden="true" />
        Present
      </span>
    </>
  )
}

export default function Experience() {
  return (
    <section className="sec" id="revision-history" aria-labelledby="revision-history-title">
      <SectionHead n="3" id="revision-history" aside="Latest first">Revision history</SectionHead>

      <table className="dtable rev-table">
        <caption>Table 2. Revision history</caption>
        <thead>
          <tr>
            <th scope="col">Rev</th>
            <th scope="col">Date</th>
            <th scope="col">Change</th>
          </tr>
        </thead>
        <tbody>
          {experience.map((e) => (
            <tr key={e.rev}>
              <th scope="row" className="rev-table__rev">
                <span className="rev-box">{e.rev}</span>
              </th>
              <td className="mono rev-table__date"><DateCell date={e.date} /></td>
              <td className="rev-table__change">
                <h3 className="rev-role">{e.role}</h3>
                <p className="rev-org">{e.org} · {e.place}</p>
                <ul className="rev-points">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="edu">
        <h3 className="edu__title">Education</h3>
        <div className="edu__row">
          <div>
            <p className="edu__degree">{education.degree}</p>
            <p className="edu__school">{education.school} · {education.place}</p>
          </div>
          <p className="mono edu__date">{education.date}</p>
        </div>
      </div>
    </section>
  )
}
