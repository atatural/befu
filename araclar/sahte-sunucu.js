// Yerel deneme sunucusu: dosyaları verir, Supabase uçlarını bellekte taklit eder.
// Kullanım: node araclar/sahte-sunucu.js 8790   (Google iptalini denemek için CANCEL=1)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = path.join(__dirname, '..'), port = +process.argv[2] || 8790;
const users = new Map(), profiles = new Map(), codes = new Map(), items = new Map(); let n = 0, google = true;
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const sess = u => ({ access_token: 'T' + u.id, refresh_token: 'R' + u.id, expires_in: 3600, user: { id: u.id, email: u.email } });
const mk = (email, password) => { const u = { id: 'u' + ++n, email, password }; users.set(email, u); return u; };
mk('dolu@ornek.test', 'x'); profiles.set('u1', { id: 'u1', username: 'dolu' });
http.createServer((q, r) => {
  let b = ''; q.on('data', c => b += c).on('end', () => {
    const u = new URL(q.url, 'http://x'), p = u.pathname, J = (s, d) => { r.writeHead(s, { 'Content-Type': 'application/json' }); r.end(d === undefined ? '' : JSON.stringify(d)); };
    let body = {}; try { body = JSON.parse(b); } catch (e) {}
    const id = (q.headers.authorization || '').slice(8);
    if (p === '/mock') { google = u.searchParams.get('google') === '1'; return J(200, { google }); }
    if (p === '/auth/v1/settings') return J(200, { external: { google } });
    if (p === '/auth/v1/signup') return users.has(body.email) ? J(422, { error_code: 'user_already_exists' }) : J(200, sess(mk(body.email, body.password)));
    if (p === '/auth/v1/authorize') {
      const back = u.searchParams.get('redirect_to'); if (u.searchParams.get('code_challenge_method') !== 's256') return J(400, {});
      if (process.env.CANCEL) { r.writeHead(302, { Location: back + '?error=access_denied' }); return r.end(); }
      codes.set('kod1', u.searchParams.get('code_challenge')); r.writeHead(302, { Location: back + '?code=kod1' }); return r.end();
    }
    if (p === '/auth/v1/token') {
      const g = u.searchParams.get('grant_type');
      if (g === 'pkce') { const h = crypto.createHash('sha256').update(body.code_verifier).digest('base64url'), ok = codes.get(body.auth_code) === h; codes.delete(body.auth_code); return ok ? J(200, sess(users.get('g@ornek.test') || mk('g@ornek.test'))) : J(400, { error_code: 'bad_code_verifier' }); }
      const x = users.get(body.email); return x && x.password === body.password ? J(200, sess(x)) : J(400, { error_code: 'invalid_credentials' });
    }
    if (p === '/auth/v1/logout') return J(204);
    if (p === '/rest/v1/profiles') {
      if (q.method === 'GET') return J(200, profiles.has(id) ? [{ display_name: '', status_text: '', avatar_path: null, share_progress: true, ...profiles.get(id) }] : []);
      if ([...profiles.values()].some(x => x.username === body.username)) return J(409, { code: '23505' });
      profiles.set(id, body); return J(201);
    }
    if (p === '/rest/v1/items') { if (q.method === 'GET') return J(200, []); items.set(id, (items.get(id) || 0) + body.length); return J(201); }
    if (p.startsWith('/rest/v1/rpc/')) return J(200, []);
    if (p === '/config.js') { r.writeHead(200, { 'Content-Type': 'text/javascript' }); return r.end(`var CONFIG = { url: location.origin, key: 'deneme' };`); }
    const f = path.join(dir, p === '/' ? 'index.html' : path.basename(p) === p.slice(1) ? p : 'icons/' + path.basename(p));
    if (!fs.existsSync(f)) return J(404, {});
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain', 'Cache-Control': 'no-store' }); r.end(fs.readFileSync(f));
  });
}).listen(port, '127.0.0.1');
