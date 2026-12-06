/* notebook.js */
/* Колдовство — тетрадь: что не записал, то забыл (Ник 6.12: «Если твой герой не носит бумагу, он не может записать, где что видел.
   Подземелья и прочее станут видны, когда герой случайно зайдёт на эту клетку. Если ему говорили, что это, — видит название,
   а если нет — просто склеп, пещера, подвал. Чернила и бумага нужны, чтобы записывать всё. Туда и будут записываться важные
   события и заметки, а не в журнал. И если герой спросил, но прошла неделя, всё, что он не записал (запись идёт действием),
   стирается с памяти»; «только важное»; «5–20 записей на лист, чернил на 50»; «грамотность влияет, сколько записей на лист влезет»;
   «записал — знак остаётся»).
   • Тайные места (подземелья, пещеры, руины, остовы) на карте края — только найденные ногами, записанные или услышанные не больше
     недели назад. Услышал (сага открыла место, дело ведёт туда, C.nbHear) — знаешь имя; не слышал — «Склеп», «Пещера», «Подвал».
   • Важное (главная нить, взятые дела, услышанные места) — не в журнал, а в память: неделю помнишь, дальше — только записанное.
     Записать — действием в журнале, вкладка «Тетрадь». Лист — 5–20 записей (по грамоте пишущего), пузырёк чернил — на 50.
   • Дело без записи через неделю: дорогу к нему словами уже не помнишь. Только на карте края; в сетевой игре — по-старому. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, W = G.W, Q = (C && C.Q) || G.Q;
if (!R || !C || !W) return;
C.NB = Object.assign({MEM: 7, INK: 50, MIN: 5, MAX: 20, KINDS: ['подземелье', 'пещера', 'руины', 'остов'], off: false}, C.NB || {});
const K = () => C.NB;
const day = g => (g && g.day) || 1;
const camp = g => C.CAMPS[g.camp] || {};
const nodes = g => (camp(g).map || {}).nodes || {};
const on = g => !!(g && !g.net && !K().off && W.isHex && (() => { try { return W.isHex(g); } catch (e) { return false; } })());
const S = g => { const s = (g.nb = g.nb && typeof g.nb === 'object' ? g.nb : {}); s.N = s.N || []; s.P = s.P || []; s.heard = s.heard || {}; s.found = s.found || {}; s.wrote = s.wrote || {}; s.ifSeen = s.ifSeen || {};
  if (s.camp !== g.camp) { s.camp = g.camp; s.start = day(g); } if (s.sheet == null) s.sheet = 0; if (s.ink == null) s.ink = 0; return s; };
const team = g => (C.alive(g) || []).concat(g.mercs || []).filter(h => h && Array.isArray(h.inv));
const cnt = (g, id) => team(g).reduce((s, h) => s + h.inv.filter(x => x === id).length, 0);
const take = (g, id) => { for (const h of team(g)) { const i = h.inv.indexOf(id); if (i >= 0) { h.inv.splice(i, 1); return true; } } return false; };
const secret = n => !!n && K().KINDS.includes(n.kind);
/* как зовут место, о котором ничего не слышал */
C.nbPlain = n => { const s = (n && n.name) || ''; return /склеп|могильн|усыпальн/i.test(s) ? 'Склеп' : /подвал|погреб|подклет/i.test(s) ? 'Подвал' : /пещер|лаз|нор[аы]|грот/i.test(s) ? 'Пещера'
  : /руин|развалин|остов|пепелищ/i.test(s) ? 'Развалины' : /курган/i.test(s) ? 'Курган' : /башн/i.test(s) ? 'Башня' : n && n.kind === 'пещера' ? 'Пещера' : n && n.kind === 'руины' ? 'Развалины' : n && n.kind === 'остов' ? 'Остов' : 'Подземелье'; };

