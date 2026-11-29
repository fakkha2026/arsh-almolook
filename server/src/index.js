/* ===== السيرفر الحارس لعرش الملوك 🛡️ =====
   الجوال يطلب، والحارس يشيك ويقرر ويكتب بقاعدة البيانات.
   السر FIREBASE_SA (مفتاح حساب الخدمة) ينحط من إعدادات Cloudflare، ما ينكتب هنا أبداً. */
const ORIGINS = ['https://fakkha2026.github.io'];
const cors = o => ({
  'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0],
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  'Vary': 'Origin'
});
const json = (d, s, o) => new Response(JSON.stringify(d), { status: s || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(o) } });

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
    return json({ ok: false, err: 'not_found' }, 404, o);
  }
};
