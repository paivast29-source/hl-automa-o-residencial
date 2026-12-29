import { useEffect, useState } from 'react'
import { marca } from '../data/siteData.js'

/* Entrada: o nome surge, a linha vermelha corre e a cortina abre (2,4 s no total).
   Os tempos da animação ficam em "SPLASH", no src/styles.css. */
export const DURACAO_SPLASH = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2400

export default function Splash() {
  const [ativo, setAtivo] = useState(DURACAO_SPLASH > 0)

  useEffect(() => {
    if (!ativo) return
    document.documentElement.classList.add('travado')
    const t = setTimeout(() => setAtivo(false), DURACAO_SPLASH)
    return () => {
      clearTimeout(t)
      document.documentElement.classList.remove('travado')
    }
  }, [ativo])

  if (!ativo) return null
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-marca"><span>{marca.nome}</span><i /></div>
    </div>
  )
}
