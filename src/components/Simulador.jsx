import { useState } from 'react'
import { simulador, imagens } from '../data/siteData.js'
import { Foto, Revelar } from './base.jsx'

/* Como a cena é montada (de baixo para cima):
   1. foto base, escurecida conforme a cena
   2. noite do lado de fora dos vidros
   3. cortinas (SVG) que correm pelo trilho
   4. cópias da mesma foto, "acesas", visíveis só onde há luz (máscaras no CSS)
   5. tela e brilho das luminárias
   As coordenadas usam a foto em 1400 x 952.                                */
const semAlt = { ...imagens.simulador, alt: '' }
const SIZES = '(min-width: 900px) 100vw, 160vw'

export default function Simulador() {
  const [cena, setCena] = useState(simulador.cenas[0])
  const [luz, setLuz] = useState(cena.luz)
  const [cortina, setCortina] = useState(cena.cortina)

  const escolher = (c) => { setCena(c); setLuz(c.luz); setCortina(c.cortina) }

  return (
    <section id="experiencia" className="simulador">
      <div className="simulador-cabeca">
      <div className="largura simulador-topo">
        <Revelar as="h2">{simulador.titulo}</Revelar>
        <Revelar as="p" atraso={100}>{simulador.texto}</Revelar>
      </div>
      </div>

      <div className="palco-moldura">
        <div className={`palco clima-${cena.clima}`} style={{ '--luz': luz / 100, '--cortina': cortina / 100 }}>
          <Foto foto={imagens.simulador} sizes={SIZES} className="camada base" />
          <svg className="camada fora" viewBox="0 0 1400 952" aria-hidden="true">
            <path d="M0 0H76V806L0 858ZM139 18 463 262V525L447 532 420 546 383 558 361 549 354 569 340 578 300 592 245 611 210 623 180 632 169 641 167 671 139 680Z" />
          </svg>
          <svg className="camada cortina cortina-a" viewBox="0 0 1400 952" aria-hidden="true">
            <defs>
              <linearGradient id="prega" gradientUnits="userSpaceOnUse" x1="0" x2="19" y1="0" y2="0" spreadMethod="repeat">
                <stop offset="0" stopColor="#000" stopOpacity=".2" />
                <stop offset=".35" stopColor="#fff" stopOpacity=".22" />
                <stop offset=".7" stopColor="#000" stopOpacity=".03" />
                <stop offset="1" stopColor="#000" stopOpacity=".2" />
              </linearGradient>
            </defs>
            <path className="tecido" d="M0 0H76V806L0 858Z" />
            <path className="pregas" fill="url(#prega)" d="M0 0H76V806L0 858Z" />
          </svg>
          <svg className="camada cortina cortina-b" viewBox="0 0 1400 952" aria-hidden="true">
            <path className="tecido" d="M139 18 463 262V525L447 532 420 546 383 558 361 549 354 569 340 578 300 592 245 611 210 623 180 632 169 641 167 671 139 680Z" />
            <path className="pregas" fill="url(#prega)" d="M139 18 463 262V525L447 532 420 546 383 558 361 549 354 569 340 578 300 592 245 611 210 623 180 632 169 641 167 671 139 680Z" />
          </svg>
          <Foto foto={semAlt} sizes={SIZES} className="camada acesa acesa-geral" />
          <Foto foto={semAlt} sizes={SIZES} className="camada acesa acesa-cozinha" />
          <Foto foto={semAlt} sizes={SIZES} className="camada acesa acesa-piso" />
          <Foto foto={semAlt} sizes={SIZES} className="camada acesa acesa-tela" />
          <svg className="camada tela" viewBox="0 0 1400 952" aria-hidden="true">
            <defs>
              <linearGradient id="filme" x1=".1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5f87a8" />
                <stop offset=".45" stopColor="#c3d3d8" />
                <stop offset=".6" stopColor="#e8cfae" />
                <stop offset=".7" stopColor="#6d7f88" />
                <stop offset="1" stopColor="#1c2c38" />
              </linearGradient>
            </defs>
            <path d="M1293 254 1400 226V634L1264 604Z" fill="url(#filme)" />
          </svg>
          <div className="camada brilho" />
        </div>

        <p className="palco-frase" aria-live="polite">{cena.frase}</p>
      </div>

      <div className="largura painel">
        <div className="cenas" role="group" aria-label="Cenas">
          {simulador.cenas.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === cena.id} onClick={() => escolher(c)}>{c.nome}</button>
          ))}
        </div>
        <div className="painel-grade">
          <Ajuste nome="Iluminação" valor={luz} aoMudar={setLuz} />
          <Ajuste nome="Cortinas" valor={cortina} aoMudar={setCortina} sufixo="% abertas" />
          {Object.entries(cena.status).map(([nome, valor]) => (
            <div className="leitura" key={nome}>
              <span>{nome}</span>
              <strong key={valor}>{valor}</strong>
            </div>
          ))}
        </div>
        <p className="simulador-aviso">{simulador.aviso}</p>
      </div>
    </section>
  )
}

function Ajuste({ nome, valor, aoMudar, sufixo = '%' }) {
  return (
    <label className="leitura ajuste">
      <span>{nome}</span>
      <strong>{valor}{sufixo}</strong>
      <input type="range" min="0" max="100" value={valor} style={{ '--v': `${valor}%` }} onChange={(e) => aoMudar(+e.target.value)} />
    </label>
  )
}
