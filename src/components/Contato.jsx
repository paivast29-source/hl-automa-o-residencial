import { useRef, useState } from 'react'
import { contato, formulario } from '../data/siteData.js'
import { DadosContato, Revelar } from './base.jsx'

const mascara = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length < 3) return d
  const corte = d.length > 10 ? 7 : 6
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}${d.length > corte ? `-${d.slice(corte)}` : ''}`
}

const montarMensagem = (d) => [
  `Olá, sou ${d.nome.trim()} e gostaria de solicitar um projeto de automação.`,
  '',
  `*Cidade:* ${d.cidade.trim()}`,
  `*Imóvel:* ${d.tipo}`,
  `*Quero automatizar:* ${d.interesses.length ? d.interesses.join(', ') : 'ainda não decidi'}`,
  `*WhatsApp:* ${d.whatsapp}`,
].join('\n')

const vazio = { nome: '', whatsapp: '', cidade: '', tipo: '', interesses: [] }

export default function Contato() {
  const [dados, setDados] = useState(vazio)
  const [erros, setErros] = useState({})
  const [enviado, setEnviado] = useState(null)
  const form = useRef(null)

  const mudar = (campo, valor) => {
    setDados((d) => ({ ...d, [campo]: valor }))
    setErros((e) => ({ ...e, [campo]: undefined }))
  }
  const alternar = (i) =>
    mudar('interesses', dados.interesses.includes(i) ? dados.interesses.filter((x) => x !== i) : [...dados.interesses, i])

  const enviar = (ev) => {
    ev.preventDefault()
    const e = {}
    if (!dados.nome.trim()) e.nome = 'Informe seu nome.'
    if (dados.whatsapp.replace(/\D/g, '').length < 10) e.whatsapp = 'Informe o número com DDD.'
    if (!dados.cidade.trim()) e.cidade = 'Informe a cidade do imóvel.'
    if (!dados.tipo) e.tipo = 'Escolha o tipo de imóvel.'
    setErros(e)
    const primeiro = Object.keys(e)[0]
    if (primeiro) {
      form.current.querySelector(`[name="${primeiro}"]`)?.focus()
      return
    }
    if (!contato.whatsapp) console.warn('Preencha contato.whatsapp em src/data/siteData.js para direcionar as mensagens à HL.')
    const link = `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(montarMensagem(dados))}`
    window.open(link, '_blank', 'noopener')
    setEnviado({ nome: dados.nome.trim().split(' ')[0], link })
  }

  const campo = (nome, rotulo, extra) => (
    <div className="campo">
      <label htmlFor={`c-${nome}`}>{rotulo}</label>
      <input id={`c-${nome}`} name={nome} value={dados[nome]} aria-invalid={!!erros[nome]} aria-describedby={erros[nome] ? `e-${nome}` : undefined}
        onChange={(e) => mudar(nome, nome === 'whatsapp' ? mascara(e.target.value) : e.target.value)} {...extra} />
      {erros[nome] && <p className="erro" id={`e-${nome}`}>{erros[nome]}</p>}
    </div>
  )

  return (
    <section id="contato" className="secao contato">
      <div className="largura contato-grade">
        <Revelar>
          <h2>{formulario.titulo}</h2>
          <p className="apoio">{formulario.texto}</p>
          <address>
            <DadosContato />
            <span>{contato.atendimento}</span>
          </address>
        </Revelar>

        {enviado ? (
          <div className="confirmacao" role="status">
            <h3>Tudo pronto, {enviado.nome}.</h3>
            <p>Abrimos o WhatsApp com a sua mensagem. Falta só tocar em enviar por lá. Se preferir, ligue para <span style={{ whiteSpace: 'nowrap' }}>{contato.telefone}</span>.</p>
            <div className="botoes">
              <a className="botao" href={enviado.link} target="_blank" rel="noopener noreferrer">Abrir WhatsApp de novo</a>
              <button type="button" className="botao botao-linha" onClick={() => setEnviado(null)}>Editar respostas</button>
            </div>
          </div>
        ) : (
          <form ref={form} onSubmit={enviar} noValidate>
            {campo('nome', 'Nome', { autoComplete: 'name' })}
            <div className="campos-dupla">
              {campo('whatsapp', 'WhatsApp', { inputMode: 'tel', autoComplete: 'tel-national', placeholder: '(43) 99999-9999' })}
              {campo('cidade', 'Cidade', { autoComplete: 'address-level2' })}
            </div>
            <fieldset aria-describedby={erros.tipo ? 'e-tipo' : undefined}>
              <legend>Tipo de imóvel</legend>
              <div className="opcoes">
                {formulario.tiposImovel.map((t) => (
                  <label key={t}><input type="radio" name="tipo" checked={dados.tipo === t} onChange={() => mudar('tipo', t)} /><span>{t}</span></label>
                ))}
              </div>
              {erros.tipo && <p className="erro" id="e-tipo">{erros.tipo}</p>}
            </fieldset>
            <fieldset>
              <legend>O que você gostaria de automatizar?</legend>
              <div className="opcoes">
                {formulario.interesses.map((i) => (
                  <label key={i}><input type="checkbox" checked={dados.interesses.includes(i)} onChange={() => alternar(i)} /><span>{i}</span></label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className="botao">{formulario.botao}</button>
            <p className="nota">Seus dados são usados apenas para responder a este pedido.</p>
          </form>
        )}
      </div>
    </section>
  )
}
