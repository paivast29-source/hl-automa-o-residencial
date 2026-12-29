import { servico } from '../data/siteData.js'
import { Revelar } from './base.jsx'

export default function Servico() {
  return (
    <section className="secao servico" aria-labelledby="servico-titulo">
      <div className="largura">
        <Revelar as="h2" id="servico-titulo">{servico.titulo}</Revelar>
        <Revelar as="ul" className="etapas">
          {servico.itens.map((s, i) => (
            <li key={s.nome} style={{ '--i': i }}>
              <h3>{s.nome}</h3>
              <p>{s.texto}</p>
            </li>
          ))}
        </Revelar>
      </div>
    </section>
  )
}
