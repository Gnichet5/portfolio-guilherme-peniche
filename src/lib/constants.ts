export const profile = {
  name: 'Guilherme Peniche',
  fullName: 'Guilherme Peniche Cordeiro',
  email: 'Guipeniche@hotmail.com',
  github: 'https://github.com/Gnichet5',
  linkedin: 'https://www.linkedin.com/in/guilhermepeniche',
  site: 'https://portfolio-guilherme-peniche.vercel.app',
  article: 'https://doi.org/10.34178/jbth.v9i7.657',
  certification:
    'https://www.credly.com/badges/d1bad89a-1f8d-47b2-b2f5-48e40f72a971/public_url',
}

export const projectGroups = ['cloud', 'devops', 'software', 'ai'] as const
export type ProjectGroup = (typeof projectGroups)[number]

export interface Project {
  id: string
  title: string
  group: ProjectGroup
  kind: 'professional' | 'lab' | 'personal' | 'research' | 'challenge'
  description: string
  tagline?: string
  demo?: { href: string; label: string }
  repositoryLabel?: string
  ci?: { href: string; label: string }
  screenshot?: string
  problem: string
  stack: string[]
  highlights: string[]
  year?: string
  featured?: boolean
  resumeDescription?: string
  githubUrl?: string
  articleUrl?: string
  context: string
  contribution: string
  outcome: string
  flow: string
  competencies: string[]
  visual?: 'janus' | 'fraud' | 'research' | 'finance'
}

export const projects: Project[] = [
  {
    githubUrl: 'https://github.com/Gnichet5/Niche',
    id: 'janus',
    title: 'Janus',
    group: 'ai',
    kind: 'personal',
    visual: 'janus',
    flow: 'Interface Next.js → runtime Python → recuperação de contexto no ChromaDB e integração de ferramentas pela API Gemini.',
    competencies: [
      'Integração de APIs',
      'Recuperação de contexto',
      'Arquitetura modular',
    ],
    description:
      'Um assistente pessoal modular que conecta conversas, memória de longo prazo e ferramentas.',
    problem:
      'Dar continuidade às conversas e recuperar contexto relevante entre diferentes interações com um assistente.',
    stack: ['Next.js', 'Python', 'ChromaDB', 'Gemini API'],
    highlights: [
      'Memória vetorial para recuperação de contexto',
      'Integração de ferramentas via Gemini API',
      'Interface com glassmorphism e runtime em Python',
    ],
    context:
      'Projeto pessoal de IA aplicada com execução local e integração com a API Gemini.',
    contribution:
      'Desenvolvimento da interface em Next.js, do runtime modular em Python e da memória de longo prazo com ChromaDB. Integração de tool calling para conectar o assistente a ferramentas.',
    outcome:
      'Uma aplicação que reúne interface, recuperação de contexto e uso de ferramentas. A integração com Gemini depende de acesso à API; a execução local não significa operação totalmente offline.',
  },
  {
    id: 'deteccao-de-fraudes',
    title: 'Detecção de fraudes',
    group: 'ai',
    kind: 'research',
    year: '2025',
    visual: 'fraud',
    flow: 'Dados de transações → preparação e balanceamento de treino → comparação e ajuste de modelos → API FastAPI → interface React.',
    competencies: [
      'Aprendizado supervisionado',
      'Avaliação de dados desbalanceados',
      'Integração de modelos com APIs',
    ],
    description:
      'Da análise de transações desbalanceadas a uma aplicação web para classificação de fraudes.',
    problem:
      'Identificar a classe minoritária de fraudes e avaliar o equilíbrio entre precisão e recall.',
    stack: ['Python', 'LightGBM', 'Optuna', 'FastAPI', 'React'],
    highlights: [
      'Comparação entre LightGBM, XGBoost e Random Forest',
      'Balanceamento de dados com SMOTE',
      'Pipeline integrado a uma API e interface web',
    ],
    githubUrl: 'https://github.com/Gnichet5/Produto-TCC',
    context:
      'Trabalho de Conclusão de Curso em Ciência da Computação na UNIJORGE.',
    contribution:
      'Construção do pipeline de ciência de dados, comparação de modelos e otimização de hiperparâmetros com Optuna. Integração do modelo à API FastAPI e ao frontend React.',
    outcome:
      'Uma solução de ponta a ponta para explorar a classificação de transações, com foco na avaliação de precisão, recall e F1. O repositório reúne a implementação e o contexto do trabalho.',
  },
  {
    id: 'siintec',
    title: 'Otimização de agentes DRL',
    group: 'ai',
    kind: 'research',
    year: '2025 — 2026',
    visual: 'research',
    flow: 'Ambiente de simulação → treinamento dos agentes → comparação de técnicas de otimização e tempo de treinamento.',
    competencies: [
      'Pesquisa experimental',
      'Aprendizado por reforço',
      'Análise de desempenho',
    ],
    description:
      'Pesquisa sobre escalabilidade e tempo de treinamento em processos industriais estocásticos.',
    problem:
      'Reduzir o custo computacional de treinamento de agentes em ambientes industriais de dinâmica lenta.',
    stack: ['Python', 'TensorFlow', 'Gym', 'Optuna'],
    highlights: [
      'Melhor trabalho na categoria no XI SIINTEC',
      'Estudo de vetorização, paralelismo e hiperparâmetros',
      'Artigo publicado no JBTH em 2026',
    ],
    githubUrl: 'https://github.com/Gnichet5/SIINTEC',
    articleUrl: profile.article,
    context:
      'Pesquisa em coautoria com Eduardo Mansur Ferreira Bittencourt Júnior e Michell Thompson Ferreira Santiago.',
    contribution:
      'Participação na pesquisa e no desenvolvimento do ambiente de experimentação para investigar técnicas de otimização de código aplicadas a agentes de Deep Reinforcement Learning.',
    outcome:
      'Reconhecido como melhor trabalho em Tecnologias Digitais e Computação de Alto Desempenho no XI SIINTEC. Publicado no Journal of Bioengineering, Technologies and Health, volume 9, número 6, páginas 559–564.',
  },
  {
    id: 'compras-programadas',
    title: 'Compras programadas',
    group: 'software',
    kind: 'challenge',
    year: '2026',
    visual: 'finance',
    flow: 'Interfaces Next.js → API .NET 8 → regras de compra e rateio → persistência no MySQL → consulta da carteira.',
    competencies: [
      'Desenvolvimento full stack',
      'Modelagem de regras de negócio',
      'Persistência relacional',
    ],
    description:
      'Regras de investimento, rateio de ativos e acompanhamento de carteira em uma aplicação full stack.',
    problem:
      'Automatizar aportes, compras e distribuição proporcional de ativos, considerando saldos residuais.',
    stack: ['C#', '.NET 8', 'Next.js', 'MySQL', 'Docker'],
    highlights: [
      'Motor de compras e rateio proporcional',
      'Dashboard do investidor e painel administrativo',
      'Cálculo de preço médio e saldo residual',
    ],
    githubUrl: 'https://github.com/Gnichet5/SistemaFinanceiro',
    context:
      'Implementação para o desafio técnico de Compras Programadas da Itaú Corretora.',
    contribution:
      'Desenvolvimento da API em .NET 8 com Entity Framework e MySQL, das regras de compras e distribuição e das interfaces de cliente e administração em Next.js.',
    outcome:
      'Fluxo demonstrável de adesão, configuração de cesta, execução de compras e consulta de carteira. O repositório inclui um roteiro de execução local com dados simulados para avaliação.',
  },
]

