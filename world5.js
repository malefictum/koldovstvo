/* item_prof.js */
/* Колдовство — вещь в умелых руках (Ник 6.12: «у нас куча предметов и куча профессий. Распредели, какие предметы ты можешь
   использовать от какого уровня профессии. А без них они эффективны на 25%»).
   • У вещи — своя наука (C.IP). Нужная ступень — по выделке: простая и добротная — «обучен», мастерская — «профессионал»,
     дивная — «мастер», чудесная — «эксперт». Ниже ступени — вещь даёт четверть своей пользы.
   • Где сказывается: снасти (воровской набор, инструменты, знак веры, набор лекаря — tools.js), подходы с вещью (approach_vars.js),
     седло и конская броня (profs.js, mounted.js, traders_more.js), котелок и пряности (items_alive.js), удочка и сеть (wild_walk.js),
     точильный камень и меняльные весы (raw_a.js), печатка (wear.js), тетрадь (notebook.js — пергамент и чернила).
   • Оружие и броня — по-старому: ими владеют по классу и науке оружия (Ник 6.12 согласился на раскладку без них). Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
C.IP_LOW = C.IP_LOW || 0.25;
/* вещь → наука */
const IP = C.IP = Object.assign({
  vorovskoy_nabor: 'vzlom', zamok_grubyy: 'zamki', zamok_dobryy: 'zamki', larets_s_zamkom: 'zamki',
  gusli: 'muzyka', gudok_ili_dudka: 'muzyka', gusli_zvonchatye_masterskie: 'muzyka',
  obereg_znak_boga: 'vera', znak_zvezdy: 'vera', svyatynya_idol_reznoy_znak: 'vera', svyataya_voda_flyaga: 'vera',
  nabor_lekarya: 'medicina', tselebnyy_sbor_20_zavarok: 'medicina', bodryashchiy_sbor_20_zavarok: 'medicina',
  verevka_penkovaya_15_m: 'alpinist', verevka_shelkovaya_15_m: 'alpinist', koshka_kryuk: 'alpinist', kryuk_skalnyy: 'alpinist', lestnitsa_verevochnaya_3_m: 'alpinist', blok_s_verevkami: 'alpinist',
  udochka_s_kryuchkami: 'rybalka', set_rybolovnaya_3_3_m: 'rybalka',
  kotelok_zheleznyy: 'povar', pryanosti_prostye: 'povar', pryanosti_zhguchie: 'povar', pryanosti_zamorskie_perets_shafran: 'povar', perets_chernyy: 'povar', izyum: 'povar',
  sedlo_verhovoe: 'ezda', shpory: 'ezda', steganyy_konskiy_dospeh: 'ezda', kozhanyy_konskiy_dospeh: 'ezda', kolchuzhnaya_popona: 'ezda', cheshuychatyy_konskiy_dospeh_nepolnyy: 'ezda', cheshuychatyy_konskiy_dospeh: 'ezda', plastinchatyy_konskiy_dospeh: 'ezda',
  tochilnyy_kamen: 'kuzn', vesy_menyalnye: 'torgovlya', persten_pechatka: 'diplomat',
  pergament_list: 'rech', chernila_puzyrek: 'rech', pisalo_i_beresta_10_listov: 'rech',
  sklyanka_steklyannaya: 'zelya', korchazhka_glinyanaya_pod_zele: 'zelya', kniga_char_pustaya_pergament: 'svitki',
  maslo_goryuchee_grecheskiy_ogon: 'w_met'}, C.IP || {});
