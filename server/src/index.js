/* ===== السيرفر الحارس لعرش الملوك 🛡️ =====
   الجوال يطلب، والحارس يشيك ويقرر ويكتب بقاعدة البيانات.
   السر FIREBASE_SA (مفتاح حساب الخدمة) ينحط من إعدادات Cloudflare، ما ينكتب هنا أبداً. */
const PID = 'arsh-almolook';
const ADMIN = 'o5js8T8pWJPMcrik4ny4H00LjZK2';
const ORIGINS = ['https://fakkha2026.github.io'];
const FS = `https://firestore.googleapis.com/v1/projects/${PID}/databases/(default)/documents`;
const MS = 600, REG = 100, CELL = 10;                 /* الخريطة ٦٠٠×٦٠٠، كل لاعب ياخذ خانة ١٠×١٠ */
const ZONE = { x0: 150, x1: 320, y0: 260, y1: 430 };  /* منطقة البداية (نفس اللي باللعبة) */

const cors = o => ({
  'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0],
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  'Vary': 'Origin'
});
const json = (d, s, o) => new Response(JSON.stringify(d), { status: s || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(o) } });

/* ---------- أدوات base64url ---------- */
const enc = new TextEncoder();
const b64uBytes = b => { let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const b64uStr = s => b64uBytes(enc.encode(s));
const unb64u = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); s += '='.repeat((4 - s.length % 4) % 4); return Uint8Array.from(atob(s), c => c.charCodeAt(0)); };

/* ---------- التأكد من هوية اللاعب (توكن فايربيس) ---------- */
let JWKS = null, JWKS_AT = 0;
async function jwks() {
  if (JWKS && Date.now() - JWKS_AT < 3600e3) return JWKS;
  const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com');
  JWKS = (await r.json()).keys || []; JWKS_AT = Date.now(); return JWKS;
}
async function whoIs(req) {
  const h = req.headers.get('Authorization') || '';
  const t = h.startsWith('Bearer ') ? h.slice(7) : '';
  const p = t.split('.'); if (p.length !== 3) return null;
  try {
    const hd = JSON.parse(new TextDecoder().decode(unb64u(p[0])));
    const pl = JSON.parse(new TextDecoder().decode(unb64u(p[1])));
    if (hd.alg !== 'RS256') return null;
    let k = (await jwks()).find(x => x.kid === hd.kid);
    if (!k) { JWKS = null; k = (await jwks()).find(x => x.kid === hd.kid); }
    if (!k) return null;
    const key = await crypto.subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb64u(p[2]), enc.encode(p[0] + '.' + p[1]));
    const now = Date.now() / 1000;
    if (!ok || pl.aud !== PID || pl.iss !== 'https://securetoken.google.com/' + PID || !(pl.exp > now) || !pl.sub) return null;
    return pl.sub;
  } catch (e) { return null; }
}

/* ---------- مفتاح السيرفر لقاعدة البيانات ---------- */
let SAT = null, SAT_EXP = 0;
async function saToken(env) {
  if (SAT && Date.now() < SAT_EXP - 60e3) return SAT;
  const k = JSON.parse(env.FIREBASE_SA);
  const now = Math.floor(Date.now() / 1000);
  const head = b64uStr(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const body = b64uStr(JSON.stringify({ iss: k.client_email, scope: 'https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const pem = k.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const key = await crypto.subtle.importKey('pkcs8', Uint8Array.from(atob(pem), c => c.charCodeAt(0)), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, enc.encode(head + '.' + body));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + head + '.' + body + '.' + b64uBytes(sig) });
  const j = await r.json(); if (!j.access_token) throw new Error('sa_token');
  SAT = j.access_token; SAT_EXP = Date.now() + (j.expires_in || 3600) * 1000; return SAT;
}

/* ---------- Firestore ---------- */
const toV = v => v === null || v === undefined ? { nullValue: null } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : typeof v === 'string' ? { stringValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(toV) } } : { mapValue: { fields: toF(v) } };
const toF = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, toV(v)]));
const fromV = v => 'integerValue' in v ? +v.integerValue : 'doubleValue' in v ? v.doubleValue : 'stringValue' in v ? v.stringValue : 'booleanValue' in v ? v.booleanValue : 'nullValue' in v ? null : 'arrayValue' in v ? (v.arrayValue.values || []).map(fromV) : 'mapValue' in v ? fromF(v.mapValue.fields || {}) : null;
const fromF = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, fromV(v)]));
const docName = p => `projects/${PID}/databases/(default)/documents/${p}`;
async function getDoc(env, path, withTime) {
  const r = await fetch(`${FS}/${path}`, { headers: { Authorization: 'Bearer ' + await saToken(env) } });
  if (r.status === 404) return null; if (!r.ok) throw new Error('fs_get ' + r.status);
  const j = await r.json(), d = fromF(j.fields);
  if (withTime) Object.defineProperty(d, '_t', { value: j.updateTime });
  return d;
}
/* كتابة كذا شي مرة وحدة (كلها تنجح أو كلها تفشل) */
async function commit(env, writes) {
  const r = await fetch(`${FS}:commit`, { method: 'POST', headers: { Authorization: 'Bearer ' + await saToken(env), 'Content-Type': 'application/json' }, body: JSON.stringify({ writes }) });
  if (r.ok) return true;
  const t = await r.text(); if (r.status === 409 || /ALREADY_EXISTS|FAILED_PRECONDITION/.test(t)) return false;
  throw new Error('fs_commit ' + r.status);
}
const wSet = (path, data, mask, pre) => Object.assign({ update: { name: docName(path), fields: toF(data) } }, mask ? { updateMask: { fieldPaths: mask } } : {}, pre ? { currentDocument: pre } : {});
const wDel = (path, pre) => Object.assign({ delete: docName(path) }, pre ? { currentDocument: pre } : {});