/* ---------- кто пишет и сколько влезет ---------- */
const lit = h => { try { return C.readsLang ? C.readsLang(h, 'nolgrim') || (h.langs || []).length > 0 && C.readsLang(h, (h.langs || [])[0]) : true; } catch (e) { return false; } };
C.nbWriter = g => (C.alive(g) || []).slice().sort((a, b) => ((lit(b) ? 10 : 0) + R.skill(b, 'Грамота') + R.mod(b.stats.int)) - ((lit(a) ? 10 : 0) + R.skill(a, 'Грамота') + R.mod(a.stats.int)))[0] || null;
C.nbPerSheet = h => { if (!h) return K().MIN; if (!lit(h)) return K().MIN; return Math.max(K().MIN, Math.min(K().MAX, 6 + Math.round(R.skill(h, 'Грамота') * 1.5) + R.mod(h.stats.int) * 2 + (C.profTier ? C.profTier(h, 'rech') * 2 : 0))); };
C.nbCan = g => { const s = S(g); return (s.sheet > 0 || cnt(g, 'pergament_list') > 0) && (s.ink > 0 || cnt(g, 'chernila_puzyrek') > 0); };
C.nbWhy = g => { const s = S(g); if (!(s.sheet > 0 || cnt(g, 'pergament_list') > 0)) return 'нет пергамента'; if (!(s.ink > 0 || cnt(g, 'chernila_puzyrek') > 0)) return 'нет чернил'; return ''; };
C.nbSupply = g => { const s = S(g), h = C.nbWriter(g); return {sheet: s.sheet, ink: s.ink, sheets: cnt(g, 'pergament_list'), inks: cnt(g, 'chernila_puzyrek'), writer: h, per: C.nbPerSheet(h), lit: !!(h && lit(h))}; };

/* ---------- память: что услышал и не записал ---------- */
const pend = (g, x) => { const s = S(g); if (s.P.some(y => y.key === x.key) || s.N.some(y => y.key === x.key)) return; s.P.push(Object.assign({d: day(g)}, x)); };
C.nbHear = function (g, node, why) { if (!on(g) || !node) return; const n = nodes(g)[node]; if (!n) return; const s = S(g); if (!s.heard[node]) s.heard[node] = day(g);
  if (secret(n) && !s.wrote[node] && !s.found[node]) pend(g, {key: 'node:' + node, k: 'node', node, t: `${n.name}${why ? ' — ' + why : ''}.`}); };
const remembers = (g, x) => day(g) - (x.d || 0) <= K().MEM;
C.nbPending = g => on(g) ? S(g).P.filter(x => remembers(g, x)) : [];
C.nbWrite = function (g, key) { if (!on(g)) return {err: 'тут не пишут'}; const s = S(g), L = key === 'all' ? C.nbPending(g) : C.nbPending(g).filter(x => x.key === key); if (!L.length) return {err: 'нечего записывать'};
  const h = C.nbWriter(g); let n = 0;
  for (const x of L) { if (s.sheet <= 0) { if (!take(g, 'pergament_list')) break; s.sheet = C.nbPerSheet(h); } if (s.ink <= 0) { if (!take(g, 'chernila_puzyrek')) break; s.ink = K().INK; }
    s.sheet--; s.ink--; s.P = s.P.filter(y => y.key !== x.key); s.N.push(Object.assign({}, x, {w: day(g), by: h ? h.name : ''})); if (x.k === 'node') s.wrote[x.node] = 1; if (x.k === 'job') s.wrote['job:' + x.job] = 1;
    if (x.k === 'main') { const ml = (g.mainLog = g.mainLog || []); if (!ml.some(e => e.t === x.t && e.day === x.d)) ml.push({day: x.d, t: x.t}); } n++; }
  if (!n) return {err: C.nbWhy(g) || 'нечем писать'}; return {n, left: L.length - n, why: L.length > n ? C.nbWhy(g) : ''}; };
