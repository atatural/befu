// Supabase ile konuşan ince katman. Ek kütüphane yok.
var Api = (function () {
  const KEY = 'yedi.oturum', PROOF = 'befu.google';
  let session = null, refreshing = null;
  try { session = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (session && !(session.user && session.user.id)) session = null;

  function keep(s) {
    session = s;
    try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch (e) {}
  }
  function fail(code, status) { return Object.assign(new Error(code), { code, status }); }

  async function raw(method, path, { body, token, headers, blob } = {}) {
    const h = { apikey: CONFIG.key, ...headers };
    if (token) h.Authorization = 'Bearer ' + token;
    if (body !== undefined && !(body instanceof Blob)) { h['Content-Type'] = 'application/json'; body = JSON.stringify(body); }
    let res;
    try { res = await fetch(CONFIG.url + path, { method, headers: h, body, cache: 'no-store' }); }
    catch (e) { throw fail('network', 0); }
    if (res.ok && blob) return res.blob();
    const text = await res.text();
    let data = null; try { data = text ? JSON.parse(text) : null; } catch (e) {}
    if (!res.ok) throw fail(String((data && (data.error_code || data.code || data.error)) || res.status), res.status);
    return data;
  }

  function adopt(d) {
    if (!d || !d.access_token || !d.user) throw fail('no_session', 0);
    keep({ access: d.access_token, refresh: d.refresh_token, until: Date.now() + d.expires_in * 1000, user: { id: d.user.id, email: d.user.email } });
    return session.user;
  }

  function refresh() {
    if (refreshing) return refreshing;
    const old = session;
    refreshing = raw('POST', '/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: old.refresh } })
      .then(d => { if (session === old) adopt(d); }, e => {
        // Sunucu oturumu reddettiyse yeniden giriş gerekir; bağlantı hatasında oturum korunur.
        if ([400, 401, 403].includes(e.status) && session === old) { keep({ user: old.user, expired: true }); throw fail('expired', e.status); }
        throw e;
      }).finally(() => { refreshing = null; });
    return refreshing;
  }

  async function call(method, path, opts) {
    if (!session || session.expired) throw fail('expired', 401);
    if (session.until - Date.now() < 60000) await refresh();
    try { return await raw(method, path, { ...opts, token: session.access }); }
    catch (e) {
      if (e.status !== 401) throw e;
      await refresh();
      return raw(method, path, { ...opts, token: session.access });
    }
  }

  // Google girişi (PKCE): giden sayfa bir sır saklar, dönen kod ancak o sırla oturuma çevrilir.
  const b64 = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function google() {
    const proof = b64(crypto.getRandomValues(new Uint8Array(48)));
    const hash = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(proof))));
    localStorage.setItem(PROOF, proof);
    location.assign(CONFIG.url + '/auth/v1/authorize?' + new URLSearchParams({ provider: 'google', redirect_to: location.origin + location.pathname, code_challenge: hash, code_challenge_method: 's256' }));
  }
  // Google'dan dönüldüyse oturumu açan sözü, dönülmediyse null verir.
  function returned() {
    let proof = null; try { proof = localStorage.getItem(PROOF); } catch (e) {}
    const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
    const code = q.get('code'), error = q.get('error') || h.get('error');
    if (!code && !error) return null;
    history.replaceState(null, '', location.pathname);
    try { localStorage.removeItem(PROOF); } catch (e) {}
    if (!proof) return null;
    if (error) return Promise.reject(fail(error === 'access_denied' ? 'google_cancel' : 'google_fail', 0));
    return raw('POST', '/auth/v1/token?grant_type=pkce', { body: { auth_code: code, code_verifier: proof } })
      .then(adopt, e => { throw e.code === 'network' ? e : fail('google_fail', e.status); });
  }

  const uid = () => session.user.id;
  return {
    ready: () => !!(CONFIG.url && CONFIG.key),
    user: () => session && session.user,
    expired: () => !!(session && session.expired),
    signUp: async (email, password) => adopt(await raw('POST', '/auth/v1/signup', { body: { email, password } })),
    signIn: async (email, password) => adopt(await raw('POST', '/auth/v1/token?grant_type=password', { body: { email, password } })),
    google, returned,
    hasGoogle: async () => !!(await raw('GET', '/auth/v1/settings')).external.google,
    async signOut() {
      const s = session; keep(null);
      if (s && s.access) await raw('POST', '/auth/v1/logout?scope=local', { token: s.access }).catch(() => {});
    },
    forget: () => keep(null),
    setPassword: password => call('PUT', '/auth/v1/user', { body: { password } }),

    pull: (since, offset) => call('GET', '/rest/v1/items?select=kind,id,data,updated,deleted,synced_at&order=synced_at,kind,id&limit=500&offset=' + offset
      + (since ? '&synced_at=gte.' + encodeURIComponent(since) : '')),
    push: rows => call('POST', '/rest/v1/items?on_conflict=user_id,kind,id', { body: rows, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' } }),

    profile: async () => (await call('GET', '/rest/v1/profiles?select=username,display_name,status_text,avatar_path,share_progress&id=eq.' + uid()))[0] || null,
    createProfile: p => call('POST', '/rest/v1/profiles', { body: { ...p, id: uid() }, headers: { Prefer: 'return=minimal' } }),
    updateProfile: p => call('PATCH', '/rest/v1/profiles?id=eq.' + uid(), { body: p, headers: { Prefer: 'return=minimal' } }),

    async putAvatar(blob) {
      const path = uid() + '/' + Date.now().toString(36) + '.jpg';
      await call('POST', '/storage/v1/object/avatars/' + path, { body: blob, headers: { 'Content-Type': 'image/jpeg' } });
      return path;
    },
    getAvatar: path => call('GET', '/storage/v1/object/authenticated/avatars/' + path, { blob: true }),
    dropAvatar: path => call('DELETE', '/storage/v1/object/avatars', { body: { prefixes: [path] } }),
    // Arkadaşlık işlerinin hepsi sunucudaki işlevlerden geçer.
    rpc: (name, body) => call('POST', '/rest/v1/rpc/' + name, { body: body || {} }),
    deleteMe: () => call('POST', '/rest/v1/rpc/delete_me', { body: {} })
  };
})();