/* ---------- أماكن المدن: كل لاعب له خانة ما يشاركه فيها أحد ---------- */
const cellOf = (x, y) => [Math.floor(x / CELL), Math.floor(y / CELL)];
const ckey = (cx, cy) => cx + '_' + cy;
const ctr = c => c * CELL + CELL / 2;
const okCell = (cx, cy) => cx >= 1 && cy >= 1 && cx < MS / CELL - 1 && cy < MS / CELL - 1;
const inZone = (cx, cy) => ctr(cx) >= ZONE.x0 && ctr(cx) <= ZONE.x1 && ctr(cy) >= ZONE.y0 && ctr(cy) <= ZONE.y1;

/* يحجز خانة للاعب ويكتب مكانه بملفه العام، ويحرر خانته القديمة */
async function claim(env, uid, cx, cy, old, extra) {
  const k = ckey(cx, cy), x = ctr(cx), y = ctr(cy), w = [...(extra || []), wSet('cells/' + k, { uid, x, y, t: Date.now() }, null, { exists: false }), wSet('pub/' + uid, { x, y }, ['x', 'y'])];
  if (old && old !== k) w.push(wDel('cells/' + old));
  return (await commit(env, w)) ? { x, y, k } : null;
}
/* خانات حول نقطة، من القريب للبعيد */
function ring(cx, cy, maxR) {
  const out = [[cx, cy]];
  for (let r = 1; r <= maxR; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.max(Math.abs(a), Math.abs(b)) === r) out.push([cx + a, cy + b]);
  return out;
}
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
async function place(env, uid, want, old, avoid, extra, exact) {
  const tries = [];
  if (want) for (const c of ring(want[0], want[1], exact ? 0 : 6)) tries.push(c);
  if (!exact) for (let i = 0; i < 40; i++) { const c = [rnd(Math.ceil(ZONE.x0 / CELL), Math.floor((ZONE.x1 - CELL / 2) / CELL)), rnd(Math.ceil(ZONE.y0 / CELL), Math.floor((ZONE.y1 - CELL / 2) / CELL))]; if (!avoid || Math.hypot(ctr(c[0]) - avoid[0], ctr(c[1]) - avoid[1]) >= 40) tries.push(c); }
  if (!exact) for (let i = 0; i < 40; i++) tries.push([rnd(2, MS / CELL - 3), rnd(2, MS / CELL - 3)]);
  const seen = new Set();
  for (const [cx, cy] of tries) {
    const k = ckey(cx, cy); if (seen.has(k) || !okCell(cx, cy)) continue; seen.add(k);
    const c = await getDoc(env, 'cells/' + k); if (c) { if (c.uid === uid) return { x: ctr(cx), y: ctr(cy), k }; continue; }
    const got = await claim(env, uid, cx, cy, old, extra); if (got) return got;
  }
  return null;
}

