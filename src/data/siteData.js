/* =====================================================================
   HL AUTOMAÇÃO RESIDENCIAL: ARQUIVO ÚNICO DE CONTEÚDO
   ---------------------------------------------------------------------
   Tudo o que muda no site está aqui: textos, números, soluções,
   projetos, fotos e contatos. Edite, salve, e a página atualiza sozinha.

   Campos vazios ('') em "contato" simplesmente não aparecem no site.
   As cores ficam no topo de src/styles.css.
   ===================================================================== */

/* ---------- 1. CONTATO ----------------------------------------------- */
export const contato = {
  // Número com 55 + DDD, só dígitos. Ex.: '5543999999999'
  // ATENÇÃO: este é o telefone fixo da HL. Confirme que ele tem WhatsApp
  // Business ativo; se não tiver, troque pelo celular de atendimento.
  whatsapp: '554333037781',
  telefone: '(43) 3303-7781',
  email: '',
  endereco: 'Edifício Palhano Business Center - Av. Ayrton Senna da Silva, 200 - Sl 210 - Palhano 2, Londrina - PR, 86050-460',
  atendimento: 'Londrina, região e atendimento em todo o Brasil',
  // Faixa preta no topo do site ("faixaCurta" é a versão curta, para celular)
  faixa: 'Londrina, PR • Atendimento em Londrina, Região e todo o Brasil',
  faixaCurta: 'Londrina, PR e todo o Brasil',
  razaoSocial: 'HL Automação Residencial',
  cnpj: '',
  redes: [
    // Redes sem url não aparecem.
    { nome: 'Instagram', url: '' },
    { nome: 'LinkedIn', url: '' },
    { nome: 'YouTube', url: 'https://www.youtube.com/@hlautomacao' },
  ],
}

/* ---------- 2. IMAGENS ------------------------------------------------
   Coloque a foto em public/images e troque o "src".
   "srcSm" é a versão leve para celular (900px); é opcional.
   As fotos são ilustrativas.                           */
const foto = (nome, alt) => ({
  src: `/images/${nome}.webp`,
  srcSm: `/images/${nome}-sm.webp`,
  alt,
})

// Fotos que vieram da biblioteca do site atual da HL (public/images/hl)
const fotoHL = (nome, alt) => ({
  src: `/images/hl/${nome}.jpg`,
  srcSm: `/images/hl/${nome}-sm.jpg`,
  alt,
})

export const imagens = {
  heroDia: foto('hero-dia', 'Casa contemporânea vista do jardim durante o dia'),
  heroNoite: foto('hero-noite', 'A mesma casa ao anoitecer, com a iluminação interna acesa'),
  // Se trocar a foto do simulador, ajuste as posições das luzes em
  // src/components/Simulador.jsx (cortinas, tela e pontos de luz).
  simulador: foto('sala-simulador', 'Sala de estar integrada à cozinha, com painel de madeira e portas de vidro'),
}

/* ---------- 3. MARCA E NAVEGAÇÃO -------------------------------------- */
export const marca = {
  nome: 'HL Automação Residencial',
  logo: '/images/logo-hl.svg', // usada no topo e no rodapé
}

export const menu = [
  { texto: 'Início', href: '#inicio' },
  { texto: 'Soluções', href: '#solucoes' },
  { texto: 'Experiência', href: '#experiencia' },
  { texto: 'Ambientes', href: '#ambientes' },
  { texto: 'Sobre', href: '#sobre' },
  { texto: 'Contato', href: '#contato' },
]
export const ctaMenu = 'Solicitar Projeto'

// Assinatura no rodapé: quem desenvolveu o site
export const assinatura = {
  texto: 'Site desenvolvido por',
  nome: 'Paiva Studio',
  logo: '/images/logo-paiva.svg',
  url: 'https://paivast.com.br',
}

/* ---------- 4. HERO ----------------------------------------------------
   Fonte: página inicial do site da HL.                                    */
export const hero = {
  titulo: 'O conforto do ambiente com a praticidade da tecnologia.',
  texto: 'Controle total de iluminação, climatização, segurança e som ambiente, tudo na palma da sua mão.',
  botaoPrincipal: 'Agendar Consultoria',
  botaoSecundario: 'Ver Soluções',
}

/* ---------- 5. SOBRE E NÚMEROS -----------------------------------------
   Fonte: página inicial do site da HL (textos e números).                 */
