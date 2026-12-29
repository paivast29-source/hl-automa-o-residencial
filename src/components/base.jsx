import { useEffect, useRef, useState } from 'react'
import { contato, marca } from '../data/siteData.js'

/* Foto com versão leve para celular */
export function Foto({ foto, sizes = '100vw', prioridade, ...resto }) {
  return (
    <img
      src={foto.src}
      srcSet={foto.srcSm ? `${foto.srcSm} 900w, ${foto.src} 1800w` : undefined}
      sizes={sizes}
      alt={foto.alt}
      loading={prioridade ? 'eager' : 'lazy'}
      decoding="async"
      {...resto}
    />
  )
}

/* Revela o conteúdo uma única vez, quando entra na tela */
export function Revelar({ as: Tag = 'div', atraso = 0, className = '', children, ...resto }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.classList.add('visivel')
        obs.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`revelar ${className}`} style={{ '--atraso': `${atraso}ms` }} {...resto}>
      {children}
    </Tag>
  )
}

/* Modal nativo: Esc fecha, foco fica preso e volta ao botão de origem */
export function Modal({ rotulo, aoFechar, className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el.open) el.showModal()
    document.documentElement.classList.add('travado')
    return () => {
      document.documentElement.classList.remove('travado')
      el.close()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-label={rotulo}
      onCancel={(e) => { e.preventDefault(); aoFechar() }}
      onClick={(e) => e.target === ref.current && aoFechar()}
    >
      <div className="modal-corpo">
        <button type="button" className="modal-fechar" onClick={aoFechar}>Fechar</button>
        {children}
      </div>
    </dialog>
  )
}

/* Vídeo do YouTube: só carrega depois do clique (capa em public/images/videos) */
export function Video({ id, titulo, tocar = false }) {
  const [ativo, setAtivo] = useState(tocar)
  return (
    <div className="video">
      {ativo ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={titulo}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" onClick={() => setAtivo(true)}>
          <img src={`/images/videos/${id}.jpg`} alt="" loading="lazy" />
          <span className="botao">Assistir à demonstração</span>
        </button>
      )}
    </div>
  )
}

export function Interruptor({ ligado, aoMudar, rotulo }) {
  return (
    <button type="button" role="switch" aria-checked={ligado} aria-label={rotulo} className="interruptor" onClick={aoMudar}>
      <span />
    </button>
  )
}

export function Logo({ aoClicar }) {
  return (
    <a href="#inicio" className="logo" aria-label={`${marca.nome}, início`} onClick={aoClicar}>
      <img src={marca.logo} alt="" width="418" height="487" />
      <span>{marca.nome}</span>
    </a>
  )
}

/* Telefone, e-mail e endereço: mostra só o que estiver preenchido */
export function DadosContato() {
  return (
    <>
      {contato.telefone && <a href={`tel:+55${contato.telefone.replace(/\D/g, '')}`}>{contato.telefone}</a>}
      {contato.email && <a href={`mailto:${contato.email}`}>{contato.email}</a>}
      {contato.endereco && (
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contato.endereco)}`} target="_blank" rel="noopener noreferrer">{contato.endereco}</a>
      )}
    </>
  )
}