const base = id => { try { return R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
const bonusOf = id => { try { if (C.isMagic && C.isMagic(id)) { const o = C.magicParse(id); return (o && o.bonus) || 0; } } catch (e) {} const b = base(id); return C.TOOL && C.TOOL[b] && C.TOOL[b].base ? C.TOOL[b].base : 0; };
/* нужная ступень по выделке */
C.ipNeed = id => { const b = bonusOf(id); return b >= 4 ? 4 : b >= 3 ? 3 : b >= 2 ? 2 : 1; };
C.ipProf = id => IP[base(id)] || null;
/* польза вещи в руках героя: 1 — в полную силу, C.IP_LOW — без науки */
C.ipEff = function (h, id) { const p = C.ipProf(id); if (!p || !h) return 1; const t = C.profTier ? C.profTier(h, p) : 0; return t >= C.ipNeed(id) ? 1 : C.IP_LOW; };
/* у отряда: лучшая рука из тех, у кого вещь есть (или у всех, если вещь общая) */
C.ipEffG = function (g, id, any) { const L = (C.alive(g) || []).concat(g.mercs || []).filter(h => h && Array.isArray(h.inv)); const b = base(id);
  const hold = L.filter(h => h.inv.some(x => base(x) === b)); const who = any || !hold.length ? L : hold; return who.reduce((m, h) => Math.max(m, C.ipEff(h, (h.inv.find(x => base(x) === b)) || id)), C.ipProf(id) ? C.IP_LOW : 1); };
/* шанс, что вещь в неумелых руках сработала (для пользы «да или нет») */
C.ipRoll = (eff) => eff >= 1 || R.rand() < eff;

/* ---------- снасти: прибавка — по руке ---------- */
const PK = {thief: 'vzlom', music: 'muzyka', holy: 'vera', heal: 'medicina'};
if (C.heroTool) { const ht0 = C.heroTool; C.heroTool = function (h, kind) { const t = ht0.apply(this, arguments); if (!t || !h || !PK[kind]) return t;
  const need = t.bonus >= 4 ? 4 : t.bonus >= 3 ? 3 : t.bonus >= 2 ? 2 : 1, tier = C.profTier ? C.profTier(h, PK[kind]) : 0; if (tier >= need) return t;
  return Object.assign({}, t, {bonus: Math.floor(t.bonus * C.IP_LOW), props: C.IP_LOW >= 1 ? t.props : [], weak: 1}); }; }

/* ---------- подписи к вещам: какая наука нужна ---------- */
const NAME = id => (C.PROF && C.PROF[id] && C.PROF[id].name) || id;
Object.keys(IP).forEach(id => { const x = DATA.items[id]; if (!x || x._ipNote) return; x._ipNote = 1; const nt = String(x.notes || '').trim();
  x.notes = (nt ? nt + (/[.!?»]$/.test(nt) ? ' ' : '. ') : '') + `В руках без науки «${NAME(IP[id])}» — лишь малая доля пользы.`; });
/* в «Состоянии» — что носит впустую */
if (C.heroStatus) { const hs0 = C.heroStatus; C.heroStatus = function (g, h) { const out = hs0.apply(this, arguments) || [];
  try { if (Array.isArray(out) && h && Array.isArray(h.inv)) { const weak = [...new Set(h.inv.filter(id => C.ipProf(id) && C.ipEff(h, id) < 1).map(id => ((R.item(id) || {}).name || '').replace(/\s*\(.*\)/, '').replace(/,.*$/, '').replace(/\s*\d.*$/, '').toLowerCase()).filter(Boolean))].slice(0, 4);
      if (weak.length) out.push({t: 'не по руке: ' + weak.join(', '), cls: '', why: 'Без нужной науки эти вещи дают лишь малую долю пользы. Учиться — у наставников.'}); } } catch (e) {}
  return out; }; }
/* стартовый лист и пузырёк каждому герою (Ник 6.12: «тетрадь — делаем») */
if (R.giveKit) { const gk0 = R.giveKit; R.giveKit = function (h) { const r = gk0.apply(this, arguments); try { if (h && h.kind !== 'merc' && Array.isArray(h.inv)) { if (!h.inv.includes('pergament_list')) h.inv.push('pergament_list'); if (!h.inv.includes('chernila_puzyrek')) h.inv.push('chernila_puzyrek'); } } catch (e) {} return r; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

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

/* faith_war.js */
/* Колдовство — следы войны вер (Ник 6.12: «Будет ли повод у игрока за Око ненавидеть колдунов, когда будут находить убитых серых,
   которые просто шли мимо, или тех, на ком гадали сумасшедшие астрологи капищ? Или наоборот — огни костров, где заживо сжигают
   очередную ведьму или колдуна, которого обвинили, может, и зря?» — «Да, делаем. Но чтобы события не были регулярно. Раз в месяц»).
   • Раз в месяц (C.FWAR.GAP ± разброс) мир подбрасывает след войны вер — там, где сильна одна из сторон:
       в краях старой веры — дело рук колдунов и волхвов (убитые серые, сборщик в колодце, пленник звездочётов, иссохший обетник);
       в краях Ока — дело рук Ока (виселица ведьмы на развилке, пепелище капища и клеймёный волхв, сожжённая изба знахарки,
       костёр на площади — его застаёшь, входя в город Ока).
   • Правда — не сразу: осмотришь — иногда выйдет, что виноват не тот, на кого думали (свои под личиной, сосед из-за межи).
   • Что сделаешь (похоронить по обряду, выходить живого, вступиться за осуждённую) — молва, доверие сторон, дух героев по вере.
     Герои откликаются: своей вере — гнев и горе, чужой — молчание или упрямое «сами виноваты».
   • Казни по краям: короткая строка — для всех; подробно — только во взрослом режиме (adult_gate.js), и в приговоре героя тоже.
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, W = G.W;
if (!R || !C || !C.sceneOf) return;
C.FWAR = Object.assign({GAP: 30, SPREAD: 6, SEE: 15}, C.FWAR || {});
const K = () => C.FWAR;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
const heroes = g => (C.alive(g) || []).filter(h => h && !h.dead);
const first = n => String(n || '').split(' ')[0];
const adult = () => !!(C.adultOn && C.adultOn());
const S = g => { const s = (g.fwar = g.fwar && typeof g.fwar === 'object' ? g.fwar : {}); if (s.next == null) s.next = day(g) + 10 + (hsh((g.seed || 0) + 'fw') % 20); return s; };
const due = g => !g.net && day(g) >= S(g).next && !S(g).cur;
const schedule = g => { const s = S(g); s.next = day(g) + K().GAP - K().SPREAD + (hsh((g.seed || 0) + ':' + day(g)) % (K().SPREAD * 2 + 1)); };
const okoLand = (g, at) => { try { const n = nodes(g)[at]; if (!n) return null; if (n.kind === 'храм') return true; if (n.kind === 'капище') return false; return C.placeFaith ? C.placeFaith(g, at) === 'oko' : null; } catch (e) { return null; } };
const oldFaith = h => { const f = C.godOfHero ? C.godOfHero(h) : ((h.fp && h.fp.f) || (C.faithOf && C.faithOf(h))); return f && f !== 'oko' ? f : null; };
const okoHero = h => (C.godOfHero ? C.godOfHero(h) : (C.faithOf && C.faithOf(h))) === 'oko';

/* ---------- имена жертв ---------- */
const NF = ['Малуша', 'Ведана', 'Любава', 'Росава', 'Зорина', 'Голуба', 'Милава', 'Ярина', 'Божена', 'Цветана'], NM = ['Вышата', 'Твердило', 'Ждан', 'Радим', 'Богша', 'Добрыня', 'Невзор', 'Остромир'];
const GREY = ['брат Анселм', 'брат Ульрих', 'сестра Агния', 'брат Сильвестр', 'брат Конрад', 'сестра Берта'];

/* ---------- следы: кто виноват на вид и кто — на деле ---------- */
const EV = {
  /* дело рук колдунов и волхвов — в краях старой веры */
  grey: {side: 'kap', title: 'У дороги', bg: 'forest', look: s => `В канаве у дороги лежат двое в серых плащах — ${s.who} и с ним молодой спутник с котомкой. Звёзды на шнурках сорваны и брошены рядом в грязь. У обоих в спине по стреле, оперённой вороньим пером. Котомки не тронуты: хлеб, свечи, книжица с восьмилучевой звездой на обложке. Шли, видно, от храма к храму — просто шли мимо.`,
    truth: ['Стрелы — капищные, вороньи перья подвязаны по-лесному, жилой. Их убили за то, кем они были. Ни за что другое.', 'Ты переворачиваешь младшего — и видишь: кошеля нет, пояс срезан ножом. Перья вороньи, а узлы — городские. Тот, кто стрелял, хотел, чтобы на капища подумали.'],
    fake: 1, bury: 'oko', anger: 'oko'},
  tithe: {side: 'kap', title: 'Колодец', bg: 'village', look: s => `У заброшенного колодца на развилке вьются мухи. Внизу, в чёрной воде, — сборщик десятины Ока: его узнают по серой суконной шапке, что плавает рядом. На вороте колодца ножом вырезан знак Перуна, свежий, ещё белый.`,
    truth: ['Местные отводят глаза: «Он брал последнее. А знак — это чтобы Око не на нас думало, а на лесных».', 'Старуха у плетня говорит тихо: «Волхв приходил. Сказал, что Перун не любит, когда у детей отнимают хлеб». Больше ни слова.'],
    fake: 1, bury: 'oko', anger: 'oko'},
  augur: {side: 'kap', title: 'Гадальный камень', bg: 'forest', look: s => `На плоском камне у старого капища — то, что было человеком. Пленник, имперец по одежде. Его вскрыли, как вскрывают птицу, чтобы гадать: по требухе, по крови, по тому, куда упадёт печень. Рядом угли, береста со звёздными знаками и порядком расчерченный круг. Звездочёты капищ гадали, куда пойдёт войско Ока.`,
    truth: ['Береста исписана рукой учёной, не лесной: здешние волхвы так не пишут. Пришлые звездочёты — свои же их боятся.', 'Круг начерчен правильно, по-старому. Это делали те, кто молится здесь же. Ради ответа — и ответ, похоже, был.'],
    fake: 0, bury: 'any', anger: 'oko'},
  vow: {side: 'kap', title: 'Иссохший', bg: 'village', look: s => `В пустой избе на лавке лежит обетник Ока — молодой, а сухой, как старик: кожа да кости, губы потрескались. Он ещё жив, но не узнаёт никого. Под порогом — тряпичная кукла со вплетёнными в неё его волосами и иглой в груди.`,
    truth: ['Кукла сделана умело — так делают те, кто ходит к Чернобогу. Это порча, и держит её чужая злость.', 'Кукла сделана неумело, детской рукой. Чью-то сестру он когда-то отдал дознанию — и вот ответ.'],
    fake: 0, heal: 1, anger: 'oko'},
  /* дело рук Ока — в краях Ока */
  gallow: {side: 'oko', title: 'Развилка', bg: 'forest', look: s => `На развилке, на старом дубе, висит женщина. Ветер поворачивает её то к одной дороге, то к другой. На груди — дощечка с одним словом: «ВЕДЬМА». Ноги босые, подол обгорел — сначала, видно, хотели жечь, да дождь помешал.`,
    truth: ['В переднике у неё — сухие травы: зверобой, ромашка, подорожник. Знахарка. Ничего такого, за что вешают.', 'В кармане — кукла с иглой и чужие волосы. Похоже, на этот раз Око не ошиблось.'],
    fake: 1, bury: 'old', anger: 'old'},
  ashes: {side: 'oko', title: 'Пепелище капища', bg: 'forest', look: s => `Там, где было капище, — чёрный круг пепла. Идолы порублены и сожжены, поверх углей — восьмилучевая звезда, выложенная из камней. У края сидит старик-волхв: на лбу выжжено клеймо — та же звезда. Он ещё жив и смотрит на тебя без страха — ему уже нечего бояться.`,
    truth: ['«Они пришли с песней, — говорит старик. — Звали детей смотреть. Дети смотрели»', '«Кто-то из наших донёс им, где капище, — говорит старик. — Своё место хотел. Теперь у него и место, и звезда на шее»'],
    fake: 0, heal: 1, anger: 'old'},
  hut: {side: 'oko', title: 'Сожжённая изба', bg: 'village', look: s => `На краю села — сгоревшая изба. Пахнет мокрой золой и травами: здесь жила знахарка ${s.vf}. Говорят, её увели дознаватели, а избу сожгли «чтобы не осталось скверны». Из-под обгорелых досок погреба кто-то тихо всхлипывает — дети.`,
    truth: ['Соседи, пряча глаза, говорят: донёс тот, с кем у неё была тяжба из-за межи. Межа теперь его.', 'Соседи говорят шёпотом: она и правда наводила порчу — за серебро, на кого просили. Только детей-то за что.'],
    fake: 1, kids: 1, anger: 'old'}};
const KAP = ['grey', 'tithe', 'augur', 'vow'], OKOE = ['gallow', 'ashes', 'hut'];

/* ---------- казни по краям: коротко — всем, подробно — во взрослом режиме ---------- */
C.EXEC_FULL = {
  koster: 'Осуждённую выводят босой, в серой покаянной рубахе, волосы обрезаны под корень. Брат Ока читает вину ровно, без гнева — так читают счёт. Её привязывают к столбу цепью, чтобы не сгорела верёвка раньше, чем она. Снизу кладут сырые дрова, сверху сухие — чтобы горело долго и дымно: дым — для толпы, огонь — для души. Над столбом поднимают восьмилучевую звезду. Пока огонь берёт подол, она кричит; потом кричит иначе; потом перестаёт. Толпа молчит — молчать велено. Пепел после сгребают и бросают в реку, чтобы и праха не осталось.',
  nolgrim: 'Виселицу ставят на торгу, на том самом месте, где вчера продавали репу. Приговорённому завязывают руки за спиной и дают сказать слово. Петлю затягивает не палач, а сам потерпевший — по Правде. Лавку выбивают ногой. Висит до вечера: пусть видят и помнят, что Правда не забывает.',
  terak: 'Тинг молчит. Ярл говорит одно слово, и приговорённого ведут к болоту. Руки связаны, на шее — ивовая плетёнка, чтобы не всплыл. Его кладут в топь лицом вниз и прижимают кольями, и ещё долго, пока не уйдут пузыри, никто не говорит ни слова. Так уходят те, кто нарушил клятву: ни огня, ни кургана, ни памяти.',
  imp: 'Плаха на помосте, палач в красном, глашатай читает приговор по-латински, и никто его не понимает. Голову кладут на колоду; палач бьёт с одного раза — если ему заплатили; если нет — с трёх. Голову поднимают за волосы и показывают на четыре стороны. Тело уносят, голову насаживают на ворота.',
  step: 'По слову хана нукеры выводят приговорённого в степь. Знатному не льют кровь — ему ломают хребет, завернув в войлок, чтобы кровь не коснулась земли. Простому вяжут руки к хвостам двух коней и бьют коней плетью. Степь большая — никто не смотрит, куда они побегут.',
  ber: 'Лига вешает на мачте у маяка, чтобы было видно с моря. Верёвку смазывают салом. Тело не снимают, пока не склюют чайки: пусть каждая лодка, что входит в гавань, знает цену чужого товара.',
  par: 'В Пар-Нассе не убивают учёных — их стирают. Перед всеми учителями у осуждённого сжигают книги, одну за другой, его же руками. Потом ему выжигают глаза, чтобы больше не читал, и отпускают — живым и ничем.',
  les: 'Ведуны уводят приговорённого в лес, к чужим деревьям, и привязывают к той, что растёт над муравейником. Мёдом мажут губы и глаза. Уходят, не оглядываясь. Лес довершит.',
  oko: null};
C.EXEC_FULL.oko = C.EXEC_FULL.koster;
const ex0 = (C.CR_DEATH || {}).koster, dth = (C.CR_DEATH || {}).death || {};
/* приговор героя: подробно — во взрослом режиме */
if (C.CR_DEATH) { const D = C.CR_DEATH, ko0 = D.koster; Object.defineProperty(D, 'koster', {get() { return adult() ? C.EXEC_FULL.koster : ko0; }, configurable: true, enumerable: true});
  Object.keys(D.death).forEach(k => { const v0 = D.death[k]; if (!C.EXEC_FULL[k]) return; Object.defineProperty(D.death, k, {get() { return adult() ? C.EXEC_FULL[k] : v0; }, configurable: true, enumerable: true}); }); }

/* ---------- сцены ---------- */
const SC = {};
const curOf = g => S(g).cur;
const back = g => { const n = nodes(g)[g.loc]; return n && n.scene && !S(g).field ? n.scene : 'map'; };
const reactLines = (g, E) => { const out = []; heroes(g).filter(h => h.kind !== 'merc').forEach(h => { const ok = okoHero(h), old = oldFaith(h); let t = null;
    if (E.anger === 'oko' && ok) t = pk([`${first(h.name)} долго молчит, потом говорит сквозь зубы: «Вот они, ваши старые боги. Вот их милость»`, `${first(h.name)} сжимает звезду на груди так, что белеют пальцы.`], h.id + E.title);
    else if (E.anger === 'old' && old) t = pk([`${first(h.name)} смотрит и не отводит глаз: «Запомни. Вот что несёт их звезда»`, `${first(h.name)} шепчет имя своего бога — не молитву, а клятву.`], h.id + E.title);
    else if (E.anger === 'oko' && old) t = pk([`${first(h.name)} отворачивается: «Не все наши такие». Звучит неуверенно.`, `${first(h.name)} хмурится: «Они первыми начали жечь»`], h.id + E.title);
    else if (E.anger === 'old' && ok) t = pk([`${first(h.name)} говорит тихо: «Око не ошибается»… и сам${h.sex === 'f' ? 'а' : ''} не верит.`, `${first(h.name)} отводит глаза от чужой боли.`], h.id + E.title);
    if (t) out.push(['n', t]); }); return out.slice(0, 3); };
const sting = (g, E) => { heroes(g).filter(h => h.kind !== 'merc').forEach(h => { const mine = (E.anger === 'oko' && okoHero(h)) || (E.anger === 'old' && oldFaith(h)); if (mine && C.spiritAdd) try { C.spiritAdd(g, -1, 'Чужая жестокость к своим.', h); } catch (e) {} }); };
const molva = (g, t, tone) => { try { if (C.molvaAdd) C.molvaAdd(g, {txt: t, at: g.loc, hid: (heroes(g)[0] || {}).id, src: 'fwar', tone}); } catch (e) {} };
const trust = (g, side, d) => { try { if (C.trust && g.chron) C.trust(g, side, d); } catch (e) {} };
const finish = (g, text) => { const s = S(g); s.cur = null; s.field = 0; s.n = (s.n || 0) + 1; schedule(g); g.fwrLast = text; return 'fwr_after'; };

SC.fwr_ev = g => { const c = curOf(g); if (!c) return {title: 'Пусто', bg: 'forest', lines: [['n', 'Ничего.']], choices: [{t: 'Дальше', free: 1, do: g2 => back(g2)}]};
  const E = EV[c.k], lines = [['n', E.look(c)]].concat(c.seen ? [] : reactLines(g, E)); if (!c.seen) { c.seen = 1; sting(g, E); }
  if (c.told) lines.push(['n', c.told]);
  const ch = [];
  if (!c.looked) ch.push({t: 'Осмотреть и расспросить', do: g2 => { const r = C.bestCheck ? C.bestCheck(g2, 'wis', 'Выживание', 12) : {ok: R.rand() < 0.5}; c.looked = 1; g2.lastCheck = r;
      c.told = r.ok ? E.truth[E.fake ? c.tr : 0] : 'Ничего толком не понять. Кто это сделал и за что — останется догадкой.'; if (/»$/.test(c.told)) c.told += '.'; return 'fwr_ev'; }});
  if (E.bury) ch.push({t: E.bury === 'oko' ? 'Похоронить по обряду Ока: звезду на грудь, лицом к рассвету' : E.bury === 'old' ? 'Снять и похоронить по-старому: соль в рот, железо в руку' : 'Похоронить, как сумеете', do: g2 => { C.pass(g2, 1);
      if (E.bury === 'oko') { trust(g2, 'oko', 1); molva(g2, `похоронил<|а> по обряду убитых людей Ока`, 'oko'); } else if (E.bury === 'old') { trust(g2, 'kap', 1); molva(g2, `снял<|а> с дерева повешенную ведьму и похоронил<|а> по-старому`, 'mercy'); } else molva(g2, 'похоронил<|а> того, на ком гадали звездочёты', 'good');
      return finish(g2, 'Земля принимает их. Кто бы ни был виноват, лежать они будут по-людски.'); }});
  if (E.heal) ch.push({t: 'Выходить живого', do: g2 => { const r = C.bestCheck ? C.bestCheck(g2, 'wis', 'Медицина', 14) : {ok: true}; g2.lastCheck = r; C.pass(g2, 4);
      if (r.ok) { trust(g2, E.side === 'kap' ? 'oko' : 'kap', 1); molva(g2, E.side === 'kap' ? 'выходил<|а> иссохшего обетника Ока' : 'выходил<|а> клеймёного волхва', 'mercy'); return finish(g2, E.side === 'kap' ? 'К утру обетник узнаёт тебя и плачет, как ребёнок. Куклу ты сжигаешь — она шипит в огне, как живая.' : 'Старик выживает. Звезду со лба не сотрёшь, но он уходит в лес на своих ногах и благословляет тебя именем, которое Око запретило.'); }
      return finish(g2, E.side === 'kap' ? 'Ты делаешь всё, что можешь, но к утру он перестаёт дышать.' : 'Старик умирает у тебя на руках, глядя на пепел.'); }});
  if (E.kids) ch.push({t: 'Достать детей из погреба и отвести к родне', do: g2 => { C.pass(g2, 2); trust(g2, 'kap', 1); molva(g2, 'вывел<|а> из пепелища детей сожжённой знахарки', 'mercy'); return finish(g2, 'Двое — мальчик и девочка, чумазые, молчат. Тётка в соседнем селе принимает их без слов, только звезду над их колыбелью вешать отказывается наотрез.'); }});
  ch.push({t: 'Уйти', free: 1, do: g2 => finish(g2, pk(['Ты уходишь. Это не твоя война — пока.', 'Ты уходишь, но картина ещё долго стоит перед глазами.'], c.k + day(g2)))});
  return {title: E.title, bg: E.bg, lines, choices: ch}; };

/* костёр на площади города Ока */
SC.fwr_pyre = g => { const c = curOf(g); if (!c) return SC.fwr_ev(g); const vf = c.vf, lines = [];
  lines.push(['n', `На площади складывают костёр. Сырые дрова снизу, сухие сверху. Народ уже собирается — с детьми, с семечками, как на ярмарку. Брат Ока с восьмилучевой звездой на груди ждёт у столба. Ведут ${vf} — знахарку из ближнего села. Говорят, наводила порчу на скот.`]);
  if (!c.seen) { c.seen = 1; lines.push(...reactLines(g, {anger: 'old', title: 'pyre'})); sting(g, {anger: 'old'}); }
  if (c.told) lines.push(['n', c.told]);
  const ch = [];
  if (!c.looked) ch.push({t: 'Расспросить в толпе, кто её обвинил', do: g2 => { const r = C.bestCheck ? C.bestCheck(g2, 'cha', 'Убеждение', 12) : {ok: true}; g2.lastCheck = r; c.looked = 1;
      c.told = r.ok ? (c.tr ? 'Торговка шепчет: «Да наводила, все знают. У Ждановых корова сдохла через день после того, как она мимо прошла. И не одна»' : 'Мальчишка шепчет: «Это Вышата донёс. Он с ней из-за межи судился. Теперь межа его»') : 'Толпа смотрит косо: здесь не любят тех, кто спрашивает.'; if (/»$/.test(c.told)) c.told += '.'; return 'fwr_pyre'; }});
  ch.push({t: 'Вступиться: потребовать суда по закону, а не по доносу', do: g2 => { const r = C.bestCheck ? C.bestCheck(g2, 'cha', 'Убеждение', 16) : {ok: false}; g2.lastCheck = r;
      if (r.ok) { trust(g2, 'kap', 1); molva(g2, `вступил<|ась> за знахарку ${vf} у самого костра`, 'mercy'); return finish(g2, `Брат Ока долго смотрит на тебя, потом кивает: «Суд так суд». Её уводят обратно в Башню. Может, это лишь отсрочка. А может — жизнь.`); }
      trust(g2, 'oko', -1); molva(g2, `заступался<|ась> за ведьму ${vf} — Око запомнило лицо`, 'dark'); try { if (C.okoHeat) C.okoHeat(g2, 1); } catch (e) {}
      return finish(g2, `Толпа гудит, тебя оттирают в сторону. Брат Ока запоминает твоё лицо — это видно. Костёр всё равно горит.${adult() ? ' ' + C.EXEC_FULL.koster : ''}`); }});
  ch.push({t: 'Смотреть', do: g2 => { molva(g2, `стоял<|а> в толпе, когда жгли знахарку ${vf}`, 'oko'); return finish(g2, adult() ? C.EXEC_FULL.koster : 'Огонь берёт быстро. Крик стоит недолго — дым милосерднее огня. Толпа молчит, как велено, и расходится только к вечеру.'); }});
  ch.push({t: 'Уйти с площади', free: 1, do: g2 => finish(g2, 'Ты уходишь, не оборачиваясь. За спиной вспыхивает — и над крышами поднимается дым.')});
  return {title: 'Костёр', bg: 'town', lines, choices: ch}; };
SC.fwr_after = g => ({title: 'След войны', bg: 'forest', lines: [['n', g.fwrLast || '']], choices: [{t: 'Дальше', free: 1, do: g2 => { g2.fwrLast = null; return back(g2); }}]});

/* ---------- когда случается ---------- */
const start = (g, k, field) => { const s = S(g), seed = g.loc + day(g) + k; s.cur = {k, d: day(g), tr: hsh(seed + 'tr') % 100 < 40 ? 1 : 0, who: pk(GREY, seed), vf: pk(NF, seed + 'f'), vm: pk(NM, seed + 'm')}; s.field = field ? 1 : 0; };
if (W && W.step) { const st0 = W.step; W.step = function (g, cell, isLast) {
  try { if (g && cell && due(g) && !(W.visibleNode && W.visibleNode(g, cell)) && hsh(day(g) + ':' + cell.c + ':' + cell.r) % 100 < 25) { const land = okoLand(g, g.lastSettle || g.loc);
      const L = land === true ? OKOE.filter(k => k !== 'hut') : land === false ? KAP.filter(k => k !== 'tithe' && k !== 'vow') : ['grey', 'gallow', 'augur', 'ashes']; start(g, pk(L, day(g) + 'fk'), true); return {poi: 'fwr_ev'}; } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return st0.apply(this, arguments); }; }
const putScenes = camp => { if (camp && camp.scenes) Object.assign(camp.scenes, SC); };
Object.values(C.CAMPS || {}).forEach(putScenes);
if (C.register) { const rg0 = C.register; C.register = function (camp) { const r = rg0.apply(this, arguments); putScenes(camp); return r; }; }
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || g.net || !Array.isArray(sc.choices)) return sc; const N = nodes(g)[g.loc]; if (!N || N.scene !== id) return sc; g.lastSettle = g.loc;
    if (!due(g)) return sc; const land = okoLand(g, g.loc), town = N.kind === 'город', vil = ['село', 'хутор', 'выселки'].includes(N.kind);
    if (!town && !vil) return sc; if (hsh(day(g) + g.loc + 'fwin') % 100 >= 40) return sc;
    let k = null; if (land === true) k = town ? 'pyre' : 'hut'; else if (land === false) k = vil ? pk(['tithe', 'vow'], day(g) + g.loc) : null; if (!k) return sc;
    start(g, k, false); const lbl = k === 'pyre' ? 'На площади складывают костёр' : k === 'hut' ? 'На краю села — свежее пепелище' : k === 'tithe' ? 'У колодца на развилке вьются мухи' : 'В пустой избе кто-то стонет';
    sc.choices.unshift({i: 960000, t: '', label: lbl, free: 1, go: k === 'pyre' ? 'fwr_pyre' : 'fwr_ev'}); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* ask_first.js */
/* Колдовство — она спрашивает первой (Ник 6.12: «Задают ли они при визите тебе вопросы или ты вынужден задавать их сам первый?
   Реагируют ли они на тебя как-то?»; «То же касается и визитов в таверну, баню или куда угодно. Ведь банщица может сама что-то
   сказать, если захочет»).
   • При визите человек иногда сам открывает разговор вопросом — по тому, что сейчас правда о герое: раны, долгое отсутствие,
     молва о его делах, другая женщина (мужчина), знак чужой веры, полный или пустой кошель, будущее.
   • Где: знакомая (знакомый) в селе, жена дома, банщица и весёлая девица, корчма (корчмарь, хозяйка, завсегдатай),
     спутник по отряду — когда входишь в жильё.
   • У тебя 2–3 ответа и «промолчать»; от ответа — приязнь знакомой, привязанность спутника, дух героя; ответ звучит в ответ.
   • Не назойливо: каждый — не чаще раза в день, близкие — примерно каждый третий визит, корчма и баня — реже, спутник —
     раз в несколько дней. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.sceneOf) return;
C.AF = Object.assign({KV: 35, WIFE: 35, BATH: 25, TAV: 20, MERC: 14, MERC_GAP: 3, off: false}, C.AF || {});
const K = () => C.AF;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
const heroes = g => (C.alive(g) || []).filter(h => h && h.kind !== 'merc' && !h.dead);
const fx = (h, s) => String(s || '').replace(/<\|([^>]*)>/g, (m, f) => h && h.sex === 'f' ? f : '').replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => h && h.sex === 'f' ? b : a);
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
const A = g => (g.af = g.af && typeof g.af === 'object' ? g.af : {asked: {}, seen: {}});

/* ---------- что сейчас правда о герое ---------- */
const hurt = h => h.hpMax && h.hp < h.hpMax * 0.6;
const okoH = h => (C.godOfHero ? C.godOfHero(h) : null) === 'oko';
const rumorOf = (g, h, P) => { try { const L = (g.molva || []).filter(e => e && e.hid === h.id && !e.old && day(g) - e.d <= 30 && C.molvaKnows(g, P, e)); return L[L.length - 1] || null; } catch (e) { return null; } };
const otherLove = (g, h, rid) => { try { return Object.values(g.kvLoc || {}).some(r => r && r.id !== rid && r.hid === h.id && r.nhLast && day(g) - r.nhLast <= 7); } catch (e) { return false; } };

/* ---------- вопросы: t — что спрашивает; a — ответы [текст, сдвиг, что слышит в ответ] ---------- */
const Q = {
  hurt: {who: ['kv', 'wife', 'bath', 'tav', 'merc'], when: (g, h) => hurt(h),
    t: {kv: '«Кто тебя так? Садись, перевяжу. Только не ври, что упал{|а}»', wife: '«Опять в крови пришёл. Ты хоть раз вернёшься целым?»', bath: '«Ох, кто ж тебя так помял? Ложись, разотру — только не дёргайся»', tav: '«Э, да тебя будто волки драли. Кто так — люди или нелюдь?»', merc: '«Ты бы перевязал{ся|ась} толком. Мне за тебя голову класть неохота»'},
    a: [['Правду: бой был, и не последний', 1, '«Хоть не врёшь — и то ладно»'], ['Отшутиться: «До свадьбы заживёт»', 0, '«Шутник. Смотри не дошутись»'], ['Отмолчаться', -1, 'Молчание её задевает. Перевязывает она всё равно — но молча.']]},
  long: {who: ['kv', 'wife'], when: (g, h, P) => P.gap >= 14,
    t: {kv: '«Где тебя носило? Я уж думала — всё, не придёшь»', wife: '«Где ты пропадал{|а}? Я каждую ночь дверь проверяла»'},
    a: [['Рассказать, где был и что видел', 2, '«Ну вот. А то пропал — и ни слова»'], ['«Дела. Не спрашивай»', -1, '«Дела… У всех дела. А ждут — одни»'], ['Обнять и ничего не говорить', 1, 'Она утыкается тебе в плечо и долго не отпускает.']]},
  rumor: {who: ['kv', 'wife', 'tav', 'bath', 'merc'], when: (g, h, P) => !!rumorOf(g, h, P),
    t: {kv: '«Говорят, ты {r}. Правда?»', wife: '«По селу болтают, будто ты {r}. Это правда?»', tav: '«А не ты ли тот, что {r}? Весь тракт о том толкует»', bath: '«Девки шепчутся, будто ты {r}. Врут, поди?»', merc: '«В корчме сказали, что ты {r}. Я-то был рядом — но сказать по-другому?»'},
    a: [['«Правда»', 0, '«Вот как…» — и смотрит на тебя уже иначе.'], ['«Люди врут»', -1, '«Ну-ну». Не верит.'], ['«А тебе какое дело?»', -2, 'Обиделась. Не показывает — но видно.']], rumor: 1},
  other: {who: ['kv', 'wife'], when: (g, h, P) => P.kind === 'kv' ? otherLove(g, h, P.id) : false,
    t: {kv: '«От тебя чужими травами пахнет. Кто она?»', wife: '«От тебя чужим пахнет. Не ври — я знаю этот запах»'},
    a: [['«Никого нет»', -1, 'Она смотрит долго — и отворачивается. Не поверила.'], ['Сказать правду', -3, '«Хоть не врёшь…» — голос у неё дрожит. Ей больно, но ты это знаешь.'], ['Перевести разговор', -1, 'Она даёт перевести. Но запомнит.']]},
  faith: {who: ['kv', 'wife', 'tav'], when: (g, h, P) => P.old && okoH(h),
    t: {kv: '«Звезду на грудь повесил? Зачем? Тебя наши боги чем обидели?»', wife: '«Звезда у тебя на груди… Ты теперь с ними? С теми, кто жжёт?»', tav: '«Со звездой ходишь, а пьёшь у нас. Не боишься, что подсыплют?»'},
    a: [['«Это моя вера»', -1, '«Вера… Ладно. Только капище не трогай»'], ['«Чтобы не трогали — ни меня, ни вас»', 1, '«Хитро. Может, и правда так лучше»'], ['Снять звезду при ней', 2, 'Она улыбается — впервые за весь разговор. Звезду ты потом наденешь снова, но она этого не увидит.']]},
  purse: {who: ['kv', 'bath', 'tav'], when: (g, h) => (g.purse || 0) >= 3000 * Math.max(1, h.level || 1),
    t: {kv: '«Разбогател? По глазам вижу. Не загордись только»', bath: '«Кошель-то тяжёлый, хозяин. Ещё что закажешь — или так, на меня посмотреть?»', tav: '«Гляжу, при деньгах. Ставлю на стол лучшее — или будешь как все, кислое?»'},
    a: [['Угостить, не считая', 2, 'Довольна. Это видно сразу.'], ['«Деньги любят тишину»', 0, '«Ну, тишину так тишину»'], ['Прикрыть кошель рукой', -1, 'Обидно ей, что подумал такое.']], spend: 1},
  future: {who: ['kv', 'wife', 'merc'], when: (g, h, P) => (P.rel || 0) >= 60 || P.kind === 'wife' || P.kind === 'merc',
    t: {kv: '«Скажи… ты когда-нибудь остановишься? Или так и будешь — от дороги к дороге?»', wife: '«Вот кончится это всё — что потом? Ты сам{|а}-то знаешь?»', merc: '«Слушай, а мы куда идём-то вообще? Ну, в самом конце?»'},
    a: [['«Остановлюсь. Когда — не знаю»', 1, '«Хоть так»'], ['«Дорога — это и есть я»', -1, 'Кивает. Понимает. Не радуется.'], ['«Вместе остановимся»', 2, 'Долгий взгляд — и улыбка, которой ты раньше не видел{|а}.']]},
  first: {who: ['bath', 'tav'], when: (g, h, P) => !P.been,
    t: {bath: '«Первый раз у нас? Видно. Не робей — тут все свои»', tav: '«Нездешн{ий|яя}? У нас чужих не любят — но платящих любят. Ты из каких?»'},
    a: [['Назваться честно', 1, '«Ну, будем знакомы»'], ['«Проездом»', 0, '«Все проездом. А потом остаются»'], ['Промолчать и кинуть монету', 0, 'Монету ловят на лету. Вопросов больше нет.']], spend: 1},
  merc_dead: {who: ['merc'], when: (g, h, P) => !!(g.fallen || []).some(f => f && day(g) - (f.day || 0) <= 5),
    t: {merc: '«Ты {d} дольше меня знал{|а}. Каким он был — ну, на самом деле?»'},
    a: [['Рассказать о нём долго и честно', 1, 'Слушает, не перебивая. Потом говорит: «Хорошо. Буду помнить такого»'], ['«Хорошим. Хватит об этом»', 0, 'Кивает. Понимает.'], ['«Мёртвые — мёртвым»', -1, 'Отходит молча. Ему это не понравилось.']]},
  greed: {who: ['merc'], when: (g, h, P) => P.nrav === 'zhadny' && (g.purse || 0) > 500,
    t: {merc: '«Командир, а доля-то моя когда? Я не жалуюсь — я считаю»'},
    a: [['Дать сверху', 1, 'Пересчитывает дважды — и доволен.'], ['«По уговору — значит, по уговору»', 0, 'Ворчит, но соглашается.'], ['«Будешь считать — пойдёшь пешком»', -1, 'Замолкает. Но обиду запомнил.']], spend: 1},
  pious: {who: ['merc'], when: (g, h, P) => P.nrav === 'nabozhny' || P.nrav === 'star',
    t: {merc: '«Ты сам{|а}-то во что веришь? Только честно — не для порядка»'},
    a: [['Ответить честно', 1, '«Вот и я так думаю. Почти»'], ['«Во что выгодно»', -1, 'Смотрит с сожалением.'], ['«Ни во что»', 0, '«Жалко тебя. Но спасибо, что не врёшь»']]},
  fear: {who: ['merc'], when: (g, h, P) => P.nrav === 'trus',
    t: {merc: '«А ты правда не боишься? Ну хоть чуточку? Мне — признаться можно»'},
    a: [['«Боюсь. Каждый раз»', 1, 'Выдыхает с облегчением: «Ну слава… Значит, я не один такой»'], ['«Нет»', 0, '«Врёшь. Но хорошо врёшь — мне легче»'], ['«Боишься — уходи»', -1, 'Сжимается и молчит до вечера.']]}};
Q.stay = {who: ['kv', 'wife', 'bath'], when: () => true,
  t: {kv: '«Останешься сегодня? Или опять уйдёшь до света, как вор?»', wife: '«Хоть сегодня-то дома побудешь? Или опять — сапоги на порог, и в дорогу?»', bath: '«Сразу уйдёшь или посидишь со мной? У меня квас холодный, а разговоры — тёплые»'},
  a: [['«Останусь»', 2, 'Улыбается — и сразу будто моложе.'], ['«Посмотрим»', 0, '«Посмотрим, посмотрим…» — передразнивает, но не сердится.'], ['«Дела не ждут»', -1, 'Кивает. Привыкла. Привыкать — тоже больно.']]};
Q.news = {who: ['kv', 'wife', 'tav'], when: () => true,
  t: {kv: '«А у нас тут такое было, пока тебя не было, — рассказать?»', wife: '«Слушай, что на селе-то стряслось — ты ж не знаешь ещё!»', tav: '«Слыхал{|а}, что на тракте творится? Садись, расскажу — за кружку»'},
  a: [['Слушать до конца', 1, 'Рассказывает с жаром, с руками, с лицами в лицах. Половина — враки, но слушать приятно.'], ['«Потом»', -1, 'Обрывает себя на полуслове. Обиделась — чуть-чуть.'], ['Слушать вполуха', 0, 'Замечает, что ты не слушаешь, — и рассказывает дальше, уже себе.']]};
const KEYS = Object.keys(Q);
/* говорящий — мужчина или женщина: тексты написаны от неё (у спутника — от него), правим по полу */
const W_ = (a, b) => [new RegExp('(?<![а-яё])' + a + '(?![а-яё])', 'g'), b];
const TO_M = [W_('Она', 'Он'), W_('она', 'он'), W_('Ей', 'Ему'), W_('ей', 'ему'), W_('её', 'его'), W_('Обиделась', 'Обиделся'), W_('Довольна', 'Доволен'), W_('думала', 'думал'), W_('проверяла', 'проверял'), W_('Привыкла', 'Привык'), W_('Не показывает', 'Не показывает')];
const TO_F = [W_('Ему', 'Ей'), W_('ему', 'ей'), W_('запомнил', 'запомнила'), W_('доволен', 'довольна'), W_('один', 'одна'), W_('Ворчит', 'Ворчит')];
const spk = (P, t) => { const sx = P.sexP || (P.kind === 'merc' ? 'm' : 'f'); const L = P.kind === 'merc' ? (sx === 'f' ? TO_F : []) : (sx === 'm' ? TO_M : []); return L.reduce((x, [re, b]) => x.replace(re, b), t); };

/* ---------- кто спрашивает и как ему отзываются ---------- */
const personOf = (g, id, sc) => { const h0 = heroes(g)[0]; if (!h0) return null; const S = A(g);
  if (id === 'kv_local' && g.kvCur && C.kvLocOf) { const r = C.kvLocOf(g, g.kvCur); if (!r) return null; const h = heroes(g).find(x => x.id === r.hid) || h0; const key = 'kv:' + r.id, last = S.seen[key];
    let old = false; try { old = C.personFaith && C.personFaith(g, 'kv', r.at, r.n) !== 'oko'; } catch (e) {}
    return {kind: 'kv', ctx: 'kv', key, id: r.id, n: first(r.n), sexP: r.sex, h, r, rel: r.rel || 0, gap: last ? day(g) - last : 0, at: r.at, old, chance: K().KV}; }
  if (/^kv_(banya|reg|vesely)$/.test(id)) { const key = 'bath:' + g.loc, n = id === 'kv_vesely' ? 'Девица' : 'Банщица';
    return {kind: 'bath', ctx: 'bath', key, n, h: h0, at: g.loc, been: !!S.seen[key], chance: K().BATH, speaker: id === 'kv_vesely' ? 'Девица у лестницы' : 'Банщица'}; }
  if (sc && sc.bg === 'tavern') { const key = 'tav:' + g.loc; let old = false; try { old = C.placeFaith && C.placeFaith(g, g.loc) !== 'oko'; } catch (e) {}
    return {kind: 'tav', ctx: 'tav', key, n: pk(['Корчмарь', 'Хозяйка корчмы', 'Завсегдатай у печи'], g.loc), h: h0, at: g.loc, been: !!S.seen[key], old, chance: K().TAV}; }
  const N = nodes(g)[g.loc]; if (!N || N.scene !== id || !['село', 'город', 'хутор', 'выселки', 'подворье'].includes(N.kind)) return null;
  const sp = heroes(g).find(x => x.spouse && x.spouse.at === g.loc && !x.spouse.forest);
  if (sp) { const key = 'wife:' + sp.id + ':' + g.loc, last = S.seen[key]; let old = false; try { old = C.personFaith && C.personFaith(g, sp.spouse.role, sp.spouse.at, sp.spouse.n) !== 'oko'; } catch (e) {}
    return {kind: 'wife', ctx: 'wife', key, n: first(sp.spouse.n), h: sp, at: g.loc, gap: last ? day(g) - last : 0, old, chance: K().WIFE, sexP: sp.spouse.sex}; }
  const M = (g.mercs || []).filter(m => m && !m.dead && m.hp > 0 && !m.fwComp); if (!M.length || day(g) - (S.mercD || -99) < K().MERC_GAP) return null;
  const m = M[hsh(day(g) + g.loc) % M.length]; return {kind: 'merc', ctx: 'merc', key: 'merc:' + m.id, id: m.id, m, n: first(m.name), sexP: m.sex, h: h0, at: g.loc, merc: {since: m.since || 0}, nrav: m.nrav, chance: K().MERC}; };
const shift = (g, P, d) => { if (!d) return; try { if (P.kind === 'kv' && P.r) P.r.rel = Math.max(0, Math.min(100, (P.r.rel || 0) + d * 3));
    else if (P.kind === 'merc' && P.m) P.m.bond = Math.max(-3, Math.min(3, (P.m.bond || 0) + (d > 0 ? 1 : d < -1 ? -1 : 0)));
    else if (P.kind === 'wife' && C.spiritAdd) C.spiritAdd(g, d > 0 ? 1 : d < -1 ? -1 : 0, d > 0 ? 'Тёплый разговор дома.' : 'Размолвка дома.', P.h); } catch (e) {} };
const pickQ = (g, P) => { const lastK = (A(g).lastK || {})[P.key]; const L = KEYS.filter(k => k !== lastK && Q[k].who.includes(P.ctx) && Q[k].t[P.ctx] && (() => { try { return Q[k].when(g, P.h, P); } catch (e) { return false; } })());
  if (!L.length) return null; const pri = ['hurt', 'other', 'rumor', 'long', 'merc_dead']; const top = L.filter(k => pri.includes(k)); return pk(top.length && hsh(P.key + day(g) + 'p') % 3 ? top : L, P.key + day(g)); };
const sayQ = (g, P, k) => { let t = Q[k].t[P.ctx]; if (k === 'rumor') { const e = rumorOf(g, P.h, P); t = t.replace('{r}', fx(P.h, (e && e.txt) || 'чудил{|а}')); }
  if (k === 'merc_dead') { const f = (g.fallen || []).slice().reverse().find(x => x && day(g) - (x.day || 0) <= 5); t = t.replace('{d}', f ? first(f.name || f.n) : 'его'); }
  t = fx(P.h, t.replace(/\{([^|}]*)\|([^}]*)\}/g, '[$1|$2]')); const who = P.kind === 'tav' && (k === 'purse' || k === 'first') ? 'Корчмарь' : P.speaker || P.n; return spk(P, `${who}${P.kind === 'merc' ? ' отводит тебя в сторону' : P.kind === 'tav' ? ' ставит перед тобой кружку' : ''}: ${t}`); };

const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || g.net || K().off || !Array.isArray(sc.choices)) return sc; const S = A(g);
    if (g.afReply && g.afReply.id === id) { sc.lines = [['n', g.afReply.t]].concat(sc.lines || []); delete g.afReply; return sc; }
    const P = personOf(g, id, sc); if (!P) return sc;
    const dk = P.key + '@' + day(g); if (S.asked[dk]) return sc;
    if (S.cur && S.cur.dk === dk) return show(g, sc, id, P, S.cur.k);
    S.asked[dk] = 1; const pre = S.seen[P.key]; S.seen[P.key] = day(g); Object.keys(S.asked).forEach(x => { if (+x.split('@')[1] < day(g) - 3) delete S.asked[x]; });
    if (hsh(dk + 'go') % 100 >= P.chance) return sc; P.gap = pre ? day(g) - pre : P.gap; P.been = !!pre;
    const k = pickQ(g, P); if (!k) return sc; if (P.kind === 'merc') S.mercD = day(g); S.cur = {dk, k}; (S.lastK = S.lastK || {})[P.key] = k; return show(g, sc, id, P, k);
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
const show = (g, sc, id, P, k) => { const q = Q[k]; const ans = q.a.map(([t, d, rep], i) => ({i: 970000 + i, t: fx(P.h, t.replace(/\{([^|}]*)\|([^}]*)\}/g, '[$1|$2]')), free: 1,
    do: g2 => { const S = A(g2); S.cur = null; shift(g2, P, d); if (q.spend && i === 0) { const c = Math.min(g2.purse || 0, 20 * Math.max(1, P.h.level || 1)); g2.purse = (g2.purse || 0) - c; }
      g2.afReply = {id, t: spk(P, fx(P.h, rep.replace(/\{([^|}]*)\|([^}]*)\}/g, '[$1|$2]')))}; return id; }}));
  /* ответы — сверху, прочие кнопки — как были: не ответил — промолчал */
  return Object.assign({}, sc, {lines: (sc.lines || []).concat([['n', sayQ(g, P, k)]]), choices: ans.concat(sc.choices)}); };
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

