import { useState } from 'react'
import { FiCheck, FiCopy, FiDownload, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { person } from '../data'
import SectionHead from './SectionHead'
import './Shell.css'

const channels = [
  { code: 'EML', label: 'Email', value: person.email, href: `mailto:${person.email}`, Icon: FiMail, action: 'Write an email' },
  { code: 'LNK', label: 'LinkedIn', value: person.linkedinHandle, href: person.linkedin, Icon: FaLinkedin, action: 'Open profile', external: true },
  { code: 'GIT', label: 'GitHub', value: person.githubHandle, href: person.github, Icon: FaGithub, action: 'Browse repositories', external: true },
  { code: 'PDF', label: 'Resume', value: 'Malik_Abdullah_Awan_Resume.pdf', href: person.resume, Icon: FiDownload, action: 'Download', download: true },
]

export default function Contact() {
  const [copy, setCopy] = useState('idle') // idle | done | failed

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopy('done')
    } catch {
      setCopy('failed')
    }
    window.setTimeout(() => setCopy('idle'), 2400)
  }

  return (
    <section className="sec contact blueprint" id="ordering" aria-labelledby="ordering-title">
      <SectionHead n="7" id="ordering">Ordering information</SectionHead>

      <div className="contact__grid">
      <div className="contact__lead">
      <p className="contact__big">
        Building something that has to work in production? Email is the fastest way to reach me.
      </p>

      <div className="contact__email">
        <a className="btn btn--primary" href={`mailto:${person.email}`}>
          <FiMail aria-hidden="true" size={16} />
          <span>{person.email}</span>
        </a>
        <button type="button" className="btn" onClick={copyEmail} aria-live="polite">
          {copy === 'done' ? <FiCheck aria-hidden="true" size={16} /> : <FiCopy aria-hidden="true" size={16} />}
          <span>{copy === 'done' ? 'Copied' : copy === 'failed' ? 'Copy blocked, select the address' : 'Copy address'}</span>
        </button>
      </div>
      </div>

      <table className="dtable contact__table">
        <caption>Table 5. Channels</caption>
        <thead>
          <tr>
            <th scope="col">Channel</th>
            <th scope="col">Address</th>
            <th scope="col" className="r">Action</th>
          </tr>
        </thead>
        <tbody>
          {channels.map(({ code, label, value, href, Icon, action, external, download }) => (
            <tr key={code}>
              <th scope="row">
                <span className="contact__ch"><Icon aria-hidden="true" size={15} />{label}</span>
              </th>
              <td className="mono contact__val">{value}</td>
              <td className="r">
                <a
                  className="textlink"
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(download ? { download: true } : {})}
                  aria-label={`${action}: ${label}`}
                >
                  {action}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  )
}
