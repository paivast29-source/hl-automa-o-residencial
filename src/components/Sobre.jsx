import { sobre } from '../data/siteData.js'
import { Revelar } from './base.jsx'

export default function Sobre() {
  return (
    <section id="sobre" className="secao sobre">
      <div className="largura sobre-grade">
        <Revelar as="h2">{sobre.titulo}</Revelar>
        <Revelar className="sobre-texto" atraso={100}>
          {sobre.paragrafos.map((p) => <p key={p}>{p}</p>)}
        </Revelar>
      </div>
      <div className="faixa-numeros">
      <Revelar as="ul" className="largura numeros">
        {sobre.numeros.map((n) => (
          <li key={n.legenda}>
            <strong>{n.valor.split(/([+%])/).map((x, i) => (/[+%]/.test(x) ? <em key={i}>{x}</em> : x))}</strong>
            <span>{n.legenda}</span>
          </li>
        ))}
      </Revelar>
      </div>
    </section>
  )
}
