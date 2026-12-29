import Splash from './components/Splash.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Sobre from './components/Sobre.jsx'
import Simulador from './components/Simulador.jsx'
import Solucoes from './components/Solucoes.jsx'
import Aplicativo from './components/Aplicativo.jsx'
import Ambientes from './components/Ambientes.jsx'
import Servico from './components/Servico.jsx'
import Contato from './components/Contato.jsx'
import Rodape from './components/Rodape.jsx'

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Splash />
      <Header />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Simulador />
        <Solucoes />
        <Aplicativo />
        <Ambientes />
        <Servico />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}
