// ✏️ Edite aqui suas informações — todo o site lê deste arquivo.

export const profile = {
  name: 'Gabriel',
  role: 'Desenvolvedor Front-end',
  tagline: 'Construo interfaces que unem usabilidade, organização e código de qualidade.',
  about:
    'Sou estudante de Sistemas de Informação e atuo como Assistente de Programação na ALX Tecnologia, responsável pelo desenvolvimento front-end dos sistemas e aplicações da empresa. Crio e evoluo interfaces, implemento funcionalidades e desenvolvo experiências digitais — sempre buscando unir usabilidade, organização e qualidade de código.',
}

// Troque os "#" pelos seus links reais
export const links = {
  github: 'https://github.com/gabfiorio',
  linkedin: 'https://www.linkedin.com/in/gabrielfiorio',
}

export const stacks = [
  {
    title: 'Desenvolvimento Full Stack',
    kicker: '01',
    desc: 'Do layout à API — interfaces modernas e servidores rápidos.',
    icons: ['html', 'css', 'js', 'ts', 'react', 'vite', 'nodejs', 'express'],
  },
  {
    title: 'Banco de dados & Engenharia de dados',
    kicker: '02',
    desc: 'Modelagem, consultas e o caminho dos dados até virar informação.',
    icons: ['python', 'postgres', 'mysql'],
  },
  {
    title: 'Ferramentas & Ambiente',
    kicker: '03',
    desc: 'Versionamento, containers e um terminal sempre aberto.',
    icons: ['git', 'github', 'vscode', 'docker', 'linux'],
  },
]

export const journey = [
  {
    when: 'Em andamento',
    title: 'Sistemas de Informação',
    place: 'Graduação',
    text: 'Base sólida em lógica, engenharia de software, banco de dados e arquitetura de sistemas.',
  },
  {
    when: 'Atual',
    title: 'Assistente de Programação',
    place: 'ALX Tecnologia · Front-end',
    text: 'Desenvolvimento e evolução das interfaces dos sistemas e aplicações da ALX Tecnologia, implementando funcionalidades de ponta a ponta no front.',
  },
  {
    when: 'Próximo capítulo',
    title: 'Full Stack & Dados',
    place: 'Em evolução',
    text: 'Aprofundando back-end com Node e Express, bancos relacionais, engenharia de dados com Python e Django.',
  },
]

// Seus projetos — a imagem fica em /public. Troque "link" pela URL do projeto (ou deixe '#').
export const projects = [
  {
    title: 'CRM ALX',
    type: 'ALX Tecnologia · Trabalho',
    year: '2026',
    text: 'Sistema de gestão da ALX Tecnologia, com módulos comercial, financeiro, estoque, operações (projetos, obras, agenda, veículos e manutenção), pessoas e automações. Atuo no front-end, criando e evoluindo as interfaces e funcionalidades.',
    tags: ['Front-end', 'Sistema de gestão', 'Dashboard'],
    image: '/crm-alx.png',
    link: '#',
  },
  {
    title: 'Bookfly',
    type: 'Pessoal · Rede social de leitura',
    year: '2026',
    text: 'Rede social para leitores: feed de publicações sobre o que se está lendo, marcação de livros e avaliações, sugestões de leitores para seguir, desafio anual de leitura, livros em alta e modo escuro.',
    tags: ['Full Stack', 'Rede social', 'UI/UX'],
    image: '/bookfly.png',
    link: 'https://github.com/gabfiorio/Bookfly',
  },
  {
    title: 'VigiMar',
    type: 'Pessoal · Utilidade pública',
    year: '2026',
    text: 'Plataforma para consultar a qualidade da água nas praias do Espírito Santo: reúne os dados de balneabilidade de fontes oficiais e mostra, de forma clara, se cada ponto está próprio ou impróprio antes de você entrar no mar.',
    tags: ['Front-end', 'Dados abertos', 'Balneabilidade'],
    image: '/vigimar.jpg',
    link: 'https://github.com/gabfiorio/VigMar',
  },
]

// Outros repositórios do GitHub (aparecem em lista abaixo dos projetos)
export const githubRepos = [
  { name: 'AdventureWorks Data Warehouse', repo: 'adventureworks-data-warehouse', lang: 'Python', text: 'Data warehouse construído a partir da base AdventureWorks.' },
  { name: 'OLAP', repo: 'OLAP---trabalho', lang: 'Python', text: 'Trabalho acadêmico de análise de dados com cubos OLAP.' },
  { name: 'FoodMap', repo: 'FoodMap---Flutter', lang: 'Dart · Flutter', text: 'Aplicativo mobile desenvolvido em Flutter.' },
  { name: 'StockTrack', repo: 'StockTrack', lang: 'JavaScript', text: 'Aplicação web para acompanhamento de estoque.' },
  { name: 'MusicRate', repo: 'MusicRate', lang: 'HTML · CSS', text: 'Site para avaliar músicas, feito como atividade de front-end.' },
  { name: 'Fiorio Expresso', repo: 'Fiorio-Expresso---trabalho', lang: 'HTML', text: 'Site desenvolvido como trabalho da faculdade.' },
  { name: 'Portal Meio Ambiente', repo: '-portal-meio-ambiente', lang: 'HTML', text: 'Portal informativo sobre meio ambiente.' },
  { name: 'Exercícios em Java', repo: 'estado', lang: 'Java', text: 'Estudos de lógica e orientação a objetos em Java.' },
]
