import { useEffect, useRef, useState } from 'react'
import { hero, imagens } from '../data/siteData.js'
import { Foto, Interruptor } from './base.jsx'
import { DURACAO_SPLASH } from './Splash.jsx'

export default function Hero() {
  // A casa começa de dia e anoitece logo após o carregamento.
  const [noite, setNoite] = useState(false)
  const fundo = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setNoite(true), DURACAO_SPLASH + 900)
    return () => clearTimeout(t)
  }, [])

  // Parallax sutil
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let quadro
    const mover = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        if (window.scrollY < window.innerHeight) fundo.current.style.transform = `translate3d(0, ${window.scrollY * 0.14}px, 0)`
      })
    }
    window.addEventListener('scroll', mover, { passive: true })
    return () => { window.removeEventListener('scroll', mover); cancelAnimationFrame(quadro) }
  }, [])

  return (
    <section id="inicio" className={`hero ${noite ? 'noite' : ''}`}>
      <div className="hero-fundo" ref={fundo}>
        <Foto foto={imagens.heroDia} prioridade className="hero-dia" />
        <Foto foto={{ ...imagens.heroNoite, alt: '' }} prioridade className="hero-noite" fetchPriority="high" />
      </div>
      <div className="hero-veu" />
      <div className="hero-conteudo">
        <h1>{hero.titulo}</h1>
        <div className="hero-base">
          <div>
            <p>{hero.texto}</p>
            <div className="botoes">
              <a href="#contato" className="botao">{hero.botaoPrincipal}</a>
              <a href="#solucoes" className="botao botao-linha">{hero.botaoSecundario}</a>
            </div>
          </div>
          <div className="hero-luz">
            <span>Luzes da casa</span>
            <Interruptor ligado={noite} aoMudar={() => setNoite(!noite)} rotulo="Luzes da casa" />
          </div>
        </div>
      </div>
    </section>
  )
}
