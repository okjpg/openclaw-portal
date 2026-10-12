/* === PORTAL MAIN === */

let activePanel = null;

/* --- Init --- */

document.addEventListener('DOMContentLoaded', () => {
  renderSidebar();
  renderMobileHeader();
  renderBottomTabs();
  initSearch();

  // Hash routing
  const initialPanel = location.hash.slice(1) || CONFIG.defaultPanel;
  const validIds = CONFIG.nav.map(n => n.id);
  navigate(validIds.includes(initialPanel) ? initialPanel : CONFIG.defaultPanel);

  window.addEventListener('popstate', () => {
    const panelId = location.hash.slice(1) || CONFIG.defaultPanel;
    if (validIds.includes(panelId) && panelId !== activePanel) {
      activePanel = null; // force re-render
      navigate(panelId);
    }
  });
});

/* --- Sidebar --- */

function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  const logoIcon = document.getElementById('sidebar-logo-icon');
  const title = document.getElementById('sidebar-title');
  const subtitle = document.getElementById('sidebar-subtitle');

  logoIcon.innerHTML = ICONS.sparkle;
  title.textContent = CONFIG.portal.title;
  subtitle.textContent = CONFIG.portal.subtitle;

  // Click logo → volta para painel default
  document.querySelector('.sidebar-logo').style.cursor = 'pointer';
  document.querySelector('.sidebar-logo').addEventListener('click', () => {
    navigate(CONFIG.defaultPanel);
  });

  // WhatsApp link in footer
  const waLink = document.getElementById('sidebar-whatsapp');
  const waIcon = document.getElementById('sidebar-whatsapp-icon');
  waLink.href = CONFIG.whatsappUrl;
  waIcon.innerHTML = ICONS.whatsapp;

  CONFIG.nav.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'sidebar-item';
    btn.dataset.id = item.id;
    btn.innerHTML = `
      <span class="sidebar-item-icon">${ICONS[item.icon] || ''}</span>
      <span class="sidebar-item-label">${item.label}</span>
    `;
    btn.addEventListener('click', () => handleNavClick(item));
    nav.appendChild(btn);
  });
}

/* --- Mobile Header --- */

function renderMobileHeader() {
  const logoIcon = document.getElementById('mobile-logo-icon');
  const title = document.getElementById('mobile-header-title');
  logoIcon.innerHTML = ICONS.sparkle;
  title.textContent = CONFIG.portal.title;

  // Click logo → volta para painel default
  document.querySelector('.mobile-header-logo').style.cursor = 'pointer';
  document.querySelector('.mobile-header-logo').addEventListener('click', () => {
    navigate(CONFIG.defaultPanel);
  });

  // Back button
  const backBtn = document.getElementById('mobile-back-btn');
  backBtn.innerHTML = ICONS.chevronLeft;
  backBtn.addEventListener('click', () => {
    navigate(CONFIG.defaultPanel);
  });
}

/* --- Bottom Tabs (Expandable) --- */

function renderBottomTabs() {
  const tabs = document.getElementById('bottom-tabs');

  CONFIG.nav.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'tab-item';
    btn.dataset.id = item.id;
    btn.innerHTML = `
      <span class="tab-item-icon">${ICONS[item.icon] || ''}</span>
      <span class="tab-item-label">${item.label}</span>
    `;
    btn.addEventListener('click', () => handleNavClick(item));
    tabs.appendChild(btn);
  });
}

/* --- Navigation --- */

function handleNavClick(item) {
  navigate(item.id);
}

function openCrisp() {
  if (window.$crisp) {
    window.$crisp.push(["do", "chat:show"]);
    window.$crisp.push(["do", "chat:open"]);
  }
}

