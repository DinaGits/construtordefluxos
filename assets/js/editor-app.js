/* Liga o editor ao servidor: abre o fluxo da URL (editor.html?id=...), salva e publica. */
window.App = (() => {
  const id = new URLSearchParams(location.search).get('id') || '';
  const backupKey = 'construtor-backup-' + id;
  let pending = null;   // última versão ainda não enviada
  let inflight = null;  // envio em andamento
  let timer = null;

  const savedEl = () => document.getElementById('saved');
  function status(text, cls) {
    const s = savedEl();
    if (!s) return;
    s.classList.remove('ing', 'bad');
    if (cls) s.classList.add(cls);
    s.lastChild.textContent = text;
  }
  function goHome() { location.replace('./'); }

  async function boot() {
    if (!/^[a-f0-9]{16}$/.test(id)) { goHome(); return new Promise(() => {}); }
    try {
      const r = await Api.get(id);
      // se a última sessão fechou sem conseguir salvar, oferece a cópia guardada no navegador
      const b = readBackup();
      if (b && b.at > Date.parse(r.updated_at) &&
          confirm('Este navegador tem alterações que não chegaram ao servidor. Recuperar essas alterações?')) {
        r.flow = b.flow;
        queueSave(b.flow);
      } else clearBackup();
      api.wasPublished = r.status !== 'draft';
      document.title = (r.name || 'Fluxo') + ' · Construtor de fluxos';
      return r;
    } catch (e) {
      if (e.status === 401 || e.status === 404 || e.status === 400) { goHome(); return new Promise(() => {}); }
      document.getElementById('boot').textContent = e.message + ' Recarregue a página para tentar de novo.';
      return new Promise(() => {});
    }
  }

  function readBackup() {
    try { return JSON.parse(localStorage.getItem(backupKey) || 'null'); } catch (_) { return null; }
  }
  function clearBackup() { try { localStorage.removeItem(backupKey); } catch (_) {} }

  function dirty() { status('Salvando…', 'ing'); }

  function queueSave(flow) {
    pending = JSON.parse(JSON.stringify(flow));
    try { localStorage.setItem(backupKey, JSON.stringify({ at: Date.now(), flow: pending })); } catch (_) {}
    clearTimeout(timer);
    timer = setTimeout(flush, 0);
  }

  async function flush() {
    if (inflight || !pending) return inflight;
    const flow = pending; pending = null;
    status('Salvando…', 'ing');
    inflight = Api.save(id, flow).then(r => {
      document.title = r.name + ' · Construtor de fluxos';
      if (!pending) { clearBackup(); status('Salvo'); }
    }).catch(e => {
      if (!pending) pending = flow;
      if (e.status === 401) { status('Sessão expirada', 'bad'); alert('Sua sessão expirou. Entre de novo; as alterações ficaram guardadas neste navegador.'); location.href = './'; return; }
      status('Não salvo', 'bad');
      clearTimeout(timer); timer = setTimeout(flush, 5000);
    }).finally(() => {
      inflight = null;
      if (pending) flush();
    });
    return inflight;
  }

  async function publish(flow) {
    clearTimeout(timer); pending = null;
    if (inflight) await inflight;
    const r = await Api.publish(id, JSON.parse(JSON.stringify(flow)));
    api.wasPublished = true;
    clearBackup(); status('Salvo');
    return r;
  }

  addEventListener('beforeunload', e => {
    if (pending || inflight) { flush(); e.preventDefault(); e.returnValue = ''; }
  });
  addEventListener('online', () => { if (pending) flush(); });

  const api = { id, boot, dirty, queueSave, publish, wasPublished: false };
  return api;
})();