C.nbWritten = g => on(g) ? S(g).N.slice() : [];
/* забывание: раз в день — что не записано и старше недели — уходит */
const tick = g => { const s = S(g); if (s.tickD === day(g)) return; s.tickD = day(g);
  const soon = s.P.filter(x => !x.warn && day(g) - (x.d || 0) === K().MEM); if (soon.length) { soon.forEach(x => { x.warn = 1; });
    const nm = soon.filter(x => x.k === 'node').length, jb = soon.filter(x => x.k === 'job').length, mn = soon.filter(x => x.k === 'main').length, ps = [];
    if (nm) ps.push(nm > 1 ? 'где были услышанные места' : 'где было услышанное место'); if (jb) ps.push(jb > 1 ? 'дорога к взятым делам' : 'дорога к взятому делу'); if (mn) ps.push('кое-что важное из сказанного');
    jn(g, `Память уже путается: ${ps.join(', ')}. Завтра это выветрится из головы — надо записать.`); }
  const gone = s.P.filter(x => !remembers(g, x)); if (!gone.length) return; s.P = s.P.filter(x => remembers(g, x)); s.lost = (s.lost || []).concat(gone.map(x => ({key: x.key, d: x.d}))).slice(-200);
  gone.filter(x => x.k === 'main').forEach(x => { if (g.mainLog) g.mainLog = g.mainLog.filter(e => !(e.t === x.t && e.day === x.d)); });
  const nm = gone.filter(x => x.k === 'node').length, jb = gone.filter(x => x.k === 'job').length, mn = gone.filter(x => x.k === 'main').length;
  const parts = []; if (nm) parts.push(nm > 1 ? 'где были услышанные места' : 'где было услышанное место'); if (jb) parts.push(jb > 1 ? 'как идти к взятым делам' : 'как идти к взятому делу'); if (mn) parts.push('кое-что важное из сказанного');
  if (parts.length) jn(g, `Прошла неделя — и из памяти стёрлось: ${parts.join(', ')}. Не записали.`); };
const jn = (g, t) => { try { g.journal.push({day: day(g), t}); if (g.journal.length > 200) g.journal.shift(); } catch (e) {} };

/* ---------- имена тайных мест: настоящее — если слышал или записал ---------- */
let CUR = null;
const known = (g, id) => { const s = S(g); return !!(s.wrote[id] || s.heard[id]); };
/* имя места для карты: настоящее — если слышал или записал; само имя в данных не трогаем (по нему строится общая карта) */
C.nbName = function (g, id) { const n = nodes(g)[id]; if (!n) return ''; if (!on(g) || !secret(n)) return n.name; try { if (known(g, id)) return n.name; } catch (e) { return n.name; } return C.nbPlain(n); };
/* ---------- видимость на карте ---------- */
const vn0 = W.visibleNode;
W.visibleNode = function (g, cell) { const id = vn0.apply(this, arguments); if (!id || !g) return id; CUR = g; if (!on(g)) return id; const n = nodes(g)[id]; if (!secret(n)) return id;
  const s = S(g); try { const p = W.pos(g); if (p && p.c === cell.c && p.r === cell.r) s.found[id] = 1; } catch (e) {} if (!s.found[id] && n.scene && g.visited && g.visited[n.scene]) s.found[id] = 1;
  if (s.found[id] || s.wrote[id]) return id;
  if (n.if && !s.ifSeen[id]) { s.ifSeen[id] = day(g); C.nbHear(g, id, 'о нём рассказали'); }
  if (!n.if && !camp(g).free && !s.ifSeen[id]) { s.ifSeen[id] = s.start || day(g); s.heard[id] = s.heard[id] || s.ifSeen[id]; pend(g, {key: 'node:' + id, k: 'node', node: id, t: n.name, d: s.ifSeen[id]}); }
  const h = s.heard[id]; if (h && day(g) - h <= K().MEM) return id; return null; };

/* ---------- дела: взял — помнишь неделю, записал — помнишь всегда ---------- */
if (Q && Q.accept) { const ac0 = Q.accept; Q.accept = function (g, j) { const r = ac0.apply(this, arguments);
  try { if (on(g) && j && j.status === 'open') { const t = (Q.title ? Q.title(j) : 'дело') + (Q.giverName ? ' — просит ' + Q.giverName(j) : ''); pend(g, {key: 'job:' + j.id, k: 'job', job: j.id, t});
      const n = nodes(g)[j.node]; if (secret(n)) C.nbHear(g, j.node, 'туда ведёт дело'); } } catch (e) {}
  return r; }; }
