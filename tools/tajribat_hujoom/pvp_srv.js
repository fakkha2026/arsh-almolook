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

