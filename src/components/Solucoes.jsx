import { useState } from 'react'
import { solucoes } from '../data/siteData.js'
import { Foto, Interruptor, Revelar } from './base.jsx'

export default function Solucoes() {
  const [ativa, setAtiva] = useState(solucoes.itens[0].id)
  const [ligadas, setLigadas] = useState({ [solucoes.itens[0].id]: true })
  const total = Object.values(ligadas).filter(Boolean).length
  const atual = solucoes.itens.find((s) => s.id === ativa)

  const alternar = (id) => {
    setAtiva(id)
    setLigadas((l) => ({ ...l, [id]: !l[id] }))
  }

  return (
    <section id="solucoes" className="secao solucoes">
      <div className="largura solucoes-grade">
        <div>
          <Revelar as="h2">{solucoes.titulo}</Revelar>
          <Revelar as="p" className="apoio" atraso={80}>{solucoes.texto}</Revelar>
          <ul className="sistemas">
            {solucoes.itens.map((s) => {
              const on = !!ligadas[s.id]
              return (
                <li key={s.id} className={`${on ? 'on' : ''} ${s.id === ativa ? 'ativa' : ''}`} onMouseEnter={() => setAtiva(s.id)}>
                  <div className="sistema-linha">
                    <h3>{s.nome}</h3>
                    <Interruptor ligado={on} aoMudar={() => alternar(s.id)} rotulo={s.nome} />
                  </div>
                  <div className="sistema-detalhe" inert={!on}>
                    <div>
                      <Foto foto={s.imagem} sizes="92vw" />
                      <p>{s.beneficio}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
          <p className="contagem" aria-live="polite">{total} de {solucoes.itens.length} sistemas ligados</p>
        </div>

        <div className="vitrine">
          <div className="vitrine-fotos">
            {solucoes.itens.map((s) => (
              <Foto key={s.id} foto={{ ...s.imagem, alt: s.id === ativa ? s.imagem.alt : '' }} sizes="50vw"
                className={`${s.id === ativa ? 'ativa' : ''} ${ligadas[s.id] ? 'on' : ''}`} />
            ))}
          </div>
          <p key={atual.id}>{atual.beneficio}</p>
        </div>
      </div>
    </section>
  )
}