const jobForgot = (g, j) => { if (!on(g) || !j || !j.id) return false; const s = S(g); if (s.wrote['job:' + j.id]) return false; const tk = j.tookDay || day(g); return day(g) - tk > K().MEM && !s.P.some(x => x.key === 'job:' + j.id && remembers(g, x)); };
if (C.exRouteText) { const rt0 = C.exRouteText; C.exRouteText = function (g, j) { if (jobForgot(g, j)) return 'Как туда идти, уже не вспомнить: не записали.'; return rt0.apply(this, arguments); }; }
if (C.exJobTarget) { const jt0 = C.exJobTarget; C.exJobTarget = function (g, j) { if (jobForgot(g, j)) return null; return jt0.apply(this, arguments); }; }

/* ---------- важное — не в журнал, а в память ---------- */
const nt0 = C.note;
C.note = function (g, t) { const ml = g && g.mainLog ? g.mainLog.length : 0; const r = nt0.apply(this, arguments);
  try { if (on(g) && g.mainLog && g.mainLog.length > ml) { const e = g.mainLog[g.mainLog.length - 1]; pend(g, {key: 'main:' + e.day + ':' + String(e.t).slice(0, 40), k: 'main', t: e.t, d: e.day});
      const J = g.journal; if (J && J.length && J[J.length - 1].t === t && J[J.length - 1].main) J.pop(); } } catch (e) {}
  return r; };
/* ---------- шаг по дню ---------- */
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { CUR = g || CUR; try { if (on(g)) tick(g); } catch (e) {} return so0.apply(this, arguments); };
if (C.load) { const ld = C.load; C.load = function () { const g = ld.apply(this, arguments); try { CUR = g; if (on(g) && !g.nb) { const s = S(g); /* старое сохранение: что было видно — найдено, взятые дела — записаны */
  Object.keys(nodes(g)).forEach(id => { const n = nodes(g)[id]; if (secret(n) && (!n.if || n.if(g, C.ctx(g)))) s.found[id] = 1; }); (g.jobs || []).forEach(j => { if (j.status === 'open') s.wrote['job:' + j.id] = 1; }); } } catch (e) {} return g; }; }
