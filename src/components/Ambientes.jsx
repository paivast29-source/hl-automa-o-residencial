import { useState } from 'react'
import { ambientes } from '../data/siteData.js'
import { Foto, Modal, Revelar, Video } from './base.jsx'

export default function Ambientes() {
  const [filtro, setFiltro] = useState('Todos')
  const [aberto, setAberto] = useState(null)
  const lista = ambientes.itens.filter((a) => filtro === 'Todos' || a.categoria === filtro)

  return (
    <section id="ambientes" className="secao ambientes">
      <div className="largura">
        <div className="ambientes-topo">
          <Revelar>
            <h2>{ambientes.titulo}</h2>
            <p className="apoio">{ambientes.texto}</p>
          </Revelar>
          <div className="filtros" role="group" aria-label="Filtrar ambientes">
            {['Todos', ...ambientes.filtros].map((f) => (
              <button key={f} type="button" aria-pressed={f === filtro} onClick={() => setFiltro(f)}>{f}</button>
            ))}
          </div>
        </div>

        <ul className={`galeria ${filtro === 'Todos' ? '' : 'filtrada'}`} key={filtro}>
          {lista.map((a) => (
            <li key={a.id}>
              <button type="button" onClick={() => setAberto(a)}>
                <span className="quadro"><Foto foto={a.foto} sizes="(min-width: 800px) 58vw, 92vw" /></span>
                <span className="legenda"><strong>{a.nome}</strong><span>{a.categoria}</span></span>
              </button>
            </li>
          ))}
        </ul>
        {ambientes.aviso && <p className="aviso">{ambientes.aviso}</p>}
      </div>

      {aberto && (
        <Modal rotulo={aberto.nome} aoFechar={() => setAberto(null)}>
          <Foto foto={aberto.foto} className="modal-capa" />
          <div className="modal-texto">
            <div>
              <h2>{aberto.nome}</h2>
              <p className="apoio">{aberto.categoria}</p>
            </div>
            <div>
              <p>{aberto.texto}</p>
              <h3>O que pode ser automatizado</h3>
              <ul>{aberto.automatizado.map((x) => <li key={x}>{x}</li>)}</ul>
              <a href="#contato" className="botao" onClick={() => setAberto(null)}>Solicitar Projeto</a>
            </div>
          </div>
          {aberto.video && <Video id={aberto.video} titulo={`${aberto.nome}: demonstração da HL`} />}
        </Modal>
      )}
    </section>
  )
}
