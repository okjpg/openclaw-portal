const CONFIG = {
  portal: {
    title: "OpenClaw",
    subtitle: "Construa Seu AI COO",
  },

  nav: [
    { id: "home",       label: "Home",        icon: "home",      mobileTab: true },
    { id: "materiais",  label: "Materiais",   icon: "folder",    mobileTab: true },
    { id: "chat",       label: "Chat IA",     icon: "message",   mobileTab: true },
    { id: "suporte",    label: "Suporte",     icon: "headset",   mobileTab: true },
    { id: "cases",      label: "Cases",       icon: "users" },
    { id: "imersao",    label: "Imersao",     icon: "sparkle" },
    { id: "calendario", label: "Calendario",  icon: "calendar" },
  ],

  whatsappUrl: "https://chat.whatsapp.com/PLACEHOLDER",

  aulasUrl: "https://lastlink.com/p/PLACEHOLDER",

  defaultPanel: "home",

  feed: [
    {
      date: "17 Mar 2026",
      author: "Bruno Okamoto",
      tag: "lancamento",
      title: "Portal OpenClaw no ar!",
      body: "Lancamos o portal centralizado do curso. Agora voce tem aulas, materiais, prompts e suporte em um so lugar. Explora e me diz o que achou!",
      link: null,
    },
    {
      date: "16 Mar 2026",
      author: "Equipe Pixel",
      tag: "atualizacao",
      title: "Modulo 6 atualizado: novas skills",
      body: "Adicionamos 3 novas skills ao catalogo do Modulo 6: perplexity, video-frames e coding-agent. Os arquivos ja estao no Drive.",
      link: "#materiais",
    },
    {
      date: "14 Mar 2026",
      author: "Bruno Okamoto",
      tag: "aviso",
      title: "Imersao ao vivo em breve",
      body: "Estou planejando a primeira imersao ao vivo do OpenClaw. Vai ser pratica, mao na massa, construindo agentes juntos. Mais detalhes em breve.",
      link: null,
    },
    {
      date: "10 Mar 2026",
      author: "Equipe Pixel",
      tag: "correcao",
      title: "Fix: prompt do Modulo 5",
      body: "Corrigimos o prompt de integracoes que estava com o sessionTarget errado. Baixe a versao atualizada no Drive.",
      link: "#materiais",
    },
  ],

  materiais: {
    tabs: [
      { id: "drive",   label: "Drive",   icon: "folder" },
      { id: "prompts", label: "Prompts", icon: "terminal" },
      { id: "prd",     label: "PRD",     icon: "file" },
      { id: "skills",  label: "Skills",  icon: "code" },
    ],
    drive: [
      { title: "Kit Completo do Curso",     subtitle: "Todos os arquivos em um so lugar",          url: "#", icon: "folder" },
      { title: "Templates de Identidade",   subtitle: "SOUL.md, USER.md, AGENTS.md, IDENTITY.md", url: "#", icon: "file" },
      { title: "Templates de Memoria",      subtitle: "MEMORY.md, HEARTBEAT.md e topic files",    url: "#", icon: "file" },
      { title: "Configs de Exemplo",        subtitle: "Crons, integracao, modelo",                 url: "#", icon: "file" },
    ],
    prompts: [
      { title: "Setup (Modulo 1)",          subtitle: "Prompt de configuracao inicial",    url: "#", icon: "terminal" },
      { title: "Seguranca (Modulo 2)",      subtitle: "Prompt de hardening",               url: "#", icon: "terminal" },
      { title: "Identidade (Modulo 3)",     subtitle: "Onboarding + entrevista do agente", url: "#", icon: "terminal" },
      { title: "Memoria (Modulo 4)",        subtitle: "Prompt de arquitetura de memoria",  url: "#", icon: "terminal" },
      { title: "Integracoes (Modulo 5)",    subtitle: "Prompt de setup de integracoes",    url: "#", icon: "terminal" },
      { title: "Skills (Modulo 6)",         subtitle: "Prompt de instalacao de skills",    url: "#", icon: "terminal" },
      { title: "Proatividade (Modulo 7)",   subtitle: "Proactive mandate",                 url: "#", icon: "terminal" },
      { title: "Multi-Agentes (Modulo 8)",  subtitle: "Prompt de orquestracao",            url: "#", icon: "terminal" },
      { title: "Immune System (Modulo 9)",  subtitle: "Prompt de resiliencia",             url: "#", icon: "terminal" },
    ],
    prd: [
      { title: "VPS Setup (Hostinger)",    subtitle: "Modulo 1 - Infraestrutura", url: "#", icon: "file" },
      { title: "Security Hardening",       subtitle: "Modulo 2 - Seguranca",      url: "#", icon: "file" },
      { title: "Memory Architecture",      subtitle: "Modulo 4 - Memoria",        url: "#", icon: "file" },
      { title: "Integrations Setup",       subtitle: "Modulo 5 - Integracoes",    url: "#", icon: "file" },
      { title: "Multi-Agent Setup",        subtitle: "Modulo 8 - Multi-agentes",  url: "#", icon: "file" },
      { title: "Immune System",            subtitle: "Modulo 9 - Resiliencia",    url: "#", icon: "file" },
    ],
    skills: [
      { category: "Empreendedor", items: [
        { title: "nano-pdf",           subtitle: "Gerar PDFs rapidos",      url: "#" },
        { title: "excalidraw",         subtitle: "Diagramas e wireframes",  url: "#" },
        { title: "perplexity",         subtitle: "Pesquisa avancada com IA",url: "#" },
      ]},
      { category: "Creator", items: [
        { title: "hand-draw-graphics", subtitle: "Graficos estilo caderno", url: "#" },
        { title: "video-frames",       subtitle: "Extrair frames de video", url: "#" },
        { title: "openai-image-gen",   subtitle: "Gerar imagens com IA",   url: "#" },
      ]},
      { category: "Dev", items: [
        { title: "github",             subtitle: "Integracao com GitHub",   url: "#" },
        { title: "coding-agent",       subtitle: "Agente de codigo",       url: "#" },
        { title: "tmux",               subtitle: "Gerenciamento de sessoes",url: "#" },
      ]},
    ],
  },

  suporte: {
    faq: [
      { q: "Como acessar o gateway?",        a: "Conecte via SSH na sua VPS e rode: openclaw status" },
      { q: "Meu agente nao responde",         a: "Verifique: openclaw doctor fix e reinicie o gateway" },
      { q: "Cron nao executa",                a: "Use sessionTarget: isolated + agentTurn (Modulo 5)" },
      { q: "Token overflow",                  a: "Configure compactacao e extraia licoes antes (Modulo 4)" },
    ],
    channels: [
      { title: "Grupo WhatsApp",   subtitle: "Suporte da comunidade",  url: "#", icon: "whatsapp" },
      { title: "Grupo Telegram",   subtitle: "Chat com a Amora",       url: "#", icon: "telegram" },
    ],
  },

  cases: [
    { title: "Em breve",  subtitle: "Cases de alunos serao adicionados aqui conforme o curso avanca", url: "#" },
  ],

  imersao: {
    title: "Imersao OpenClaw",
    subtitle: "Proximos eventos ao vivo para aprofundar na pratica",
    events: [
      { title: "Em breve", date: "A definir", url: "#" },
    ],
  },

  calendario: {
    embedUrl: null,
    dates: [
      { title: "Lancamento do curso",     date: "Marco 2026" },
      { title: "Primeira imersao ao vivo", date: "A definir" },
    ],
  },

  chat: {
    welcomeMessage: "Oi! Sou a Amora, assistente do curso OpenClaw. Como posso ajudar?",
    channels: [
      { title: "Falar com Amora no Telegram", subtitle: "Chat direto com a IA do curso", url: "#", icon: "telegram" },
      { title: "Falar com Amora no WhatsApp",  subtitle: "Suporte via WhatsApp",         url: "#", icon: "whatsapp" },
    ],
  },
};