export const sobre = {
  titulo: 'Sonhar também é fazer acontecer.',
  paragrafos: [
    'Com mais de 10 anos de atuação, a HL Automação é referência em soluções inteligentes para residências e escritórios.',
    'Cada projeto é feito sob medida para entregar o máximo em conforto, segurança e eficiência, com suporte técnico especializado e tecnologias de ponta.',
  ],
  // "+" e "%" aparecem em vermelho automaticamente.
  numeros: [
    { valor: '+100', legenda: 'ambientes integrados' },
    { valor: '98%', legenda: 'de aprovação' },
    { valor: '+10', legenda: 'anos de atuação' },
    { valor: 'Londrina', legenda: 'região e todo o Brasil' },
  ],
}

/* ---------- 6. SIMULADOR DE CENAS --------------------------------------
   Demonstração ilustrativa. Usa só recursos que a HL divulga: cortinas,
   iluminação cênica, ar-condicionado, tela, projetor, som, alarme e acesso.
   luz e cortina: de 0 a 100 (cortina 100 = totalmente aberta).
   "clima" define o tratamento visual: dia | receber | cinema | noite.     */
export const simulador = {
  titulo: 'Crie cenas de acordo com os seus hábitos e sua rotina.',
  texto: 'Escolha uma cena e veja a sala responder. Depois, ajuste a luz e as cortinas.',
  aviso: 'Simulação ilustrativa.',
  cenas: [
    {
      id: 'dia', nome: 'Dia / Manhã', clima: 'dia', luz: 0, cortina: 100,
      frase: 'As cortinas abrem com o sol ou no horário determinado por você.',
      status: { Climatização: '23 °C', 'Som ambiente': 'Ligado', Segurança: 'Câmeras ativas' },
    },
    {
      id: 'receber', nome: 'Receber Amigos', clima: 'receber', luz: 80, cortina: 60,
      frase: 'Escolha sua música preferida e prepare o ambiente de forma rápida.',
      status: { Climatização: '21 °C', 'Som ambiente': 'Sua playlist', Segurança: 'Portão pelo celular' },
    },
    {
      id: 'cinema', nome: 'Modo Cinema', clima: 'cinema', luz: 15, cortina: 0,
      frase: 'Com um toque, a sala se prepara para o filme.',
      status: { Climatização: '22 °C', 'Som ambiente': 'Home theater', Segurança: 'Câmeras ativas' },
    },
    {
      id: 'noite', nome: 'Boa Noite / Segurança', clima: 'noite', luz: 10, cortina: 0,
      frase: 'As luzes baixam e a casa fica protegida.',
      status: { Climatização: '24 °C', 'Som ambiente': 'Desligado', Segurança: 'Alarme ativado' },
    },
  ],
}

/* ---------- 7. SOLUÇÕES ------------------------------------------------
   Fonte: site da HL e descrições dos vídeos no canal youtube.com/@hlautomacao */
export const solucoes = {
  titulo: 'Tudo integrado em um só sistema.',
  texto: 'Ligue cada solução e veja o que a HL automatiza.',
  itens: [
    {
      id: 'iluminacao', nome: 'Iluminação Inteligente', imagem: fotoHL('sala-iluminada', 'Sala de pé-direito alto com iluminação quente à noite'),
      beneficio: 'Com um toque no celular, crie uma iluminação cênica e nunca mais chegue em casa com as luzes apagadas.',
    },
    {
      id: 'climatizacao', nome: 'Climatização', imagem: foto('living-escada', 'Sala ampla com ar-condicionado'),
      beneficio: 'Acione o ar-condicionado pelo celular e reduza o consumo de energia, com ajuste de acordo com o uso real.',
    },
    {
      id: 'cortinas', nome: 'Cortinas e Persianas', imagem: foto('sala-cortina', 'Sala clara com cortinas do piso ao teto'),
      beneficio: 'Cortinas, persianas e janelas automatizadas, que abrem com o sol ou no horário determinado por você.',
    },
    {
      id: 'audio-video', nome: 'Áudio e Vídeo (Home Theater)', imagem: fotoHL('sala-tv', 'Sala com televisão na parede'),
      beneficio: 'TV, som ambiente, projetor e tela retrátil no mesmo comando. Sua sala se prepara para o filme com um toque.',
    },
    {
      id: 'seguranca', nome: 'Segurança e Controle de Acesso', imagem: foto('casa-pedra-noite', 'Entrada de residência iluminada à noite'),
      beneficio: 'Monitoramento remoto, câmeras integradas, alarmes inteligentes e controle de acesso para proteger o que mais importa.',
    },
    {
      id: 'irrigacao', nome: 'Irrigação / Área Externa', imagem: foto('jardim', 'Gramado bem cuidado em primeiro plano'),
      beneficio: 'Irrigação automatizada cuida do jardim, e o sensor de chuva mantém suas janelas fechadas quando chove.',
    },
  ],
}

