import SectionHead from './SectionHead'
import { specs } from '../data'
import './Specs.css'

export default function Specs() {
  return (
    <section className="sec specs" id="specifications" aria-labelledby="specifications-title">
      <SectionHead n="2" id="specifications" aside="Measured on shipped work">Specifications</SectionHead>
      <p className="lede">Numbers from systems I built and shipped, not targets.</p>
      <table className="dtable specs__table">
        <caption>Table 1. Key characteristics</caption>
        <thead>
          <tr>
            <th scope="col">Parameter</th>
            <th scope="col">Conditions</th>
            <th scope="col" className="r">Value</th>
            <th scope="col">Unit</th>
          </tr>
        </thead>
        <tbody>
          {specs.map((s) => (
            <tr key={s.param}>
              <th scope="row" className="specs__param">{s.param}</th>
              <td className="specs__cond">{s.cond}</td>
              <td className="r specs__value">{s.value}</td>
              <td className="specs__unit">{s.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