/* lichina.js */
/* Колдовство — Личина чёрного мага (Ник 6.12: «Личина — в смысле ТЫ меняешь свою личину. На сутки можно выбрать себе
   противоположный пол. Характеристики те же, но ты скрываешься от всех. НО! ты можешь уже и вести себя как противоположный пол»).
   • Вне боя: «Принять личину» — на сутки герой становится другого пола: другое лицо (портрет), другое имя (одно и то же
     у этого героя каждый раз — его второе «я»), пол — для всех: баня, весёлый дом, заигрывания, ночи, разговоры.
     Характеристики, умения, вещи, раны — свои.
   • Скрывается: дела, сделанные в личине, молва пишет на чужака, а не на героя.
   • Чего не бывает: детей (тело — морок, не плоть), сватовства и венчания.
   • Держится на Силе (Ник 6.12: «колдун тратит 1 Силу на 2 часа, в отличие от книжника»): колдун — 1 Силу за каждые два часа,
     книжник и прочие — за каждый час. Сила иссякла — личина спадает. Дольше суток не держится.
   • Снять раньше — даром. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, Q = G.Q;
if (!R || !C || !C.outCastOpts || !C.outCast) return;
const ID = 'black_lichina';
const HOURS = 24;
const day = g => (g && g.day) || 1;
const nowH = g => day(g) * 24 + ((g && g.time) || 0) * 6 + ((g && g.walk) || 0); // без перехода через полночь
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const heroesOf = g => (g && g.heroes) || [];
const other = s => (s === 'f' ? 'm' : 'f');
C.inLichina = h => !!(h && h.lich);
const SP = (DATA.spellById || {})[ID];
if (SP) SP.effect = 'Лицо, голос и пол меняются полностью — до суток, пока платишь Силу (колдун — 1 на два часа, книжник — 1 в час): другое имя, другое обличье, и вести себя можно как человек другого пола. Характеристики свои. Запах, аура и «Зрение Мага» выдают подлинник.';
if (C.OUTCAST) C.OUTCAST[ID] = 'lichina';
if (C.PEACE_TEXT) C.PEACE_TEXT.lichina = 'Вне боя: до суток (пока хватает Силы) принять облик человека другого пола — с иным лицом и именем. Дела в личине молва пишет на чужака; детей и венчания в личине не бывает.';

/* второе «я»: имя и лицо — одни и те же у этого героя */
const aliasOf = (g, h, sex) => { h.lichAlias = h.lichAlias || {}; if (h.lichAlias[sex]) return h.lichAlias[sex];
  let n = ''; const r0 = R.rand; try { let s = hsh(h.id + '|lich|' + sex); R.rand = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; const p = Q && Q.person ? Q.person(g, sex, h.people || 'nolgrim') : null; n = p && p.n ? String(p.n).split(' ')[0] : ''; } catch (e) {} finally { R.rand = r0; }
  if (!n) n = sex === 'm' ? 'Ждан' : 'Любава';
  const L = sex === 'm' ? (C.PORTRAITS_M || []) : (C.PORTRAITS_F || []); const face = L.length ? L[hsh(h.id + '|face|' + sex) % L.length] : h.portrait;
  return (h.lichAlias[sex] = {n, face}); };

