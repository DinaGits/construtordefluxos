/* Cliente da API (api/index.php). Usado pela lista de fluxos e pelo editor. */
window.Api = (() => {
  async function call(method, route, { id, body } = {}) {
    const q = new URLSearchParams({ r: route });
    if (id) q.set('id', id);
    let res;
    try {
      res = await fetch('api/index.php?' + q, {
        method,
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch' },
        body: body === undefined ? undefined : JSON.stringify(body),
        keepalive: method !== 'GET' && JSON.stringify(body || {}).length < 60000,
      });
    } catch (_) {
      throw Object.assign(new Error('Sem conexão com o servidor.'), { status: 0 });
    }
    let data = {};
    try { data = await res.json(); } catch (_) {
      throw Object.assign(new Error('O servidor respondeu de um jeito inesperado. O PHP está ativo nesta hospedagem?'), { status: res.status });
    }
    if (!res.ok) throw Object.assign(new Error(data.error || 'Algo deu errado.'), { status: res.status });
    return data;
  }
  return {
    session: () => call('GET', 'session'),
    setup: (password) => call('POST', 'setup', { body: { password } }),
    login: (password) => call('POST', 'login', { body: { password } }),
    logout: () => call('POST', 'logout'),
    changePassword: (current, password) => call('POST', 'password', { body: { current, password } }),
    list: () => call('GET', 'flows'),
    create: (name) => call('POST', 'flows', { body: { name } }),
    get: (id) => call('GET', 'flow', { id }),
    save: (id, flow) => call('PUT', 'flow', { id, body: { flow } }),
    rename: (id, name) => call('PATCH', 'flow', { id, body: { name } }),
    remove: (id) => call('DELETE', 'flow', { id }),
    duplicate: (id) => call('POST', 'duplicate', { id }),
    publish: (id, flow) => call('POST', 'publish', { id, body: { flow } }),
  };
})();
