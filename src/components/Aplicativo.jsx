import { useState } from 'react'
import { aplicativo } from '../data/siteData.js'
import { Foto, Modal, Revelar, Video } from './base.jsx'

export default function Aplicativo() {
  const [video, setVideo] = useState(false)
  return (
    <section id="aplicativo" className="secao app">
      <div className="largura app-grade">
        <Revelar className="app-imagem"><Foto foto={aplicativo.imagem} sizes="(min-width: 900px) 55vw, 92vw" /></Revelar>
        <Revelar atraso={100}>
          <h2>{aplicativo.titulo}</h2>
          <p className="apoio"><strong>{aplicativo.nome}.</strong> {aplicativo.texto}</p>
          <dl>
            {aplicativo.itens.map((i) => (
              <div key={i.nome}><dt>{i.nome}</dt><dd>{i.texto}</dd></div>
            ))}
          </dl>
          <button type="button" className="botao botao-claro" onClick={() => setVideo(true)}>{aplicativo.botao}</button>
        </Revelar>
      </div>
      {video && (
        <Modal rotulo="Demonstração em vídeo" aoFechar={() => setVideo(false)} className="modal-video">
          <Video id={aplicativo.video} titulo="Demonstração de uma casa automatizada" tocar />
        </Modal>
      )}
    </section>
  )
}