/* ---------- الطلبات ---------- */
/* أدوات النقل محفوظة بالسيرفر (srv/{uid}): اللاعب الجديد ياخذ ٢ نقل متقدم و٥ عشوائي */
const START_INV = uid => uid === ADMIN ? { tpA: 2000, tpR: 3000 } : { tpA: 2, tpR: 5 };
async function inv(env, uid) {
  let d = await getDoc(env, 'srv/' + uid, true);
  if (!d) { const st = { ...START_INV(uid), c: Date.now() }; await commit(env, [wSet('srv/' + uid, st, null, { exists: false })]).catch(() => {}); d = await getDoc(env, 'srv/' + uid, true); }
  return d;
}
async function myCell(env, uid) {
  const pub = await getDoc(env, 'pub/' + uid);
  if (pub && pub.x > 0 && pub.y > 0) { const [cx, cy] = cellOf(pub.x, pub.y); const c = await getDoc(env, 'cells/' + ckey(cx, cy)); if (c && c.uid === uid) return { k: ckey(cx, cy), x: pub.x, y: pub.y }; }
  return null;
}
async function apiHome(env, uid, b) {
  const d = await inv(env, uid);
  const out = { tpA: d.tpA | 0, tpR: d.tpR | 0 };
  /* لو عنده مكان محجوز من قبل يرجع له نفسه */
  const h = await myCell(env, uid);
  if (h) return { x: h.x, y: h.y, ...out };
  /* أول مرة: نحاول نعطيه نفس مكانه اللي بجواله أو أقرب مكان فاضي */
  const want = Number.isFinite(b.x) && Number.isFinite(b.y) ? cellOf(Math.max(0, Math.min(MS - 1, b.x)), Math.max(0, Math.min(MS - 1, b.y))) : null;
  const got = await place(env, uid, want, null, null);
  if (!got) throw new Error('full');
  return { x: got.x, y: got.y, ...out };
}
/* النقل: adv متقدم (يختار المكان) أو rnd عشوائي. يستهلك أداة، ولو ما عنده يدفع جواهر (pay) */
async function apiMove(env, uid, b) {
  const mode = b.mode === 'adv' ? 'adv' : 'rnd', f = mode === 'adv' ? 'tpA' : 'tpR';
  const d = await inv(env, uid), have = d[f] | 0;
  if (have <= 0 && !b.pay) throw new Error('no_item');
  const h = await myCell(env, uid);
  let want = null;
  if (mode === 'adv') {
    if (!Number.isFinite(b.x) || !Number.isFinite(b.y)) throw new Error('no_target');
    want = cellOf(b.x, b.y); if (!okCell(want[0], want[1])) throw new Error('bad_target');
    if (h && h.k === ckey(want[0], want[1])) throw new Error('same');
  }
  /* نخصم الأداة بنفس الكتابة اللي تحجز المكان (لو فشل الحجز ما ينخصم شي) */
  const extra = have > 0 ? [wSet('srv/' + uid, { [f]: have - 1 }, [f], { updateTime: d._t })] : [];
  const got = await place(env, uid, want, h ? h.k : null, mode === 'rnd' && h ? [h.x, h.y] : null, extra, mode === 'adv');
  if (!got) throw new Error(mode === 'adv' ? 'taken' : 'full');
  const left = { tpA: d.tpA | 0, tpR: d.tpR | 0 }; if (have > 0) left[f] = have - 1;
  return { x: got.x, y: got.y, used: have > 0 ? 'item' : 'gems', ...left };
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(o) });
    const url = new URL(req.url);
    if (url.pathname === '/' || url.pathname === '/ping') {
      let sa = false, pid = '';
      try { const k = JSON.parse(env.FIREBASE_SA || ''); sa = !!(k.private_key && k.client_email); pid = k.project_id || ''; } catch (e) {}
      return json({ ok: true, name: 'arsh-server', key: sa, project: pid, at: Date.now() }, 200, o);
    }
    if (req.method !== 'POST') return json({ ok: false, err: 'method' }, 405, o);
    const uid = await whoIs(req);
    if (!uid) return json({ ok: false, err: 'auth' }, 401, o);
    let b = {}; try { b = await req.json(); } catch (e) {}
    try {
      if (url.pathname === '/home') return json({ ok: true, ...(await apiHome(env, uid, b)) }, 200, o);
      if (url.pathname === '/move') return json({ ok: true, ...(await apiMove(env, uid, b)) }, 200, o);
    } catch (e) { return json({ ok: false, err: String(e.message || e) }, 500, o); }
    return json({ ok: false, err: 'not_found' }, 404, o);
  }
};
