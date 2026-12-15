/* Tela inicial: acesso com senha e lista de fluxos. */
(() => {
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let flows = [];
  let query = '';

  /* ---------- utilitários ---------- */
  let tT;
  function toast(t) { const x = $('#toast'); x.textContent = t; x.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => x.classList.remove('on'), 3400); }

  function when(iso) {
    if (!iso) return '';
    const d = new Date(iso), now = new Date();
    const min = Math.round((now - d) / 60000);
    if (min < 1) return 'agora';
    if (min < 60) return `há ${min} min`;
    const sameDay = d.toDateString() === now.toDateString();
    const y = new Date(now); y.setDate(now.getDate() - 1);
    const hm = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    if (sameDay) return `hoje, ${hm}`;
    if (d.toDateString() === y.toDateString()) return `ontem, ${hm}`;
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + `, ${hm}`;
  }

  const STATUS = {
    draft: ['Não publicado', 'draft'],
    changed: ['Alterações não publicadas', 'changed'],
    published: ['Publicado', 'pub'],
  };

  /* janela simples: título, texto, campos e botões. Devolve os valores ou null. */
  function dialog({ title, text = '', fields = [], ok = 'Confirmar', danger = false }) {
    const dlg = $('#dlg'), form = $('#dlgForm');
    form.innerHTML = `<h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}
      ${fields.map((f, i) => `<label class="fld"><span>${esc(f.label)}</span><input name="f${i}" type="${f.type || 'text'}" value="${esc(f.value || '')}" ${f.auto ? `autocomplete="${f.auto}"` : ''} ${f.min ? `minlength="${f.min}"` : ''} required maxlength="120"></label>`).join('')}
      <p class="err" id="dlgErr" role="alert"></p>
      <div class="acts"><button class="btn" value="cancel" formnovalidate>Cancelar</button><button class="btn ${danger ? 'dz' : 'pri'}" value="ok">${esc(ok)}</button></div>`;
    dlg.returnValue = '';
    dlg.showModal();
    const first = form.querySelector('input'); if (first) { first.focus(); first.select(); }
    return new Promise(res => {
      dlg.onclose = () => res(dlg.returnValue === 'ok' ? fields.map((_, i) => form.elements['f' + i].value.trim()) : null);
    });
  }

  /* ---------- acesso ---------- */
  function renderAuth(needsSetup, msg = '') {
    $('#userMenu').hidden = true;
    app.innerHTML = `<form class="auth" id="authForm">
      <h1>${needsSetup ? 'Crie a senha de acesso' : 'Entrar'}</h1>
      <p class="muted">${needsSetup
        ? 'É o primeiro acesso. Escolha a senha que a equipe vai usar para abrir o construtor.'
        : 'Digite a senha de acesso ao construtor de fluxos.'}</p>
      <label class="fld"><span>Senha</span><input type="password" id="pw" autocomplete="${needsSetup ? 'new-password' : 'current-password'}" required ${needsSetup ? 'minlength="8"' : ''}></label>
      ${needsSetup ? '<label class="fld"><span>Repita a senha</span><input type="password" id="pw2" autocomplete="new-password" required minlength="8"></label><p class="muted small">Pelo menos 8 caracteres.</p>' : ''}
      <p class="err" role="alert">${esc(msg)}</p>
      <button class="btn pri wide">${needsSetup ? 'Criar senha e entrar' : 'Entrar'}</button>
    </form>`;
    $('#pw').focus();
    $('#authForm').onsubmit = async e => {
      e.preventDefault();
      const pw = $('#pw').value, err = app.querySelector('.err');
      if (needsSetup && pw !== $('#pw2').value) { err.textContent = 'As duas senhas não são iguais.'; return; }
      const b = e.submitter || app.querySelector('button'); b.disabled = true;
      try { await (needsSetup ? Api.setup(pw) : Api.login(pw)); loadList(); }
      catch (x) { err.textContent = x.message; b.disabled = false; $('#pw').select(); }
    };
  }

  /* ---------- lista ---------- */
  async function loadList() {
    $('#userMenu').hidden = false;
    try { flows = (await Api.list()).flows; renderList(); }
    catch (e) { if (e.status === 401) return start(); app.innerHTML = `<p class="err center">${esc(e.message)}</p>`; }
  }

  function renderList() {
    const q = query.toLowerCase();
    const shown = flows.filter(f => f.name.toLowerCase().includes(q));
    app.innerHTML = `<div class="head">
        <div><h1>Meus fluxos</h1><p class="muted">${flows.length ? `${flows.length} fluxo${flows.length > 1 ? 's' : ''}` : 'Nenhum fluxo ainda'}</p></div>
        ${flows.length > 4 ? `<input class="search" type="search" id="q" placeholder="Buscar fluxo" aria-label="Buscar fluxo" value="${esc(query)}">` : ''}
        <button class="btn pri" id="newBtn"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Novo fluxo</button>
      </div>
      ${!flows.length ? `<div class="empty"><h2>Crie o primeiro fluxo</h2><p class="muted">Dê um nome, escolha um modelo pronto ou comece do zero, e monte a conversa no mapa.</p><button class="btn pri" id="newBtn2">Novo fluxo</button></div>` : ''}
      ${flows.length && !shown.length ? `<p class="muted center">Nenhum fluxo com “${esc(query)}”.</p>` : ''}
      <ul class="flows">${shown.map(f => {
        const [st, cls] = STATUS[f.status] || STATUS.draft;
        return `<li class="flow">
          <a href="editor.html?id=${f.id}" class="main">
            <b>${esc(f.name)}</b>
            <span class="meta"><span class="st ${cls}">${st}</span><span>${f.blocks ? `${f.blocks} bloco${f.blocks > 1 ? 's' : ''}` : 'Vazio'}</span><span>Editado ${when(f.updated_at)}</span></span>
          </a>
          <div class="acts">
            <button class="btn quiet sm" data-act="rename" data-id="${f.id}">Renomear</button>
            <button class="btn quiet sm" data-act="dup" data-id="${f.id}">Duplicar</button>
            <button class="btn quiet sm danger" data-act="del" data-id="${f.id}">Excluir</button>
          </div></li>`;
      }).join('')}</ul>`;
    for (const b of app.querySelectorAll('#newBtn,#newBtn2')) b.onclick = newFlow;
    const qi = $('#q');
    if (qi) qi.oninput = () => { query = qi.value; const p = qi.selectionStart; renderList(); const n = $('#q'); n.focus(); n.setSelectionRange(p, p); };
  }

  async function newFlow() {
    const v = await dialog({ title: 'Novo fluxo', fields: [{ label: 'Nome do fluxo', value: '' }], ok: 'Criar e abrir' });
    if (!v) return;
    try { const f = await Api.create(v[0]); location.href = 'editor.html?id=' + f.id; }
    catch (e) { toast(e.message); }
  }

  app.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const f = flows.find(x => x.id === b.dataset.id); if (!f) return;
    try {
      if (b.dataset.act === 'rename') {
        const v = await dialog({ title: 'Renomear fluxo', fields: [{ label: 'Nome do fluxo', value: f.name }], ok: 'Salvar' });
        if (!v) return;
        await Api.rename(f.id, v[0]); toast('Nome alterado');
      } else if (b.dataset.act === 'dup') {
        await Api.duplicate(f.id); toast('Cópia criada');
      } else if (b.dataset.act === 'del') {
        const v = await dialog({ title: `Excluir “${f.name}”?`, text: f.status === 'draft' ? 'O fluxo será apagado e não dá para desfazer.' : 'O fluxo e a versão publicada serão apagados. Não dá para desfazer.', ok: 'Excluir', danger: true });
        if (!v) return;
        await Api.remove(f.id); toast('Fluxo excluído');
      }
      loadList();
    } catch (x) { if (x.status === 401) return start(); toast(x.message); }
  });

  /* ---------- menu ---------- */
  const menu = $('#menu'), mb = $('#menuBtn');
  mb.onclick = () => { const on = menu.classList.toggle('on'); mb.setAttribute('aria-expanded', on); };
  document.addEventListener('mousedown', e => { if (!e.target.closest('#userMenu')) { menu.classList.remove('on'); mb.setAttribute('aria-expanded', 'false'); } });
  function syncTheme() { const p = localStorage.getItem('construtor-tema') || 'system'; document.querySelectorAll('[data-thm]').forEach(x => x.setAttribute('aria-checked', x.dataset.thm === p)); }
  menu.addEventListener('click', e => { const t = e.target.closest('[data-thm]'); if (!t) return; localStorage.setItem('construtor-tema', t.dataset.thm); window.__applyTheme(); syncTheme(); });
  syncTheme();
  $('#outBtn').onclick = async () => { menu.classList.remove('on'); try { await Api.logout(); } catch (_) {} start(); };
  $('#pwBtn').onclick = async () => {
    menu.classList.remove('on');
    const v = await dialog({ title: 'Trocar senha de acesso', text: 'Quem estiver usando o construtor em outro computador vai precisar entrar com a senha nova.', fields: [
      { label: 'Senha atual', type: 'password', auto: 'current-password' },
      { label: 'Senha nova', type: 'password', auto: 'new-password', min: 8 }], ok: 'Trocar senha' });
    if (!v) return;
    try { await Api.changePassword(v[0], v[1]); await Api.login(v[1]); toast('Senha trocada'); }
    catch (e) { toast(e.message); }
  };

  /* ---------- início ---------- */
  async function start() {
    try {
      const s = await Api.session();
      if (s.authed) loadList(); else renderAuth(s.needs_setup);
    } catch (e) {
      app.innerHTML = `<div class="empty"><h2>Não foi possível falar com o servidor</h2><p class="muted">${esc(e.message)}</p><button class="btn" onclick="location.reload()">Tentar de novo</button></div>`;
    }
  }
  start();
})();
