import { person } from '../data'
import './Shell.css'

// Datasheet page footer.
export default function Footer() {
  return (
    <footer className="foot">
      <span className="mono">{person.partNo} · {person.revision}</span>
      <span>{person.name} · {person.role}</span>
      <a className="textlink" href={`${person.github}/My_portfolio`} target="_blank" rel="noopener noreferrer">
        Page source
      </a>
    </footer>
  )
}
