import { useEffect, useState } from 'react'
import { contato, menu, ctaMenu } from '../data/siteData.js'
import { Logo } from './base.jsx'

export default function Header() {
  const [solido, setSolido] = useState(false)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const ver = () => setSolido(window.scrollY > 40)
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    return () => window.removeEventListener('scroll', ver)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('travado', aberto)
    const tecla = (e) => e.key === 'Escape' && setAberto(false)
    const largo = window.matchMedia('(min-width: 1080px)')
    const fechar = () => setAberto(false)
    window.addEventListener('keydown', tecla)
    largo.addEventListener('change', fechar)
    return () => {
      window.removeEventListener('keydown', tecla)
      largo.removeEventListener('change', fechar)
    }
  }, [aberto])

  return (
    <header className={`topo ${solido || aberto ? 'solido' : ''} ${aberto ? 'aberto' : ''}`}>
      <div className="faixa" inert={solido || aberto}>
        <div>
          <span className="faixa-longa">{contato.faixa}</span>
          <span className="faixa-curta">{contato.faixaCurta}</span>
          <a href={`tel:+55${contato.telefone.replace(/\D/g, '')}`}>{contato.telefone}</a>
        </div>
      </div>
      <div className="topo-linha">
        <Logo aoClicar={() => setAberto(false)} />
        <button type="button" className="menu-botao" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
          {aberto ? 'Fechar' : 'Menu'}
        </button>
        <nav id="menu" aria-label="Principal">
          {menu.map((m) => (
            <a key={m.href} href={m.href} onClick={() => setAberto(false)}>{m.texto}</a>
          ))}
          <a href="#contato" className="botao botao-fino" onClick={() => setAberto(false)}>{ctaMenu}</a>
        </nav>
      </div>
    </header>
  )
}