export const experiments = [
  {
    title: 'Pipeline de áudio com IA',
    category: 'Automação',
    description:
      'Extração de áudio e separação de vocais e instrumentos com Python, yt-dlp, FFmpeg e Demucs.',
    href: undefined,
  },
  {
    title: 'Física de pneus de F1',
    category: 'Simulação',
    description:
      'Modelagem de curvas de aderência e degradação térmica e mecânica de pneus de automobilismo.',
    href: undefined,
  },
  {
    title: 'SICSAE',
    category: 'IoT',
    description:
      'Monitoramento e controle de vazão com ESP32, React e comunicação via WebSocket.',
    href: 'https://github.com/Gnichet5/SICSAE',
  },
  {
    title: 'Eventos sísmicos',
    category: 'Análise de dados',
    description:
      'Modelagem estatística com distribuição de Poisson e visualização de dados para análise de risco.',
    href: 'https://github.com/Gnichet5/Sistema-para-previsao-de-eventos-sismicos',
  },
  {
    title: 'Gestão de condomínio',
    category: 'Aplicações web',
    description:
      'Projeto colaborativo de gestão de ocorrências com React, Spring Boot, PostgreSQL e WebSocket.',
    href: 'https://github.com/vlKoda/Kodominio-Front',
  },
]

export const skillsData = [
  {
    title: { pt: 'Cloud e automação', en: 'Cloud and automation' },
    skills: [
      'AWS EC2 / VPC',
      'AWS IAM / OIDC / Systems Manager',
      'Terraform / IaC',
      'Kubernetes / Kustomize / DevSecOps',
      'AWS CloudFormation / YAML',
      'GitHub Actions / CI-CD',
      'Python / Selenium',
      'Git / GitHub',
      'Docker',
      'Vercel',
    ],
  },
  {
    title: { pt: 'Sistemas e integração', en: 'Systems and integration' },
    skills: [
      'PHP / Laravel',
      'Vue.js / Inertia.js',
      'React / Next.js',
      'JavaScript / TypeScript',
      'PostgreSQL / MySQL',
      'FastAPI / REST',
      'WebSocket',
      'C# / .NET',
      'Material UI',
    ],
  },
  {
    title: { pt: 'IA e dados', en: 'AI and data' },
    skills: [
      'PyTorch',
      'Scikit-learn',
      'LightGBM / XGBoost',
      'Optuna',
      'ChromaDB',
      'Gemini API',
    ],
  },
]
