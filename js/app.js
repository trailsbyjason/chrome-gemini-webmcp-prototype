const els = {
  chatMessages: document.getElementById('chatMessages'),
  chatInput: document.getElementById('chatInput'),
  sendBtn: document.getElementById('sendBtn'),
  suggestedPrompts: document.getElementById('suggestedPrompts'),
  geminiBtn: document.getElementById('geminiBtn'),
  geminiPanel: document.getElementById('geminiPanel'),
  newChatBtn: document.getElementById('newChatBtn'),
  tabStrip: document.getElementById('tabStrip'),
  pageContent: document.getElementById('pageContent'),
  omniboxUrl: document.getElementById('omniboxUrl'),
};

let activeTabId = 'portal';
let isRunning = false;

const TAB_FAVICONS = {
  portal: '%234285f4',
  books: '%23e42527',
  crm: '%23ff6b00',
};

if (els.chatMessages) {
  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function resetChat() {
    els.chatMessages.innerHTML = `
      <div class="welcome-block">
        <p class="welcome-text">Hi! Ask me to work with your Zoho apps using WebMCP tools.</p>
      </div>`;
    resetBrowser();
  }

  function resetBrowser() {
    activeTabId = 'portal';
    renderTabs([{ id: 'portal', title: 'Zoho Portal', url: 'books.zoho.in/portal', favicon: TAB_FAVICONS.portal }]);
    loadScreen('portal');
    els.omniboxUrl.textContent = 'books.zoho.in/portal';
  }

  function renderTabs(tabs) {
    els.tabStrip.innerHTML = tabs
      .map(
        (t) => `
      <button class="tab ${t.id === activeTabId ? 'active' : ''}" data-tab="${t.id}" type="button">
        <img class="tab-favicon" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle cx='8' cy='8' r='6' fill='${t.favicon}'/%3E%3C/svg%3E" alt="" />
        <span class="tab-title">${escapeHtml(t.title)}</span>
      </button>`
      )
      .join('');
  }

  function loadScreen(screenKey) {
    els.pageContent.innerHTML = PRODUCT_SCREENS[screenKey]?.html ?? '';
  }

  function appendUserMessage(text) {
    const wrap = document.createElement('div');
    wrap.className = 'message user';
    wrap.innerHTML = `<div class="bubble">${escapeHtml(text)}</div>`;
    els.chatMessages.appendChild(wrap);
    scrollChat();
  }

  function appendAssistantBlock(html) {
    const wrap = document.createElement('div');
    wrap.className = 'message assistant';
    wrap.innerHTML = `<div class="bubble">${html}</div>`;
    els.chatMessages.appendChild(wrap);
    scrollChat();
    return wrap;
  }

  function appendToolStep(tool, status, detail) {
    const wrap = document.createElement('div');
    wrap.className = `webmcp-step ${status}`;
    wrap.innerHTML = `
      <div class="webmcp-step-header">
        <span class="webmcp-badge">WebMCP</span>
        <code class="webmcp-tool-name">${escapeHtml(tool.name)}</code>
        <span class="webmcp-status">${status === 'running' ? 'Executing…' : status === 'done' ? 'Complete' : 'Discovered'}</span>
      </div>
      ${detail ? `<div class="webmcp-step-detail">${detail}</div>` : ''}`;
    els.chatMessages.appendChild(wrap);
    scrollChat();
    return wrap;
  }

  function scrollChat() {
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  }

  async function openTab(flow) {
    const tabId = flow.screen;
    const favicon = tabId.includes('Opportunity') || tabId === 'createOpportunity' ? TAB_FAVICONS.crm : TAB_FAVICONS.books;

    const portalTab = { id: 'portal', title: 'Zoho Portal', url: 'books.zoho.in/portal', favicon: TAB_FAVICONS.portal };
    const newTab = { id: tabId, title: flow.tabTitle, url: flow.url, favicon };

    renderTabs([portalTab, newTab]);
    activeTabId = tabId;

    els.omniboxUrl.textContent = flow.url;
    els.pageContent.innerHTML = `<div class="page-loading"><span></span> Loading ${escapeHtml(flow.tabTitle)}…</div>`;

    await delay(600);
    loadScreen(flow.screen);
  }

  async function runWebMcpFlow(query) {
    if (isRunning) return;
    const flow = WEBMCP_FLOWS[query];
    if (!flow) {
      appendUserMessage(query);
      appendAssistantBlock(`<p>No WebMCP flow mapped for this query in the prototype. Try one of the sample prompts.</p>`);
      return;
    }

    isRunning = true;
    els.suggestedPrompts.querySelectorAll('.prompt-chip').forEach((b) => (b.disabled = true));

    const welcome = els.chatMessages.querySelector('.welcome-block');
    if (welcome) welcome.remove();

    appendUserMessage(query);
    appendAssistantBlock(`<p>${flow.intro}</p>`);
    await delay(400);

    appendToolStep(flow.tool, 'discovered', `<span class="tool-desc">${escapeHtml(flow.tool.description)}</span>`);
    await delay(500);

    await openTab(flow);

    const stepEl = appendToolStep(
      flow.tool,
      'running',
      `<pre class="tool-params">${escapeHtml(JSON.stringify(flow.tool.params, null, 2))}</pre>`
    );

    const pageEl = els.pageContent;
    const result = await flow.execute(pageEl);

    stepEl.classList.remove('running');
    stepEl.classList.add('done');
    stepEl.querySelector('.webmcp-status').textContent = 'Complete';
    stepEl.querySelector('.webmcp-step-detail').innerHTML = `<span class="tool-result">Tool returned successfully</span>`;
    await delay(300);
    appendAssistantBlock(flow.formatResult(result));
    isRunning = false;
    els.suggestedPrompts.querySelectorAll('.prompt-chip').forEach((b) => (b.disabled = false));
  }

  function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isRunning) return;
    runWebMcpFlow(trimmed);
    els.chatInput.value = '';
    els.sendBtn.disabled = true;
    els.chatInput.style.height = 'auto';
  }

  els.chatInput?.addEventListener('input', () => {
    els.sendBtn.disabled = !els.chatInput.value.trim() || isRunning;
    els.chatInput.style.height = 'auto';
    els.chatInput.style.height = Math.min(els.chatInput.scrollHeight, 120) + 'px';
  });

  els.chatInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!els.sendBtn.disabled) sendMessage(els.chatInput.value);
    }
  });

  els.sendBtn?.addEventListener('click', () => sendMessage(els.chatInput.value));

  els.suggestedPrompts?.addEventListener('click', (e) => {
    const chip = e.target.closest('.prompt-chip');
    if (chip && !chip.disabled) sendMessage(chip.dataset.prompt);
  });

  els.newChatBtn?.addEventListener('click', resetChat);

  els.geminiBtn?.addEventListener('click', () => {
    const open = els.geminiPanel.classList.toggle('open');
    els.geminiBtn.classList.toggle('active', open);
  });

  resetBrowser();
}
