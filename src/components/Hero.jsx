import { FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import SectionHead from './SectionHead'
import BlockDiagram from './BlockDiagram'
import { person, description, features } from '../data'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="features" aria-labelledby="features-title">
      <div className="hero__cover blueprint">
      <div className="hero__band">
        <span className="mono">{person.partNo}</span>
        <span className="hero__band-role">{person.role}</span>
        <span className="mono">{person.revision}</span>
      </div>

      <div className="hero__top">
      <div className="hero__title">
        <h1 className="hero__name">{person.name}</h1>
        <p className="hero__meta">{person.focus}<span className="hero__loc">{person.location}</span></p>
        <p className="lede hero__desc">{description}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href={person.resume} download>
            <FiDownload aria-hidden="true" /> Download resume (PDF)
          </a>
          <a className="btn" href={'mailto:' + person.email}>
            <FiMail aria-hidden="true" /> Email
          </a>
          <a className="btn hero__icon" href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub">
            <FiGithub aria-hidden="true" size={18} />
          </a>
          <a className="btn hero__icon" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn">
            <FiLinkedin aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
        <figure className="hero__figure">
          <BlockDiagram />
          <figcaption>Figure 1. Typical application: KarFest live-bidding marketplace, built solo in 3 weeks.</figcaption>
        </figure>
      </div>
      </div>

      <div className="hero__features">
        <SectionHead n="1" id="features">Features</SectionHead>
        <ul className="hero__list">
          {features.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </section>
  )
}