function navigate(panelId) {
  activePanel = panelId;

  // Push hash (replace if same panel)
  const hash = '#' + panelId;
  if (location.hash !== hash) {
    history.pushState(null, '', hash);
  }

  updateActiveStates(panelId);
  renderPanel(panelId);

  // Update mobile header
  const navItem = CONFIG.nav.find(n => n.id === panelId);
  const mobileTitle = document.getElementById('mobile-header-title');
  const backBtn = document.getElementById('mobile-back-btn');
  if (navItem) mobileTitle.textContent = navItem.label;
  backBtn.classList.toggle('visible', panelId !== CONFIG.defaultPanel);

  // Scroll to top
  document.getElementById('content').scrollTop = 0;
}

function updateActiveStates(panelId) {
  // Sidebar
  document.querySelectorAll('.sidebar-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.id === panelId);
  });
  // Bottom tabs (expandable)
  document.querySelectorAll('.tab-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.id === panelId);
  });
}

/* --- Panel Rendering --- */

function renderPanel(panelId) {
  const container = document.getElementById('content-inner');
  container.innerHTML = '';

  const panel = document.createElement('div');
  panel.className = 'panel active';

  switch (panelId) {
    case 'home':       renderHome(panel);       break;
    case 'chat':       renderChat(panel);       break;
    case 'materiais':  renderMateriais(panel);  break;
    case 'suporte':    renderSuporte(panel);    break;
    case 'cases':      renderCases(panel);      break;
    case 'imersao':    renderImersao(panel);    break;
    case 'calendario': renderCalendario(panel); break;
    default:           renderEmpty(panel);      break;
  }

  container.appendChild(panel);
}

/* --- Reactions (localStorage) --- */

function getReactions() {
  try { return JSON.parse(localStorage.getItem('openclaw_reactions') || '{}'); } catch { return {}; }
}

function toggleReaction(postIndex, type) {
  const reactions = getReactions();
  const key = `${postIndex}_${type}`;
  reactions[key] = !reactions[key];
  localStorage.setItem('openclaw_reactions', JSON.stringify(reactions));
  return reactions[key];
}

function hasReaction(postIndex, type) {
  return !!getReactions()[`${postIndex}_${type}`];
}

/* --- Home Panel (feed) --- */

function renderHome(panel) {
  panel.innerHTML = `
    <div class="panel-header">
      <h1 class="panel-title">OpenClaw</h1>
      <p class="panel-subtitle">Construa Seu AI COO — Do zero ao agente em producao</p>
    </div>
  `;

  // Banner de aulas (Lastlink)
  const banner = document.createElement('a');
  banner.className = 'aulas-banner animate d1';
  banner.href = CONFIG.aulasUrl;
  banner.target = '_blank';
  banner.rel = 'noopener noreferrer';
  banner.innerHTML = `
    <div class="aulas-banner-content">
      <div class="aulas-banner-icon">${ICONS.play}</div>
      <div class="aulas-banner-text">
        <strong>Acessar as Aulas</strong>
        <span>12 modulos · Do zero ao agente em producao</span>
      </div>
      <div class="aulas-banner-arrow">${ICONS.chevron}</div>
    </div>
  `;
  panel.appendChild(banner);

  // Feed
  const feedList = document.createElement('div');
  feedList.className = 'feed-list';

  CONFIG.feed.forEach((post, i) => {
    const author = CONFIG.authors[post.authorId] || CONFIG.authors.pixel;
    const avatarHtml = author.avatar
      ? `<img class="feed-avatar" src="${author.avatar}" alt="${author.name}" loading="lazy">`
      : `<div class="feed-avatar feed-avatar-fallback">${author.name.charAt(0)}</div>`;

    const card = document.createElement('div');
    card.className = `feed-card animate d${Math.min(i + 2, 12)}`;

    const liked = hasReaction(i, 'like');

    card.innerHTML = `
      <div class="feed-card-author">
        ${avatarHtml}
        <div class="feed-card-author-info">
          <span class="feed-author-name">${author.name}</span>
          <span class="feed-author-meta">${author.role} · ${post.date}</span>
        </div>
        <span class="feed-tag feed-tag-${post.tag}">${post.tag}</span>
      </div>
      <div class="feed-card-content feed-card-clickable" data-post-index="${i}">
        <div class="feed-title">${post.title}</div>
        <div class="feed-body">${post.body}</div>
        <span class="feed-read-more">Ler mais</span>
      </div>
      <div class="feed-card-actions">
        <button class="feed-action feed-action-like${liked ? ' active' : ''}" data-post="${i}">
          ${ICONS.heart}
          <span>Curtir</span>
        </button>
      </div>
    `;

    // Click content area → open lightbox
    card.querySelector('.feed-card-clickable').addEventListener('click', () => {
      openPost(i);
    });

    // Like button
    const likeBtn = card.querySelector('.feed-action-like');
    likeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = toggleReaction(i, 'like');
      likeBtn.classList.toggle('active', isActive);
    });

    feedList.appendChild(card);
  });

  panel.appendChild(feedList);
}

