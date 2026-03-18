/* === PORTAL MAIN === */

let activePanel = null;
let moreDrawerOpen = false;

/* --- Progress tracking --- */

function getProgress() {
  try { return JSON.parse(localStorage.getItem('openclaw_progress') || '{}'); } catch { return {}; }
}

function markSeen(moduleId) {
  const p = getProgress();
  p[moduleId] = true;
  localStorage.setItem('openclaw_progress', JSON.stringify(p));
}

function isModuleSeen(moduleId) {
  return !!getProgress()[moduleId];
}

/* --- Init --- */

document.addEventListener('DOMContentLoaded', () => {
  renderSidebar();
  renderMobileHeader();
  renderBottomTabs();
  renderMoreDrawer();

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

/* --- Bottom Tabs --- */

function renderBottomTabs() {
  const tabs = document.getElementById('bottom-tabs');
  const mobileTabs = CONFIG.nav.filter(item => item.mobileTab);

  mobileTabs.forEach(item => {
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

  // "Mais" tab
  const moreBtn = document.createElement('button');
  moreBtn.className = 'tab-item';
  moreBtn.dataset.id = '__more';
  moreBtn.innerHTML = `
    <span class="tab-item-icon">${ICONS.more}</span>
    <span class="tab-item-label">Mais</span>
  `;
  moreBtn.addEventListener('click', toggleMoreDrawer);
  tabs.appendChild(moreBtn);
}

/* --- More Drawer --- */

function renderMoreDrawer() {
  const nav = document.getElementById('more-drawer-nav');
  const closeBtn = document.getElementById('more-drawer-close');
  const overlay = document.getElementById('more-overlay');

  closeBtn.innerHTML = ICONS.close;

  const nonTabItems = CONFIG.nav.filter(item => !item.mobileTab);
  nonTabItems.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'more-drawer-item';
    btn.dataset.id = item.id;
    btn.innerHTML = `
      <span class="more-drawer-item-icon">${ICONS[item.icon] || ''}</span>
      <span>${item.label}</span>
    `;
    btn.addEventListener('click', () => {
      closeMoreDrawer();
      handleNavClick(item);
    });
    nav.appendChild(btn);
  });

  closeBtn.addEventListener('click', closeMoreDrawer);
  overlay.addEventListener('click', closeMoreDrawer);
}

function toggleMoreDrawer() {
  moreDrawerOpen ? closeMoreDrawer() : openMoreDrawer();
}

function openMoreDrawer() {
  moreDrawerOpen = true;
  document.getElementById('more-drawer').classList.add('open');
  document.getElementById('more-overlay').classList.add('open');
}

function closeMoreDrawer() {
  moreDrawerOpen = false;
  document.getElementById('more-drawer').classList.remove('open');
  document.getElementById('more-overlay').classList.remove('open');
}

/* --- Navigation --- */

function handleNavClick(item) {
  if (item.external) {
    window.open(item.external, '_blank', 'noopener,noreferrer');
    return;
  }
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
  // Bottom tabs
  document.querySelectorAll('.tab-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.id === panelId);
  });
  // More drawer
  document.querySelectorAll('.more-drawer-item').forEach(btn => {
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

  // Quick stats
  const stats = document.createElement('div');
  stats.className = 'home-stats animate d2';
  stats.innerHTML = `
    <button class="home-stat" data-nav="materiais">
      <span class="home-stat-value">${CONFIG.materiais.prompts.length}</span>
      <span class="home-stat-label">Prompts</span>
    </button>
    <button class="home-stat" data-nav="materiais">
      <span class="home-stat-value">${CONFIG.materiais.prd.length}</span>
      <span class="home-stat-label">PRDs</span>
    </button>
  `;
  stats.querySelectorAll('.home-stat[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });
  panel.appendChild(stats);

  // Feed
  const feedLabel = document.createElement('div');
  feedLabel.className = 'section-label';
  feedLabel.textContent = 'Atualizacoes';
  panel.appendChild(feedLabel);

  const feedList = document.createElement('div');
  feedList.className = 'feed-list';

  CONFIG.feed.forEach((post, i) => {
    const card = document.createElement(post.link ? 'a' : 'div');
    card.className = `feed-card animate d${Math.min(i + 2, 12)}`;
    if (post.link) {
      if (post.link.startsWith('#')) {
        card.href = 'javascript:void(0)';
        card.addEventListener('click', (e) => {
          e.preventDefault();
          navigate(post.link.slice(1));
        });
      } else {
        card.href = post.link;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
      }
    }
    card.innerHTML = `
      <div class="feed-card-header">
        <span class="feed-tag feed-tag-${post.tag}">${post.tag}</span>
        <span class="feed-date">${post.date}</span>
      </div>
      <div class="feed-title">${post.title}</div>
      <div class="feed-body">${post.body}</div>
      <div class="feed-author">${post.author}</div>
    `;
    feedList.appendChild(card);
  });

  panel.appendChild(feedList);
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
      <p class="panel-subtitle">Perguntas frequentes e canais de ajuda</p>
    </div>
  `;

  // Chat button (opens Crisp)
  const chatBtn = document.createElement('button');
  chatBtn.className = 'crisp-open-btn animate d1';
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

  // FAQ
  const faqLabel = document.createElement('div');
  faqLabel.className = 'section-label';
  faqLabel.textContent = 'Perguntas frequentes';
  panel.appendChild(faqLabel);

  const faqList = document.createElement('div');
  faqList.className = 'faq-list';

  CONFIG.suporte.faq.forEach(item => {
    const div = document.createElement('div');
    div.className = 'faq-item';
    div.innerHTML = `
      <div class="faq-question">${item.q}</div>
      <div class="faq-answer">${item.a}</div>
    `;
    faqList.appendChild(div);
  });
  panel.appendChild(faqList);

  // Other channels
  const chLabel = document.createElement('div');
  chLabel.className = 'section-label';
  chLabel.textContent = 'Outros canais';
  panel.appendChild(chLabel);

  const chList = document.createElement('div');
  chList.className = 'link-list';
  CONFIG.suporte.channels.forEach((ch, i) => {
    chList.appendChild(createLinkRow({ title: ch.title, subtitle: ch.subtitle, url: ch.url, icon: ch.icon, delay: i + 1 }));
  });
  panel.appendChild(chList);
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
