/* ===== السيرفر الحارس لعرش الملوك 🛡️ =====
   الجوال يطلب، والحارس يشيك ويقرر ويكتب بقاعدة البيانات.
   السر FIREBASE_SA (مفتاح حساب الخدمة) ينحط من إعدادات Cloudflare، ما ينكتب هنا أبداً. */
const PID = 'arsh-almolook';
const ADMIN = 'o5js8T8pWJPMcrik4ny4H00LjZK2';
const SUP_MAX = 50000, SUP_WEEK = 7 * 864e5; /* حد دعم الموارد للاعبين */
const ORIGINS = ['https://fakkha2026.github.io'];
const FS = `https://firestore.googleapis.com/v1/projects/${PID}/databases/(default)/documents`;
const MS = 1000, REG = 100, CELL = 10, PMAX = 500;                 /* الخريطة ٢٠٠٠×٢٠٠٠، كل لاعب ياخذ خانة ١٠×١٠ */
const ZONE = { x0: 281, x1: 565, y0: 465, y1: 749 };  /* منطقة البداية (نفس اللي باللعبة) */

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
/* ١٦ ديسمبر: عوائق الخريطة الجديدة (شجر/جبال/ماء) ١٠٠×١٠٠ خانة — الخانة مسدودة لو فيه عائق داخل مساحة القلعة نفسها حول نصها (يمين ويسار ١٤، فوق ١٤، تحت ٦) بدل دايرة ٢٠ — عشان الأماكن الفاضية اللي تكفي قلعة تصير متاحة + أماكن ممنوع البناء اللي حددها المطوّر (BMK) + أماكن فتحها المطوّر (OMK) تنفتح دايماً */
const SMK = (() => { const b = atob('/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////38//gfv/////////+Hh//wA//w/////x/wAD//H/5/D/////AAAH//8//n//////8AAH//+D/4///////4AAf//Af/j///////gAD//+B/+P//////+AAf//4H/4f//////4AB///gP/wH/////+AAH//+H//v//8f//8AAH//4/3f//////f8AAf/+D////////9/wAB//4P7+f/f///3/AAAf/APP4/8D///f+AAB/wAA/g/z///9/4AADgAAD/g+P/f/3/gAAAAAAA+AA////P+AAAAAAAH4AD/////4AAAAAAAfgD//////gAAAAAAA+Af/////+AAAAAAAAAB//////4AAAAAAAAAH//////gAAAADwAAAf///B/+AAAAAfh4AAA//8H/gAB8AH/ngAAAH/w/+AAHwAf/eAAAB//D/4AA/AB/94AAAH/8P/AAH8AH/3gAAA//w/8AAf/gf+AAAAH//H/gAB/+AfngAAA//8//gAB/4AAeeAAD//z/+AAA/gAB74AAP//f//AAD+AAAPgAA//9//+AAPwAAA+AAD//3//+fu+AAAB4AAP//H//////AAAAA8A//9//////8AAAAHwB/////////wAAAAfA////4f////AAAAB8D////j////8DwAADgP/////////wfgAAAA////////H/D/AA4AD///////8/8P8ADgAB/////g8D/w/wAAAAD////+DwP/D/AAAAAP////8AB/8H4AAAAA/////wAP/4PAAAAAAP////AD//gAAAAAAAf8//gAP//AAAAAAAB/z//+A//+AAAAAAAH/A4f4A//4AAAAAAAf8Hh/gH//gAB4AAAd/w+P+A//8AAPwAAB//P//4D//8AA/AAAD/8///AP//4AD8AAAf/z/wAAf//wPjwAAD//P/gAA///A+PAAAP/8/+8AP//8D/9wAA/////wB///gP9/AAB/////AH//+AH/8AAD////8AP//wAd/wAAD////wAD/+AHn/AAAP////AAP/gAeP8AAA////8AAAAAB//gAAD////wAAAAAAf+AAAP///+AAAAAAB/4AAHf///4AAAAAADwAAA/////AAAAAAAHAAAD////8AAAAAAAcAAAf////wAAAAAAAAAAB////+AAAAAAAAAAAH///+OAAAA8AA+AAAf/8+44AAAHwAf4AAB//z/zgAAAf+H/+PgH//P/AAAAD/8//4+Af/8H8AAAP/////74AH/wf+AAH//////vgAf/f4/wA//////+AAB/9+//gH//////4AAD////+Af//////AAAP/x//4B///+//8AAH//P//AD///w//AAA//w//4AH//gAD8AAH//D//AAP4+AAPwAA///f/8AADj4AAfAAH/////gfe8AAAB/98/////8f9/wP/gB//z/////x///j/+H////////////+//+f////////////////////////////////////////////////////////////////////////8='), a = new Uint8Array(10000); for (let i = 0; i < 10000; i++) a[i] = (b.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1; return a; })();
/* ١٧ ديسمبر: الخريطة كبرت يسار ٤٤٠ (x من -٤٤٠) — خانات cx من -٤٤ لين ٦ من صورة القطع الجديدة (٥١×١٠٠) */
const XMIN = -440, XC = XMIN / CELL;
const SMKL = (() => { const b = atob('///////////////////////////////////////////////////////////////+/////w//g8P//+P/8AP///5//gB////v/8AP///9//gB////j//wB///4f//+P//8B///////wP///////h////////n/4f//3/+/+AB/+////wAP/3///8P3/+/4+/9///3/H3/h//+/4+/+A//3/3///D///////4f///////H///////+7////////P///////wAf////x+AD////+AAA/////wAAH/8H//AAA//gP/4AAH/wAH/wAB//AA//gAf/4AD/+AD//wAf/wA//+AD/+AH//wAf/gA//+AB/4AB//gAPgAA//8AB8AB///8AAHAf///4B94/////APv/////7h9/////4cPgH////j54A////8fAH3////7+//f///n///7///48P//f///Dh//5wf/gAP/4AD/+AD//AAB/wA//wAAf+AH88AAH/gA8OAAD/8AAD8AAf/wAAf4AD/+AAD/4Af/4AA//AD//gAH/+D///gP//x////h4P+P///8PP5x////8P/H3///7///+//////v/x/////8P/////////////////////////////////z///////+f///////4H///////gef//////Dz///f//4ef/8D///AAf/w///AAD//3//4AH//////AA///8f/AA//////4AHj/+///OA8//g/PxwAH/4//APAA//////8Dv//////7/////////////////////////////////////////////////////////////A='), a = new Uint8Array(5100); for (let i = 0; i < 5100; i++) a[i] = (b.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1; return a; })();
const okCell = (cx, cy) => cx >= XC + 1 && cy >= 1 && cx < MS / CELL - 1 && cy < MS / CELL - 1 && !(cx < 7 ? SMKL[cy * 51 + cx - XC] : SMK[cy * 100 + cx]) && Math.hypot(ctr(cx) - MS / 2, ctr(cy) - MS / 2) > 40; /* حول قلعة الظلام محجوز */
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
/* ١٥ ديسمبر: القلاع كبرت ×٣ — بين كل لاعبين حقيقيين مسافة ٤٥ على الأقل عشان القلاع ما تدخل في بعض */
const PDIST = 35; // مسافة القلاع (كانت ٤٥) — ~٣٧٠ لاعب بالخريطة الكبيرة
const occ = async env => (await listIds(env, 'cells').catch(() => [])).filter(c => c.uid && c.x && c.x > XMIN);
const crowded = (O, uid, x, y, older) => O.some(o => o.uid !== uid && Math.hypot(o.x - x, o.y - y) < PDIST && (!older || (o.t || 0) < older));
async function place(env, uid, want, old, avoid, extra, exact, near) {
  const tries = [], O = await occ(env);
  if (want) for (const c of ring(want[0], want[1], exact ? 0 : near ? 6 : 9)) tries.push(c);
  /* ١٦ ديسمبر: ما فيه منطقة بداية للحضارات — اللاعب ينحط بأي مكان فاضي */
  if (false) for (let i = 0; i < 40; i++) { const c = [rnd(Math.ceil(ZONE.x0 / CELL), Math.floor((ZONE.x1 - CELL / 2) / CELL)), rnd(Math.ceil(ZONE.y0 / CELL), Math.floor((ZONE.y1 - CELL / 2) / CELL))]; if (Math.hypot(ctr(c[0]) - MS / 2, ctr(c[1]) - MS / 2) < 110) continue; if (!avoid || Math.hypot(ctr(c[0]) - avoid[0], ctr(c[1]) - avoid[1]) >= 40) tries.push(c); }
  if (!exact && !near) for (let i = 0; i < 120; i++) { const c = [rnd(XC + 2, MS / CELL - 3), rnd(2, MS / CELL - 3)]; if (Math.hypot(ctr(c[0]) - MS / 2, ctr(c[1]) - MS / 2) >= 110) tries.push(c); }
  const seen = new Set();
  for (const [cx, cy] of tries) {
    const k = ckey(cx, cy); if (seen.has(k) || !okCell(cx, cy) || crowded(O, uid, ctr(cx), ctr(cy))) continue; seen.add(k);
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
  if (pub && pub.x && pub.x > XMIN && pub.y > 0) { const [cx, cy] = cellOf(pub.x, pub.y); const c = await getDoc(env, 'cells/' + ckey(cx, cy)); if (c && c.uid === uid) return { k: ckey(cx, cy), x: pub.x, y: pub.y, t: c.t || 0 }; }
  return null;
}
/* ١٤ ديسمبر: الخريطة كبرت ٦٠٠←١٢٠٠ (×٢+٣٨)، وبعدها ١٢٠٠←٢٤٠٠ (×٢). مرة وحدة لكل تكبير: كل خانة لاعب ومكانه وأراضي التحالفات تنتقل.
   اللي يطيح داخل فقاعة قلعة الظلام (نص قطر ١١٠) ينزاح لبرّاها بنفس الاتجاه */
let REMAPPED = false;
async function remap(env) {
  if (REMAPPED) return;
  const w = await getDoc(env, 'config/world', true);
  if (w && w.ms === MS) { REMAPPED = true; return; }
  const lock = await commit(env, [wSet('config/world', { ms: MS, at: Date.now() }, null, w ? { updateTime: w._t } : { exists: false })]);
  if (!lock) return;
  const old = w && w.ms ? w.ms : 600, mul = MS / old, add = old === 600 ? 38 : 0;
  const f = v => Math.max(1, Math.min(MS - 1, Math.round((+v || 0) * mul + add)));
  const out = (x, y) => { const c = MS / 2, dx = x - c, dy = y - c, d = Math.hypot(dx, dy); if (d >= 108) return [x, y]; const a = d ? Math.atan2(dy, dx) : 1; return [Math.round(c + Math.cos(a) * 112), Math.round(c + Math.sin(a) * 112)]; };
  const cells = await listIds(env, 'cells'), used = new Set(), sets = [];
  for (const c of cells) {
    if (!c.uid) continue;
    let [cx, cy] = cellOf(...out(f(c.x), f(c.y)));
    for (const [a, bb] of ring(cx, cy, 8)) { if (Math.hypot(ctr(a) - MS / 2, ctr(bb) - MS / 2) < 108) continue; if (!used.has(ckey(a, bb)) && okCell(a, bb)) { cx = a; cy = bb; break; } }
    used.add(ckey(cx, cy));
    sets.push(wSet('cells/' + ckey(cx, cy), { uid: c.uid, x: ctr(cx), y: ctr(cy), t: Date.now() }), wSet('pub/' + c.uid, { x: ctr(cx), y: ctr(cy) }, ['x', 'y']));
  }
  const dels = cells.map(c => wDel('cells/' + c.id));
  for (let i = 0; i < dels.length; i += 400) await commit(env, dels.slice(i, i + 400));
  for (let i = 0; i < sets.length; i += 400) await commit(env, sets.slice(i, i + 400));
  const als = await listIds(env, 'alliances').catch(() => []), aw = [];
  for (const a of als) {
    const T = a.terr; if (!T) continue;
    const m = o => o && Number.isFinite(+o.x) ? { ...o, x: f(o.x), y: f(o.y) } : o;
    aw.push(wSet('alliances/' + a.id, { terr: { ...T, fort: m(T.fort), farm: m(T.farm), flags: (T.flags || []).map(m), traps: (T.traps || []).map(m) } }, ['terr']));
  }
  for (let i = 0; i < aw.length; i += 400) await commit(env, aw.slice(i, i + 400));
  await commit(env, [wSet('config/world', { n: sets.length / 2 | 0 }, ['n'])]).catch(() => {});
  REMAPPED = true;
}
/* ١٧ ديسمبر: تنظيف مرة وحدة — كل قلعة على مكان ممنوع (شجر/صخر/ماء/حول قلعة الظلام) تنتقل لأقرب مكان متاح،
   وصاحبها ياخذ نقل متقدم مجاني تعويض (comp) يختار فيه مكانه */
const FXV = '1217b';
let FIXED = false;
async function fixBad(env) {
  if (FIXED) return;
  const w = await getDoc(env, 'config/world', true);
  if (w && w.fx === FXV) { FIXED = true; return; }
  const lock = await commit(env, [wSet('config/world', { fx: FXV }, ['fx'], w ? { updateTime: w._t } : { exists: false })]);
  if (!lock) return;
  const cells = (await listIds(env, 'cells').catch(() => [])).filter(c => c.uid);
  const O = cells.filter(c => c.x > XMIN).map(c => ({ uid: c.uid, x: c.x, y: c.y, t: c.t || 0 })), used = new Set(cells.map(c => c.id));
  const near = (uid, x, y) => O.some(o => o.uid !== uid && Math.hypot(o.x - x, o.y - y) < PDIST);
  for (const c of cells) {
    const [cx, cy] = c.x > XMIN ? cellOf(c.x, c.y) : [0, 0];
    if (c.x > XMIN && okCell(cx, cy)) continue;
    let to = null;
    for (const [a, bb] of ring(cx, cy, 40)) if (okCell(a, bb) && !used.has(ckey(a, bb)) && !near(c.uid, ctr(a), ctr(bb))) { to = [a, bb]; break; }
    if (!to) for (let i = 0; i < 4000 && !to; i++) { const a = rnd(XC + 1, MS / CELL - 2), bb = rnd(1, MS / CELL - 2); if (okCell(a, bb) && !used.has(ckey(a, bb)) && !near(c.uid, ctr(a), ctr(bb))) to = [a, bb]; }
    if (!to) continue;
    const k = ckey(to[0], to[1]), x = ctr(to[0]), y = ctr(to[1]);
    const d = await inv(env, c.uid);
    const ok = await commit(env, [wSet('cells/' + k, { uid: c.uid, x, y, t: c.t || Date.now() }, null, { exists: false }), wDel('cells/' + c.id), wSet('pub/' + c.uid, { x, y }, ['x', 'y']), wSet('srv/' + c.uid, { tpA: (d.tpA | 0) + 1, comp: 1 }, ['tpA', 'comp'])]).catch(() => false);
    if (ok) { used.add(k); used.delete(c.id); const o = O.find(o => o.uid === c.uid); if (o) { o.x = x; o.y = y; } else O.push({ uid: c.uid, x, y }); }
  }
  FIXED = true;
}
async function apiHome(env, uid, b) {
  const d = await inv(env, uid);
  const out = { tpA: d.tpA | 0, tpR: d.tpR | 0 };
  /* تعويض النقل: نبلغه مرة وحدة */
  if (d.comp) { out.comp = 1; await commit(env, [wSet('srv/' + uid, { comp: 0 }, ['comp'])]).catch(() => {}); }
  /* لو عنده مكان محجوز من قبل يرجع له نفسه */
  const h = await myCell(env, uid);
  if (h) {
    /* ١٥ ديسمبر: لو مكانه صار على شجر/صخر/ماء (بعد تكبير القلاع) ينتقل تلقائي لأقرب خانة فاضية */
    const [hx, hy] = cellOf(h.x, h.y);
    /* اللي جا متأخر (خانته أحدث) هو اللي ينتقل لو فيه لاعب أقدم منه قريب */
    if (okCell(hx, hy) && !crowded(await occ(env), uid, h.x, h.y, h.t || Date.now())) return { x: h.x, y: h.y, ...out };
    const mv = await place(env, uid, [hx, hy], h.k, null, [wSet('srv/' + uid, { tpA: (d.tpA | 0) + 1 }, ['tpA'])]);
    if (mv) { out.tpA = (d.tpA | 0) + 1; return { x: mv.x, y: mv.y, moved: 1, comp: 1, ...out }; }
    return { x: h.x, y: h.y, ...out };
  }
  /* أول مرة: نحاول نعطيه نفس مكانه اللي بجواله أو أقرب مكان فاضي */
  const W = await getDoc(env, 'config/world', true).catch(() => null);
  if (W && (W.n | 0) >= PMAX) throw new Error('full');
  const want = Number.isFinite(b.x) && Number.isFinite(b.y) ? cellOf(Math.max(XMIN, Math.min(MS - 1, b.x)), Math.max(0, Math.min(MS - 1, b.y))) : null;
  const got = await place(env, uid, want, null, null);
  if (!got) throw new Error('full');
  await commit(env, [wSet('config/world', { n: ((W && W.n) | 0) + 1 }, ['n'])]).catch(() => {});
  return { x: got.x, y: got.y, ...out };
}
/* النقل: adv متقدم (يختار المكان) أو rnd عشوائي. يستهلك أداة، ولو ما عنده يدفع جواهر (pay) */
async function apiMove(env, uid, b) {
  const near = b.mode === 'near', mode = b.mode === 'adv' || near ? 'adv' : 'rnd', f = mode === 'adv' ? 'tpA' : 'tpR';
  const d = await inv(env, uid), have = d[f] | 0;
  if (have <= 0 && !b.pay) throw new Error('no_item');
  const h = await myCell(env, uid);
  let want = null;
  if (mode === 'adv') {
    if (!Number.isFinite(b.x) || !Number.isFinite(b.y)) throw new Error('no_target');
    want = cellOf(b.x, b.y); if (!okCell(want[0], want[1])) throw new Error('bad_target');
    if (h && h.k === ckey(want[0], want[1]) && !near) throw new Error('same');
  }
  /* نخصم الأداة بنفس الكتابة اللي تحجز المكان (لو فشل الحجز ما ينخصم شي) */
  const extra = have > 0 ? [wSet('srv/' + uid, { [f]: have - 1 }, [f], { updateTime: d._t })] : [];
  const got = await place(env, uid, want, h ? h.k : null, mode === 'rnd' && h ? [h.x, h.y] : null, extra, mode === 'adv' && !near, near);
  if (!got) throw new Error(near ? 'no_near' : mode === 'adv' ? 'taken' : 'full');
  const left = { tpA: d.tpA | 0, tpR: d.tpR | 0 }; if (have > 0) left[f] = have - 1;
  return { x: got.x, y: got.y, used: have > 0 ? 'item' : 'gems', ...left };
}


/* ---------- التحالفات الحقيقية 🛡️ ----------
   alliances/{aid}: الاسم والرمز والقائد وعدد الأعضاء ومفتوح/بطلب
   alliances/{aid}/mem/{uid}: رتبة العضو (١–٥) ووقت انضمامه
   alliances/{aid}/req/{uid}: طلبات الانضمام
   pub/{uid}.aid و.ar: تحالف اللاعب ورتبته (ما يغيرها إلا الحارس) */
const AMAX = 100;
const norm = v => String(v || '').trim().toLowerCase().normalize('NFKC').replace(/[ً-ٰٟـ‌-‏]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[\s\/\.#\[\]]+/g, '');
const aidNew = () => { const c = 'abcdefghijkmnpqrstuvwxyz23456789'; let s = ''; for (let i = 0; i < 12; i++) s += c[Math.floor(Math.random() * c.length)]; return s; };
async function listIds(env, path) {
  const out = []; let tok = '';
  for (let i = 0; i < 10; i++) {
    const r = await fetch(`${FS}/${path}?pageSize=300${tok ? '&pageToken=' + tok : ''}`, { headers: { Authorization: 'Bearer ' + await saToken(env) } });
    if (!r.ok) throw new Error('fs_list ' + r.status);
    const j = await r.json();
    for (const d of j.documents || []) { const o = { id: d.name.split('/').pop(), ...fromF(d.fields) }; Object.defineProperty(o, '_t', { value: d.updateTime }); out.push(o); }
    if (!j.nextPageToken) break; tok = j.nextPageToken;
  }
  return out;
}
/* تحالف اللاعب الحالي (لو مسجل بملفه بس مو عضو فعلاً نعتبره بدون تحالف) */
async function myAly(env, uid) {
  const pub = await getDoc(env, 'pub/' + uid);
  const aid = pub && pub.aid; if (!aid) return null;
  const m = await getDoc(env, `alliances/${aid}/mem/${uid}`, true); if (!m) return null;
  const a = await getDoc(env, 'alliances/' + aid, true); if (!a) return null;
  return { aid, a, m, r: m.r | 0 };
}
/* صيد الدب: كل ضربة تنحسب لصاحبها (أقصى ضربة ٣ أضعاف قوته، وضربة كل ٢٠ ثانية) */
const BEAR_T = 30 * 60e3, BEAR_CD = 2 * 864e5;
async function bearHit(env, uid, aid, b, now) {
  const pub = await getDoc(env, 'pub/' + uid) || {};
  const dmg = Math.max(0, Math.min(Math.max(2e5, (pub.pw | 0) * 3), Math.round(+b.dmg || 0)));
  for (let k = 0; k < 4; k++) {
    const a = await getDoc(env, 'alliances/' + aid, true); const tr = a && a.terr && Array.isArray(a.terr.traps) ? a.terr.traps[b.i | 0] : null;
    const ev = tr && tr.ev; if (!ev || now < ev.s || now > ev.e + 120e3) throw new Error('b_off');
    ev.d = ev.d || {}; ev.n = ev.n || {}; ev.l = ev.l || {};
    if (now - (ev.l[uid] || 0) < 20e3) throw new Error('slow');
    ev.d[uid] = (ev.d[uid] || 0) + dmg; ev.n[uid] = String(pub.nm || 'حاكم').slice(0, 20); ev.l[uid] = now;
    const ok = await commit(env, [wSet('alliances/' + aid, { terr: a.terr }, ['terr'], { updateTime: a._t })]);
    if (ok) return { dmg, tot: ev.d[uid] };
  }
  throw new Error('busy');
}
/* ٢٣ ديسمبر: الحشد الحقيقي بين أعضاء التحالف. محفوظ داخل ملف التحالف (ral) فيوصل كل الأعضاء لحظياً.
   بعد until ما أحد يدخل ولا يطلع، فكل جوال يحسب نفس النتيجة: مجموع قوة الجيوش × بحث القائد مقابل قوة الهدف */
const RAL_KEEP = 3 * 864e5, RAL_MAX = 10, RAL_MEM = 30, RAL_PW = 2e10;
const ralBp = t => t.pal ? 0 : t.k === 'city' ? t.pw : !t.f && t.lv >= 26 ? 300000000 : !t.f && t.lv >= 21 ? 110870244 : (t.lv * t.lv * 120 + 800) * (t.f ? 3 : 1);
const num = (v, a, z) => Math.max(a, Math.min(z, Number.isFinite(+v) ? +v : a));
function ralTarget(o) {
  if (!o || typeof o !== 'object' || !['bar', 'city'].includes(o.k)) throw new Error('bad_target');
  const t = { k: o.k, x: Math.round(num(o.x, XMIN, MS) * 100) / 100, y: Math.round(num(o.y, 0, MS) * 100) / 100, lv: Math.round(num(o.lv, 1, 30)), nm: String(o.nm || '').slice(0, 20) };
  if (o.k === 'city') { t.pw = Math.round(num(o.pw, 1, 1e9)); t.civ = String(o.civ || 'ar').replace(/[^a-z]/g, '').slice(0, 4); }
  else { if (o.f) t.f = 1; if (o.pal) { t.pal = 1; if (Number.isFinite(o.twr)) t.twr = Math.round(num(o.twr, 0, 9)); if (o.thr) t.thr = String(o.thr).replace(/[^a-z]/g, '').slice(0, 4); } else if (!t.f && t.lv < 21) throw new Error('bad_target'); }
  return t;
}
async function rally(env, uid, aid, op, b, now) {
  const pub = await getDoc(env, 'pub/' + uid) || {}, nm = String(pub.nm || 'حاكم').slice(0, 20), pw = Math.round(num(b.pw, 0, RAL_PW));
  if (op !== 'rleave' && !(pw > 0)) throw new Error('r_pw');
  const tg = op === 'rnew' ? ralTarget(b.o) : null, id0 = String(b.id || ''), nid = 'r' + now.toString(36) + Math.floor(Math.random() * 1296).toString(36);
  if (op !== 'rnew' && !/^r[a-z0-9]{4,20}$/.test(id0)) throw new Error('r_off');
  for (let k = 0; k < 6; k++) {
    now = Date.now();
    const a = await getDoc(env, 'alliances/' + aid, true); if (!a) throw new Error('no_ally');
    const R = a.ral || {}, set = {}, mask = [], open = Object.entries(R).filter(([, r]) => r && r.until > now);
    let id = id0, out;
    if (op !== 'rleave' && open.some(([, r]) => r.j && r.j[uid])) throw new Error('r_in');
    if (op === 'rnew') {
      if (open.length >= RAL_MAX) throw new Error('r_max');
      if (open.some(([, r]) => r.o.x === tg.x && r.o.y === tg.y)) throw new Error('r_same');
      id = nid; const w = [5, 10, 30, 60].includes(b.w) ? b.w : 5;
      out = { u: uid, nm, tn: String(b.tn || '').slice(0, 40), o: tg, bp: ralBp(tg), hx: num(b.hx, XMIN, MS), hy: num(b.hy, 0, MS), mul: num(b.mul, 1, 1.5), t: now, until: now + w * 60e3, j: { [uid]: { nm, pw, t: now } } };
      for (const [q, r] of Object.entries(R)) if (!r || !(r.until > now - RAL_KEEP)) mask.push('ral.' + q);
    } else {
      const r = R[id]; if (!r || r.until <= now) throw new Error('r_off');
      if (op === 'rjoin') { if (Object.keys(r.j || {}).length >= RAL_MEM) throw new Error('r_full'); r.j = { ...r.j, [uid]: { nm, pw, t: now } }; out = r; }
      else if (r.u === uid) out = null;
      else { if (!r.j || !r.j[uid]) return { id, ral: r }; delete r.j[uid]; out = r; }
    }
    mask.push('ral.' + id); if (out) set[id] = out;
    if (await commit(env, [wSet('alliances/' + aid, { ral: set }, mask, { updateTime: a._t })])) return { id, ral: out };
    await new Promise(f => setTimeout(f, 60 + Math.random() * 180));
  }
  throw new Error('busy');
}
/* قصر الملوك بنص الخريطة: يفتح كل خميس ٧ المغرب (بتوقيت السعودية) لين الجمعة ١ الفجر.
   التحالف اللي يكسر الحامية يحتله، وأعضاؤه يعزّزونه، واللي ماسكه وقت القفل هو ملك الأسبوع */
const PAL = { x: 500, y: 500, r: 16 }, PAL_AT = 16 * 3600e3, PAL_DUR = 6 * 3600e3, WK = 7 * 864e5, PAL_G0 = 10e6;
const palWk = now => Math.floor((now - PAL_AT) / WK) * WK + PAL_AT; /* بداية آخر فتح (الخميس ١٦:٠٠ UTC) */
async function palHit(env, uid, aid, a, b, now) {
  const ws = palWk(now); if (now - ws > PAL_DUR + 60e3) throw new Error('p_off');
  const pub = await getDoc(env, 'pub/' + uid) || {};
  const n = Math.max(1, Math.min(30, b.n | 0 || 1)), ap0 = Math.max(0, Math.min(Math.max(3e5, (pub.pw | 0) * 3) * n, Math.round(+b.ap || 0)));
  /* القلاع الصغيرة: كل وحدة يمسكها التحالف بنفس الحرب = +١٠٪ */
  /* انلغت ١٤ ديسمبر */ const tw = 0;
  const ap = Math.round(ap0 * (1 + TWR_B * tw));
  for (let k = 0; k < 4; k++) {
    const d = await getDoc(env, 'config/palace', true), P = d ? { ...d } : {}, pre = d ? { updateTime: d._t } : { exists: false };
    if (P.wk !== ws) { if (P.wk) P.last = { wk: P.wk, h: P.h || null, d: P.d || {}, n: P.n || {}, a: P.a || {} }; if (P.h && P.wk) P.win = { ...P.h, wk: P.wk }; P.wk = ws; P.g = P.h ? Math.max(+P.g || 0, PAL_G0 / 2) : PAL_G0; P.l = {}; P.d = {}; P.n = {}; P.a = {}; }
    P.l = P.l || {}; if (now - (P.l[uid] || 0) < 30e3) throw new Error('slow');
    P.l[uid] = now; let res;
    /* المساهمة بالحرب (هجوم + تعزيز) لكل لاعب: الجوائز حسب الترتيب */
    P.d = P.d || {}; P.n = P.n || {}; P.a = P.a || {};
    P.d[uid] = (P.d[uid] || 0) + ap; P.n[uid] = String(pub.nm || 'حاكم').slice(0, 20); P.a[uid] = aid;
    const mine = P.h && P.h.aid === aid;
    if (mine) { P.g = Math.min(PAL_G0 * 20, Math.round((+P.g || 0) + ap * .5)); res = 'reinf'; }
    else if (ap > (+P.g || 0)) { P.h = { aid, tg: String(a.tg || ''), nm: String(a.nm || ''), at: now, by: String(pub.nm || 'حاكم').slice(0, 20), lu: String(a.lead || '') }; P.g = Math.round(Math.max(PAL_G0 / 4, ap * .6)); res = 'cap'; }
    else { P.g = Math.max(Math.round(PAL_G0 / 10), Math.round((+P.g || 0) - ap * .5)); res = 'fail'; }
    const ok = await commit(env, [wSet('config/palace', P, null, pre)]);
    if (ok) return { res, pal: P };
  }
  throw new Error('busy');
}
/* ١٤ ديسمبر: القلاع الصغيرة الخمس حول قلعة الظلام — تفتح مع حربها، اللي يكسر الحامية يمسكها، وتعطي تحالفه +١٠٪ على قلعة الظلام */
const TWR_G0 = 2e6, TWR_B = .1;
async function twrHit(env, uid, aid, a, b, now) {
  const i = b.i | 0; if (i < 0 || i > 4) throw new Error('bad');
  const ws = palWk(now); if (now - ws > PAL_DUR + 60e3) throw new Error('p_off');
  const pub = await getDoc(env, 'pub/' + uid) || {};
  const n = Math.max(1, Math.min(30, b.n | 0 || 1)), ap = Math.max(0, Math.min(Math.max(3e5, (pub.pw | 0) * 3) * n, Math.round(+b.ap || 0)));
  const path = 'config/twr_' + i;
  for (let k = 0; k < 4; k++) {
    const d = await getDoc(env, path, true), P = d ? { ...d } : {}, pre = d ? { updateTime: d._t } : { exists: false };
    if (P.wk !== ws) { P.wk = ws; P.h = null; P.g = TWR_G0; P.l = {}; }
    P.l = P.l || {}; if (now - (P.l[uid] || 0) < 30e3) throw new Error('slow');
    P.l[uid] = now; let res;
    const mine = P.h && P.h.aid === aid;
    if (mine) { P.g = Math.min(TWR_G0 * 20, Math.round((+P.g || 0) + ap * .5)); res = 'reinf'; }
    else if (ap > (+P.g || 0)) { P.h = { aid, tg: String(a.tg || ''), nm: String(a.nm || ''), at: now }; P.g = Math.round(Math.max(TWR_G0 / 4, ap * .6)); res = 'cap'; }
    else { P.g = Math.max(Math.round(TWR_G0 / 10), Math.round((+P.g || 0) - ap * .5)); res = 'fail'; }
    const ok = await commit(env, [wSet(path, P, null, pre)]);
    if (ok) return { res, twr: P };
  }
  throw new Error('busy');
}
/* ١٤ ديسمبر: عرش الملك — لكل حضارة عرش بنص منطقتها، يفتح كل ٣ أيام ساعتين (٤–٦ العصر بتوقيت السعودية).
   ما يدخله إلا تحالفات نفس الحضارة (حضارة قائد التحالف)، والتحالف اللي يمسكه أطول وقت بالفعالية يصير له العرش لين الفعالية الجاية */
const THR_CIV = ['ar', 'fr', 'es', 'mn', 'vk'], THR_AT = 13 * 3600e3, THR_P = 3 * 864e5, THR_DUR = 2 * 3600e3, THR_G0 = 3e6;
const thrWin = now => Math.floor((now - THR_AT) / THR_P) * THR_P + THR_AT;
function thrBest(P) { const T = { ...(P.t || {}) }; if (P.h) T[P.h.aid] = (T[P.h.aid] || 0) + Math.max(0, P.wk + THR_DUR - P.h.at); let b = null, bt = 0; for (const k in T) if (T[k] > bt) { bt = T[k]; b = k; } return b ? { aid: b, ms: bt, ...((P.tn || {})[b] || {}) } : null; }
async function thrHit(env, uid, aid, a, b, now) {
  throw new Error('p_off'); /* ١٦ ديسمبر: العروش الخمسة انشالت */
  const c = String(b.c || ''); if (!THR_CIV.includes(c)) throw new Error('bad');
  const ws = thrWin(now); if (now - ws > THR_DUR + 60e3) throw new Error('p_off');
  const lp = await getDoc(env, 'pub/' + (a.lead || '')) || {}; if (lp.civ !== c) throw new Error('t_civ');
  const pub = await getDoc(env, 'pub/' + uid) || {};
  const n = Math.max(1, Math.min(30, b.n | 0 || 1)), ap = Math.max(0, Math.min(Math.max(3e5, (pub.pw | 0) * 3) * n, Math.round(+b.ap || 0)));
  const path = 'config/thr_' + c;
  for (let k = 0; k < 4; k++) {
    const d = await getDoc(env, path, true), P = d ? { ...d } : {}, pre = d ? { updateTime: d._t } : { exists: false };
    if (P.wk !== ws) { if (P.wk) { P.own = thrBest(P); P.last = { wk: P.wk, d: P.d || {}, n: P.n || {}, a: P.a || {}, own: P.own }; } P.wk = ws; P.h = null; P.g = THR_G0; P.t = {}; P.tn = {}; P.l = {}; P.d = {}; P.n = {}; P.a = {}; }
    P.l = P.l || {}; if (now - (P.l[uid] || 0) < 30e3) throw new Error('slow');
    P.l[uid] = now; let res;
    P.d = P.d || {}; P.n = P.n || {}; P.a = P.a || {}; P.t = P.t || {}; P.tn = P.tn || {};
    P.d[uid] = (P.d[uid] || 0) + ap; P.n[uid] = String(pub.nm || 'حاكم').slice(0, 20); P.a[uid] = aid;
    const mine = P.h && P.h.aid === aid;
    if (mine) { P.g = Math.min(THR_G0 * 20, Math.round((+P.g || 0) + ap * .5)); res = 'reinf'; }
    else if (ap > (+P.g || 0)) {
      if (P.h) P.t[P.h.aid] = (P.t[P.h.aid] || 0) + Math.max(0, now - P.h.at);
      P.h = { aid, tg: String(a.tg || ''), nm: String(a.nm || ''), at: now, lu: String(a.lead || '') }; P.tn[aid] = { tg: P.h.tg, nm: P.h.nm, lu: P.h.lu };
      P.g = Math.round(Math.max(THR_G0 / 4, ap * .6)); res = 'cap';
    } else { P.g = Math.max(Math.round(THR_G0 / 10), Math.round((+P.g || 0) - ap * .5)); res = 'fail'; }
    const ok = await commit(env, [wSet(path, P, null, pre)]);
    if (ok) return { res, thr: P };
  }
  throw new Error('busy');
}
/* موارد التحالف تزيد بالساعة بعد ما يكتمل الحصن: ٢٠٠٠ + ٥٠٠ لكل راية مكتملة */
function tAcc(T, now) {
  if (T.fort && T.fort.end <= now) { const from = Math.max(T.at || now, T.fort.end), dt = Math.min(24 * 3600, Math.max(0, (now - from) / 1000)); const rate = (2000 + 500 * T.flags.filter(f => f.end <= now).length) * (1 + (T.rb || 0)); T.ar = (T.ar || 0) + rate * dt / 3600; }
  T.at = now;
}
const pubAly = (uid, aid, r, a) => wSet('pub/' + uid, { aid: aid || '', ar: r || 0, al: a ? a.tg : '', an: a ? a.nm : '' }, ['aid', 'ar', 'al', 'an']);
async function apiAly(env, uid, op, b) {
  const now = Date.now();
  if (op === 'create') {
    const nm = String(b.nm || '').trim().slice(0, 16), tg = String(b.tg || '').trim().slice(0, 4);
    if (nm.length < 2 || tg.length < 2) throw new Error('bad_name');
    if (await myAly(env, uid)) throw new Error('in_ally');
    /* الاسم والرمز: لو محجوزين لشخص ما عنده تحالف بهالاسم (حجز قديم) ينتقلون له */
    const own = async (coll, v, fld) => {
      const k = norm(v), d = await getDoc(env, `${coll}/${k}`);
      if (!d || d.uid === uid) return wSet(`${coll}/${k}`, { uid, v: String(v).slice(0, 24), t: now });
      const o = await myAly(env, d.uid);
      if (o && norm(o.a[fld]) === k) throw new Error(coll === 'anames' ? 'name_taken' : 'tag_taken');
      return wSet(`${coll}/${k}`, { uid, v: String(v).slice(0, 24), t: now });
    };
    const w1 = await own('anames', nm, 'nm'), w2 = await own('atags', tg, 'tg');
    const pub0 = await getDoc(env, 'pub/' + uid) || {};
    const aid = aidNew(), A = { nm, tg, lead: uid, n: 1, c: now, open: false, mode: 'req', mlv: 0, mpw: 0, pw: pub0.pw | 0 };
    await commit(env, [wSet('alliances/' + aid, A, null, { exists: false }), wSet(`alliances/${aid}/mem/${uid}`, { r: 5, j: now }), pubAly(uid, aid, 5, A), w1, w2]);
    return { aid };
  }
  if (op === 'join') {
    const aid = String(b.aid || ''); if (!aid) throw new Error('no_ally');
    if (await myAly(env, uid)) throw new Error('in_ally');
    const a = await getDoc(env, 'alliances/' + aid, true); if (!a) throw new Error('no_ally');
    const mode = a.mode || (a.open ? 'open' : 'req');
    if (mode === 'req') { await commit(env, [wSet(`alliances/${aid}/req/${uid}`, { t: now })]); return { req: 1 }; }
    if (mode === 'cond') { const p = await getDoc(env, 'pub/' + uid) || {}; if ((p.th | 0) < (a.mlv | 0) || (p.pw | 0) < (a.mpw | 0)) throw new Error('cond'); }
    if ((a.n | 0) >= AMAX) throw new Error('full');
    const ok = await commit(env, [wSet('alliances/' + aid, { n: (a.n | 0) + 1 }, ['n'], { updateTime: a._t }), wSet(`alliances/${aid}/mem/${uid}`, { r: 1, j: now }), wDel(`alliances/${aid}/req/${uid}`), pubAly(uid, aid, 1, a)]);
    if (!ok) throw new Error('busy');
    return { aid };
  }
  /* قبول دعوة: يدخل التحالف على طول بدون شروط */
  if (op === 'accinv') {
    const aid = String(b.aid || ''); if (!aid) throw new Error('no_ally');
    const inv = await getDoc(env, `inv/${uid}/a/${aid}`); if (!inv) throw new Error('no_inv');
    if (await myAly(env, uid)) throw new Error('in_ally');
    const a = await getDoc(env, 'alliances/' + aid, true); if (!a) { await commit(env, [wDel(`inv/${uid}/a/${aid}`)]); throw new Error('no_ally'); }
    if ((a.n | 0) >= AMAX) throw new Error('full');
    const ok = await commit(env, [wSet('alliances/' + aid, { n: (a.n | 0) + 1 }, ['n'], { updateTime: a._t }), wSet(`alliances/${aid}/mem/${uid}`, { r: 1, j: now }), wDel(`alliances/${aid}/req/${uid}`), wDel(`inv/${uid}/a/${aid}`), pubAly(uid, aid, 1, a)]);
    if (!ok) throw new Error('busy'); return { aid };
  }
  if (op === 'unreq') { const aid = String(b.aid || ''); if (aid) await commit(env, [wDel(`alliances/${aid}/req/${uid}`)]); return {}; }
  const me = await myAly(env, uid); if (!me) throw new Error('no_ally');
  const { aid, a, r } = me;
  /* دعوة لاعب (القائد والنواب) */
  if (op === 'invite') {
    if (r < 4) throw new Error('rank');
    const u = String(b.u || ''); if (!u || u === uid) throw new Error('self');
    if (await myAly(env, u)) throw new Error('in_ally_t');
    const pub = await getDoc(env, 'pub/' + uid) || {};
    await commit(env, [wSet(`inv/${u}/a/${aid}`, { aid, nm: a.nm, tg: a.tg, from: String(pub.nm || 'حاكم').slice(0, 20), t: now })]);
    return {};
  }
  if (op === 'accept' || op === 'reject') {
    if (r < 4) throw new Error('rank');
    const u = String(b.u || ''); const q = await getDoc(env, `alliances/${aid}/req/${u}`); if (!q) throw new Error('no_req');
    if (op === 'reject') { await commit(env, [wDel(`alliances/${aid}/req/${u}`)]); return {}; }
    if (await myAly(env, u)) { await commit(env, [wDel(`alliances/${aid}/req/${u}`)]); throw new Error('in_ally'); }
    if ((a.n | 0) >= AMAX) throw new Error('full');
    const ok = await commit(env, [wSet('alliances/' + aid, { n: (a.n | 0) + 1 }, ['n'], { updateTime: a._t }), wSet(`alliances/${aid}/mem/${u}`, { r: 1, j: now }), wDel(`alliances/${aid}/req/${u}`), pubAly(u, aid, 1, a)]);
    if (!ok) throw new Error('busy'); return {};
  }
  if (op === 'leave') {
    if (r === 5 && (a.n | 0) > 1) {
      const L = (await listIds(env, `alliances/${aid}/mem`)).filter(m => m.id !== uid).sort((x, y) => (y.r | 0) - (x.r | 0) || (x.j || 0) - (y.j || 0));
      const nx = L[0];
      if (nx) {
        const ok = await commit(env, [wSet('alliances/' + aid, { n: (a.n | 0) - 1, lead: nx.id }, ['n', 'lead'], { updateTime: a._t }), wDel(`alliances/${aid}/mem/${uid}`), wSet(`alliances/${aid}/mem/${nx.id}`, { r: 5 }, ['r']), pubAly(uid, '', 0), wSet('pub/' + nx.id, { ar: 5 }, ['ar'])]);
        if (!ok) throw new Error('busy'); return { left: 1, lead: nx.id };
      }
    }
    if (r === 5) {
      /* آخر واحد: التحالف ينحذف واسمه ورمزه يتحررون */
      const reqs = await listIds(env, `alliances/${aid}/req`).catch(() => []);
      await commit(env, [wDel('alliances/' + aid), wDel(`alliances/${aid}/mem/${uid}`), ...reqs.map(q => wDel(`alliances/${aid}/req/${q.id}`)), pubAly(uid, '', 0), wDel('anames/' + norm(a.nm)), wDel('atags/' + norm(a.tg))]);
      return { left: 1, gone: 1 };
    }
    const ok = await commit(env, [wSet('alliances/' + aid, { n: Math.max(0, (a.n | 0) - 1) }, ['n'], { updateTime: a._t }), wDel(`alliances/${aid}/mem/${uid}`), pubAly(uid, '', 0)]);
    if (!ok) throw new Error('busy'); return { left: 1 };
  }
  if (op === 'kick') {
    const u = String(b.u || ''); if (u === uid) throw new Error('self');
    const t = await getDoc(env, `alliances/${aid}/mem/${u}`); if (!t) throw new Error('no_mem');
    if (r < 4 || (t.r | 0) >= r) throw new Error('rank');
    const ok = await commit(env, [wSet('alliances/' + aid, { n: Math.max(0, (a.n | 0) - 1) }, ['n'], { updateTime: a._t }), wDel(`alliances/${aid}/mem/${u}`), pubAly(u, '', 0)]);
    if (!ok) throw new Error('busy'); return {};
  }
  if (op === 'rank') {
    if (r < 4) throw new Error('rank');
    const u = String(b.u || ''), nr = b.r | 0; if (u === uid || nr < 1 || nr > 5) throw new Error('bad');
    const t = await getDoc(env, `alliances/${aid}/mem/${u}`); if (!t) throw new Error('no_mem');
    /* R4: يرقّي R1–R2 بس لين R3، وما ينزّل */
    if (r === 4 && ((t.r | 0) >= 3 || nr > 3 || nr <= (t.r | 0))) throw new Error('rank');
    if (nr === 5) {
      await commit(env, [wSet(`alliances/${aid}/mem/${u}`, { r: 5 }, ['r']), wSet(`alliances/${aid}/mem/${uid}`, { r: 4 }, ['r']), wSet('alliances/' + aid, { lead: u }, ['lead']), wSet('pub/' + u, { ar: 5 }, ['ar']), wSet('pub/' + uid, { ar: 4 }, ['ar'])]);
      return {};
    }
    await commit(env, [wSet(`alliances/${aid}/mem/${u}`, { r: nr }, ['r']), wSet('pub/' + u, { ar: nr }, ['ar'])]);
    return {};
  }
  /* أرض التحالف (الحصن والرايات والمزرعة) محفوظة بالسيرفر عشان كل الأعضاء يشوفونها */
  if (op === 'bhit') return bearHit(env, uid, aid, b, now);
  if (op === 'rnew' || op === 'rjoin' || op === 'rleave') return rally(env, uid, aid, op, b, now);
  if (op === 'pal') return palHit(env, uid, aid, a, b, now);
  if (op === 'thr') return thrHit(env, uid, aid, a, b, now);
  if (op === 'twr') return twrHit(env, uid, aid, a, b, now);
  if (op === 'terr' || op === 'tdel' || op === 'tmig' || op === 'bstart') {
    const T0 = a.terr || null;
    const T = T0 ? { fort: T0.fort || null, flags: Array.isArray(T0.flags) ? T0.flags : [], farm: T0.farm || null, traps: Array.isArray(T0.traps) ? T0.traps : [], ar: +T0.ar || 0, at: +T0.at || now, rb: +T0.rb || 0 } : null;
    const save = async t => { const ok = await commit(env, [wSet('alliances/' + aid, { terr: t }, ['terr'], { updateTime: a._t })]); if (!ok) throw new Error('busy'); return { terr: t }; };
    if (T) tAcc(T, now);
    const xy = v => Math.max(1, Math.min(MS - 1, Math.round(+v || 0))), xyX = v => Math.max(XMIN + 1, Math.min(MS - 1, Math.round(+v || 0)));
    if (op === 'tmig') {
      if (r < 4) throw new Error('rank'); if (T && T.fort) return { terr: T };
      const f = b.fort; if (!f) throw new Error('bad');
      const it = o => ({ x: xyX(o.x), y: xy(o.y), end: Math.min(now + 3600e3, +o.end || now), dur: Math.max(1, +o.dur | 0) });
      return save({ fort: it(f), flags: (Array.isArray(b.flags) ? b.flags : []).slice(0, 25).map(it), farm: null, traps: [], ar: Math.max(0, Math.min(5e6, +b.ar || 0)), at: now, rb: Math.max(0, Math.min(1, +b.rb || 0)) });
    }
    if (op === 'tdel') {
      if (r !== 5) throw new Error('rank'); if (!T || !T.fort) throw new Error('bad');
      if (b.k === 'fort') return save(null);
      if (b.k === 'farm') { T.farm = null; return save(T); }
      if (b.k === 'trap') { const j = T.traps.findIndex(f => f.x === (b.x | 0) && f.y === (b.y | 0)); if (j < 0) throw new Error('bad'); T.traps.splice(j, 1); return save(T); }
      const i = T.flags.findIndex(f => f.x === (b.x | 0) && f.y === (b.y | 0)); if (i < 0) throw new Error('bad');
      T.flags.splice(i, 1); return save(T);
    }
    if (r < 4) throw new Error('rank');
    const k = b.k, x = xyX(b.x), y = xy(b.y), sp = Math.max(0.4, Math.min(1, +b.sp || 1)), t = T || { fort: null, flags: [], farm: null, traps: [], ar: 0, at: now, rb: 0 };
    if (Number.isFinite(+b.rb)) t.rb = Math.max(0, Math.min(1, +b.rb));
    /* صيد الدب: القائد أو النائب يبدأه، ٣٠ دقيقة، والفخ يرتاح يومين */
    if (op === 'bstart') {
      const tr = t.traps[b.i | 0]; if (!tr || tr.end > now) throw new Error('bad');
      if ((tr.cd || 0) > now) throw new Error('b_cd');
      tr.ev = { s: now, e: now + BEAR_T, d: {}, n: {} }; tr.cd = now + BEAR_CD; return save(t);
    }
    if (k === 'fort') {
      if (t.fort) throw new Error('t_has');
      const d = Math.round(1800 * sp); t.fort = { x, y, end: now + d * 1000, dur: d }; t.ar = 20000; t.at = now; return save(t);
    }
    if (!t.fort || t.fort.end > now) throw new Error('t_fort');
    const near = (cx, cy, rr) => Math.hypot(x - cx, y - cy) <= rr;
    if (k === 'flag') {
      const cap = Math.max(5, Math.min(25, b.cap | 0));
      if (t.flags.length >= cap) throw new Error('t_cap'); if (t.ar < 10000) throw new Error('t_ar');
      if (near(t.fort.x, t.fort.y, 9) || t.flags.some(f => near(f.x, f.y, 4))) throw new Error('t_near');
      if (!(near(t.fort.x, t.fort.y, 24) || t.flags.some(f => near(f.x, f.y, 13)))) throw new Error('t_far');
      const d = Math.round(600 * sp); t.ar -= 10000; t.flags.push({ x, y, end: now + d * 1000, dur: d }); return save(t);
    }
    if (k === 'trap') {
      if (t.traps.length >= 2) throw new Error('t_trap');
      if (near(t.fort.x, t.fort.y, 9) || t.flags.some(f => near(f.x, f.y, 4)) || (t.farm && near(t.farm.x, t.farm.y, 5)) || t.traps.some(f => near(f.x, f.y, 5))) throw new Error('t_near');
      if (!(near(t.fort.x, t.fort.y, 20) || t.flags.some(f => f.end <= now && near(f.x, f.y, 9)))) throw new Error('t_out');
      const d = Math.round(600 * sp); t.traps.push({ x, y, end: now + d * 1000, dur: d, cd: 0 }); return save(t);
    }
    if (k === 'farm') {
      if (t.farm) throw new Error('t_farm');
      if (t.traps.some(f => near(f.x, f.y, 5))) throw new Error('t_near');
      if (near(t.fort.x, t.fort.y, 9) || t.flags.some(f => near(f.x, f.y, 4))) throw new Error('t_near');
      if (!(near(t.fort.x, t.fort.y, 20) || t.flags.some(f => f.end <= now && near(f.x, f.y, 9)))) throw new Error('t_out');
      const d = Math.round(600 * sp); t.farm = { x, y, t: ['food', 'wood', 'stone', 'gold'].includes(b.t) ? b.t : 'food', end: now + d * 1000, dur: d }; return save(t);
    }
    throw new Error('bad');
  }
  /* المساعدة: صاحب الشغل يطلب، وكل عضو يساعد مرة وحدة بس، وما أحد يساعد نفسه */
  if (op === 'ask') {
    const L = Array.isArray(b.jobs) ? b.jobs.slice(0, 20) : [];
    const pub = await getDoc(env, 'pub/' + uid) || {};
    const w = [];
    for (const j of L) {
      const k = String(j.k || '').replace(/[^\w-]/g, '').slice(0, 40); if (!k) continue;
      const end = +j.end || 0, dur = Math.max(0, +j.dur || 0); if (end <= now) continue;
      w.push([`alliances/${aid}/help/${uid}_${k}`, { u: uid, nm: String(pub.nm || 'حاكم').slice(0, 20), k, jn: String(j.jn || '').slice(0, 40), end, dur, n: 0, mx: Math.max(1, Math.min(40, j.mx | 0)), by: [], t: now }]);
    }
    let ok = 0;
    for (const [path, d] of w) {
      if (await commit(env, [wSet(path, d, null, { exists: false })])) { ok++; continue; }
      /* نفس المبنى بمستوى جديد: الطلب القديم خلص وقته، نبدله */
      const o = await getDoc(env, path, true);
      if (o && (o.end || 0) <= now && await commit(env, [wSet(path, d, null, { updateTime: o._t })])) ok++;
    }
    return { n: ok };
  }
  if (op === 'help') {
    const L = (await listIds(env, `alliances/${aid}/help`)).filter(d => d.u !== uid && !(d.by || []).includes(uid) && (d.n | 0) < (d.mx | 0) && (d.end || 0) > now).slice(0, 60);
    let n = 0;
    for (const d of L) if (await commit(env, [wSet(`alliances/${aid}/help/${d.id}`, { n: (d.n | 0) + 1, by: [...(d.by || []), uid] }, ['n', 'by'], { updateTime: d._t })])) n++;
    /* تنظيف: الطلبات اللي خلص وقتها أو خلصت مساعداتها من زمان */
    const old = (await listIds(env, `alliances/${aid}/help`).catch(() => [])).filter(d => (d.end || 0) < now - 3600e3).slice(0, 30);
    if (old.length) await commit(env, old.map(d => wDel(`alliances/${aid}/help/${d.id}`))).catch(() => {});
    return { n };
  }
  /* هدايا التحالف: لما عضو يفتح صندوق ذهبي أو يهزم حصن برابرة، توصل هدية لكل الأعضاء (حد ٢٠ بالساعة لكل لاعب) */
  if (op === 'gift') {
    const WHY = ['فتح صندوق ذهبي', 'هزم حصن برابرة', 'اشترى حزمة'];
    const why = WHY.includes(b.why) ? b.why : WHY[1], r = b.r ? 1 : 0;
    const sv = await inv(env, uid), q = (sv.gq || []).filter(t => t > now - 3600e3);
    if (q.length >= 20) return { skip: 1 };
    const pub = await getDoc(env, 'pub/' + uid) || {};
    const gid = now * 100 + Math.floor(Math.random() * 100);
    const old = (await listIds(env, `alliances/${aid}/gifts`).catch(() => [])).filter(d => (d.t || 0) < now - 24 * 3600e3).slice(0, 30);
    await commit(env, [wSet(`alliances/${aid}/gifts/${gid}`, { gid, r, why, from: String(pub.nm || 'حاكم').slice(0, 20), u: uid, t: now }), wSet('srv/' + uid, { gq: [...q, now] }, ['gq']), ...old.map(d => wDel(`alliances/${aid}/gifts/${d.id}`))]);
    return { gid };
  }
  /* دعم الموارد (مركز التجارة): لعضو بنفس التحالف بس، والموارد توصله ببريده لما يوصل التاجر */
  if (op === 'send') {
    const to = String(b.u || ''); if (!to || to === uid) throw new Error('bad');
    if (!(await getDoc(env, `alliances/${aid}/mem/${to}`))) throw new Error('not_mem');
    const R = {}; let tot = 0;
    for (const k of ['food', 'wood', 'stone', 'gold']) { const v = Math.max(0, Math.floor(+((b.r || {})[k]) || 0)); if (v) { R[k] = v; tot += v; } }
    if (!tot) throw new Error('bad'); if (tot > 1250000) throw new Error('cap');
    const dev = uid === ADMIN;
    /* اللاعبين (غير المطوّر): أقصى شي ٥٠ ألف بالمرة، ودعم وحد بالأسبوع */
    if (!dev && tot > SUP_MAX) throw new Error('cap50');
    const sv = await inv(env, uid), q = (sv.sq || []).filter(t => t > now - 3600e3);
    if (!dev && sv.sw && now - sv.sw < SUP_WEEK) throw new Error('week:' + (SUP_WEEK - (now - sv.sw)));
    if (q.length >= 30) throw new Error('slow');
    const p1 = await getDoc(env, 'pub/' + uid) || {}, p2 = await getDoc(env, 'pub/' + to) || {};
    const d = Math.hypot((p1.x | 0) - (p2.x | 0), (p1.y | 0) - (p2.y | 0));
    const dur = Math.round(Math.max(6, Math.min(360, d * 0.4))) * 1000, arr = now + dur;
    const id = 'tr' + now + Math.floor(Math.random() * 1000);
    await commit(env, [wSet(`users/${to}/inbox/${id}`, { cmd: 'res', r: R, from: String(p1.nm || 'حاكم').slice(0, 20), arr, at: now }), wSet('srv/' + uid, dev ? { sq: [...q, now] } : { sq: [...q, now], sw: now }, dev ? ['sq'] : ['sq', 'sw'])]);
    return { dur, a: [p1.x | 0, p1.y | 0], b: [p2.x | 0, p2.y | 0], sw: dev ? 0 : now };
  }
  if (op === 'pw') {
    if (a.pwAt && now - a.pwAt < 5 * 60e3) return { pw: a.pw | 0 };
    const M = await listIds(env, `alliances/${aid}/mem`);
    let pw = 0; for (const m of M) { const p = await getDoc(env, 'pub/' + m.id); pw += (p && p.pw) | 0; }
    await commit(env, [wSet('alliances/' + aid, { pw, pwAt: now, n: M.length }, ['pw', 'pwAt', 'n'])]);
    return { pw };
  }
  if (op === 'set') {
    if (r < 4) throw new Error('rank');
    const p = {}; if (typeof b.open === 'boolean') p.open = b.open; if (typeof b.ds === 'string') p.ds = b.ds.slice(0, 200);
    if (['open', 'cond', 'req'].includes(b.mode)) { p.mode = b.mode; p.open = b.mode !== 'req'; }
    if (Number.isFinite(b.mlv)) p.mlv = Math.max(0, Math.min(30, b.mlv | 0));
    if (Number.isFinite(b.mpw)) p.mpw = Math.max(0, Math.min(2e9, Math.round(b.mpw)));
    if (!Object.keys(p).length) return {};
    await commit(env, [wSet('alliances/' + aid, p, Object.keys(p))]); return {};
  }
  throw new Error('not_found');
}

/* ===== ٣٠ ديسمبر: الهجوم بين اللاعبين الحقيقيين (القواعد معتمدة منه: رايز + النجاة) =====
   السيرفر يقرأ مدينة المدافع المحفوظة، يحسب النتيجة، ويرسلها له ببريده (cmd:'hit'). srv/{uid} فيه: pv = الضربات اللي ما طبقها جواله، bu/du/dt = الحريق والمتانة، rf = التعزيزات */
const PV_FIRE = 30 * 60e3, PV_FMAX = 3 * 3600e3, PV_PW = 600, PV_RF = 5, PV_FIX = 30 * 60e3;
const pvDur = th => 3600 + 360 * th;                 /* متانة المدينة بالثواني: قاعة ١٠ ساعتين حريق، قاعة ٢٥ ثلاث ساعات ونص */
const pvSafe = sto => 10000 * sto * sto;             /* اللي يحميه المستودع من كل مورد */
const RES4 = ['food', 'wood', 'stone', 'gold'], SUMV = o => Object.values(o || {}).reduce((a, v) => a + (+v || 0), 0);
async function pvCity(env, uid) {
  const d = await getDoc(env, 'users/' + uid); if (!d) return null;
  let act = 0; try { act = (JSON.parse(d.sahra_ch || 'null') || {}).act | 0; } catch (e) {}
  try { const S = JSON.parse(d[act ? 'sahra_city@' + act : 'sahra_city'] || 'null'); return S && S.blds ? S : null; } catch (e) { return null; }
}
const pvLv = (S, t) => (S.blds.find(b => b.t === t) || { lv: 0 }).lv | 0;
function pvFire(sv, th, now) {                        /* وين وصل الحريق والمتانة الحين */
  const mx = pvDur(th); let du = sv.dt ? +sv.du : mx, bu = +sv.bu || 0, t = +sv.dt || now;
  const b1 = Math.max(t, Math.min(now, bu)); du -= (b1 - t) / 1000;
  if (du <= 0) return { du: 0, bu: 0, mx, dead: 1 };
  if (now > b1) du = Math.min(mx, du + (now - b1) / 4000);
  return { du: Math.round(du), bu: bu > now ? bu : 0, mx };
}
/* المتانة وصلت صفر: المدينة تنتقل لمكان عشوائي بعيد */
async function pvThrow(env, to, now) {
  const h = await myCell(env, to); if (!h) return null;
  return place(env, to, null, h.k, [h.x, h.y], [wSet('srv/' + to, { du: 0, bu: 0, dt: 0 }, ['du', 'bu', 'dt']), wSet('pub/' + to, { bu: 0 }, ['bu'])]);
}
async function pvLook(env, uid, to) {
  if (!/^[\w-]{6,128}$/.test(to) || to === uid) throw new Error('p_bad');
  const [A, D] = [await getDoc(env, 'pub/' + uid) || {}, await getDoc(env, 'pub/' + to)];
  if (!D || !(D.x > XMIN)) throw new Error('p_gone');
  if (A.aid && A.aid === D.aid) throw new Error('p_ally');
  const S = await pvCity(env, to); if (!S || !S.dfp) throw new Error('p_old');
  if (Math.max(+S.shield || 0, +D.sh || 0) > Date.now()) throw new Error('p_sh');
  return { A, D, S };
}
/* قوة وموارد المدافع بعد خصم الضربات اللي ما وصلت جواله للحين */
function pvNow(S, sv) {
  const P = (sv.pv || []).filter(h => h.t > (+S.hitAt || 0)), res = {}; let keep = 1;
  for (const r of RES4) res[r] = Math.max(0, Math.floor(+(S.res || {})[r] || 0));
  for (const h of P) { keep *= 1 - h.f; for (const r of RES4) res[r] = Math.max(0, res[r] - (+(h.r || {})[r] || 0)); }
  const th = Math.max(1, pvLv(S, 'th')), rf = Object.entries(sv.rf || {}).map(([u, q]) => ({ u, ...q }));
  const own = (+S.dfp.p || 0) * keep, help = rf.reduce((a, q) => a + q.pw * q.k, 0);
  return { P, res, keep, th, rf, own, help, dp: Math.max(1, Math.round((own + help) * (1 + th / 100))), safe: pvSafe(pvLv(S, 'sto')) };
}
const pvName = p => String(p.nm || 'حاكم').slice(0, 20);
async function apiPvp(env, uid, op, b) {
  let now = Date.now(); const to = String(b.to || '');
  if (op === 'st') {
    const S = await pvCity(env, uid), sv = await inv(env, uid); if (!S) throw new Error('bad');
    const F = pvFire(sv, Math.max(1, pvLv(S, 'th')), now); let mv = null;
    if (F.dead) mv = await pvThrow(env, uid, now);
    return { ...F, mv: mv ? [mv.x, mv.y] : null, fx: +sv.fx || 0, rf: Object.entries(sv.rf || {}).map(([u, q]) => ({ u, nm: q.nm, n: Math.round(q.n * q.k) })) };
  }
  if (op === 'douse' || op === 'fix') {
    for (let k = 0; k < 4; k++) {
      now = Date.now(); const S = await pvCity(env, uid), sv = await inv(env, uid); if (!S) throw new Error('bad');
      const F = pvFire(sv, Math.max(1, pvLv(S, 'th')), now); if (F.dead) { const mv = await pvThrow(env, uid, now); return { ...F, mv: mv ? [mv.x, mv.y] : null }; }
      if (op === 'fix') { if (+sv.fx > now) throw new Error('p_fix'); F.du = Math.min(F.mx, Math.round(F.du + F.mx * .25)); } else F.bu = 0;
      const p = { du: F.du, bu: F.bu, dt: now }; if (op === 'fix') p.fx = now + PV_FIX;
      if (await commit(env, [wSet('srv/' + uid, p, Object.keys(p), { updateTime: sv._t }), wSet('pub/' + uid, { bu: F.bu }, ['bu'])])) return { ...F, fx: p.fx || +sv.fx || 0 };
    }
    throw new Error('busy');
  }
  if (op === 'rein') {
    const [A, D] = [await getDoc(env, 'pub/' + uid) || {}, await getDoc(env, 'pub/' + to) || {}];
    if (to === uid || !A.aid || A.aid !== D.aid) throw new Error('not_mem');
    const n = Math.floor(num(b.n, 0, 5e6)), pw = Math.round(num(b.pw, 0, n * PV_PW)); if (!n || !pw) throw new Error('bad');
    for (let k = 0; k < 4; k++) {
      const sv = await inv(env, to), rf = sv.rf || {}; if (rf[uid]) throw new Error('p_rin'); if (Object.keys(rf).length >= PV_RF) throw new Error('p_rfull');
      if (await commit(env, [wSet('srv/' + to, { rf: { [uid]: { nm: pvName(A), n, pw, k: 1, t: now } } }, ['rf.`' + uid + '`'], { updateTime: sv._t }), wSet(`users/${to}/inbox/rf${now}${uid.slice(0, 4)}`, { c: 'aly', t: '🛡️ وصلك تعزيز من ' + pvName(A), b: `${pvName(A)} أرسل ${n.toLocaleString('en')} جندي يدافعون عن مدينتك.`, from: pvName(A), at: now })])) return { n };
    }
    throw new Error('busy');
  }
  if (op === 'rback') {
    for (let k = 0; k < 4; k++) {
      const sv = await inv(env, to), q = (sv.rf || {})[uid]; if (!q) return { k: 1 };
      if (await commit(env, [wSet('srv/' + to, {}, ['rf.`' + uid + '`'], { updateTime: sv._t })])) return { k: q.k };
    }
    throw new Error('busy');
  }
  if (op === 'go') {                                  /* الجيش طلع: تنبيه أحمر للمدافع */
    const { A } = await pvLook(env, uid, to), sv = await inv(env, uid); if (+sv.pg && now - sv.pg < 3000) throw new Error('slow');
    await commit(env, [wSet('srv/' + uid, { pg: now }, ['pg']), wSet(`users/${to}/inbox/in${now}${uid.slice(0, 4)}`, { cmd: 'inc', nm: pvName(A), al: String(A.al || '').slice(0, 6), arr: now + num(b.ms, 1000, 3600e3), at: now })]);
    return {};
  }
  if (op === 'spy') {
    const { A, D, S } = await pvLook(env, uid, to), sv = await inv(env, uid); if (+sv.ps && now - sv.ps < 3000) throw new Error('slow');
    const N = pvNow(S, await inv(env, to)), tr = {}, res = {};
    for (const u of ['inf', 'arc', 'cav', 'sie']) tr[u] = Math.round((+(S.troops || {})[u] || 0) * N.keep);
    for (const r of RES4) res[r] = Math.max(0, N.res[r] - N.safe);
    await commit(env, [wSet('srv/' + uid, { ps: now }, ['ps']), wSet(`users/${to}/inbox/sp${now}${uid.slice(0, 4)}`, { c: 'sys', t: '🔍 تجسسوا على مدينتك', b: `${pvName(A)}${A.al ? ' [' + A.al + ']' : ''} أرسل كشّاف على مدينتك.`, from: 'برج المراقبة', at: now })]);
    return { nm: pvName(D), lv: N.th, dp: N.dp, tr, res, rf: N.rf.reduce((a, q) => a + Math.round(q.n * q.k), 0) };
  }
  if (op !== 'hit') throw new Error('not_found');
  const { A, D, S } = await pvLook(env, uid, to), n = Math.floor(num(b.n, 1, 5e6)), cap = Math.floor(num(b.cap, 0, n * 120)), ap = Math.round(num(b.ap, 1, n * PV_PW));
  const me = await pvCity(env, uid); if (!me) throw new Error('bad');
  if (n > (SUMV(me.troops) + SUMV(me.away)) * 1.1 + 2000) throw new Error('p_n');
  for (let k = 0; k < 6; k++) {
    now = Date.now(); const sv = await inv(env, to), as = await inv(env, uid), q = (as.hq || []).filter(t => t > now - 3600e3);
    if (q.length >= 40 || (q.length && now - q[q.length - 1] < 2000)) throw new Error('slow');
    let F = pvFire(sv, Math.max(1, pvLv(S, 'th')), now); if (F.dead) { await pvThrow(env, to, now); throw new Error('p_gone'); }
    const N = pvNow(S, sv), win = ap >= N.dp, f = Math.round((win ? .05 : .02 * Math.min(1, ap / N.dp)) * 1e4) / 1e4, loot = {};
    if (win) { const ex = {}; for (const r of RES4) ex[r] = Math.max(0, N.res[r] - N.safe); const tot = SUMV(ex), g = tot ? Math.min(1, cap / tot) : 0; for (const r of RES4) if (ex[r] * g >= 1) loot[r] = Math.floor(ex[r] * g); }
    const bu = win ? Math.min(now + PV_FMAX, Math.max(now, F.bu) + PV_FIRE) : F.bu, P = N.P.slice(-40), nT = SUMV(S.troops) * N.keep, kills = Math.round(nT * f) + N.rf.reduce((a, q) => a + Math.round(q.n * q.k * f), 0);
    P.push({ t: now, f, r: loot });
    const rf = {}, mask = ['pv', 'bu', 'du', 'dt']; for (const q of N.rf) { rf[q.u] = { k: Math.round(q.k * (1 - f) * 1e4) / 1e4 }; mask.push('rf.`' + q.u + '`.k'); }
    const id = 'ht' + now + uid.slice(0, 4), by = pvName(A), tg = String(A.al || '').slice(0, 6);
    const w = [wSet('srv/' + to, { pv: P, bu, du: F.du, dt: now, rf }, mask, { updateTime: sv._t }), wSet('pub/' + to, { bu }, ['bu']), wSet('srv/' + uid, { hq: [...q, now] }, ['hq'], { updateTime: as._t }),
      wSet(`users/${to}/inbox/${id}`, { cmd: 'hit', t: now, win: win ? 1 : 0, by, tg, civ: String(A.civ || 'ar').slice(0, 4), x: A.x || 0, y: A.y || 0, ap, dp: N.dp, f, r: loot, bu, du: F.du, mx: F.mx, rn: N.rf.length, at: now })];
    for (const q of N.rf) w.push(wSet(`users/${q.u}/inbox/${id}r`, { c: 'aly', t: (win ? '💀 سقط دفاع ' : '🛡️ صدّيتوا الهجوم عن ') + pvName(D), b: `${by} هاجم مدينة ${pvName(D)}. جيشك اللي يعززه انجرح منه ${Math.round(q.n * q.k * f).toLocaleString('en')} جندي.`, from: 'التحالف', at: now }));
    if (await commit(env, w)) return { win: win ? 1 : 0, dp: N.dp, loot, kills, bu, nm: pvName(D) };
    await new Promise(z => setTimeout(z, 60 + Math.random() * 180));
  }
  throw new Error('busy');
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(o) });
    const url = new URL(req.url);
    if (url.pathname === '/' || url.pathname === '/ping') {
      let sa = false, pid = '';
      try { const k = JSON.parse(env.FIREBASE_SA || ''); sa = !!(k.private_key && k.client_email); pid = k.project_id || ''; } catch (e) {}
      return json({ ok: true, name: 'arsh-server', v: FXV, key: sa, project: pid, at: Date.now() }, 200, o);
    }
    if (req.method !== 'POST') return json({ ok: false, err: 'method' }, 405, o);
    const uid = await whoIs(req);
    if (!uid) return json({ ok: false, err: 'auth' }, 401, o);
    let b = {}; try { b = await req.json(); } catch (e) {}
    try {
      await remap(env);
      await fixBad(env);
      if (url.pathname === '/home') return json({ ok: true, ...(await apiHome(env, uid, b)) }, 200, o);
      if (url.pathname === '/move') return json({ ok: true, ...(await apiMove(env, uid, b)) }, 200, o);
      if (url.pathname.startsWith('/pvp/')) return json({ ok: true, now: Date.now(), ...(await apiPvp(env, uid, url.pathname.slice(5), b)) }, 200, o);
      if (url.pathname.startsWith('/aly/')) return json({ ok: true, now: Date.now(), ...(await apiAly(env, uid, url.pathname.slice(5), b)) }, 200, o);
    } catch (e) { return json({ ok: false, err: String(e.message || e) }, 500, o); }
    return json({ ok: false, err: 'not_found' }, 404, o);
  }
};