C.lichinaOn = function (g, h) { if (!h || h.lich) return null; const sex = other(h.sex), a = aliasOf(g, h, sex);
  h.lich = {sex0: h.sex, name0: h.name, face0: h.portrait, until: nowH(g) + HOURS, paid: nowH(g)};
  h.sex = sex; h.name = a.n; h.portrait = a.face; return h.lich; };
C.lichinaOff = function (g, h, why) { if (!h || !h.lich) return null; const L = h.lich, was = h.name;
  h.sex = L.sex0; h.name = L.name0; h.portrait = L.face0; delete h.lich;
  const t = why === 'dry' ? `Сила иссякла — и личина спадает. ${was} снова ${h.name}.` : why === 'self' ? `${was} проводит ладонью по лицу — и морок стекает, как вода: снова ${h.name}.` : `Личина спадает: сутки прошли. ${was} снова ${h.name}.`;
  try { C.note(g, t); } catch (e) {} return t; };
C.lichRate = h => (h && h.cls === 'charovnik' ? 2 : 1); // часов на одну Силу
const expire = g => { const now = nowH(g); heroesOf(g).concat(g && g.mercs || []).forEach(h => { if (!h || !h.lich) return; const L = h.lich, rate = C.lichRate(h);
  const end = Math.min(now, L.until), n = Math.floor((end - L.paid) / rate);
  if (n > 0) { const can = Math.min(n, Math.max(0, h.power || 0)); h.power = (h.power || 0) - can; L.paid += can * rate; if (can < n) { C.lichinaOff(g, h, 'dry'); return; } }
  if (now >= L.until) C.lichinaOff(g, h); }); };