/* ---------- 8. APLICATIVO WAVEONE CONTROL --------------------------------
   Fonte: página inicial do site da HL.                                    */
export const aplicativo = {
  nome: 'WaveOne Control',
  titulo: 'O aplicativo que integra, automatiza e simplifica o seu dia a dia.',
  texto: 'O mais novo produto da HL reúne segurança, conforto e praticidade em um só sistema.',
  imagem: fotoHL('painel-parede', 'Pessoa tocando em um painel de automação na parede'),
  itens: [
    { nome: 'Conectividade total', texto: 'Todos os dispositivos funcionando de forma harmônica, segura e estável, de onde você estiver.' },
    { nome: 'Comandos com a Alexa', texto: 'Controle pelo aplicativo ou por assistente de voz.' },
    { nome: 'Super personalização', texto: 'Cenários que refletem a sua rotina e melhoram sua experiência a cada dia.' },
  ],
  botao: 'Ver demonstração em vídeo',
  video: 'G4f0ZCuLbl8', // código do vídeo no YouTube
}

/* ---------- 9. AMBIENTES -------------------------------------------------
   Fonte: títulos e descrições dos vídeos do canal da HL no YouTube.
   Os vídeos são demonstrações em 3D, e as fotos de capa são ilustrativas.
   Quando houver fotos de clientes reais, troque em "fotos".
   "categoria" precisa ser igual a um dos filtros.                         */
export const ambientes = {
  titulo: 'Ambientes que a HL automatiza',
  texto: 'Abra cada ambiente para ver o que pode ser automatizado e assistir à demonstração da HL.',
  aviso: 'Fotos ilustrativas. Os vídeos são demonstrações produzidas pela HL.', // deixe '' para ocultar
  filtros: ['Residencial', 'Comercial'],
  itens: [
    {
      id: 'home-theater', nome: 'Home Theater', categoria: 'Residencial', video: 'D0J-Bo8ha5U',
      foto: fotoHL('sala-tv-branca', 'Sala com televisão embutida e iluminação indireta'),
      texto: 'Com apenas um toque em seu celular ou tablet, sua sala de home ganha vida e se prepara para oferecer o máximo de conforto ao assistir a um filme.',
      automatizado: ['Cortinas e janelas', 'Iluminação cênica', 'Tela retrátil e projetor', 'Home cinema 3D e sistema de áudio', 'Ar-condicionado', 'Sofá motorizado'],
    },
    {
      id: 'quarto', nome: 'Quarto', categoria: 'Residencial', video: '_5K5K7Ht1Ow',
      foto: foto('suite-grafite', 'Suíte com cortinas do piso ao teto'),
      texto: 'O quarto pode despertar assim que os raios solares atingirem sua janela, ou no horário determinado por você.',
      automatizado: ['Cortinas venezianas', 'Iluminação', 'Suportes especiais'],
    },
    {
      id: 'cozinha', nome: 'Cozinha', categoria: 'Residencial', video: 'lHAS_wt2c30',
      foto: foto('cozinha-ilha', 'Cozinha com ilha branca e pendentes'),
      texto: 'Prepare seu ambiente para um jantar romântico ou uma festa de forma rápida, com a sua música preferida.',
      automatizado: ['Música ambiente', 'Preparação do ambiente em um comando'],
    },
    {
      id: 'chegada', nome: 'Recepção', categoria: 'Residencial', video: 'a2d394V4_oc',
      foto: foto('fachada-noite', 'Fachada iluminada ao anoitecer'),
      texto: 'Ao chegar em casa, não se preocupe se as luzes estarão apagadas. Com um toque no celular, acenda uma iluminação cênica que traz segurança ou abra o portão desejado.',
      automatizado: ['Controle de acesso', 'Sistema de luz', 'Abertura e fechamento do portão'],
    },
    {
      id: 'reuniao', nome: 'Sala de Reunião', categoria: 'Comercial', video: 'LizDS0poYT0',
      foto: foto('corporativo', 'Sala de reunião com fachada de vidro'),
      texto: 'Mais praticidade e requinte para as suas reuniões. Com um simples comando, a sala fica pronta para uma apresentação.',
      automatizado: ['Acionamento por tablet', 'Cortinas e janelas', 'Tela retrátil', 'Iluminação cênica', 'Ar-condicionado'],
    },
    {
      id: 'escritorio', nome: 'Escritório', categoria: 'Comercial', video: '0MNvP37ZrwQ',
      foto: foto('escritorio', 'Corredor de escritório com divisórias de vidro'),
      texto: 'Ganhe tempo para suas atividades controlando o escritório de forma prática, sem se levantar da cadeira.',
      automatizado: ['Cortinas e janelas', 'Controle de áudio e vídeo'],
    },
    {
      id: 'externa', nome: 'Área Externa', categoria: 'Residencial', video: 'EsZuw3Yc_kU',
      foto: foto('hero-dia', 'Casa vista do jardim durante o dia'),
      texto: 'Com chuva ou sol, a automação mantém suas janelas fechadas quando chove e cuida do seu jardim.',
      automatizado: ['Luz cênica', 'Irrigação automatizada', 'Sensor de chuva'],
    },
  ],
}