if (C.newGame) { const ng = C.newGame; C.newGame = function () { const g = ng.apply(this, arguments); CUR = g; return g; }; }
/* в «Состоянии» пишущего — чем писать */
if (C.heroStatus) { const hs0 = C.heroStatus; C.heroStatus = function (g, h) { const out = hs0.apply(this, arguments) || [];
  try { if (Array.isArray(out) && on(g) && C.nbWriter(g) === h) { const P = C.nbPending(g).length; if (P) out.push({t: C.nbCan(g) ? 'есть что записать' : 'нечем записать', cls: '', why: `Не записано: ${P === 1 ? 'одно' : 'несколько'}. Через неделю забудется.`}); } } catch (e) {}
  return out; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* adult_gate.js */
/* Колдовство — взрослый пласт под замком (Ник 6.12: «Мы прячем всё, что было по эротике. Включаем это в опцию, которая отключена
   по умолчанию и доступна, если герой хоть раз прошёл основную кампанию «Мёртвая вода». Вместо этого он будет видеть короткие
   сообщения: ночь прошла и тому подобное, как было ранее»).
   • C.adultOn() — пласт включён: настройка «kldv-adult» = on и «Мёртвая вода» хоть раз пройдена («kldv-dwdone»).
     Вне браузера (тесты, сборка) — включён, чтобы проверки генераторов шли как прежде.
   • Выключен: ночи из генератора (C.nightGen, C.nightHeat — и всё, что на них навешано: вера, некромант, позы, лесные вместе,
     второй акт) — не пишутся; остаётся прежняя короткая строка, а где строки не было — «ночь прошла». Флирт и вульгарности в отряде,
     взгляды знакомых, вопрос «Как тебе со мной?», приметы постели в «Состоянии» — молчат. Сама жизнь (знакомства, жёны, дети) — как была.
   • «Мёртвая вода» пройдена — помечается в браузере, как только в игре видно, что глава закрыта. Без DOM (только localStorage). */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
const LS = () => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch (e) { return null; } };
C.adultUnlocked = () => { const ls = LS(); if (!ls) return true; try { return ls.getItem('kldv-dwdone') === '1'; } catch (e) { return false; } };
C.adultOn = () => { const ls = LS(); if (!ls) return C.ADULT_TEST !== false; try { return ls.getItem('kldv-adult') === 'on' && C.adultUnlocked(); } catch (e) { return false; } };
const markDw = g => { const ls = LS(); if (!ls || !g) return; try { if (ls.getItem('kldv-dwdone') === '1') return; const ch = g.chron || {}, done = (ch.done || []).map(x => typeof x === 'string' ? x : x && x.id);
  const later = (C.SAGA || []).indexOf(g.camp) > 0; if (done.includes('dead_water') || later) ls.setItem('kldv-dwdone', '1'); } catch (e) {} };
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const SHORT = {koster: ['Ночь у костра вы проводите вдвоём, под одним плащом.', 'У костра — вдвоём, до самого рассвета.'],
  lesnaya: ['Ночь проходит в лесной избе — тихо и тепло.', 'До утра вы вместе. Лес шумит за стеной.'],
  korchma: ['Ночь в корчме проходит вдвоём.', 'Наверху, в тесной комнате, — вдвоём до утра.'], svetlica: ['Ночь в светлице проходит вдвоём.'],
  banya: ['Ночь проходит в бане.'], def: ['Ночь проходит вдвоём.', 'Ночь проходит. Утром вы просыпаетесь рядом.', 'До утра вы вместе.']};
C.adultShort = (g, o) => { o = o || {}; const L = SHORT[o.place] || SHORT.def; return pk(L, ((o.p && o.p.n) || '') + day(g) + (o.place || '')); };

/* ---------- ночи ---------- */
if (C.nightHeat) { const nh0 = C.nightHeat; C.nightHeat = function (g) { markDw(g); if (!C.adultOn()) return null; return nh0.apply(this, arguments); }; }
if (C.nightGen) { const ng0 = C.nightGen; C.nightGen = function (g, h, mode, o) { if (!C.adultOn()) return C.adultShort(g, o); return ng0.apply(this, arguments); }; }
if (C.pillowSecond) { const ps0 = C.pillowSecond; C.pillowSecond = function () { if (!C.adultOn()) return null; return ps0.apply(this, arguments); }; }
/* лесные жёны вместе — строки ночи заменяем короткими (жизнь — дух, счёт ночей — как была) */
if (C.fcNightAll) { const fa0 = C.fcNightAll; C.fcNightAll = function (g, where, tier) { if (C.adultOn()) return fa0.apply(this, arguments);
  const cap = new Set(), nt0 = C.note; C.note = function (g2, t) { cap.add(t); }; let out; try { out = fa0.apply(this, arguments); } finally { C.note = nt0; }
  return (out || []).map(t => { if (!cap.has(t)) return t; const s = where === 'camp' ? 'Ночь у костра — с лесными жёнами, всеми сразу. Утром все довольны и молчат.' : 'Ночь проходит с лесными жёнами — тесно, тепло и шумно.'; C.note(g, s); return s; }); }; }
/* ---------- разговоры и взгляды ---------- */
if (C.PFLIRT) { const off0 = !!C.PFLIRT.off; let own = off0; Object.defineProperty(C.PFLIRT, 'off', {get() { return own || !C.adultOn(); }, set(v) { own = !!v; }, configurable: true, enumerable: true}); }
if (C.npcGaze) { const gz0 = C.npcGaze; C.npcGaze = function () { if (!C.adultOn()) return ''; return gz0.apply(this, arguments); }; }
const BED_Q = /^Как тебе со мной/;
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments); try { markDw(g); if (sc && id === 'pillow' && !C.adultOn() && Array.isArray(sc.choices)) sc.choices = sc.choices.filter(c => !BED_Q.test(c.t || c.label || '')); } catch (e) {} return sc; };
/* ---------- «Состояние»: приметы постели — только со взрослым пластом ---------- */
const BED_ST = /в любви|с женщинами|с мужчинами|неутомим|ласков и не спешит|страстн|в постели|ночи|одурман/i;
if (C.heroStatus) { const hs0 = C.heroStatus; C.heroStatus = function (g, h) { const out = hs0.apply(this, arguments) || []; if (C.adultOn() || !Array.isArray(out)) return out;
  return out.filter(x => !(x && BED_ST.test(String(x.t || '')) && /любв|постел|ноч|женщин|мужчин|ласк|страст/i.test(String(x.t || '') + String(x.why || '')))); }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
