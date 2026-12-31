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

  async function raw(method, path, { body, token, headers, blob, stream } = {}) {
    const h = { apikey: CONFIG.key, ...headers };
    if (token) h.Authorization = 'Bearer ' + token;
    if (body !== undefined && !(body instanceof Blob)) { h['Content-Type'] = 'application/json'; body = JSON.stringify(body); }
    let res; const stop = stream && new AbortController(), timer = stop && setTimeout(() => stop.abort(), 10000);
    try { res = await fetch(CONFIG.url + path, { method, headers: h, body, cache: 'no-store', ...(stop && { signal: stop.signal }) }); }
    catch (e) { throw fail('network', 0); } finally { clearTimeout(timer); }
    if (res.ok && stream) return res.body;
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

  // Google girişi: Google kimlik belgesini adresin # bölümünde geri verir, Supabase imzasını ve tek kullanımlık sayıyı denetler.
  // Gizli anahtar gerekmez. "state" dönüşün bu cihazdan başlatıldığını gösterir.
  const rand = () => [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, '0')).join('');
  async function google() {
    const nonce = rand(), state = rand();
    const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(nonce)))].map(x => x.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(PROOF, JSON.stringify({ nonce, state }));
    location.assign((CONFIG.googleUrl || 'https://accounts.google.com/o/oauth2/v2/auth') + '?' + new URLSearchParams({ client_id: CONFIG.google, redirect_uri: location.origin + '/', response_type: 'id_token', scope: 'openid email profile', nonce: hash, state, prompt: 'select_account' }));
  }
  // Google'dan dönüldüyse oturumu açan sözü, dönülmediyse null verir.
  function returned() {
    const h = new URLSearchParams(location.hash.slice(1)), token = h.get('id_token'), error = h.get('error');
    if (!token && !error) return null;
    let proof = null; try { proof = JSON.parse(localStorage.getItem(PROOF)); } catch (e) {}
    history.replaceState(null, '', location.pathname);
    try { localStorage.removeItem(PROOF); } catch (e) {}
    if (!proof || !proof.state || proof.state !== h.get('state')) return null;
    if (error) return Promise.reject(fail(error === 'access_denied' ? 'google_cancel' : 'google_fail', 0));
    return raw('POST', '/auth/v1/token?grant_type=id_token', { body: { provider: 'google', id_token: token, nonce: proof.nonce } })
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
    hasGoogle: async () => !!CONFIG.google && !!(await raw('GET', '/auth/v1/settings')).external.google,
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
    // Yapay zekâ ile sohbet: işlev kurulu ve anahtarı girilmişse ready true döner. write: yazma görevlerini de okur.
    chatReady: () => call('POST', '/functions/v1/sohbet', { body: { ping: 1 } }),
    chat: body => call('POST', '/functions/v1/sohbet', { body }),
    // Metni doğal sesle okutur, ses cümle cümle akar (Ses.flow).
    chatSay: text => call('POST', '/functions/v1/sohbet', { body: { say: text }, stream: true }),
    deleteMe: () => call('POST', '/rest/v1/rpc/delete_me', { body: {} })
  };
})();
