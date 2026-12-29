import { useEffect, useState } from 'react'
import { assinatura, contato, cookies, menu, politicas } from '../data/siteData.js'
import { DadosContato, Logo, Modal } from './base.jsx'

const CHAVE = 'hl-cookies'
const ler = () => { try { return localStorage.getItem(CHAVE) } catch { return null } }

export default function Rodape() {
  const [politica, setPolitica] = useState(null)
  const [banner, setBanner] = useState(false)
  const redes = contato.redes.filter((r) => r.url)

  // O aviso surge quando a pessoa começa a rolar, para não cobrir os botões do topo.
  useEffect(() => {
    if (ler()) return
    const ver = () => {
      if (window.scrollY < 240) return
      setBanner(true)
      window.removeEventListener('scroll', ver)
    }
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    return () => window.removeEventListener('scroll', ver)
  }, [])

  // Valor salvo: "todos" ou "essencial". Só carregue ferramentas de medição se for "todos".
  const decidir = (valor) => {
    try { localStorage.setItem(CHAVE, valor) } catch { /* navegador sem armazenamento */ }
    setBanner(false)
  }

  return (
    <>
      <footer className="rodape">
        <div className="largura rodape-grade">
          <Logo />
          <nav aria-label="Rodapé">{menu.map((m) => <a key={m.href} href={m.href}>{m.texto}</a>)}</nav>
          <address>
            <DadosContato />
            <span>{contato.atendimento}</span>
            {redes.map((r) => <a key={r.nome} href={r.url} target="_blank" rel="noopener noreferrer">{r.nome}</a>)}
          </address>
        </div>
        <div className="largura rodape-fim">
          <span>© {new Date().getFullYear()} {contato.razaoSocial}{contato.cnpj && `, CNPJ ${contato.cnpj}`}</span>
          <div>
            <button type="button" onClick={() => setPolitica('privacidade')}>Política de Privacidade</button>
            <button type="button" onClick={() => setPolitica('cookies')}>Política de Cookies</button>
            <button type="button" onClick={() => setBanner(true)}>Rever cookies</button>
          </div>
        </div>
        <div className="largura assinatura">
          <a href={assinatura.url} target="_blank" rel="noopener" aria-label={`${assinatura.texto} ${assinatura.nome} (abre em nova aba)`}>
            <span>{assinatura.texto}</span>
            <img src={assinatura.logo} alt="" width="707" height="304" loading="lazy" />
          </a>
        </div>
      </footer>

      {politica && (
        <Modal rotulo={politicas[politica].titulo} aoFechar={() => setPolitica(null)} className="modal-politica">
          <h2>{politicas[politica].titulo}</h2>
          {politicas[politica].secoes.map(([t, x]) => <section key={t}><h3>{t}</h3><p>{x}</p></section>)}
        </Modal>
      )}

      {banner && (
        <aside className="cookies" aria-label="Aviso de cookies">
          <p>{cookies.texto} <button type="button" onClick={() => setPolitica('cookies')}>Saiba mais</button></p>
          <div>
            <button type="button" className="botao botao-linha" onClick={() => decidir('essencial')}>{cookies.recusar}</button>
            <button type="button" className="botao botao-escuro" onClick={() => decidir('todos')}>{cookies.aceitar}</button>
          </div>
        </aside>
      )}
    </>
  )
}