/* ---------- чары вне боя ---------- */
const opts0 = C.outCastOpts;
C.outCastOpts = function (g, h, id) { if (id !== ID) return opts0.apply(this, arguments);
  if (!h || !(h.spells || []).includes(ID) || !SP) return [];
  if (h.lich) return [{t: `Сбросить личину — снова ${h.lich.name0}`, arg: 'off', why: ''}];
  const cost = R.spellCost(h, SP), why = (h.power || 0) < cost ? `нужно ${cost} Силы` : '';
  return [{t: (h.sex === 'f' ? 'Принять личину мужчины' : 'Принять личину женщины') + (C.lichRate(h) === 2 ? ' — держится на Силе: одна на два часа' : ' — держится на Силе: одна в час'), arg: 'on', why}]; };
const cast0 = C.outCast;
C.outCast = function (g, h, id, arg) { if (id !== ID) return cast0.apply(this, arguments);
  const o = C.outCastOpts(g, h, id).find(x => x.arg === arg); if (!o || o.why) return {err: o ? o.why : 'нельзя'};
  if (arg === 'off') { const t = C.lichinaOff(g, h, 'self'); return {ok: true, text: t}; }
  h.power -= R.spellCost(h, SP); const n0 = h.name; C.lichinaOn(g, h);
  const t = h.sex === 'm' ? `${n0} шепчет «Rel Quas Mani» — и из зеркала воды на неё смотрит чужой мужчина. Голос ниже, плечи шире, шаг тяжелее. Пока хватит Силы, ${h.name} — так его и зовут.`
    : `${n0} шепчет «Rel Quas Mani» — и из зеркала воды на него смотрит чужая женщина. Голос выше, руки тоньше, шаг лёгкий. Пока хватит Силы, ${h.name} — так её и зовут.`;
  C.note(g, t); return {ok: true, text: t}; };

/* ---------- время: сутки прошли — спадает ---------- */
if (C.pass) { const ps0 = C.pass; C.pass = function (g) { const r = ps0.apply(this, arguments); try { expire(g); } catch (e) {} return r; }; }
const so0 = C.sceneOf; C.sceneOf = function (g, id) { try { expire(g); } catch (e) {} const sc = so0.apply(this, arguments);
  try { /* в личине под венец не идут */
    if (sc && Array.isArray(sc.choices)) sc.choices = sc.choices.map(c => { const hh = c && c.own && heroesOf(g).find(x => x.id === c.own); return hh && hh.lich && /^Посвататься|^Сватать|свадьб|Повенчаться|под звезд/i.test(String(c.label || c.t || '')) ? Object.assign({}, c, {dis: 'в личине под венец не идут', if: () => false, off: 'в личине под венец не идут'}) : c; });
    if (sc && id === 'kv_local' && C.kvLocOf) { const r = C.kvLocOf(g, g.kvCur), hh = r && heroesOf(g).find(x => x.id === r.hid); if (hh && hh.lich && Array.isArray(sc.choices)) sc.choices = sc.choices.filter(c => !/^Посвататься|^Сватать|свадьб|Повенчаться/i.test(String(c.label || c.t || ''))); }
  } catch (e) {}
  return sc; };

/* ---------- детей в личине не бывает ---------- */
if (C.kvMaybeKid) { const mk0 = C.kvMaybeKid; C.kvMaybeKid = function (g, h) { if (h && h.lich) return null; return mk0.apply(this, arguments); }; }
if (C.kidsNight) { const kn0 = C.kidsNight; C.kidsNight = function (g, key) { try { const rr = (g.folkRel || {})[key], hh = rr && heroesOf(g).find(x => x.id === rr.who); if (hh && hh.lich) return null; } catch (e) {} return kn0.apply(this, arguments); }; }

/* ---------- молва: дела в личине — на чужака ---------- */
if (C.molvaAdd) { const ma0 = C.molvaAdd; C.molvaAdd = function (g, e) { try { const hh = e && e.hid && heroesOf(g).find(x => x.id === e.hid); if (hh && hh.lich) e = Object.assign({}, e, {hid: '', txt: String(e.txt || '').split(hh.name).join('чужак')}); } catch (e2) {} return ma0.call(this, g, e); }; }

