// Datasheet section heading: number, title, optional right-hand note, on a heavy rule.
export default function SectionHead({ n, id, children, aside }) {
  return (
    <div className="sec-head">
      <span className="sec-head__n" aria-hidden="true">{n}</span>
      <h2 className="sec-head__title" id={`${id}-title`}>{children}</h2>
      {aside && <span className="sec-head__aside">{aside}</span>}
    </div>
  )
}