/* --- Post Lightbox --- */

function openPost(postIndex) {
  const post = CONFIG.feed[postIndex];
  if (!post) return;
  const author = CONFIG.authors[post.authorId] || CONFIG.authors.pixel;
  const avatarHtml = author.avatar
    ? `<img class="feed-avatar" src="${author.avatar}" alt="${author.name}">`
    : `<div class="feed-avatar feed-avatar-fallback">${author.name.charAt(0)}</div>`;

  const liked = hasReaction(postIndex, 'like');

  const lightbox = document.getElementById('post-lightbox');
  lightbox.innerHTML = `
    <button class="post-lightbox-close" id="post-lightbox-close">${ICONS.close}</button>
    <div class="post-lightbox-author">
      ${avatarHtml}
      <div class="feed-card-author-info">
        <span class="feed-author-name">${author.name}</span>
        <span class="feed-author-meta">${author.role} · ${post.date}</span>
      </div>
      <span class="feed-tag feed-tag-${post.tag}">${post.tag}</span>
    </div>
    <div class="post-lightbox-body">
      <div class="feed-title" style="font-size:1.0625rem;margin-bottom:10px">${post.title}</div>
      <div class="feed-body" style="font-size:0.875rem;line-height:1.75">${post.body}</div>
    </div>
    <div class="feed-card-actions">
      <button class="feed-action feed-action-like${liked ? ' active' : ''}" data-post="${postIndex}">
        ${ICONS.heart}
        <span>Curtir</span>
      </button>
    </div>
  `;

  // Like
  const likeBtn = lightbox.querySelector('.feed-action-like');
  likeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = toggleReaction(postIndex, 'like');
    likeBtn.classList.toggle('active', isActive);
    // Sync card in feed behind
    const feedBtn = document.querySelector(`.feed-card .feed-action-like[data-post="${postIndex}"]`);
    if (feedBtn) feedBtn.classList.toggle('active', isActive);
  });

  // Close
  lightbox.querySelector('#post-lightbox-close').addEventListener('click', closePost);

  const overlay = document.getElementById('post-overlay');
  overlay.classList.add('open');
  lightbox.classList.add('open');
  overlay.addEventListener('click', closePost, { once: true });
}

function closePost() {
  const lightbox = document.getElementById('post-lightbox');
  const overlay = document.getElementById('post-overlay');
  lightbox.classList.add('closing');
  overlay.classList.add('closing');
  setTimeout(() => {
    lightbox.classList.remove('open', 'closing');
    overlay.classList.remove('open', 'closing');
    lightbox.innerHTML = '';
  }, 200);
}

/* --- Chat Panel (MVP) --- */