/* ---------- «Состояние» ---------- */
if (C.heroStatus) { const hs0 = C.heroStatus; C.heroStatus = function (g, h) { const out = hs0.apply(this, arguments) || [];
  try { if (h && h.lich && Array.isArray(out)) { const left = h.lich.until - nowH(g); out.unshift({t: `в личине: ${h.lich.sex0 === 'f' ? 'мужчина' : 'женщина'}`, cls: '', why: `Под мороком — ${h.name}; настоящее имя — ${h.lich.name0}. ${left > 12 ? 'Продержится долго, если хватит Силы.' : left > 3 ? 'Спадёт к ночи.' : 'Вот-вот спадёт.'} Морок пьёт Силу: ${C.lichRate(h) === 2 ? 'одну за два часа' : 'одну каждый час'}. Детей и венчания в личине не бывает; дела молва пишет на чужака.`}); } } catch (e) {}
  return out; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* ff_nights.js */
/* Колдовство — ласки между женщинами (Ник 6.12: «это типа не жаркие ласки? или женский генератор не работает?»).
   Генератор ночей (night_heat.js) пишет пару «мужчина — женщина»; для героини с девицей из весёлого дома нужен свой.
   C.ffNight(g, h, p, o) — сцена во втором лице («ты»), из тех же частей, что у большого генератора: место, начало,
   она (по телосложению — C.buildOf), ласки, нарастание, разрядка, её слова, после. Без проникновения; эротика, не порно.
   Только во «взрослом режиме» (зовёт banya.js). Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const decl = (n, sex) => { try { return (G.Q && G.Q.decl) ? G.Q.decl(n, sex) : {n, a: n, d: n, i: n, g: n}; } catch (e) { return {n, a: n, d: n, i: n, g: n}; } };
const P = {
  place: {
    vesely: ['Наверху, в горнице с красным пологом, пахнет мятой и воском; за стеной играют гусли, внизу кто-то смеётся.', 'В тесной светёлке под самой крышей горит одна масляная плошка, и тени от неё качаются по брёвнам.', 'Пол устлан овчинами, на столе — кувшин вина и мёд в плошке; ставни прикрыты, сквозь щель тянет вечером.'],
    def: ['Свечу ставят на лавку, дверь — на крючок.', 'В горнице тепло и тихо, только потрескивает лучина.'],
  },
  open: ['{N} садится рядом и долго ничего не делает — только смотрит, как ты пьёшь, и улыбается краешком губ. Потом забирает у тебя кружку.',
    '{N} расплетает тебе косу — неторопливо, прядь за прядью, — и пропускает волосы сквозь пальцы, как пряжу.',
    'Первый поцелуй выходит робким, почти девичьим, — и {N} смеётся тебе в губы: «Не бойся. Со мной не надо бояться».',
    '{N} берёт твою ладонь и прикладывает к своей щеке — горячей, как от печи: «Чувствуешь? Это я тебя жду».'],
  undress: ['Она развязывает тебе ворот — медленно, узелок за узелком, — и целует каждое открывшееся место: ключицу, плечо, ямку у горла.',
    'Рубахи летят на пол — сначала её, потом твоя; она смотрит на тебя без стыда, жадно и ласково сразу.',
    'Она стягивает с тебя рубаху через голову и на миг замирает: «Ох и хороша… Таких к нам не заносит».'],
  body: {
    hudaya: 'Она тонкая, вся из острых плеч и выступающих лопаток, лёгкая, как ветка, — кажется, сожми чуть сильнее, и сломаешь.',
    stroynaya: 'Она стройная и гибкая, с узкой талией, которую почти можно обхватить ладонями, и маленькой упругой грудью.',
    izyash: 'Она изящная, как резная прялка: тонкие запястья, длинная шея, грудь маленькая и высокая.',
    podzhar: 'Она поджарая, сухая, под гладкой кожей перекатываются мышцы — как у молодой кобылицы.',
    krepkaya: 'Она крепкая, плотная, с сильными руками и тугими бёдрами — обнимает так, что не вырвешься.',
    ladnaya: 'Она ладная — всего в ней в меру: и груди, и бёдер, — тёплая и мягкая, как свежий хлеб.',
    polnogr: 'Грудь у неё полная и тяжёлая, едва умещается в ладонях, а талия при этом узкая — так что глаз не отвести.',
    statnaya: 'Она статная, высокая, с гордой осанкой; полная грудь и крутые бёдра — будто с неё вышивальщицы берут образец.',
    pyshnaya: 'Она пышная, мягкая, вся в ямочках и округлостях — тёплая и щедрая, как печь зимой.',
    figur: 'Фигура у неё такая, что на улице оборачиваются: тяжёлая высокая грудь, тонкая талия, крутые бёдра.',
  },
  kiss: ['Первый поцелуй — лёгкий, в уголок губ, будто спрашивает. Второй — уже ответ.',
    'Она целует тебя долго и медленно, никуда не торопясь, пока у тебя не начинает кружиться голова.',
    'Она прикусывает твою нижнюю губу — легонько, дразня, — и тут же зализывает укус.',
    'Поцелуй выходит жадным, глубоким, до нехватки воздуха; вы отрываетесь друг от друга, переводите дух — и снова.',
    'Она целует тебя в шею, за ухом, там, где бьётся жилка, — и ты чувствуешь, как она улыбается, не отнимая губ.',
    'Она целует твои веки, ресницы, висок — так нежно, что хочется плакать.',
    'Она берёт твою руку и целует запястье с внутренней стороны, потом ладонь, потом каждый палец по очереди.',
    'Она ведёт губами вдоль твоего позвоночника — от шеи вниз, позвонок за позвонком, — и ты выгибаешься, как кошка.',
    'Она целует ямку у твоего горла, ключицы, плечи — медленно, будто считает.'],
  touch: ['Её ладони ходят по тебе так, будто она тебя лепит: плечи, бока, живот, изгиб бедра — и снова вверх, к груди.',
    'Она целует тебе грудь — медленно, то одну, то другую, — и соски твердеют под её губами, а внутри у тебя всё сжимается, сладко и тяжело.',
    'Она ведёт кончиками пальцев по внутренней стороне твоего бедра — так легко, что ты сама подаёшься навстречу.',
    'Ты касаешься её впервые — и удивляешься, какая мягкая у неё кожа, какая тяжёлая грудь в ладони, как она вздрагивает от твоих губ.',
    'Она прижимается к тебе всем телом, грудь к груди, и вы дышите в одно.',
    'Она гладит тебя по ягодицам — сначала робко, потом смелее, сжимает, тянет к себе.',
    'Её ногти легонько чертят по твоей спине — от плеч до поясницы, — и по коже бегут мурашки.',
    'Она капает на ладони тёплого масла из глиняного светильника — пахнет розой — и растирает тебе плечи, спину, бока, грудь, пока кожа не начинает блестеть.',
    'Она проводит кончиком своей косы по твоей груди, по животу — щекотно, дразняще, — и смеётся, когда ты ловишь её за руку.',
    'Она опускается губами по твоему животу — к пупку и ниже, к самому краю, — и возвращается обратно, так и не дойдя.',
    'Её пальцы зарываются тебе в волосы на затылке, тянут — не больно, властно, — и ты запрокидываешь голову, открывая ей шею.',
    'Ты гладишь её по бокам, по крутым бёдрам, и чувствуешь, как она дрожит под твоими ладонями.'],
  pos: ['Она садится на тебя верхом, бедро к бедру, и начинает медленно покачиваться — вперёд и назад, вперёд и назад, — пока вы обе не начинаете дышать в такт.',
    'Вы лежите на боку, лицом к лицу, сплетясь ногами: её бедро между твоих, твоё — между её, и вы движетесь навстречу друг другу, сначала робко, потом всё смелее.',
    'Она ложится сзади, прижимается к твоей спине грудью и животом; одна её рука на твоей груди, другая медленно скользит по животу вниз, а губы — на твоём плече.',
    'Ты садишься ей на колени, лицом к лицу, обвиваешь ногами её талию — и вы качаетесь вместе, лоб ко лбу, дыша одним воздухом.',
    'Она укладывает тебя на спину и спускается поцелуями всё ниже — по груди, по животу, по внутренней стороне бедра, — и ты вцепляешься пальцами в овчину.',
    'Ты сверху: прижимаешь её запястья к подушке и целуешь, куда захочешь, — а она выгибается под тобой и просит не останавливаться.',
    'Она прижимает тебя к тёплым брёвнам стены; её колено между твоих, и ты покачиваешься на нём, держась за её плечи и кусая губы.',
    'Ты лежишь на животе, она садится тебе на бёдра и ведёт ладонями по спине, а потом склоняется так низко, что её грудь скользит по твоей коже, и целует каждый позвонок.',
    'Она тянет тебя к краю лавки, опускается на колени на овчину и кладёт твою ногу себе на плечо; дальше ты помнишь только потолок и свои пальцы в её волосах.',
    'Вы сплетаетесь так, что не разобрать, где чья нога, — бёдра к бёдрам, — и движетесь вместе, ровно и жарко, а лавка поскрипывает в такт.',
    'Она стоит на коленях на постели, ты — за её спиной: обнимаешь её, ладони на её груди, губы на шее, — и чувствуешь, как она подаётся назад, к тебе, при каждом движении.',
    'Она держит тебя за бёдра и задаёт ход сама — то медленно, тягуче, то быстро, так что у тебя сбивается дыхание.'],
  move: ['Ритм нарастает сам собой: медленно, потом быстрее, потом снова медленно — она дразнит, останавливается на самом краю и смеётся тебе в губы.',
    'Её бёдра движутся всё настойчивее, дыхание рвётся, влажные пряди липнут ко лбу.',
    'Кожа скользит о кожу, и в тишине слышно только дыхание и тихие, сдавленные стоны — твои и её вперемешку.',
    'Ты подстраиваешься под неё, ловишь её ход — и вот вы уже движетесь как одна, волной.',
    'Она шепчет тебе в ухо что-то бессвязное, горячее, а движения становятся короче и чаще.',
    'Свеча качается от вашего дыхания, и тени на стене качаются вместе с вами.'],
  again: ['Отдышавшись, ты сама тянешь её к себе — и всё начинается снова, теперь медленнее и смелее.',
    '«Ещё», — просит она, и ты не можешь отказать.', 'Вы лежите, переводя дух, — недолго: она уже снова целует тебя в плечо, и в глазах у неё смешинка.'],
  yours: ['Она смотрит на тебя всю — долго, не стесняясь, — и выдыхает: «Ох и хороша же ты…»', 'Она ведёт ладонью от твоего плеча до бедра, будто запоминает: «Такую бы мне — да насовсем».', ''],
  rise: ['Внизу живота разливается тяжёлое, тягучее тепло, будто туда налили горячего мёда, и колени сами собой слабеют.',
    'Она знает, где коснуться и где помедлить, — и медлит ровно до тех пор, пока ты не начинаешь просить вслух.',
    'Ты уже не понимаешь, где её руки, где губы, — всё сливается в одну горячую волну, которая поднимается всё выше.',
    'Ты кусаешь губы, чтобы не стонать, — а она шепчет: «Не держись. Здесь можно», — и ты перестаёшь держаться.'],
  peak: ['Тебя накрывает долго и тепло, волна за волной, — а она держит тебя, пока не стихнет последняя.',
    'Это начинается, когда ты уже не ждёшь: пальцы на ногах сводит, спина выгибается сама — и тебя накрывает долгой сладкой судорогой.',
    'Ты вскрикиваешь — и тут же смеёшься, уткнувшись ей в плечо, потому что дрожь не отпускает ещё долго.'],
  her: ['Потом ты ласкаешь её — неумело сначала, потом смелее, — и видишь, как у неё темнеют глаза и сбивается дыхание. Она вздрагивает всем телом и тихо, удивлённо стонет — будто сама не ждала.',
    'Потом она берёт твою руку и ведёт сама — показывает, как ей нравится, — и через недолгое время уже она лежит, раскинувшись, и смеётся сквозь слёзы.',
    ''],
  say: ['«С мужиками — работа, — шепчет {n}. — А с тобой — как будто праздник»', '«Приходи ещё, — говорит {n}, не открывая глаз. — Я тебя ждать буду. Правда буду»',
    '«Ты только хозяйке не говори, что мне понравилось, — смеётся {n}. — А то цену поднимет»', '«Вот так бы и лежать до зимы», — вздыхает {n}.'],
  after: ['Вы долго лежите рядом, сплетясь пальцами, и слушаете, как за стеной кто-то фальшиво поёт.', 'Ты чувствуешь себя одновременно разбитой и цельной: каждая жилка расслаблена, а внутри — тихое, тёплое довольство.',
    'Она заплетает тебе косу обратно — так же медленно, как расплетала, — и целует в макушку на прощание.'],
};
C.FF_NIGHT = P;
C.ffNight = function (g, h, p, o) { o = o || {}; if (!h || !p) return '';
  const s = (h.id || '') + '|' + (p.n || '') + '|' + ((g && g.day) || 1);
  const used = new Set(), pk = (L, k) => { const F = L.filter(x => !used.has(x)), A = F.length ? F : L, x = A[hsh(s + k) % A.length]; used.add(x); return x; };
  const nm = String(p.n || 'девица').split(' ')[0], N = nm.charAt(0).toUpperCase() + nm.slice(1);
  let bd = null; try { bd = C.buildOf ? C.buildOf(g, {n: p.n, sex: 'f', st: 'maid'}) : null; } catch (e) {}
  const two = hsh(s + 'again') % 2 === 0;
  const out = [pk(P.place[o.place] || P.place.def, 'pl'), pk(P.open, 'op'), pk(P.kiss, 'k1'), pk(P.undress, 'un'), (bd && P.body[bd]) || '', pk(P.yours, 'yo'),
    pk(P.touch, 't1'), pk(P.kiss, 'k2'), pk(P.touch, 't2'), pk(P.pos, 'p1'), pk(P.move, 'm1'), pk(P.rise, 'ri'), pk(P.peak, 'pe'), pk(P.her, 'he')]
    .concat(two ? [pk(P.again, 'ag'), pk(P.pos, 'p2'), pk(P.move, 'm2'), pk(P.peak, 'pe2')] : [])
    .concat([pk(P.say, 'sa'), pk(P.after, 'af')]);
  return out.filter(Boolean).join(' ').replace(/\{N\}/g, N).replace(/\{n\}/g, nm === 'девица' ? 'девица' : N);
};
/* Ник 6.12: «не бывает лесных мужей никак — надо родиться лесной»: лесная свадьба — только женщина при мужчине (обёртка — последней, поверх лесной избушки) */
if (C.forestWed) { const fwX = C.forestWed; C.forestWed = function (g, rid) { const r = C.kvLocOf && C.kvLocOf(g, rid), h = r && (g.heroes || []).find(x => x.id === r.hid); if (r && h && (r.sex !== 'f' || h.sex === 'f')) return null; return fwX.apply(this, arguments); }; }
{ const soW = C.sceneOf; C.sceneOf = function (g, id) { const sc = soW.apply(this, arguments); try { if (sc && id === 'kv_local' && C.kvLocOf && Array.isArray(sc.choices)) { const r = C.kvLocOf(g, g.kvCur), h = r && (g.heroes || []).find(x => x.id === r.hid); if (r && h && (r.sex !== 'f' || h.sex === 'f')) sc.choices = sc.choices.filter(c => !/лесному закону/i.test(String(c.label || c.t || ''))); } } catch (e) {} return sc; }; }
/* ночь героини с женщиной (спасённая, подруга) — свой генератор, не «мужчина — женщина» */
if (C.nightGen) { const ngF = C.nightGen; C.nightGen = function (g, h, mode, o) { try { const p = o && o.p; if (h && h.sex === 'f' && p && p.sex === 'f' && (!C.adultOn || C.adultOn())) return C.ffNight(g, h, p, {place: o.place}); } catch (e) {} return ngF.apply(this, arguments); }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* neighbors.js */
/* Колдовство — соседи: полная жизнь между всеми (Ник 7.12: «у нас должна быть полная жизнь между всеми. Если они не торговцы,
   а просто знать или обычные мужики-разнорабочие — они и в тавернах тусят, и могут зайти в баньку просто посидеть, могут между
   собой разговаривать. Жёны торговцев аналогично могут встретиться на торгу — не как торговцы»).
   • Свои люди у каждого жилого места (село, город, подворье, мельница, площадь): g.sosed.
     – Супруги мастеров и торговцев места («жена кузнеца Хотена», «муж знахарки») — у кого-то есть, у кого-то нет.
     – Мужья (жёны) знакомых, что замужем (g.kvLoc[].hb): тот самый человек — с именем, лицом, домом; знает ли он — как было.
     – Простой люд: разнорабочие, возчики, пряхи, прачки; в городе — ещё знать: боярин, тиун, купеческий сын.
   • Где бывают — по времени суток: корчма (вечером людно), баня (сидят в предбаннике — свои по полу), торг (днём — жёны мастеров
     и торговцев с корзинами). Двое-трое, что оказались рядом, говорят между собой — строкой в сцене.
   • «Подсесть к …» — разговор: знакомство, цены, слухи края, свои домашние, молва о герое, пересуды о соседях. Обманутый муж,
     который знает, — тяжёлый взгляд и короткий ответ; который не знает — сам рассказывает о жене.
   • С кем поговорил — в «Моих людях» у места (сосед, приятель).
   Без DOM. Числа — C.SOSED. */
(function (G) {
'use strict';
const R = G.R, C = G.C, Q = G.Q || (C && C.Q);
if (!R || !C || !Q || !C.CAMPS) return;
C.SOSED = Object.assign({MAX_TALK: 2, MARRIED_M: 0.6, MARRIED_T: 0.5}, C.SOSED || {});
const K = () => C.SOSED;
const SETTLE = ['село', 'город', 'подворье', 'мельница', 'площадь'];
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const nodes = g => { try { return (C.CAMPS[g.camp] && C.CAMPS[g.camp].map && C.CAMPS[g.camp].map.nodes) || {}; } catch (e) { return {}; } };
const first = n => String(n || '').split(' ')[0];
const D = (n, sex) => { try { return Q.decl(first(n), sex); } catch (e) { const x = first(n); return {n: x, g: x, d: x, a: x, i: x, p: x}; } };
const fx = (sex, m, f) => (sex === 'f' ? f : m);
const seeded = (seed, fn) => { const r0 = R.rand; let s = hsh(seed); R.rand = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; try { return fn(); } finally { R.rand = r0; } };
const nameOf = (g, sex, ppl, seed) => { let n = ''; try { n = seeded(seed, () => { const p = Q.person ? Q.person(g, sex, ppl || 'nolgrim') : null; return p && p.n ? p.n : ''; }); } catch (e) {} return n || (sex === 'f' ? 'Любава Тихая' : 'Ждан Косой'); };
const faceOf = (sex, seed) => { const L = sex === 'f' ? (C.PORTRAITS_F || []) : (C.PORTRAITS_M || []); return L.length ? L[hsh(seed) % L.length] : (sex === 'f' ? 'p36' : 'p32'); };
const S = g => { g.sosed = g.sosed || {at: {}, p: {}}; return g.sosed; };

/* ---------- кто живёт ---------- */
const WORK = {m: ['разнорабочий: кому дрова, кому сено', 'возчик', 'пастух', 'косарь и плотник на подхвате', 'бондарь-подмастерье', 'землекоп', 'рыбак'],
  f: ['пряха', 'птичница', 'прачка', 'солдатка, перебивается подёнщиной', 'огородница', 'вдова-хлебопёка']};
const NOBLE = {m: ['боярин', 'тиун', 'купеческий сын', 'старый дружинник на покое'], f: ['боярыня', 'жена тиуна', 'купеческая вдова']};
const HOUSE = {worker: 'изба', spouse: 'двор', noble: 'хоромы', hb: 'двор'};
const usedAt = {}; /* имена на месте не повторяются — ни с мастерами, ни друг с другом */
const mk = (g, at, o) => { const id = o.id; const P = S(g).p; if (P[id]) return P[id];
  const U = usedAt[g.camp + at] = usedAt[g.camp + at] || new Set(placeFirsts(g, at)); const sex = o.sex, ppl = o.ppl || 'nolgrim'; let n = o.n;
  for (let k = 0; !n && k < 12; k++) { const x = nameOf(g, sex, ppl, 'sosed|' + g.camp + '|' + id + (k ? '|' + k : '')); if (!U.has(first(x)) || k === 11) n = x; }
  U.add(first(n));
  return (P[id] = {id, at, n, sex, ppl, face: o.face || faceOf(sex, id + '|' + n), kind: o.kind, job: o.job, of: o.of || null, house: o.house || HOUSE[o.kind] || 'изба', met: 0, rel: 0}); };
const placeFirsts = (g, at) => { const out = []; try { Object.keys(C.FOLK || {}).forEach(r => { try { const m = C.folkPerson(g, r, at); if (m) out.push(first(m.n)); } catch (e) {} }); } catch (e) {}
  try { (C.trdRoster ? C.trdRoster(g, at) : []).forEach(role => { const t = C.trdPerson && C.trdPerson(g, C.trdKey ? C.trdKey(role, at) : role + '@' + at); if (t) out.push(first(t.n)); }); } catch (e) {}
  Object.values(g.kvLoc || {}).forEach(r => { if (r && r.at === at) { out.push(first(r.n)); if (r.hb) out.push(first(r.hb.n)); } }); return out; };
C.sosedAt = function (g, at) { if (!g || !at) return []; const N = nodes(g)[at]; if (!N || !SETTLE.includes(N.kind)) return [];
  const Sx = S(g); if (!Sx.at[at]) { const ids = [], h = k => hsh(g.camp + '|' + at + '|' + k);
    /* супруги мастеров */
    try { Object.keys(C.FOLK || {}).filter(r => r !== 'temple' && (C.FOLK[r].kinds || []).includes(N.kind)).forEach(role => { if (h('mw|' + role) % 100 >= K().MARRIED_M * 100) return;
      const m = C.folkPerson(g, role, at); if (!m) return; const sex = m.sex === 'f' ? 'm' : 'f';
      ids.push(mk(g, at, {id: 'mw:' + role + '@' + at, sex, ppl: m.ppl, kind: 'spouse', job: fx(sex, 'муж', 'жена') + ' ' + D(m.n, m.sex).g + ', ' + (m.t || ''), of: {type: 'folk', key: role + '@' + at, n: m.n, sex: m.sex, t: m.t}}).id); }); } catch (e) {}
    /* супруги торговцев */
    try { (C.trdRoster ? C.trdRoster(g, at) : []).forEach(role => { if (h('tw|' + role) % 100 >= K().MARRIED_T * 100) return; const key = C.trdKey ? C.trdKey(role, at) : role + '@' + at;
      const t = C.trdPerson ? C.trdPerson(g, key) : null; if (!t || !t.n) return; if (ids.some(id => { const q = S(g).p[id]; return q && q.of && first(q.of.n) === first(t.n); })) return; /* мастер и торговец — один человек: супруг один */ const sex = t.sex === 'f' ? 'm' : 'f', tt = (C.TRD[role] || {}).t || 'торговец';
      ids.push(mk(g, at, {id: 'tw:' + key, sex, kind: 'spouse', job: fx(sex, 'муж', 'жена') + ' ' + D(t.n, t.sex).g + ', ' + (t.sex === 'f' ? ((C.TRD[role] || {}).tf || tt) : tt), of: {type: 'trd', key, n: t.n, sex: t.sex, t: tt}}).id); }); } catch (e) {}
    /* простой люд и знать */
    const nW = 3 + h('nw') % 3; for (let i = 0; i < nW; i++) { const sex = h('ws' + i) % 3 === 0 ? 'f' : 'm'; ids.push(mk(g, at, {id: 'w:' + at + ':' + i, sex, kind: 'worker', job: pk(WORK[sex], at + i)}).id); }
    if (N.kind === 'город') { const nN = 1 + h('nn') % 2; for (let i = 0; i < nN; i++) { const sex = h('ns' + i) % 3 === 0 ? 'f' : 'm'; ids.push(mk(g, at, {id: 'n:' + at + ':' + i, sex, kind: 'noble', job: pk(NOBLE[sex], at + 'n' + i)}).id); } }
    Sx.at[at] = ids; }
  /* мужья (жёны) знакомых — те самые, из g.kvLoc */
  Object.values(g.kvLoc || {}).forEach(r => { if (!r || r.at !== at || r.st !== 'wife' || !r.hb || r.hb.dead) return; const id = 'hb:' + r.id;
    if (!Sx.p[id]) { mk(g, at, {id, n: r.hb.n, sex: r.hb.sex || (r.sex === 'f' ? 'm' : 'f'), face: r.hb.face, ppl: r.ppl, kind: 'hb', job: fx(r.hb.sex || 'm', 'муж', 'жена') + ' ' + D(r.n, r.sex).g + (C.kvRankWord && C.kvRankWord(r, 'hb') ? ', ' + C.kvRankWord(r, 'hb') : ''), of: {type: 'kv', key: r.id, n: r.n, sex: r.sex}}); }
    if (!Sx.at[at].includes(id)) Sx.at[at].push(id); });
  return Sx.at[at].map(id => Sx.p[id]).filter(p => p && !p.dead && !(p.kind === 'hb' && hbGone(g, p))); };
const hbGone = (g, p) => { const r = (g.kvLoc || {})[p.of && p.of.key]; return !r || r.st !== 'wife' || !r.hb || r.hb.dead; };
const hbOf = (g, p) => { const r = p.kind === 'hb' && (g.kvLoc || {})[p.of.key]; return r || null; };

/* ---------- где кто сейчас ---------- */
/* Ник 7.12: утром едят дома и идут по делам, днём — работа и торг, вечером — корчма и баня, ночью — по домам */
const SPOT = {tav: {m: [0, 0.06, 0.45, 0], f: [0, 0.02, 0.15, 0]}, bath: {m: [0, 0, 0.35, 0], f: [0, 0, 0.35, 0]}, torg: {m: [0.14, 0.18, 0, 0], f: [0.35, 0.4, 0, 0]}};
C.sosedHere = function (g, spot, sex) { const at = g && g.loc; const L = C.sosedAt(g, at), t = (g.time || 0) % 4;
  return L.filter(p => { if (spot === 'bath' && sex && p.sex !== sex) return false; let pr = (SPOT[spot] || SPOT.tav)[p.sex === 'f' ? 'f' : 'm'][t];
    if (spot === 'torg' && p.kind === 'spouse') pr *= 1.6; if (spot === 'tav' && p.kind === 'noble') pr *= 0.4; if (spot === 'tav' && p.kind === 'worker') pr *= 1.3;
    return (hsh(p.id + '|' + day(g) + '|' + t + '|' + spot) % 1000) / 1000 < pr; }).slice(0, 4); };

/* ---------- о чём говорят между собой ---------- */
const PAIR = {
  tav: ['{A} и {B} спорят у стойки, чья корова больше даёт молока, и никак не могут переспорить.', '{A} жалуется {B_d} на тиуна: опять подать подняли, а дорогу так никто и не чинит.',
    '{A} с {B_i} тянут вполголоса старую песню про перевоз и сбиваются на одном и том же месте.', '{A} рассказывает {B_d} про волков у брода; {B} сплёвывает через плечо и стучит по столу.',
    '{A} и {B} играют в кости на щелбаны; {B} проигрывает и трёт лоб под общий хохот.', '{A} что-то шепчет {B_d} на ухо, и оба косятся в вашу сторону.',
    '{A} ставит {B_d} кружку: «За твоего, чтоб рос здоровым». {B} растроганно кивает.', '{A} и {B} ругают купцов, а потом — погоду, а потом — друг друга.'],
  bath: ['{A} сидит в предбаннике с ковшом кваса, распаренный, красный, и рассказывает {B_d} про покос.', '{A} и {B} лениво перебрасываются словами, завернувшись в простыни: цены, свадьбы, кто кого видел у колодца.',
    '{A} охает на полке, а {B} подбавляет пару и смеётся: «Терпи — молодеть будешь».', '{A} жалуется {B_d} на спину; {B} советует барсучий жир и знахарку.'],
  torg: ['{A} торгуется с коробейником за моток лент, а {B} стоит рядом и подзуживает: «Дорого! Не бери!»', '{A} и {B} перебирают яблоки у воза и судачат про чужую свадьбу.',
    '{A} показывает {B_d} новый платок — гостинец с ярмарки. {B} вздыхает от зависти.', '{A} с {B_i} делят пополам мешок муки и спорят, кому сколько.'],
};
const SOLO = {tav: ['{A} сидит в углу один и пьёт молча.', '{A} доедает похлёбку и собирается домой.', '{A} пересказывает корчмарю вчерашние новости.'],
  bath: ['{A} отдыхает в предбаннике с кружкой кваса.', '{A} выходит из парной, красный, как рак, и садится остыть.'],
  torg: ['{A} ходит меж возов с корзиной.', '{A} приценивается к мёду и уходит, не купив.']};
const lineOf = (g, spot, L, hero) => { const s = spot + day(g) + (g.time || 0) + (g.loc || '');
  const hb = L.find(p => p.kind === 'hb' && hbOf(g, p) && hbOf(g, p).hb && hbOf(g, p).hb.knows && hero && hbOf(g, p).hid === hero.id);
  if (hb) return `${first(hb.n)} — ${hb.job} — сидит у стены и смотрит на ${D(hero.name, hero.sex).a} тяжело, не мигая. Кружка у ${fx(hb.sex, 'него', 'неё')} в кулаке вот-вот треснет.`;
  const tag = p => `${first(p.n)} (${p.job.split(',')[0]})`;
  if (L.length >= 2) { const a = L[0], b = L[1]; return pk(PAIR[spot] || PAIR.tav, s).replace(/\{A\}/g, tag(a)).replace(/\{B_d\}/g, D(b.n, b.sex).d).replace(/\{B_i\}/g, D(b.n, b.sex).i).replace(/\{B\}/g, first(b.n)); }
  if (L.length === 1) return pk(SOLO[spot] || SOLO.tav, s).replace(/\{A\}/g, tag(L[0]));
  return ''; };

/* ---------- разговор ---------- */
const INTRO = {
  spouse: p => `«${first(p.n)}. ${p.of ? (fx(p.sex, 'Муж', 'Жена') + ' ' + D(p.of.n, p.of.sex).g + ' — ' + (p.of.t || '')) : ''}. ${p.of && p.of.type === 'folk' ? fx(p.of.sex, 'Мой-то', 'Моя-то') + ' день и ночь при деле, а я — за двоих живу' : 'Лавка — ' + fx(p.of.sex, 'его', 'её') + ', а дом — на мне'}», — ${fx(p.sex, 'представляется он', 'представляется она')} и двигается, давая место.`,
  worker: p => `«${first(p.n)}. ${p.job.charAt(0).toUpperCase() + p.job.slice(1)}. Кому что надо — тому и делаю», — ${fx(p.sex, 'он', 'она')} пожимает плечами.`,
  noble: p => `«${first(p.n)}, — ${fx(p.sex, 'бросает он', 'бросает она')} через плечо, не вставая. — ${p.job.charAt(0).toUpperCase() + p.job.slice(1)} здешн${fx(p.sex, 'ий', 'яя')}. А ты кто ${fx(p.sex, 'будешь', 'будешь')}?» Но место всё же уступает.`,
  hb: p => `«${first(p.n)}, — ${fx(p.sex, 'говорит он', 'говорит она')}. — ${p.job.charAt(0).toUpperCase() + p.job.slice(1)}. Садись, коли пришл${'{а}'}», — и подвигает кружку.`,
};
const GOSSIP = ['У брода опять видели огни по ночам. Старики говорят — к беде, молодые — к свадьбе.', 'Мельник с тиуном поругались — теперь муку возят за реку.', 'Говорят, в лесу за курганом кто-то воет не по-волчьи. Бабы детей к опушке не пускают.', 'Купеческий обоз ограбили на южной дороге. Говорят — свои же возчики навели.', 'У старосты корова отелилась двойней. Считай, к урожаю.'];
const TOPIC = [
  (g, p, h) => `«Соль опять подорожала. Купцы говорят — дороги неспокойные. Врут, небось: им всегда дороги неспокойные», — ворчит ${first(p.n)}.`,
  (g, p, h) => { let r = ''; try { r = C.folkRumor ? String(C.folkRumor(g) || '') : ''; } catch (e) {} r = r.replace(/^[^«]*«/, '').replace(/»[^»]*$/, ''); if (/Гусляр|отмечено|карте/.test(r)) r = pk(GOSSIP, p.id + day(g)); return r ? `${first(p.n)} понижает голос: «Слыхал${'{а}'}? ${r}»` : `«Тихо у нас. Даже сплетничать не о чем», — вздыхает ${first(p.n)}.`; },
  (g, p, h) => { const dd = (h && h.deeds) || []; const last = dd.length ? String(dd[dd.length - 1]) : ''; return last ? `${first(p.n)} прищуривается: «А я тебя знаю. Про тебя тут говорят — ${last.replace(/^./, c => c.toLowerCase())}. Правда, что ли?»` : `«Ты нездешн${'{ий|яя}'}. По сапогам видно — издалека», — замечает ${first(p.n)} без злобы.`; },
  (g, p, h) => p.kind === 'spouse' && p.of ? (p.of.type === 'folk' ? `«${fx(p.of.sex, 'Мой', 'Моя')} ${first(p.of.n)} с утра до ночи при деле, слова не вытянешь. Зато крыша не течёт и дети сыты», — говорит ${first(p.n)}, и непонятно, жалуется или хвалится.` : `«Торговля нынче — что рыбалка: то густо, то пусто. ${first(p.of.n)} ${fx(p.of.sex, 'сам', 'сама')} не свой, когда возы не приходят», — говорит ${first(p.n)}.`)
    : p.kind === 'noble' ? `«Смерды распустились, — морщится ${first(p.n)}. — При отце моём шапку ломали за версту. А теперь — гляди-ка, в корчме со мной за одним столом»` : `«Работы — много, платы — мало. Как всегда», — смеётся ${first(p.n)} и отхлёбывает.`,
  (g, p, h) => { const L = C.sosedAt(g, p.at).filter(x => x.id !== p.id); if (!L.length) return `«У нас тут все друг друга знают. Даже скучно», — говорит ${first(p.n)}.`; const o = pk(L, p.id + day(g));
    return pk([`${first(p.n)} кивает на дверь: «Видал${'{а}'} ${D(o.n, o.sex).a}? ${o.job.split(',')[0].replace(/^./, c => c.toUpperCase())}. ${fx(o.sex, 'Он', 'Она')} у нас тут каждому ${fx(o.sex, 'кум', 'кума')}, а за глаза про всех такое скажет — уши вянут»`,
      `«${first(o.n)} — ${o.job.split(',')[0]} — опять в долг брал${fx(o.sex, '', 'а')} до осени. А осень у ${fx(o.sex, 'него', 'неё')} каждый год поздняя», — смеётся ${first(p.n)}.`,
      `«Вон ${first(o.n)}, — шепчет ${first(p.n)}. — Говорят, ${fx(o.sex, 'он', 'она')} в молодости у разбойников ${fx(o.sex, 'был', 'была')}. Врут, конечно. Но ножом ${fx(o.sex, 'он', 'она')} режет хлеб — как-то уж больно ловко»`], p.id + 'g' + day(g)); },
];
const HB_KNOWS = [p => `«Сядешь рядом — встанешь без зубов», — цедит ${first(p.n)}, не поворачивая головы.`, p => `${first(p.n)} молча встаёт и пересаживается за другой стол. Пустая кружка остаётся на вашем.`];
const HB_BLIND = [(p, r) => `«Жена моя, ${first(r.n)}, в последнее время сама не своя — поёт за работой, на меня глядит ласково, — рассказывает ${first(p.n)}. — Не знаю, что с ней. Может, весна»`,
  (p, r) => `«Моя ${first(r.n)} — золото, — хвалится ${first(p.n)}. — Хозяйка, каких поискать. Только в последнее время всё к соседке бегает. Бабьи дела»`];
const genderF = (h, t) => String(t).replace(/\{а\}/g, h && h.sex === 'f' ? 'а' : '').replace(/\{ий\|яя\}/g, h && h.sex === 'f' ? 'яя' : 'ий');
C.sosedTalk = function (g, h, p) { p.met = 1; const first0 = !p.talks; p.talks = (p.talks || 0) + 1; p.talkDay = day(g);
  const r = hbOf(g, p); if (r && r.hid === (h && h.id) && r.hb && r.hb.knows) return genderF(h, pk(HB_KNOWS, p.id + day(g))(p));
  p.rel = Math.min(100, (p.rel || 0) + 6); if (first0) return genderF(h, INTRO[p.kind](p)); let t = '';
  if (r && r.hid === (h && h.id) && !first0 && hsh(p.id + day(g)) % 2 === 0) t += (t ? ' ' : '') + pk(HB_BLIND, p.id + day(g))(p, r);
  else t += (t ? ' ' : '') + pk(TOPIC, p.id + '|' + p.talks + '|' + day(g))(g, p, h);
  return genderF(h, t); };

/* ---------- в сценах ---------- */
const spotOf = (id, sc) => (id === 'korchma' || id === 'folk_tavern' || (sc && (sc.bg === 'tavern' || (sc.raw && sc.raw.bg === 'tavern')))) ? 'tav' : id === 'kv_banya' ? 'bath' : (id === 'trd_hub' || id === 'trd') ? 'torg' : null;
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || !Array.isArray(sc.choices) || g.twalk && g.twalk.on) return sc; const spot = spotOf(id, sc); if (!spot) return sc;
    const Sx = S(g), rep = Sx.reply && Sx.reply.id === id && Sx.reply.day === day(g) ? Sx.reply.t : null; if (Sx.reply) delete Sx.reply; const addRep = () => { if (rep) sc.lines = (sc.lines || []).concat([['n', rep]]); };
    const hero = (C.alive ? C.alive(g) : g.heroes || []).find(h => h.kind !== 'merc') || (g.heroes || [])[0]; if (!hero) return sc;
    const L = C.sosedHere(g, spot, spot === 'bath' ? hero.sex : null); if (!L.length) { addRep(); return sc; }
    const ln = rep ? '' : lineOf(g, spot, L, hero); if (ln) sc.lines = (sc.lines || []).concat([['n', ln]]); addRep();
    L.filter(p => p.talkDay !== day(g)).slice(0, K().MAX_TALK).forEach((p, j) => sc.choices.push({i: 980000 + j, sos: 1, t: `Подсесть к ${D(p.n, p.sex).d}${p.met ? '' : ' — ' + p.job.split(',')[0]}`, free: 1,
      do: g2 => { const hh = (g2.heroes || []).find(x => x.id === hero.id) || hero, pp = S(g2).p[p.id] || p; S(g2).reply = {id, day: day(g2), t: C.sosedTalk(g2, hh, pp)}; return id; }}));
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };

/* ---------- «Мои люди»: с кем говорил ---------- */
if (C.myPeople) { const mp0 = C.myPeople; C.myPeople = function (g) { const out = mp0.apply(this, arguments);
  try { const Sx = g.sosed; if (!Sx || !out || !Array.isArray(out.places)) return out; const N = nodes(g);
    Object.values(Sx.p).forEach(p => { if (!p || !p.met || p.dead) return; if (p.kind === 'hb' && hbGone(g, p)) return;
      let pl = out.places.find(x => x.at === p.at); if (!pl) { pl = {name: (N[p.at] || {}).name || p.at, at: p.at, rows: [], home: 0}; out.places.push(pl); }
      pl.rows.push({n: p.n, w: p.job + ((p.rel || 0) >= 30 ? ', приятел' + fx(p.sex, 'ь', 'ьница') : ', сосед' + fx(p.sex, '', 'ка')), k: 'warm'}); }); } catch (e) {}
  return out; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* day_rhythm.js */
/* Колдовство — распорядок дня в жилых местах (Ник 7.12):
   «сон в таверне — это просто +8 часов; сон дома — кнопка доступна только вечером, до вечера будь добр погуляй по городу;
   публичный дом закрыт всё время, кроме вечера и ночи; баня работает вечером; торг — только утром и днём; храм работает всегда».
   • Баня (kv_banya) — вечером; весёлый дом (kv_vesely) — вечером и ночью; торг и лавки в жилых местах (trd_hub / trd) — утром
     и днём (коробейник на дороге — когда встретишь). Не в свой час — заперто: «Подождать до …» (часы идут) или уйти.
     Река у бани — даром и всегда.
   • «Остаться дома на ночь», «Остаться на ночь», «Заночевать у …» — только вечером и ночью.
   • Ночлег в корчме (C.lodge) — восемь часов сна, а не «до утра».
   • Люди места живут по тому же кругу (neighbors.js): утром едят дома и идут по делам, днём — работа и торг,
     вечером — корчма и баня, ночью — по домам. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
const SETTLE = ['село', 'город', 'подворье', 'мельница', 'площадь', 'книжня', 'ворота'];
const nodes = g => { try { return (C.CAMPS[g.camp] && C.CAMPS[g.camp].map && C.CAMPS[g.camp].map.nodes) || {}; } catch (e) { return {}; } };
const tOf = g => ((g && g.time) || 0) % 4;
const NAME = ['утра', 'дня', 'вечера', 'ночи'];
/* вне браузера (старые проверки) распорядок выключен, свои проверки включают: C.DAYR.off = false */
C.DAYR = Object.assign({off: (() => { try { return typeof localStorage === 'undefined' || !localStorage; } catch (e) { return true; } })()}, C.DAYR || {});
const OPEN = {kv_banya: [2], kv_vesely: [2, 3], trd_hub: [0, 1], trd: [0, 1]};
const SHUT = {kv_banya: 'Баню топят к вечеру. Сейчас дверь подпёрта колом, каменка холодная.',
  kv_vesely: 'Весёлый дом днём спит: ставни закрыты, на крыльце зевает вышибала. «Вечером приходите».',
  trd_hub: 'Торг разъехался: возы увезли, лавки закрыты ставнями. Торгуют утром и днём.', trd: 'Лавка закрыта. Торгуют утром и днём.'};
C.placeOpen = function (g, id) { const O = OPEN[id]; if (!O || C.DAYR.off) return true;
  if (id === 'trd' || id === 'trd_hub') { const at = g.trdAt || g.loc, n = nodes(g)[at]; if (!n || !SETTLE.includes(n.kind)) return true; }
  return O.includes(tOf(g)); };
const waitTo = (g, id) => { const O = OPEN[id], t = tOf(g); for (let k = 1; k <= 4; k++) if (O.includes((t + k) % 4)) return k; return 0; };
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || !OPEN[id] || !Array.isArray(sc.choices) || C.placeOpen(g, id)) return sc;
    const keep = sc.choices.filter(c => c && (c.end || /^(Уйти|Назад|Вернуться|Сходить на реку|К другим торговцам)/.test(String(c.label || c.t || ''))));
    const k = waitTo(g, id), O = OPEN[id];
    const wait = k ? [{i: 990001, t: `Подождать до ${NAME[O.find(x => x === (tOf(g) + k) % 4)]}`, free: 1, do: g2 => { if (C.passH) { const h0 = 6 - ((g2.walk || 0) % 6); C.passH(g2, h0 + (k - 1) * 6); } else C.pass(g2, k); return id; }}] : [];
    return Object.assign({}, sc, {lines: [['n', SHUT[id]]], choices: wait.concat(keep.length ? keep : [{i: 990002, t: 'Уйти', end: 1, free: 1, do: () => g.scene && g.scene !== id ? g.scene : 'map'}])});
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
/* ночевать — с вечера */
const NIGHT = /^(Остаться дома на ночь|Остаться на ночь|Заночевать у)/;
const so1 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so1.apply(this, arguments);
  try { if (sc && g && !C.DAYR.off && Array.isArray(sc.choices) && tOf(g) < 2) sc.choices = sc.choices.map(c => c && NIGHT.test(String(c.label || c.t || '')) && !c.dis ? Object.assign({}, c, {dis: 'ночуют с вечера — до вечера погуляйте', if: () => false, off: 'ночуют с вечера — до вечера погуляйте'}) : c); } catch (e) {}
  return sc; };
/* ночлег в корчме — восемь часов */
if (C.lodge && C.rest) { const lo0 = C.lodge, re0 = C.rest;
  C.rest = function (g, full) { if (g && g._sleep8 && full && !C.DAYR.off) { const p0 = C.pass; let r; C.pass = function () {}; try { r = re0.apply(this, arguments); } finally { C.pass = p0; } if (C.passH) C.passH(g, 8); else C.pass(g, 1); return r; } return re0.apply(this, arguments); };
  C.lodge = function (g) { if (g) g._sleep8 = 1; try { return lo0.apply(this, arguments); } finally { if (g) delete g._sleep8; } }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
