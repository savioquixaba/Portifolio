export const CONTACT_INFO = {
  name: "Sávio Quixaba",
  role: "Engenheiro de Software Full-Stack",
  availability: "Disponível para projetos freelancer",
  email: "savioquixabaone@gmail.com",
  github: "https://github.com/savioquixaba",
  linkedin: "https://www.linkedin.com/in/savioquixaba/",
  whatsapp:
    "https://wa.me/5583999205677?text=Ol%C3%A1%20S%C3%A1vio%2C%20vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
};

export const HERO_SNAPSHOT = {
  fileLabel: "savio-quixaba.config.ts",
  status: "Pronto para novos contratos",
  stack: ["Java 21 · Spring Boot", "TypeScript · Next.js · React", "PostgreSQL · Docker"],
  deliverables: [
    "Sistemas web sob medida",
    "APIs RESTful com OpenAPI 3.1",
    "Automações & integrações",
  ],
};

export const AUTHORITY_METRICS = [
  {
    value: "+30",
    label: "projetos no GitHub",
    detail: "Repositórios públicos entre APIs, automações e web apps.",
  },
  {
    value: "4+ anos",
    label: "em Operação de TI & Suporte",
    detail: "Vivência real com usuários, incidentes e sistemas em produção.",
  },
  {
    value: "Full-Stack",
    label: "Java & TypeScript",
    detail: "Do banco de dados e regra de negócio à interface final.",
  },
  {
    value: "OpenAPI 3.1",
    label: "APIs & Docker",
    detail: "Contratos validados, documentação interativa e deploy previsível.",
  },
];

export const STACK_CATEGORIES = [
  {
    category: "Backend & APIs",
    items: ["Java 17/21", "Spring Boot 3", "Node.js", "OpenFeign", "REST / OpenAPI 3.1", "Zod"],
  },
  {
    category: "Frontend & UI",
    items: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "CSS Modules", "Canvas API"],
  },
  {
    category: "Dados & Infraestrutura",
    items: ["PostgreSQL", "Drizzle ORM", "Spring Data JPA", "Docker & Compose", "Git / GitHub"],
  },
  {
    category: "Engenharia & Qualidade",
    items: ["Arquitetura em Camadas", "Clean Code & SOLID", "Pino Logs", "Swagger / Scalar", "Testes"],
  },
];

export const CASE_STUDIES = [
  {
    id: "infrasoul",
    title: "InfraSoul",
    badge: "Full-Stack · Destaque",
    status: "No Ar · Em Evolução",
    statusTone: "emerald",
    summary:
      "Sistema web completo para controle de infraestrutura e ativos de TI, substituindo planilhas descentralizadas.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Zod / OpenAPI 3.1", "Docker"],
    problem:
      "Falta de rastreabilidade de ativos de TI e histórico de movimentações espalhado em planilhas soltas, sem auditoria confiável.",
    process:
      "Arquitetura full-stack com App Router, validação estrita via Zod gerando documentação OpenAPI 3.1/Scalar, logs estruturados com Pino, geração de QR Code por ativo e exportação em PDF/Excel/CSV via Docker Compose.",
    result:
      "Operação centralizada com trilha de auditoria completa, consultas rápidas por etiqueta e zero dependência de planilhas manuais.",
    image: null,
    placeholderTitle: "InfraSoul · Painel no Ar",
    placeholderHint: "Em evolução contínua antes do lançamento comercial — acesse a versão no ar pelo link abaixo.",
    repo: null,
    demo: "https://infrasoul.savioqx.com.br/",
  },
  {
    id: "consultarapida",
    title: "ConsultaRapida",
    badge: "Java + React · Automação",
    status: "Código Aberto",
    statusTone: "neutral",
    summary:
      "Agregador de consultas a APIs externas com orquestração resiliente e interface orientada a produtividade.",
    stack: ["Java 21", "Spring Boot 3.4", "OpenFeign", "React 19", "TypeScript", "Tailwind CSS"],
    problem:
      "Operadores perdiam tempo cruzando protocolo e CPF manualmente no Postman em múltiplos endpoints para atender um único chamado.",
    process:
      "Backend Java orquestrando chamadas com Basic Auth via OpenFeign, sanitização de erros e tolerância a falha parcial, integrado a uma interface React com cópia rápida por campo.",
    result:
      "Consulta consolidada em 1 clique com respostas padronizadas, eliminando retrabalho operacional e reduzindo o tempo de atendimento.",
    image: "/consultarapida.png",
    repo: "https://github.com/savioquixaba/ConsultaRapida",
    demo: null,
  },
  {
    id: "bibliadiaria",
    title: "Bíblia Diária",
    badge: "Web App · Canvas API",
    status: "No Ar",
    statusTone: "emerald",
    summary:
      "Site editorial com versículo diário, busca por tema e motor de geração de artes para Instagram Stories.",
    stack: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
    problem:
      "Publicar devocionais diários no Instagram exigia edição manual de arte todos os dias em ferramentas externas.",
    process:
      "Aplicação estática ultrarrápida com histórico dos últimos 3 dias, busca por assunto e motor em Canvas API para renderizar e baixar PNGs 1080×1920 direto no navegador.",
    result:
      "Criação instantânea de artes prontas para Stories sem depender de softwares de design ou fluxos manuais.",
    image: "/bibliadiaria.svg",
    repo: null,
    demo: "https://versiculodiario-pi.vercel.app/#versiculo",
  },
  {
    id: "gymsys",
    title: "Gymsys — Sistema de Academia",
    badge: "🚧 Em Construção",
    status: "Em Desenvolvimento",
    statusTone: "amber",
    summary:
      "Sistema completo de gestão para academias, estruturando alunos, instrutores, turmas e contratos recorrentes.",
    stack: ["Java 17", "Spring Boot", "Spring Data JPA", "Swagger/OpenAPI", "PostgreSQL / H2"],
    problem:
      "Academias sofrem com controle fragmentado de alunos, instrutores, horários de turmas e vigência de planos.",
    process:
      "API em arquitetura em camadas (Controller → Service → Repository → DTO/Mapper) modelando alunos, turmas, instrutores e contratos (MENSAL, TRIMESTRAL, ANUAL), com documentação Swagger interativa.",
    result:
      "Núcleo de negócio estruturado, tipado e documentado, em evolução ativa para o módulo completo de gestão.",
    image: null,
    placeholderTitle: "Em Construção · Espaço para prints da interface",
    placeholderHint: "Backend e modelagem em andamento no GitHub; telas do painel serão adicionadas em breve.",
    repo: "https://github.com/savioquixaba/Gymsys-backend",
    demo: null,
  },
];

