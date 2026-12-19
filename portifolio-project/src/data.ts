export const contato = {
  email: 'vryan8294@gmail.com',
  github: 'https://github.com/RyanVictorDev',
  linkedin: 'https://www.linkedin.com/in/ryan-victor-dev',
  curriculo: '/Currículo-Ryan_Victor.pdf',
}

export interface Destaque {
  id: string
  nome: string
  resumo: string
  feitos: string[]
  stack: string[]
  imagem: string
  alt: string
  codigo: string
  cor: string
}

export const destaques: Destaque[] = [
  {
    id: 'marcaink',
    nome: 'MarcaInk',
    resumo: 'SaaS de agendamento para estúdios de tatuagem. O cliente marca pelo link do estúdio e o tatuador cuida da agenda num painel só.',
    feitos: [
      'Link público de agendamento, painel do estúdio e assinatura mensal com Pix e cartão pela AbacatePay.',
      'API em Rails 8 com testes de request, limite de tentativas por IP e sessões que caem quando a senha muda.',
      'CI que roda testes, RuboCop, Brakeman e o build do front a cada push.',
    ],
    stack: ['Ruby on Rails', 'PostgreSQL', 'Next.js', 'React', 'Tailwind CSS', 'Docker'],
    imagem: '/projetos/marcaink_home.webp',
    alt: 'Página inicial do MarcaInk com o painel do dia mostrando seis sessões marcadas',
    codigo: 'https://github.com/RyanVictorDev/MarcaInk',
    cor: '#f5a524',
  },
  {
    id: 'mare',
    nome: 'Maré',
    resumo: 'Um jogo de mergulho em 3D que roda direto no navegador, sem instalar nada. Sem pressa e sem perigo: é para explorar o fundo do mar.',
    feitos: [
      'Renderizador próprio em WebGL2, sem engine: neblina de água, cáusticas, raios de luz e animação no shader.',
      'Três níveis de qualidade para rodar liso até em placa de vídeo modesta.',
      'Teclado, mouse e controles de toque, com sonar de pérolas, lanterna e diário de mergulho.',
    ],
    stack: ['JavaScript', 'WebGL2', 'GLSL', 'Web Audio'],
    imagem: '/projetos/mare_menu.webp',
    alt: 'Tela inicial do jogo Maré: recife de coral em 3D com o título sobre a água',
    codigo: 'https://github.com/RyanVictorDev/Mare',
    cor: '#3fb6c9',
  },
  {
    id: 'salao',
    nome: 'O Salão',
    resumo: 'Transforma a TV da barbearia em vitrine. A playlist do YouTube fica sempre passando e os produtos da casa revezam em volta dela.',
    feitos: [
      'Tela que respira em dois tempos: a sala, com o vídeo grande, e a vitrine, quando um produto assume a cena.',
      'Cadastro de produtos com foto, nome e ordem de exibição, salvo no próprio navegador da TV.',
      'Pensada para ser lida de longe e rodar o dia todo sem ninguém encostar.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'YouTube Player'],
    imagem: '/projetos/salao_console.webp',
    alt: 'Tela de configuração do O Salão com o nome da barbearia Navalha Norte em letras grandes',
    codigo: 'https://github.com/RyanVictorDev/Advertising-system-for-barbershops',
    cor: '#c9a86a',
  },
]

export interface Projeto {
  nome: string
  resumo: string
  stack: string[]
  codigo: string
}

export const outros: Projeto[] = [
  {
    nome: 'Véspera',
    resumo: 'Pós-venda para quem instala e faz manutenção: a oficina abre o dia e vê quem contatar, por quê e quanto isso pode render.',
    stack: ['Rails', 'Next.js', 'RSpec', 'Playwright'],
    codigo: 'https://github.com/RyanVictorDev/Vespera',
  },
  {
    nome: 'Meu Bolso',
    resumo: 'Controle financeiro pessoal com orçamentos, metas e gráficos. Login com access e refresh token e API documentada no Swagger.',
    stack: ['React', 'Spring Boot', 'PostgreSQL', 'Flyway'],
    codigo: 'https://github.com/RyanVictorDev/Meu-Bolso',
  },
  {
    nome: 'Reflexo',
    resumo: 'Jogo arcade para celular: uma esfera troca de faixa com um toque. Três dificuldades, rank, desafios do dia e moedas.',
    stack: ['Flutter', 'Dart'],
    codigo: 'https://github.com/RyanVictorDev/Reflexo-App',
  },
  {
    nome: 'Lojinha Desapegos',
    resumo: 'Loja de roupas seminovas com vitrine, carrinho e pedido fechado pelo WhatsApp, mais um painel para a dona cuidar de tudo.',
    stack: ['React', 'Rails', 'PostgreSQL', 'Docker'],
    codigo: 'https://github.com/RyanVictorDev/Desapego-store',
  },
  {
    nome: 'AI Lead CRM',
    resumo: 'CRM para não perder lead do WhatsApp: pipeline de vendas, follow-ups e sugestões de resposta com IA. Em construção.',
    stack: ['Vue', 'Quasar', 'Spring Boot'],
    codigo: 'https://github.com/RyanVictorDev/AI-Lead-Conversion-SaaS-CRM',
  },
]

export interface Experiencia {
  onde: string
  cargo: string
  quando: string
  feitos: string[]
}

export const experiencias: Experiencia[] = [
  {
    onde: 'WDA Group',
    cargo: 'Desenvolvedor full stack',
    quando: 'ago. 2024 até hoje',
    feitos: [
      'Entrei como estagiário e passei a cuidar do ciclo inteiro: requisitos com o cliente, protótipo no Figma, código e testes.',
      'Front-end com Vue e Quasar, back-end com Java e Spring Boot e apps com Flutter.',
      'Testes unitários e de interface antes de cada entrega.',
    ],
  },
  {
    onde: 'Projetos próprios e freelas',
    cargo: 'Produto do zero',
    quando: 'em paralelo',
    feitos: [
      'Sites e sistemas para negócios locais, da conversa com o dono até o deploy.',
      'SaaS próprios com assinatura recorrente, como o MarcaInk.',
    ],
  },
]

export const stack = [
  { grupo: 'Interface', itens: ['Vue', 'Quasar', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma'] },
  { grupo: 'Back-end', itens: ['Java e Spring Boot', 'Ruby on Rails', 'PostgreSQL', 'Flyway', 'n8n'] },
  { grupo: 'Mobile e jogos', itens: ['Flutter', 'Dart', 'WebGL2'] },
  { grupo: 'Qualidade e entrega', itens: ['Docker', 'GitHub Actions', 'RSpec', 'Playwright', 'Robot Framework'] },
]
