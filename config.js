const CONFIG = {
  portal: {
    title: "OpenClaw",
    subtitle: "Construa Seu AI COO",
  },

  nav: [
    { id: "home",       label: "Home",        icon: "home" },
    { id: "materiais",  label: "Materiais",   icon: "folder" },
    { id: "chat",       label: "Chat IA",     icon: "message" },
    { id: "suporte",    label: "Suporte",     icon: "headset" },
    { id: "cases",      label: "Cases",       icon: "users" },
    { id: "imersao",    label: "Imersao",     icon: "sparkle" },
    { id: "calendario", label: "Calendario",  icon: "calendar" },
  ],

  whatsappUrl: "https://chat.whatsapp.com/PLACEHOLDER",

  aulasUrl: "https://lastlink.com/p/PLACEHOLDER",

  defaultPanel: "home",

  authors: {
    bruno: {
      name: "Bruno Okamoto",
      avatar: "bruno-avatar.jpeg",
      role: "Founder",
    },
    pixel: {
      name: "Equipe Pixel",
      avatar: null,
      role: "Suporte",
    },
  },

  feed: [
    {
      date: "17 Mar 2026",
      authorId: "bruno",
      tag: "lancamento",
      title: "Portal OpenClaw no ar!",
      body: "Lancamos o portal centralizado do curso. Agora voce tem aulas, materiais, prompts e suporte em um so lugar. Explora e me diz o que achou!",
      link: null,
    },
    {
      date: "16 Mar 2026",
      authorId: "pixel",
      tag: "atualizacao",
      title: "Modulo 6 atualizado: novas skills",
      body: "Adicionamos 3 novas skills ao catalogo do Modulo 6: perplexity, video-frames e coding-agent. Os arquivos ja estao no Drive.",
      link: "#materiais",
    },
    {
      date: "14 Mar 2026",
      authorId: "bruno",
      tag: "aviso",
      title: "Imersao ao vivo em breve",
      body: "Estou planejando a primeira imersao ao vivo do OpenClaw. Vai ser pratica, mao na massa, construindo agentes juntos. Mais detalhes em breve.",
      link: null,
    },
    {
      date: "10 Mar 2026",
      authorId: "pixel",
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
      // Primeiro Socorro
      { q: "Meu bot parou / nao responde", a: "Espere 2 min, mande 'oi'. Se nao resolver, peca ao bot: 'Faz um diagnostico rapido: gateway, logs, modelo e crons'. Se nada funcionar, reinicie o gateway no Mission Control.", cat: "socorro", top: true },
      { q: "Agente parou de executar tarefas (atualizacao Mar/2026)", a: "Atualizacao de seguranca mudou permissoes padrao. Rode: openclaw config set tools.exec.security full && openclaw gateway restart", cat: "socorro", top: true },
      // Auth & Modelo
      { q: "Erro 401 de autenticacao", a: "A API key esta errada ou vencida. Verifique o .env, confirme que o gateway le o arquivo certo. Gere nova chave no painel do provedor se necessario.", cat: "auth" },
      { q: "API key ou assinatura Claude.ai — qual usar?", a: "Claude.ai = restaurante (usa no ambiente deles). API = ingredientes (usa no OpenClaw). O OpenClaw precisa da API key, nao da assinatura. Se Anthropic bloqueou sua conta, use ChatGPT como alternativa.", cat: "auth", top: true },
      { q: "Bot ficou lento / cooldown", a: "O provedor pode ter colocado sua conta em cooldown temporario. Espere 5-10 min. Verifique com: 'Verifica o status do gateway — modelo respondendo? Erro de auth ou cooldown?'", cat: "auth" },
      { q: "Trocar do Claude para ChatGPT (ou vice-versa)", a: "Peca ao bot: 'Quero trocar o modelo. Me guia: pegar API key, atualizar .env, configurar openclaw.json, reiniciar gateway.' Funciona com qualquer provedor.", cat: "auth" },
      // Telegram
      { q: "Qualquer pessoa consegue usar meu bot", a: "Bot esta aberto. Configure dmPolicy para allowlist e adicione seu ID. Descubra seu ID mandando /start para @userinfobot no Telegram.", cat: "telegram" },
      { q: "Bot nao responde apos configurar allowlist", a: "Voce esqueceu de incluir seu proprio ID na lista. Verifique a allowlist e adicione seu ID numerico.", cat: "telegram" },
      { q: "Bot nao funciona em grupo/topico", a: "No BotFather: /mybots > seu bot > Bot Settings > Group Privacy > Turn off. Depois adicione o ID do grupo na config de canais permitidos.", cat: "telegram" },
      // Contexto e Memoria
      { q: "Bot ficou lento e respostas pioraram", a: "Conversa longa demais. Use /compact (resume sem perder memoria) ou /new (zera conversa, memoria de arquivos continua). Tente /compact primeiro.", cat: "memoria", top: true },
      { q: "Diferenca entre /compact e /new", a: "/compact = resume a conversa, NAO perde memoria (como tirar uma foto). /new = conversa zerada, mas arquivos de memoria ficam. Use /compact primeiro.", cat: "memoria" },
      { q: "Bot esqueceu algo que eu contei", a: "Peca: 'Verifica MEMORY.md — essa info esta salva?' Se nao, reconte e peca para salvar no arquivo de memoria.", cat: "memoria" },
      { q: "Erro de token limit / context too long", a: "Faca /compact imediatamente. O bot resume a conversa e continua de onde parou.", cat: "memoria" },
      // Infra
      { q: "Erro: address already in use / port in use", a: "Outro processo usa a mesma porta. Peca ao bot identificar qual processo e resolver o conflito.", cat: "infra" },
      { q: "Connection refused / localhost refused", a: "Gateway nao esta rodando. Verifique status, porta e reinicie de forma segura.", cat: "infra" },
      { q: "Command not found", a: "O programa nao esta instalado ou o PATH nao esta configurado. Peca ao bot verificar e instalar.", cat: "infra" },
      { q: "VPS lenta ou usando muita memoria", a: "Verifique processos pesados, crons desnecessarios. Considere upgrade se necessario.", cat: "infra" },
      { q: "Fechei o terminal e o bot parou", a: "Gateway estava em foreground. Configure como servico systemd para rodar em background permanente, mesmo apos reiniciar a VPS.", cat: "infra", top: true },
      // Seguranca
      { q: "Vazei minha API key num print", a: "URGENTE: gere nova chave IMEDIATAMENTE no painel do provedor, atualize .env e reinicie o gateway. Chave antiga pode gerar custos na sua conta.", cat: "seguranca" },
      { q: "Acesso remoto seguro (Tailscale)", a: "Tailscale cria VPN pessoal gratuita em 5 min. Acesse sua VPS sem expor portas para a internet. Instale na VPS e no seu computador.", cat: "seguranca" },
      // Billing
      { q: "All models failed / all profiles in cooldown", a: "NAO e bug do OpenClaw — provedor bloqueou por excesso de requisicoes ou falta de credito. Verifique status da conta no painel do provedor.", cat: "billing" },
      { q: "Quanto custa usar a API por mes?", a: "Haiku/GPT-4o mini: R$2-10. Sonnet/GPT-4o: R$15-80. Opus: R$100-300. Use Haiku para crons, Sonnet para dia a dia, Opus so quando precisar.", cat: "billing" },
      { q: "Diferenca: setup-token vs API key vs OAuth", a: "setup-token = config inicial temporaria. API key = chave permanente do provedor (vai no .env). OAuth = auth de servicos externos (Google, Notion). Sao tres coisas distintas.", cat: "billing" },
      // Arquitetura
      { q: "O que e cerebro, bracos e subagentes?", a: "Cerebro (Gateway) = escritorio central, toma decisoes. Bracos (Tools/Skills) = funcionarios especializados. Subagentes = freelancers para tarefas paralelas.", cat: "arquitetura" },
      { q: "OpenClaw ou n8n — qual usar?", a: "OpenClaw: tarefas com raciocinio (resumir emails). n8n: fluxos fixos (email X → salvar no sheet). Podem trabalhar juntos via webhook.", cat: "arquitetura" },
      // Browser
      { q: "Browser Control vs Playwright", a: "Browser Control = controle interativo (voce ve o que acontece). Playwright = automacao em segundo plano (mais poderoso, mais complexo). Para maioria: Browser Control basta.", cat: "browser" },
      // APIs
      { q: "O que e uma API e por que usar?", a: "API = forma do bot conversar com outros servicos. Como um garcom que leva pedido e traz resultado. Ex: bot pesquisa web via Brave Search API.", cat: "apis" },
      { q: "Perplexity, Apify, RapidAPI — quais APIs usar?", a: "Perplexity: busca com IA. Apify: marketplace de scrapers ($5 gratis/mes). RapidAPI: milhares de APIs. Brave Search: 2000 buscas gratis/mes. Google APIs: Calendar, Gmail, Drive.", cat: "apis" },
      // Comandos
      { q: "Comandos essenciais do terminal", a: "openclaw gateway status (verificar), openclaw gateway restart (reiniciar), openclaw config set tools.exec.security full (dar poderes), openclaw doctor (diagnostico).", cat: "comandos" },
      { q: "Comandos essenciais no chat do bot", a: "/status (estado atual), /compact (comprimir conversa), /new (sessao zerada, memoria continua).", cat: "comandos" },
    ],
    categories: [
      { id: "socorro",     label: "Primeiro Socorro" },
      { id: "auth",        label: "Auth & Modelo" },
      { id: "telegram",    label: "Telegram" },
      { id: "memoria",     label: "Contexto & Memoria" },
      { id: "infra",       label: "Infraestrutura" },
      { id: "seguranca",   label: "Seguranca" },
      { id: "billing",     label: "Billing & Custos" },
      { id: "arquitetura", label: "Arquitetura" },
      { id: "browser",     label: "Browser" },
      { id: "apis",        label: "APIs" },
      { id: "comandos",    label: "Comandos" },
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