export const OTHER_GITHUB_PROJECTS = [
  {
    title: "Desafio Itaú Backend",
    tag: "Java · Spring Boot",
    description:
      "API REST para processamento de transações financeiras e cálculo de estatísticas em janela de tempo em memória.",
    repo: "https://github.com/savioquixaba/Desafio-Itau-Backend",
  },
  {
    title: "MovieFlix",
    tag: "API Java",
    description:
      "API RESTful em Java e Spring Boot para catálogo de filmes, gêneros, avaliações e controle de acesso por perfil.",
    repo: "https://github.com/savioquixaba/MovieFlix",
  },
  {
    title: "basket-service",
    tag: "Microsserviço Java",
    description:
      "Microsserviço de carrinho de compras construído em Java para arquitetura distribuída e persistência de sessões.",
    repo: "https://github.com/savioquixaba/basket-service",
  },
];

export const SERVICES = [
  {
    id: "sistemas",
    title: "Sistemas Web & Painéis Sob Medida",
    description:
      "Dashboards operacionais, controles internos, CRMs e ERPs enxutos feitos para substituir planilhas e processos manuais com segurança.",
    highlights: ["Autenticação & permissões", "Relatórios PDF/Excel", "Auditoria de dados"],
    icon: "LayoutDashboard",
  },
  {
    id: "apis",
    title: "APIs RESTful & Integrações de Sistemas",
    description:
      "Backends robustos em Java/Spring Boot ou Node.js/TypeScript para conectar ERPs, gateways, serviços externos e aplicativos.",
    highlights: ["Documentação OpenAPI 3.1", "Validação estrita", "Tolerância a falhas"],
    icon: "Workflow",
  },
  {
    id: "landing",
    title: "Landing Pages & Portfólios de Alta Conversão",
    description:
      "Páginas rápidas, responsivas e orientadas a clareza de proposta de valor para transformar visitantes em contatos qualificados.",
    highlights: ["SEO técnico & performance", "Design editorial sob medida", "Carregamento instantâneo"],
    icon: "Rocket",
  },
  {
    id: "infra",
    title: "Refatoração, Banco de Dados & Docker",
    description:
      "Organização de código legado, modelagem relacional em PostgreSQL e containerização com Docker para deploys previsíveis.",
    highlights: ["Clean Code & SOLID", "Modelagem PostgreSQL", "Docker & Compose"],
    icon: "Database",
  },
];

export const EXPERIENCES = [
  {
    period: "2026 — atual",
    role: "Assistente de TI",
    company: "TradsCorretora",
    description:
      "Atuação em infraestrutura, suporte técnico e sustentação de sistemas e rotinas operacionais de TI na empresa.",
  },
  {
    period: "2025 — 2026",
    role: "Agente de Suporte ao Cliente",
    company: "Vsoft",
    description:
      "Atendimento ao cliente por chat, registro e priorização de solicitações, reporte de incidentes e cooperação com equipes para resolução.",
  },
  {
    period: "2024 — 2025",
    role: "Estagiário de Suporte Técnico",
    company: "Vsoft",
    description:
      "Primeiro nível de atendimento ao cliente por chat, registro e classificação de solicitações, reporte de incidentes.",
  },
  {
    period: "2024",
    role: "Estagiário de Desenvolvimento",
    company: "Vortex Trip",
    description:
      "Componentização de interfaces, refatoração seguindo SOLID e Clean Code, testes e colaboração em equipe.",
  },
  {
    period: "2022 — 2024",
    role: "Suporte Técnico Nível 1",
    company: "Softcom Tecnologia",
    description:
      "Atendimento a clientes via chat, resolução de demandas N1/N2, diagnóstico de problemas e colaboração em melhorias de processos.",
  },
  {
    period: "2021 — 2022",
    role: "Estagiário",
    company: "Softcom Tecnologia",
    description:
      "Suporte telefônico, manutenção de softwares, instalação de sistemas e manipulação de banco de dados.",
  },
];
