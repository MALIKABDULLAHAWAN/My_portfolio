import { FaGithub } from 'react-icons/fa6'
import { FiExternalLink } from 'react-icons/fi'
import SectionHead from './SectionHead'
import Pipeline from './Pipeline'
import { projects, moreProjects } from '../data'
import './Projects.css'

export default function Projects() {
  return (
    <section className="sec" id="application-notes" aria-labelledby="application-notes-title">
      <SectionHead n="4" id="application-notes" aside="4 notes · source on GitHub">
        Application notes
      </SectionHead>
      <p className="lede">
        Each note shows how one system is wired, from input to output, and links to its source.
      </p>

      <div className="notes">
        {projects.map((p, i) => (
          <article className="note" key={p.id} aria-labelledby={`${p.id}-title`}>
            <header className="note__head">
              <div className="note__title">
                <span className="note__id mono">{p.id}</span>
                <h3 id={`${p.id}-title`}>{p.title}</h3>
              </div>
              <div className="note__links">
                <a
                  className="textlink note__link"
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Source code for ${p.title}`}
                >
                  <FaGithub aria-hidden="true" /> Source
                </a>
                {p.live && (
                  <a
                    className="textlink note__link"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${p.title}`}
                  >
                    <FiExternalLink aria-hidden="true" /> Live demo
                  </a>
                )}
              </div>
            </header>

            <p className="lede note__summary">{p.summary}</p>

            <div className="note__body">
              <figure className="note__figure">
                <Pipeline stages={p.pipeline} />
                <figcaption>Figure {i + 2}. Signal flow, {p.id}.</figcaption>
              </figure>
              <ul className="note__points">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>

            <ul className="note__stack" aria-label="Built with">
              {p.stack.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="related">
        <h3>Related work</h3>
        <div className="related__scroll">
          <table className="dtable">
            <caption>Table 3. Additional projects</caption>
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Built with</th>
                <th scope="col">Source</th>
              </tr>
            </thead>
            <tbody>
              {moreProjects.map((m) => (
                <tr key={m.title}>
                  <th scope="row">{m.title}</th>
                  <td className="mono">{m.stack}</td>
                  <td>
                    {m.repo ? (
                      <a
                        className="textlink"
                        href={m.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Source code for ${m.title}`}
                      >
                        GitHub
                      </a>
                    ) : (
                      <span className="related__private">Private</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
