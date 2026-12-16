import { useEffect, useRef, useState } from 'react'
import { FiDownload, FiMenu, FiX } from 'react-icons/fi'
import { person, toc } from '../data'
import './Shell.css'

// Running header: stays at the top like the header line on every datasheet page.
export default function Header() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (!menuRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [open])

  return (
    <header className="runhead">
      <div className="runhead__inner">
        <a className="runhead__id" href="#features" aria-label={`${person.name}, back to top`}>
          <span className="runhead__part mono">{person.partNo}</span>
          <span className="runhead__name">{person.name}</span>
        </a>

        <div className="runhead__actions">
          <a className="btn runhead__pdf" href={person.resume} download>
            <FiDownload aria-hidden="true" size={15} />
            <span>Resume PDF</span>
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="btn runhead__menu"
            aria-expanded={open}
            aria-controls="mobile-contents"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX aria-hidden="true" size={16} /> : <FiMenu aria-hidden="true" size={16} />}
            <span>Contents</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-contents"
        ref={menuRef}
        className="runhead__drawer"
        aria-label="Contents"
        hidden={!open}
      >
        <ol>
          {toc.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} onClick={() => setOpen(false)}>
                <span className="mono">{t.n}</span>
                {t.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  )
}