/* ---------- 10. SERVIÇO ---------------------------------------------------
   Fonte: página inicial do site da HL.                                    */
export const servico = {
  titulo: 'Transforme o seu ambiente em uma casa inteligente com a tecnologia HL.',
  itens: [
    { nome: 'Serviço rápido e eficiente', texto: 'Fornecemos um serviço de ponta a ponta.' },
    { nome: 'O ambiente em suas mãos', texto: 'Controle total de seus equipamentos.' },
    { nome: 'Integração inteligente', texto: 'Integração direta com o ambiente AWS.' },
    { nome: 'Instalação multiambientes', texto: 'Também é possível separar seus ambientes para máximo conforto.' },
  ],
}

/* ---------- 11. FORMULÁRIO ------------------------------------------------ */
export const formulario = {
  titulo: 'Conte o que você quer automatizar.',
  texto: 'A mensagem abre pronta no seu WhatsApp, e você só confirma o envio.',
  tiposImovel: ['Casa', 'Apartamento', 'Escritório'],
  interesses: ['Iluminação', 'Climatização', 'Cortinas e persianas', 'Áudio e vídeo', 'Segurança', 'Irrigação'],
  botao: 'Enviar pelo WhatsApp',
}

/* ---------- 12. COOKIES E POLÍTICAS (LGPD) ---------------------------------
   Textos-base: peça a revisão do jurídico antes de publicar.                 */
export const cookies = {
  texto: 'Guardamos no seu navegador apenas o necessário para o site funcionar. Com a sua permissão, poderemos medir visitas para melhorá-lo.',
  aceitar: 'Aceitar',
  recusar: 'Só o essencial',
}

export const politicas = {
  privacidade: {
    titulo: 'Política de Privacidade',
    secoes: [
      ['Quais dados tratamos', 'Nome, WhatsApp, cidade, tipo de imóvel e interesses, informados por você no formulário de contato.'],
      ['Para que usamos', 'Para responder ao seu pedido, preparar uma proposta e agendar a consultoria. Não vendemos seus dados.'],
      ['Como o envio funciona', 'O formulário não grava dados em servidor. Ele monta uma mensagem que você envia pelo WhatsApp, serviço sujeito às políticas próprias da Meta.'],
      ['Por quanto tempo guardamos', 'As conversas são mantidas enquanto durar o atendimento ou pelo prazo exigido em lei.'],
      ['Seus direitos', 'Conforme a Lei 13.709/2018 (LGPD), você pode pedir acesso, correção, portabilidade ou exclusão dos seus dados pelos nossos canais de contato.'],
    ],
  },
  cookies: {
    titulo: 'Política de Cookies',
    secoes: [
      ['O que guardamos', 'A sua escolha sobre cookies, salva no armazenamento local do navegador para que o aviso não se repita.'],
      ['Vídeos', 'Os vídeos são do YouTube e só carregam quando você clica para assistir. A partir daí, valem as políticas do Google.'],
      ['Medição de visitas', 'Hoje o site não usa ferramentas de medição nem de publicidade. Se isso mudar, elas só serão ativadas com o seu consentimento.'],
      ['Como mudar de ideia', 'Use o link "Rever cookies" no rodapé para alterar a sua escolha a qualquer momento.'],
    ],
  },
}