function renderChat(panel) {
  panel.innerHTML = `
    <div class="panel-header">
      <h1 class="panel-title">Chat IA</h1>
      <p class="panel-subtitle">Tire duvidas com a Amora, assistente do curso</p>
    </div>
    <div class="chat-welcome">
      <div class="chat-welcome-icon">${ICONS.message}</div>
      <p class="chat-welcome-text">${CONFIG.chat.welcomeMessage}</p>
    </div>
  `;

  const list = document.createElement('div');
  list.className = 'link-list';

  CONFIG.chat.channels.forEach((ch, i) => {
    list.appendChild(createLinkRow({
      title: ch.title,
      subtitle: ch.subtitle,
      url: ch.url,
      icon: ch.icon,
      delay: i + 1,
    }));
  });

  panel.appendChild(list);
}

/* --- Materiais Panel (tabbed) --- */

let activeMatTab = 'drive';

function renderMateriais(panel) {
  panel.innerHTML = `
    <div class="panel-header">
      <h1 class="panel-title">Materiais</h1>
      <p class="panel-subtitle">Arquivos, prompts, PRDs e skills do curso</p>
    </div>
  `;

  // Tab bar
  const tabBar = document.createElement('div');
  tabBar.className = 'mat-tabs';

  CONFIG.materiais.tabs.forEach(tab => {
    const btn = document.createElement('button');
    btn.className = `mat-tab${tab.id === activeMatTab ? ' active' : ''}`;
    btn.dataset.tab = tab.id;
    btn.innerHTML = `<span class="mat-tab-icon">${ICONS[tab.icon] || ''}</span><span>${tab.label}</span>`;
    btn.addEventListener('click', () => {
      activeMatTab = tab.id;
      renderMatContent(panel);
      tabBar.querySelectorAll('.mat-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab.id));
    });
    tabBar.appendChild(btn);
  });

  panel.appendChild(tabBar);

  // Content container
  const content = document.createElement('div');
  content.id = 'mat-content';
  panel.appendChild(content);

  renderMatContent(panel);
}

function renderMatContent(panel) {
  const container = panel.querySelector('#mat-content') || document.getElementById('mat-content');
  if (!container) return;
  container.innerHTML = '';

  if (activeMatTab === 'skills') {
    CONFIG.materiais.skills.forEach(category => {
      const label = document.createElement('div');
      label.className = 'section-label';
      label.textContent = category.category;
      container.appendChild(label);

      const list = document.createElement('div');
      list.className = 'link-list';
      category.items.forEach((item, i) => {
        list.appendChild(createLinkRow({ title: item.title, subtitle: item.subtitle, url: item.url, icon: 'code', delay: i + 1 }));
      });
      container.appendChild(list);
    });
  } else {
    const items = CONFIG.materiais[activeMatTab] || [];
    const list = document.createElement('div');
    list.className = 'link-list';
    items.forEach((item, i) => {
      list.appendChild(createLinkRow({ title: item.title, subtitle: item.subtitle, url: item.url, icon: item.icon || 'file', delay: i + 1 }));
    });
    container.appendChild(list);
  }
}

/* --- Suporte Panel --- */

function renderSuporte(panel) {
  panel.innerHTML = `
    <div class="panel-header">
      <h1 class="panel-title">Suporte</h1>
      <p class="panel-subtitle">Base de conhecimento · ${CONFIG.suporte.faq.length} respostas</p>
    </div>
  `;

  // Search bar
  const searchWrap = document.createElement('div');
  searchWrap.className = 'suporte-search animate d1';
  searchWrap.innerHTML = `
    <span class="suporte-search-icon">${ICONS.search}</span>
    <input class="suporte-search-input" id="suporte-search" type="text" placeholder="Descreva seu problema..." autocomplete="off">
  `;
  panel.appendChild(searchWrap);

  // Results container (hidden by default)
  const resultsContainer = document.createElement('div');
  resultsContainer.id = 'suporte-results';
  resultsContainer.className = 'faq-list';
  resultsContainer.style.display = 'none';
  panel.appendChild(resultsContainer);

  // Top FAQs
  const topLabel = document.createElement('div');
  topLabel.className = 'section-label animate d2';
  topLabel.id = 'suporte-top-label';
  topLabel.textContent = 'Duvidas mais comuns';
  panel.appendChild(topLabel);

  const topList = document.createElement('div');
  topList.className = 'faq-list';
  topList.id = 'suporte-top-list';

  const topFaqs = CONFIG.suporte.faq.filter(f => f.top);
  topFaqs.forEach((item, i) => {
    topList.appendChild(createFaqItem(item, i + 2));
  });
  panel.appendChild(topList);

  // Category filter
  const catBar = document.createElement('div');
  catBar.className = 'suporte-cats animate d3';
  catBar.id = 'suporte-cats';
  catBar.innerHTML = `<button class="suporte-cat active" data-cat="all">Todas</button>` +
    CONFIG.suporte.categories.map(c => `<button class="suporte-cat" data-cat="${c.id}">${c.label}</button>`).join('');
  panel.appendChild(catBar);

  // Full FAQ list
  const fullList = document.createElement('div');
  fullList.className = 'faq-list';
  fullList.id = 'suporte-full-list';
  CONFIG.suporte.faq.forEach((item, i) => {
    const el = createFaqItem(item, Math.min(i + 4, 12));
    el.dataset.cat = item.cat;
    fullList.appendChild(el);
  });
  panel.appendChild(fullList);

  // Channels
  const chLabel = document.createElement('div');
  chLabel.className = 'section-label';
  chLabel.textContent = 'Canais de ajuda';
  panel.appendChild(chLabel);

  // Chat button (opens Crisp)
  const chatBtn = document.createElement('button');
  chatBtn.className = 'crisp-open-btn';
  chatBtn.innerHTML = `
    <span class="crisp-open-btn-icon">${ICONS.message}</span>
    <span class="crisp-open-btn-text">
      <strong>Falar com o suporte Pixel</strong>
      <small>Chat ao vivo com IA + equipe</small>
    </span>
    ${ICONS.chevron}
  `;
  chatBtn.addEventListener('click', openCrisp);
  panel.appendChild(chatBtn);

  const chList = document.createElement('div');
  chList.className = 'link-list';
  CONFIG.suporte.channels.forEach((ch, i) => {
    chList.appendChild(createLinkRow({ title: ch.title, subtitle: ch.subtitle, url: ch.url, icon: ch.icon, delay: i + 1 }));
  });
  panel.appendChild(chList);

  // Search handler
  const searchInput = panel.querySelector('#suporte-search');
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const results = panel.querySelector('#suporte-results');
    const topLbl = panel.querySelector('#suporte-top-label');
    const topLst = panel.querySelector('#suporte-top-list');
    const cats = panel.querySelector('#suporte-cats');
    const full = panel.querySelector('#suporte-full-list');

    if (!q) {
      results.style.display = 'none';
      topLbl.style.display = '';
      topLst.style.display = '';
      cats.style.display = '';
      full.style.display = '';
      return;
    }

    // Hide default sections, show results
    topLbl.style.display = 'none';
    topLst.style.display = 'none';
    cats.style.display = 'none';
    full.style.display = 'none';
    results.style.display = '';

    const expanded = expandQuery(q);
    const matches = CONFIG.suporte.faq.filter(item => {
      const haystack = `${item.q} ${item.a}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      for (const term of expanded) {
        if (haystack.includes(term)) return true;
      }
      return false;
    });

    results.innerHTML = '';
    if (matches.length === 0) {
      results.innerHTML = '<div class="search-empty">Nenhum resultado. Tente outros termos ou fale com o suporte.</div>';
    } else {
      matches.forEach((item, i) => results.appendChild(createFaqItem(item, i + 1)));
    }
  });

  // Category filter handler
  catBar.querySelectorAll('.suporte-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      catBar.querySelectorAll('.suporte-cat').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      fullList.querySelectorAll('.faq-item').forEach(el => {
        el.style.display = (cat === 'all' || el.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
}

function createFaqItem(item, delay) {
  const div = document.createElement('div');
  div.className = `faq-item animate d${Math.min(delay, 12)}`;
  const catLabel = CONFIG.suporte.categories.find(c => c.id === item.cat);
  div.innerHTML = `
    <div class="faq-item-header">
      <div class="faq-question">${item.q}</div>
      ${catLabel ? `<span class="faq-cat">${catLabel.label}</span>` : ''}
    </div>
    <div class="faq-answer">${item.a}</div>
  `;
  div.addEventListener('click', () => div.classList.toggle('open'));
  return div;
}

/* --- Cases Panel --- */

function renderCases(panel) {
  panel.innerHTML = `
    <div class="panel-header">
      <h1 class="panel-title">Cases</h1>
      <p class="panel-subtitle">Historias de alunos que construiram seus agentes</p>
    </div>
  `;

  if (CONFIG.cases.length === 1 && CONFIG.cases[0].title === 'Em breve') {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = CONFIG.cases[0].subtitle;
    panel.appendChild(empty);
  } else {
    const list = document.createElement('div');
    list.className = 'link-list';
    CONFIG.cases.forEach((c, i) => {
      list.appendChild(createLinkRow({
        title: c.title,
        subtitle: c.subtitle,
        url: c.url,
        icon: 'users',
        delay: i + 1,
      }));
    });
    panel.appendChild(list);
  }
}

/* --- Imersao Panel --- */

function renderImersao(panel) {
  panel.innerHTML = `
    <div class="panel-header">
      <h1 class="panel-title">${CONFIG.imersao.title}</h1>
      <p class="panel-subtitle">${CONFIG.imersao.subtitle}</p>
    </div>
  `;

  const list = document.createElement('div');
  list.className = 'events-list';

  CONFIG.imersao.events.forEach(event => {
    const div = document.createElement('div');
    div.className = 'event-card';
    div.innerHTML = `
      <span class="event-date">${event.date}</span>
      <span class="event-title">${event.title}</span>
    `;
    list.appendChild(div);
  });

  panel.appendChild(list);
}

/* --- Calendario Panel --- */

function renderCalendario(panel) {
  panel.innerHTML = `
    <div class="panel-header">
      <h1 class="panel-title">Calendario</h1>
      <p class="panel-subtitle">Datas importantes do curso</p>
    </div>
  `;

  if (CONFIG.calendario.embedUrl) {
    const iframe = document.createElement('iframe');
    iframe.src = CONFIG.calendario.embedUrl;
    iframe.style.cssText = 'width:100%;height:500px;border:none;border-radius:var(--radius);';
    panel.appendChild(iframe);
  } else {
    const list = document.createElement('div');
    list.className = 'events-list';

    CONFIG.calendario.dates.forEach(d => {
      const div = document.createElement('div');
      div.className = 'event-card';
      div.innerHTML = `
        <span class="event-date">${d.date}</span>
        <span class="event-title">${d.title}</span>
      `;
      list.appendChild(div);
    });

    panel.appendChild(list);
  }
}

/* --- Empty Panel --- */

function renderEmpty(panel) {
  panel.innerHTML = `<div class="empty-state">Selecione um item do menu</div>`;
}

/* --- Shared Components --- */

function createLinkRow(opts) {
  const { title, subtitle, url, icon, delay } = opts;
  const a = document.createElement('a');
  a.className = `link-row animate d${Math.min(delay || 1, 12)}`;
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.innerHTML = `
    <div class="link-icon">${ICONS[icon] || ICONS.file}</div>
    <div class="link-content">
      <span class="link-title">${title}</span>
      ${subtitle ? `<span class="link-subtitle">${subtitle}</span>` : ''}
    </div>
    <div class="link-arrow">${ICONS.chevron}</div>
  `;
  return a;
}

/* === SEMANTIC SEARCH === */

const SEMANTIC_MAP = {
  // Sinônimos e termos relacionados em PT-BR para SaaS/curso
  'agente': ['agent', 'ai', 'ia', 'coo', 'assistente', 'bot', 'automacao'],
  'setup': ['instalacao', 'configuracao', 'config', 'instalar', 'configurar', 'inicio', 'comecar'],
  'memoria': ['memory', 'contexto', 'lembrar', 'historico', 'compactacao', 'token'],
  'seguranca': ['security', 'protecao', 'blindar', 'hardening', 'senha', 'ssh'],
  'identidade': ['personalidade', 'soul', 'persona', 'tom', 'voz', 'onboarding'],
  'integracao': ['integracoes', 'cron', 'webhook', 'api', 'conectar', 'mcp'],
  'skill': ['skills', 'superpoder', 'comando', 'habilidade', 'plugin'],
  'proatividade': ['heartbeat', 'automacao', 'automatico', 'cron', 'agenda'],
  'multi': ['multiagente', 'multi-agente', 'agentes', 'orquestracao', 'time', 'equipe'],
  'immune': ['resiliencia', 'erro', 'falha', 'recuperacao', 'doctor', 'fix'],
  'prompt': ['prompts', 'template', 'modelo', 'instrucao', 'comando'],
  'material': ['materiais', 'arquivo', 'drive', 'download', 'prd', 'documento'],
  'aula': ['aulas', 'modulo', 'curso', 'video', 'conteudo', 'aprender'],
  'suporte': ['ajuda', 'help', 'problema', 'erro', 'bug', 'nao funciona', 'quebrou'],
  'token': ['overflow', 'limite', 'contexto', 'compactacao', 'custo'],
  'gateway': ['servidor', 'vps', 'ssh', 'hospedagem', 'deploy', 'hostinger'],
  'imersao': ['ao vivo', 'live', 'evento', 'workshop', 'pratica'],
};

function buildSearchIndex() {
  const items = [];

  // Feed posts
  CONFIG.feed.forEach(post => {
    const author = CONFIG.authors[post.authorId];
    items.push({
      type: 'feed',
      title: post.title,
      text: `${post.title} ${post.body}`,
      section: 'home',
      icon: 'home',
    });
  });

  // FAQ
  CONFIG.suporte.faq.forEach(faq => {
    items.push({
      type: 'faq',
      title: faq.q,
      text: `${faq.q} ${faq.a}`,
      subtitle: faq.a,
      section: 'suporte',
      icon: 'headset',
    });
  });

  // Materiais - Drive
  CONFIG.materiais.drive.forEach(item => {
    items.push({
      type: 'material',
      title: item.title,
      text: `${item.title} ${item.subtitle}`,
      subtitle: item.subtitle,
      section: 'materiais',
      icon: 'folder',
    });
  });

  // Materiais - Prompts
  CONFIG.materiais.prompts.forEach(item => {
    items.push({
      type: 'prompt',
      title: item.title,
      text: `${item.title} ${item.subtitle}`,
      subtitle: item.subtitle,
      section: 'materiais',
      icon: 'terminal',
    });
  });

  // Materiais - PRD
  CONFIG.materiais.prd.forEach(item => {
    items.push({
      type: 'prd',
      title: item.title,
      text: `${item.title} ${item.subtitle}`,
      subtitle: item.subtitle,
      section: 'materiais',
      icon: 'file',
    });
  });

  // Materiais - Skills
  CONFIG.materiais.skills.forEach(cat => {
    cat.items.forEach(item => {
      items.push({
        type: 'skill',
        title: item.title,
        text: `${item.title} ${item.subtitle} ${cat.category}`,
        subtitle: `${cat.category} · ${item.subtitle}`,
        section: 'materiais',
        icon: 'code',
      });
    });
  });

  // Nav sections
  CONFIG.nav.forEach(item => {
    items.push({
      type: 'nav',
      title: item.label,
      text: item.label,
      section: item.id,
      icon: item.icon,
    });
  });

  return items;
}

function expandQuery(query) {
  const lower = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const terms = new Set(lower.split(/\s+/).filter(Boolean));

  // Add semantic expansions
  for (const term of [...terms]) {
    for (const [key, synonyms] of Object.entries(SEMANTIC_MAP)) {
      const allTerms = [key, ...synonyms];
      if (allTerms.some(s => s.includes(term) || term.includes(s))) {
        allTerms.forEach(s => terms.add(s));
      }
    }
  }

  return terms;
}

function searchItems(query, index) {
  if (!query.trim()) return [];
  const expanded = expandQuery(query);

  return index
    .map(item => {
      const haystack = item.text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      let score = 0;
      for (const term of expanded) {
        if (haystack.includes(term)) score++;
      }
      return { ...item, score };
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

function getRelatedTags(query) {
  const expanded = expandQuery(query);
  const tags = new Set();
  const lower = query.toLowerCase();

  for (const term of expanded) {
    if (term !== lower && term.length > 2) tags.add(term);
  }

  return [...tags].slice(0, 6);
}

/* --- Search UI --- */

let searchIndex = null;

function initSearch() {
  searchIndex = buildSearchIndex();

  const overlay = document.getElementById('search-overlay');
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('search-input');
  const inputIcon = document.getElementById('search-input-icon');
  const sidebarBtn = document.getElementById('sidebar-search');
  const sidebarIcon = document.getElementById('sidebar-search-icon');
  const mobileBtn = document.getElementById('search-trigger-mobile');

  inputIcon.innerHTML = ICONS.search;
  sidebarIcon.innerHTML = ICONS.search;
  mobileBtn.innerHTML = ICONS.search;

  sidebarBtn.addEventListener('click', openSearch);
  mobileBtn.addEventListener('click', openSearch);
  overlay.addEventListener('click', closeSearch);

  input.addEventListener('input', () => {
    const q = input.value;
    renderSearchResults(q);
    renderSearchTags(q);
  });

  // Cmd+K / Ctrl+K
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      modal.classList.contains('open') ? closeSearch() : openSearch();
    }
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeSearch();
    }
  });
}

function openSearch() {
  document.getElementById('search-modal').classList.add('open');
  document.getElementById('search-overlay').classList.add('open');
  const input = document.getElementById('search-input');
  input.value = '';
  input.focus();
  renderSearchResults('');
  renderSearchTags('');
}

function closeSearch() {
  document.getElementById('search-modal').classList.remove('open');
  document.getElementById('search-overlay').classList.remove('open');
}

function renderSearchResults(query) {
  const container = document.getElementById('search-results');
  if (!query.trim()) {
    container.innerHTML = '<div class="search-empty">Digite para buscar em todo o portal</div>';
    return;
  }

  const results = searchItems(query, searchIndex);
  if (results.length === 0) {
    container.innerHTML = '<div class="search-empty">Nenhum resultado encontrado</div>';
    return;
  }

  container.innerHTML = '';
  results.forEach(item => {
    const row = document.createElement('button');
    row.className = 'search-result';
    row.innerHTML = `
      <span class="search-result-icon">${ICONS[item.icon] || ''}</span>
      <div class="search-result-content">
        <span class="search-result-title">${item.title}</span>
        ${item.subtitle ? `<span class="search-result-sub">${item.subtitle}</span>` : ''}
      </div>
      <span class="search-result-section">${item.section}</span>
    `;
    row.addEventListener('click', () => {
      closeSearch();
      navigate(item.section);
    });
    container.appendChild(row);
  });
}

function renderSearchTags(query) {
  const container = document.getElementById('search-tags');
  if (!query.trim()) {
    container.innerHTML = '';
    return;
  }

  const tags = getRelatedTags(query);
  if (tags.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `<span class="search-tags-label">Relacionados:</span>` +
    tags.map(t => `<button class="search-tag">${t}</button>`).join('');

  container.querySelectorAll('.search-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById('search-input');
      input.value = btn.textContent;
      input.dispatchEvent(new Event('input'));
    });
  });
}
