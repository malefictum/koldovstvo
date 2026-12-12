/* night_faith.js */
/* Колдовство — вера в постели (Ник 6.12: «привязка к религии — как кто любит ещё делать; шанс на позы и реакции повышен.
   Чернобог — бдсм, Велес — что-то ещё, Око — целомудрие… И вера героя — должна, если он ведёт тем более».
   «Лесные верят как раз во всех богов, кроме Ока».)
   • Вера человека — та же, что знает «Спросить о вере» (C.personFaith); лесные — старые боги, не Око. Вера героя — его путь веры
     (h.fp.f) или служение (C.faithOf).
   • В ночь вплетаются строки её (его) веры: зачин, ласка и поза, пик. Вера героя — строкой о том, что делаешь ты; ведёшь — вдвое.
   • Око — целомудрие: в темноте, в рубахе, лицом к лицу, стыдно. Чернобог — власть и боль по уговору: связанные руки, укусы,
     шлепки, коса на кулаке, приказы; всегда со словом «ночь» — скажешь, и отпустят. Велес — по-звериному. Мокошь — медленно,
     долгой нитью, ладонь на живот. Перун — гроза: стоя, бурно, не раз. Сварог — жар и выносливость. Стрибог — ветер, смех, всё
     время по-новому. Одной веры — понимают без слов; Око против Чернобога — испуг, а потом она (он) сама протягивает запястья.
   Эротика, а не похабщина. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.nightGen) return;
C.NFAITH = Object.assign({VARY: 30, GROUP: 45, OPEN: 60, ACT: 85, PEAK: 50, HERO: 50, HERO_LEAD: 100, CLASH: 75}, C.NFAITH || {});
const K = () => C.NFAITH;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk0 = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
const OLD = ['perun', 'veles', 'mokosh', 'svarog', 'stribog', 'chernobog'], OLD_W = [3, 3, 3, 2, 2, 1];
const KNOWN = ['oko'].concat(OLD);

/* ---------- строки: f — она (герой-мужчина), m — он (героиня) ---------- */
const FL = {
  oko: {f: {open: ['Она просит погасить свет. «Не смотри на меня так… стыдно». И раздевается в темноте, торопливо, отвернувшись.', 'Она не снимает рубахи — только поднимает её, и прячет пылающее лицо у тебя на плече.'],
      act: ['Она лежит на спине, лицом к тебе, и ничего другого не позволяет: «Не так… по-людски». Каждое твоё прикосновение — будто впервые.', 'Она шепчет что-то — то ли слово к Оку, то ли твоё имя, — и сама краснеет от того, как ей хорошо.', 'Она держит тебя за плечи и не отводит глаз — серьёзная, как перед обетом, — и только губы у неё дрожат.'],
      peak: ['Она кусает губы, чтобы не закричать, — и всё равно стонет тебе в ладонь, а потом долго не может поднять на тебя глаза.', 'Её накрывает тихо, почти беззвучно, — только пальцы до боли впиваются в твою спину, и она выдыхает: «Прости меня, Око…»']},
    m: {open: ['Он гасит свет, прежде чем коснуться тебя, и шепчет: «Прости…» — будто просит дозволения у самого Ока.', 'Он не снимает рубахи и долго не решается снять твою — пальцы у него дрожат на завязках.'],
      act: ['Он ложится с тобой лицом к лицу и не позволяет себе ничего, кроме этого, — бережно, медленно, как святыню.', 'Он целует тебя, закрыв глаза, и шепчет что-то — то ли слово к Оку, то ли твоё имя.'],
      peak: ['Его накрывает почти беззвучно — он только вздрагивает всем телом и прячет лицо у тебя в волосах, будто стыдится.']}},
  chernobog: {f: {open: ['Она снимает с себя пояс и вкладывает тебе в руки: «Свяжи. А скажу "ночь" — отпустишь». Глаза у неё тёмные, как омут.', '«Сегодня ты мой, — говорит она, и в голосе сталь. — Будешь делать, что велю. А скажешь "ночь" — отпущу».'],
      act: ['Ты стягиваешь ей запястья поясом над головой, и она выгибается, проверяя узел, — и стонет, когда он держит.', 'Она велит тебе не двигаться — и ты не двигаешься, пока она ведёт ногтями от горла до живота, оставляя красные полосы.', 'Она кусает тебя в плечо до отметины и шепчет: «Сильнее. Не жалей». Ты не жалеешь: ладонь звонко ложится на её ягодицу, и она вскрикивает — не от боли.', 'Ты наматываешь её косу на кулак, и она запрокидывает голову, отдаваясь твоей власти вся, без остатка.'],
      peak: ['На самом краю она требует: «Держи. Крепче», — и ты прижимаешь её запястья, а она бьётся под тобой, как пойманная, и кричит в голос.', 'Её накрывает, когда ты сжимаешь узел на её запястьях, — с хриплым криком, с дрожью, с улыбкой, которой ты у неё ещё не видел.'],
      after: ['Потом ты развязываешь узел, и она долго целует красные следы на своих запястьях — довольная, как кошка.']},
    m: {open: ['Он стягивает тебе запястья своим поясом — бережно, но крепко — и шепчет: «Скажешь "ночь" — отпущу». Ты не скажешь.', '«Сегодня — по-моему, — говорит он тихо, и от этого голоса у тебя слабеют колени. — Скажешь "ночь" — остановлюсь».'],
      act: ['Он наматывает твою косу на кулак и запрокидывает тебе голову — властно, но не больно, — и целует открытое горло.', 'Его ладонь звонко опускается на твою ягодицу, и ты вскрикиваешь — не от боли. Он делает это снова, и ты просишь ещё.', 'Он велит тебе не двигаться — и ты лежишь, связанная собственным желанием сильнее, чем поясом, пока он делает с тобой, что хочет.'],
      peak: ['Он прижимает твои связанные руки у тебя над головой — и от этой власти тебя накрывает так, что темнеет в глазах.'],
      after: ['Потом он развязывает узел и долго целует красные следы на твоих запястьях — бережно, как будто извиняется. Не за что.']}},
  veles: {f: {open: ['Она обнюхивает тебя — шею, грудь, — по-звериному, без стыда, и довольно урчит.', 'Она сбрасывает одежду, как зверь линяет, — разом, — и смотрит на тебя жёлтыми в темноте глазами.'],
      act: ['Она встаёт на четвереньки и оглядывается через плечо: «По-звериному. Как Велес велел». Ты берёшь её сзади, и она рычит — низко, хрипло, как волчица.', 'Она царапает тебе спину, оставляя полосы, как когтями, и прихватывает зубами за загривок.', 'Ты прихватываешь её зубами за загривок, как зверь свою самку, и она замирает, покорная и дрожащая.'],
      peak: ['Её накрывает с воем — по-настоящему, по-волчьи, запрокинув голову, — и она вся дрожит под тобой.']},
    m: {open: ['Он обнюхивает твою шею по-звериному, без стыда, и рычит тебе в ухо — низко, так, что у тебя бегут мурашки.'],
      act: ['Он ставит тебя на колени и берёт сзади, по-звериному, прихватив зубами за загривок, — и ты рычишь вместе с ним.', 'Он подминает тебя под себя, как медведь, — тяжёлый, горячий, — и ты чувствуешь себя добычей. Желанной.'],
      peak: ['Он рычит, когда его накрывает, — по-звериному, вжимаясь в тебя всем телом, — и тебя уносит вместе с ним.']}},
  mokosh: {f: {open: ['Она распускает косу — медленно, прядь за прядью, как прядут кудель, — и смотрит на тебя.', 'Она берёт твою ладонь и кладёт себе на живот: «Здесь. Мокошь слышит».'],
      act: ['Она садится сверху и движется медленно, ровно, как веретено, — и не даёт тебе торопиться: «Не спеши. Мокошь любит долгую нить».', 'Она тянет ночь, как долгую нить, — то замирает, то снова качается, — и её грудь мягко колышется над тобой в такт.'],
      peak: ['Под конец она обхватывает тебя ногами и шепчет: «Останься. Пусть Мокошь даст»', 'Её накрывает долго и тепло, как вода в бане, — волна за волной, — и она плачет от счастья, не стыдясь.']},
    m: {open: ['Он расплетает тебе косу — бережно, прядь за прядью, — и пропускает волосы сквозь пальцы, как пряжу.'],
      act: ['Он движется медленно, долго, никуда не торопясь, — тянет ночь, как нить с веретена, — и ты тонешь в этой медленности.', 'Он кладёт ладонь тебе на живот и шепчет: «Пусть Мокошь даст».'],
      peak: ['Тебя накрывает долго и тепло, волна за волной, — а он держит тебя, пока не стихнет последняя.']}},
  perun: {f: {open: ['Она набрасывается на тебя, как гроза на поле, — без слов, без ласки, сразу.'],
      act: ['Ты поднимаешь её на руки, и она обвивает тебя ногами — вы берёте друг друга стоя, бурно, как гроза бьёт в дуб.', 'Она кричит — громко, не таясь, — будто зовёт гром.'],
      peak: ['Её накрывает, как молнией, — разом, ослепительно, — и через миг она снова тянет тебя к себе: «Ещё. Гроза не бьёт один раз».']},
    m: {open: ['Он хватает тебя, как гроза хватает поле, — без слов, сразу, — и у тебя перехватывает дыхание.'],
      act: ['Он поднимает тебя на руки, и ты обвиваешь его ногами — он берёт тебя стоя, бурно, будто гром бьёт.', 'Он не бережёт тебя — и ты не просишь беречь.'],
      peak: ['Его накрывает с рыком, как гром, — а через миг он снова тянется к тебе: «Ещё».']}},
  svarog: {f: {open: ['Она жаркая, как печной под, — кожа горит под твоими ладонями.'],
      act: ['Она не даёт передышки — долго, упорно, в поту, будто куёт тебя, как железо в горне.', 'Пот течёт по её спине, по ложбинке меж лопаток, а она всё не унимается — выносливая, как кузнечиха.'],
      peak: ['Её накрывает медленно, как металл раскаляется добела, — и долго не отпускает.']},
    m: {open: ['Он горячий, как горн, — от его ладоней по коже идёт жар.'],
      act: ['Он не устаёт — долго, упорно, мерно, как молот по наковальне, — пока вы оба не мокрые от пота.'],
      peak: ['Тебя накрывает, как раскалённое железо в воду, — с шипением, с паром, со всхлипом.']}},
  stribog: {f: {open: ['Она смеётся — звонко, как ветер в листве, — и тянет тебя за руку, будто зовёт в пляс.'],
      act: ['Она меняет позы так быстро, что ты не поспеваешь: то сверху, то на боку, то спиной к тебе, — лёгкая, как ветер.', 'Она дразнит тебя: ускользает, возвращается, снова ускользает — и смеётся, когда ты ловишь её.'],
      peak: ['Её накрывает со смехом — звонким, вольным, — будто ветер сорвал с неё всё лишнее.']},
    m: {open: ['Он смеётся и подхватывает тебя, как ветер подхватывает лист, — легко, весело.'],
      act: ['Он вертит тебя так и этак, всё время по-новому, — и ты смеёшься вместе с ним.'],
      peak: ['Тебя накрывает со смехом, вольно и легко, будто ветер подхватил и унёс.']}}};
/* ты сам (сама) — по своей вере */
const YOU = {
  oko: {m: ['Ты гасишь свет и не торопишься — по-людски, лицом к лицу, бережно, как учат в храме.'], f: ['Ты не снимаешь рубахи и просишь погасить свет — стыдно, хоть и хочется.']},
  chernobog: {m: ['Ты сам вяжешь ей руки поясом — по-чернобожьи, крепко, — и она смотрит на тебя снизу вверх, затаив дыхание. «Скажешь "ночь" — отпущу».', 'Ты велишь ей молчать — и она молчит, кусая губы, пока ты берёшь её так, как хочешь ты.'],
    f: ['Ты велишь ему лечь и не двигаться и стягиваешь ему руки его же поясом: «Скажешь "ночь" — отпущу». Он подчиняется — и это пьянит сильнее хмеля.', 'Ты наматываешь его волосы на кулак и держишь, пока он не попросит. Он просит.']},
  veles: {m: ['Ты берёшь её по-звериному, прихватив зубами за загривок, — так Велес велел.'], f: ['Ты рычишь ему в ухо и кусаешь в плечо, и он смеётся: «Волчица».']},
  mokosh: {m: ['Ты не спешишь — тянешь ночь, как долгую нить, — и кладёшь ладонь ей на живот.'], f: ['Ты садишься сверху и ведёшь медленно, как прядёшь, — долгую, долгую нить.']},
  perun: {m: ['Ты поднимаешь её на руки и берёшь стоя, бурно, как гроза.'], f: ['Ты набрасываешься на него, как гроза, — без слов.']},
  svarog: {m: ['Ты не даёшь ей передышки — долго, упорно, в поту, как в кузне.'], f: ['Ты не отпускаешь его — долго, жарко, пока оба не мокрые, как у горна.']},
  stribog: {m: ['Ты смеёшься и вертишь её, как ветер, — то так, то этак, — и она смеётся вместе с тобой.'], f: ['Ты дразнишь его — ускользаешь и возвращаешься, — и смеёшься, когда он ловит.']}};
const CLASH = {
  'oko>chernobog': {f: ['Когда ты берёшь пояс, она пугается: «Не надо… это грех». Ты откладываешь пояс — но она сама, краснея до слёз, протягивает тебе запястья: «Только… тихо».'],
    m: ['Когда ты стягиваешь ему руки, он пугается: «Око видит…» — а потом закрывает глаза и больше не противится.']},
  'chernobog>oko': {f: ['Она смеётся над твоей стыдливостью: «Храмовый мальчик». И делает с тобой такое, отчего ты краснеешь до утра, — и не жалеешь.'],
    m: ['Он смеётся над твоей стыдливостью: «Храмовая голубка», — и не гасит свет. И ты не просишь.']}};
const SAME = {f: ['Вы одной веры — и это чувствуется: ей не надо ничего объяснять, тебе — тоже.'], m: ['Вы одной веры — и это чувствуется: ему не надо ничего объяснять, тебе — тоже.']};

/* ---------- чья вера ---------- */
C.nightFaithOf = function (g, p, ref) { ref = ref || {}; if (!p || !p.n) return null; if (p.faith && KNOWN.includes(p.faith)) return p.faith;
  const nm = first(p.n), forest = ref.forest || p.forest || ref.fwComp || ref.fromBansh;
  if (forest) { const tot = OLD_W.reduce((a, b) => a + b, 0); let x = hsh('nf|forest|' + (ref.id || nm)) % tot; /* лесные — у каждой свой старый бог, раз и навсегда (Ник 6.12) */ for (let i = 0; i < OLD.length; i++) { x -= OLD_W[i]; if (x < 0) return OLD[i]; } return 'veles'; }
  let f = null; try { const role = ref.role || (ref.id ? 'kv:' + ref.id : 'n:' + nm); f = C.personFaith ? C.personFaith(g, role, ref.at || g.loc, p.n) : null; } catch (e) {}
  return KNOWN.includes(f) ? f : null; };
C.heroNightFaith = h => { if (!h) return null; const f = (h.fp && h.fp.f) || (C.faithOf ? C.faithOf(h) : null); return KNOWN.includes(f) ? f : null; };

/* ---------- в общей ночи лесных жён: мелькают повадки каждой ---------- */
const GRP = {chernobog: ['{n} протягивает тебе свой пояс и запястья: «Свяжи. Скажу "ночь" — отпустишь». У неё свой бог, и он любит узлы.', '{n} кусает тебя в плечо до отметины — и смеётся, когда ты отвечаешь ей звонким шлепком по ягодице.'],
  veles: ['{n} рычит по-звериному, когда ты прихватываешь её зубами за загривок, — Велесова, она любит так.', '{n} обнюхивает тебя, как волчица, и лижет солёную от пота шею.'],
  mokosh: ['{n} не спешит, как другие: садится сверху и движется медленно, долгой нитью, положив твою ладонь себе на живот.', '{n} шепчет Мокоши — просит у неё дитя от этой ночи — и прижимается к тебе всем телом.'],
  perun: ['{n} налетает на тебя, как гроза, — бурно, громко, — и тут же тянется снова: «Ещё».', '{n} кричит в голос, не таясь, будто зовёт гром, — и остальные смеются.'],
  svarog: ['{n} горячая, как горн: пот течёт по её спине, а она всё не унимается.', '{n} не устаёт — когда другие уже лежат без сил, она снова тянет тебя к себе.'],
  stribog: ['{n} смеётся, ускользает и возвращается, дразня тебя, как ветер, — и ловит, когда ты ловишь другую.', '{n} всё время по-новому — то так, то этак, — и хохочет, задыхаясь.']};
const GYOU = {chernobog: ['Ты велишь им молчать — и они молчат, кусая губы, пока ты берёшь каждую так, как хочешь ты.'], oko: ['Ты по старой привычке просишь погасить огонь — и они смеются над тобой в темноте, но не отпускают.'],
  veles: ['Ты рычишь, как зверь, и они отвечают тебе, как стая.'], mokosh: ['Ты не торопишь ни одну — каждой своё время, долгой нитью.'], perun: ['Ты берёшь их, как гроза, — одну за другой, без передышки.'],
  svarog: ['Ты не устаёшь — и они начинают бояться, что утро не наступит.'], stribog: ['Ты смеёшься и вертишь их, как ветер, — то одну, то другую.']};
C.nfGroup = function (g, h, L, names, salt, lead) { const out = []; try { (L || []).slice(0, 5).forEach((m, i) => { if (out.length >= 2) return; if (hsh(salt + i + 'g') % 100 >= K().GROUP) return;
    let f = C.nightFaithOf(g, {n: m.name, sex: 'f'}, m); if (f && hsh(m.name + day(g) + 'var') % 100 < K().VARY) { const alt = OLD.filter(x => x !== f); f = alt[hsh(m.name + day(g) + 'alt') % alt.length]; }
    const P = GRP[f]; if (P) out.push(pk0(P, salt + i + 'gp').replace(/\{n\}/g, names[i] || first(m.name))); });
  const hf = C.heroNightFaith(h); if (hf && GYOU[hf] && hsh(salt + 'gy') % 100 < (lead ? 80 : 35)) out.push(pk0(GYOU[hf], salt + 'gy2')); } catch (e) {} return out; };

/* ---------- вплести ---------- */
/* на предложения — не разрывая реплик в «…» */
const split = t => { const out = []; let cur = '', q = 0; for (let i = 0; i < t.length; i++) { const ch = t[i]; cur += ch; if (ch === '«') q++; else if (ch === '»') q = Math.max(0, q - 1);
    if (!q && /[.!?…»]/.test(ch) && t[i + 1] === ' ' && /[А-ЯЁ«]/.test(t[i + 2] || '')) { out.push(cur.trim()); cur = ''; i++; } } if (cur.trim()) out.push(cur.trim()); return out; };
const ng0 = C.nightGen;
C.nightGen = function (g, h, mode, o) { const out = ng0.apply(this, arguments); try { if (g && h && o && o.p && !o.second) h._ngLast = {d: day(g), mode, n: o.p.n}; } catch (e) {}
  try { o = o || {}; const p = o.p || {}; if (!out || typeof out !== 'string' || !g || !h || !p.n || (p.sex && h.sex === p.sex)) return out;
    const psx = p.sex === 'm' ? 'm' : 'f', hsx = h.sex === 'f' ? 'f' : 'm'; if (psx === hsx) return out;
    let pf = C.nightFaithOf(g, p, o.ref); const fr = o.ref || {}; if (pf && (fr.forest || fr.fwComp || fr.fromBansh || o.forest) && hsh([p.n, day(g), 'var'].join('|')) % 100 < K().VARY) { const alt = OLD.filter(x => x !== pf); pf = alt[hsh(p.n + day(g) + 'alt') % alt.length]; } /* повадки иногда другие */
    const hf = C.heroNightFaith(h), salt = [p.n, day(g), h.id, mode, 'nf'].join('|'), lead = o.lead === true;
    if (!pf && !hf) return out;
    let S = split(out); if (S.length < 4) return out;
    const PREV = new Set(h._nfPrev || []), NOW = [], pk = (L, sl) => { const L2 = L.filter(x => !PREV.has(x)); return pk0(L2.length ? L2 : L, sl); };
    const TIEANY = /Свяжи\. А скажу|вяжешь ей руки|стягиваешь ей запястья|стягивает тебе запястья|стягиваешь ему руки|протягивает тебе запястья/;
    const has = t => S.some(x => x === t), ins = (at, t) => { if (t && PREV.has(t)) return; if (t && TIEANY.test(t) && S.some(x => TIEANY.test(x))) return; if (t) NOW.push(t); if (t && !has(t)) S.splice(Math.max(1, Math.min(S.length - 1, at)), 0, t); };
    const P = pf && FL[pf] && FL[pf][psx], cold = mode === 'cold';
    /* что спорит с её (его) верой — прочь: верная Оку не любуется при свете и не встаёт на колени; чернобожница не хихикает смущённо */
    const OWN = new Set(); Object.values(FL).forEach(F => Object.values(F).forEach(X => Object.values(X).forEach(L => L.forEach(x => OWN.add(x))))); Object.values(YOU).forEach(X => Object.values(X).forEach(L => L.forEach(x => OWN.add(x))));
    const SHY = /робко|смущённо|стесня|хихика|пряча лицо|Только не смотри|прячет лицо|краснеть/i, CF = {oko: /глядя тебе в глаза|бросает (её|рубаху) тебе|сама ведёт|сама требует|сама берёт|хохоч|любуясь|сзади|на колени|верхом|сверху|шлеп|звонк|спиной к тебе|при свете|четвереньк/i, chernobog: SHY, perun: SHY, veles: SHY, svarog: /робко|кончиками пальцев/i};
    let dropped = 0; const drop = re => { let k = 0; S = S.filter((x, i) => { if (k >= 5 || i === 0 || i === S.length - 1 || OWN.has(x) || !re.test(x)) return true; k++; dropped++; return false; }); };
    if (pf && CF[pf] && !cold) drop(CF[pf]); if (hf === 'oko' && lead) drop(CF.oko);
    const roll = (k, pct) => hsh(salt + k) % 100 < pct;
    /* она (он) — по своей вере; ведёт герой — её вера тише */
    const kP = lead ? 0.6 : 1;
    if (P && !cold) {
      if (P.open && roll('o', K().OPEN * kP)) { const ol = pk(P.open, salt + 'po'); ins(/запястья|Свяжи/.test(ol) ? Math.floor(S.length * 0.45) : 2, ol); } /* узел — когда уже раздеты */
      if (P.act && (dropped || roll('a', K().ACT * kP))) ins(Math.floor(S.length * 0.6), pk(P.act, salt + 'pa'));
      if (P.peak && roll('k', K().PEAK)) { const from = Math.floor(S.length * 0.4), fi = S.findIndex((x, i) => i >= from && !OWN.has(x) && /накрыва|волн[аы]|уносит|отпускаешь себя|до последней капли|изливаешься|изольёшься|В меня|до конца|отстраняется в последний|не успевает/.test(x)); ins(fi > 1 ? fi : S.length - 2, pk(P.peak, salt + 'pk')); }
      if (P.after && roll('af', 40)) ins(S.length - 1, pk(P.after, salt + 'pf'));
    } else if (P && cold && pf === 'oko') ins(2, pk(P.open, salt + 'po'));
    /* ты — по своей вере; ведёшь — вдвое */
    if (hf && YOU[hf]) { const cl = CLASH[pf + '>' + hf];
      if (cl && roll('cl', K().CLASH)) ins(Math.floor(S.length * 0.45), pk(cl[psx], salt + 'cl'));
      else if (roll('h', lead ? K().HERO_LEAD : K().HERO)) { ins(Math.floor(S.length * 0.5), pk(YOU[hf][hsx], salt + 'h'));
        if (lead && YOU[hf][hsx].length > 1 && roll('h2', 50)) ins(Math.floor(S.length * 0.7), pk(YOU[hf][hsx], salt + 'h2x')); }
      if (pf && pf === hf && pf !== 'oko' && roll('same', 35)) ins(3, pk(SAME[psx], salt + 's')); }
    /* узел: кто связан — у того руки не свободны после узла; нет узла — нет и «связанных рук» и «следов на запястьях» */
    { const TIE_YOU = /стягивает тебе запястья/, TIE_HER = /Свяжи\. А скажу|стягиваешь ей запястья|вяжешь ей руки|протягивает тебе запястья|Ты стягиваешь ей/, TIE_HIM = /стягиваешь ему руки/;
      const HANDS_YOU = /вцепляешься|обвиваешь (его )?руками|руками и ногами|стягиваешь с себя|держишься за|ты кладёшь ладонь|ты гладишь|ты обнимаешь|обнимаешь его|обхватываешь|комкаешь|ты ведёшь (ладонью|рукой|пальц)|твои пальцы|целуешь его куда достаёшь|толкаешь|ты берёшь его/i,
        HANDS_HER = /впивается пальцами|обвив(ая|ает|)? (тебя )?(руками )?за шею|обвив руками|обнимает|она вцепляется|обвивает тебя руками|руками и ногами|стягивает с себя|её пальцы|обнимает тебя|обвивает (тебя )?руками|она гладит|она касается|её ладони|она берёт тво|она толкает|вцепляется тебе/i, HANDS_HIM = /его ладони|его пальцы|он гладит|он берёт тебя за|он наматывает|он подхватывает|он поднимает тебя/i;
      const NEED = /связанные руки|развязывает узел|развязываешь узел|следы на (своих|твоих) запястьях|сжимаешь узел/;
      const iT = re => S.findIndex(x => re.test(x));
      const tY = iT(TIE_YOU), tH = iT(TIE_HER), tM = iT(TIE_HIM), cut = (i, re) => { if (i < 0) return; let k = 0; S = S.filter((x, j) => { if (j <= i || OWN.has(x) || k >= 4 || !re.test(x)) return true; k++; return false; }); };
      if (hsx === 'f') { cut(tY, HANDS_YOU); cut(tM, HANDS_HIM); } else cut(tH, HANDS_HER);
      if (tY < 0 && tH < 0 && tM < 0) S = S.filter(x => !(OWN.has(x) && NEED.test(x)));
      else { const t0 = Math.max(tY, tH, tM); S = S.filter((x, j) => !(OWN.has(x) && NEED.test(x) && j < t0)); } }
    /* он (она) властвует — героиня (герой) не толкает и не ведёт */
    if (pf === 'chernobog' && S.some(x => /Сегодня — по-моему|Сегодня ты мой|велит тебе не двигаться/.test(x))) drop(/толкаешь|Ты не даёшь (ему|ей)|ты сам направляешь|двигаешься сама|садишься (к нему )?на колени|оседлыва/i);
    if (S.join(' ') === out) { h._nfPrev = NOW; return out; }
    h.nfLast = {d: day(g), pf, hf}; h._nfPrev = NOW;
    return S.join(' '); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return out; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* molva.js */
/* Колдовство — молва: люди помнят дела героя (Ник 6.12: «как женщины запоминают своего ухажёра — по делам, утехам, поступкам.
   Как это сказывается на их репликах? Выполненные задания и другие эффекты — это же мы храним. Пусть все помнят, со всеми нпс»).
   • Летопись (g.molva): каждое заметное дело — что, где, когда, кто, какого оно цвета (доброе, тёмное, Оково, против старых богов,
     милость, сердечное, серебро) и видел ли кто. Берётся из дел героя (h.deeds — их пишут многие части игры), из выполненных
     заданий (Q.finish), из преступлений (C.crimeAdd), из пути рвения Ока, из «Тварей», из охоты чёрной жены.
   • Кто знает: спутник — то, что было при нём; человек места — то, что сделано здесь или рядом, и то, что дошло молвой: молва
     идёт по дорогам, несколько дней на переход; громкое (костры, убитый жрец) — по всему краю. Тайное (никто не видел) — никто.
   • Что скажет: по цвету дела, своей вере и нраву. Каждая сторона права по-своему: костёр ведьм — верная Оку гордится, лесная
     видит убийцу сестёр; убитый жрец — чернобожница смеётся, верная Оку плачет; отпустил врага — тихий скажет «по-людски»,
     горячий — «трус»; спас девиц из бани — женщины смотрят иначе.
   • Где: при встрече (знакомые, мастера, жители, торговцы, корчмари) — строкой, раз на дело; у костра — спутники; в постельном
     разговоре — «Что обо мне говорят» и «Что ты обо мне думаешь». Сказанное двигает чувство: доброе — теплее, страшное — холоднее.
   Только слова. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, W = G.W, Q = C && C.Q;
if (!R || !C || !C.sceneOf) return;
C.MOLVA = Object.assign({MAX: 200, SPEED: 4, RANGE: 14, P: 60, FRESH: 90, REL: {good: 3, mercy: 2, gold: 1, oko: 4, dark: 3, horror: -6, fear: -3, scorn: -2, jeal: -3}}, C.MOLVA || {});
const K = () => C.MOLVA;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
const heroes = g => ((g && g.heroes) || []).filter(h => h && h.kind !== 'merc');
const L0 = g => (g.molva = Array.isArray(g.molva) ? g.molva : []);

/* ---------- цвет дела ---------- */
const TONE = [[/костёр|костр|сжёг ведьм|донёс|донос|очистил капищ|разогнал капищ|отрёкся от лесной/i, 'oko'], [/убил жреца|служителя Ока|святотат/i, 'dark_big'],
  [/спас|помог|защитил|вылечил|отомстил|освободил|вывел|похоронил|отбил|выручил|довёл|проводил|нашёл пропа/i, 'good'], [/отпустил/i, 'mercy'],
  [/тихих людей|убил|зарезал|отравил|проклял|навёл|сжёг|ограбил|украл|поджёг|чёрн/i, 'dark'], [/женил|замуж|венчал|сосватал|бросил жену|бросила мужа|брошен|брошена/i, 'love'],
  [/выкуп|торг|разбогател|продал/i, 'gold']];
const toneOf = t => { for (const [re, k] of TONE) if (re.test(t)) return k; return 'good'; };
const secretOf = t => /тихих людей|тайно|никто не видел/i.test(t);
/* «спас из бани: Толкын» → «спас из бани Толкын» */
const say = t => String(t || '').replace(/,?:\s*/, ' — ').replace(/\s+/g, ' ').trim();

C.molvaAdd = function (g, e) { if (!g || !e || !e.txt) return null; const M = L0(g);
  const x = Object.assign({id: 'mv' + day(g) + '_' + (M.length + 1) + '_' + (hsh(e.txt) % 1000), d: day(g), at: g.loc, hid: '', tone: toneOf(e.txt), seen: !secretOf(e.txt)}, e);
  if (M.some(y => y.txt === x.txt && y.hid === x.hid && Math.abs(y.d - x.d) <= 1)) return null; M.push(x); if (M.length > K().MAX) M.splice(0, M.length - K().MAX); return x; };

/* ---------- откуда берётся ---------- */
/* дела героев — сверяем при каждом шаге */
const syncDeeds = g => { if (!g || g.net) return; const S = (g.molvaDeeds = g.molvaDeeds && typeof g.molvaDeeds === 'object' ? g.molvaDeeds : {});
  heroes(g).forEach(h => { const D = h.deeds || [], had = S[h.id]; if (!had) { D.forEach((t, i) => C.molvaAdd(g, {txt: say(t), hid: h.id, src: 'deed', old: 1, at: null, d: Math.max(1, day(g) - 20 - (D.length - i))})); S[h.id] = D.slice(-40); return; } /* старые — без места: молва о них давно разошлась по краю */
    D.forEach(t => { if (!had.includes(t)) { C.molvaAdd(g, {txt: say(t), hid: h.id, src: 'deed'}); had.push(t); } }); S[h.id] = had.slice(-40); }); };
if (Q && Q.finish) { const fi0 = Q.finish; Q.finish = function (g, j, text, mul, ex) { const r = fi0.apply(this, arguments);
  try { if (g && j && !(ex && ex.how === 'other')) { const t = Q.title ? Q.title(j) : ''; const dark = !!(j.dark || j.kvm || /тих/i.test(String(j.giverId || '')));
    if (t) C.molvaAdd(g, {txt: `${dark ? 'сделал<|а> тихое дело' : 'взял<ся|ась> за дело и довёл<|а> до конца'}: «${t}»`, at: j.node || g.loc, hid: (heroes(g)[0] || {}).id, tone: dark ? 'dark' : 'good', seen: !dark, src: 'job', job: j.kind}); } } catch (e) {}
  return r; }; }
if (C.crimeAdd) { const ca0 = C.crimeAdd; C.crimeAdd = function (g, h, kind, ctx) { const r = ca0.apply(this, arguments);
  try { const W0 = {murder: 'убил<|а> человека', sacrilege: 'поднял<|а> руку на служителя Ока', arson: 'пустил<|а> красного петуха', theft: 'украл<|а>', rob: 'ограбил<|а>'};
    const why = ctx && ctx.why && !/^убит/.test(ctx.why) ? ' — ' + ctx.why : ''; /* «убила человека: убит Наёмный убийца» — коряво; просто «убила человека» */
    if (g && h && W0[kind]) C.molvaAdd(g, {txt: W0[kind] + why, hid: h.id, tone: kind === 'sacrilege' ? 'dark_big' : 'dark', seen: !!(ctx && ctx.seen !== false), src: 'crime'}); } catch (e) {}
  return r; }; }

/* ---------- кто знает ---------- */
const cellOf = (g, at) => { try { return W && W.world && W.world(g).nodeAt[at]; } catch (e) { return null; } };
const distAt = (g, a, b) => { if (!a || !b) return 99; if (a === b) return 0; const x = cellOf(g, a), y = cellOf(g, b); return x && y && W.dist ? W.dist(x, y) : 6; };
C.molvaKnows = function (g, P, e) { if (!e) return false;
  if (P && P.merc) { const since = P.merc.since || 0; return e.d >= since && (!P.merc.dead); } /* спутник — был при нём */
  if (!e.seen) return false;
  if (e.old) return true;
  const d = distAt(g, P && P.at, e.at), big = e.tone === 'oko' || e.tone === 'dark_big';
  if (!big && d > K().RANGE) return false;
  return day(g) - e.d >= Math.floor(Math.min(d, 30) / K().SPEED); };
const known = (g, P) => L0(g).filter(e => day(g) - e.d <= K().FRESH && C.molvaKnows(g, P, e));

/* ---------- как отнесётся ---------- */
const OLD = ['perun', 'veles', 'mokosh', 'svarog', 'stribog', 'chernobog'];
const faithOf = (g, P) => { try { if (P.merc && P.merc.fwComp) return 'veles'; if (C.nightFaithOf) return C.nightFaithOf(g, {n: P.n, sex: P.sex}, P.ref || {id: P.id, at: P.at, role: P.role, forest: P.forest}); } catch (e) {} return null; };
const hot = P => ['bespok', 'lihoy', 'zhadny'].includes(P.temper || P.nrav) || /горяч|лих/.test(P.nrav || '');
C.molvaView = function (g, P, e) { const f = faithOf(g, P), forest = !!(P.forest || (P.merc && P.merc.fwComp));
  switch (e.tone) {
    case 'oko': return f === 'oko' && !forest ? 'proud' : (forest || OLD.includes(f)) ? 'horror' : 'fear';
    case 'dark_big': return f === 'chernobog' ? 'dark' : f === 'oko' ? 'horror' : 'fear';
    case 'dark': return f === 'chernobog' ? 'dark' : hot(P) ? 'dark' : 'fear';
    case 'mercy': return hot(P) ? 'scorn' : 'mercy';
    case 'love': return P.sex !== (heroes(g).find(h => h.id === e.hid) || {}).sex && (P.love || 0) >= 2 ? 'jeal' : 'gossip';
    case 'gold': return 'gold';
    default: return /спас из бани|спас из весёлого|освободил/i.test(e.txt) && P.sex === 'f' ? 'savior' : 'good'; } };

/* ---------- слова ---------- */
const HEARD = ['Слышал[|а], ты {d}.', 'Говорят, ты {d}.', 'У колодца болтают: ты {d}.', 'Мне рассказали: ты {d}.'], HEARD_BIG = ['Весь край знает: ты {d}.', 'Об этом говорят от реки до гор: ты {d}.', 'Даже до нас дошло: ты {d}.'];
const SAW = ['Я помню, как ты {d}.', 'Я был[|а] рядом, когда ты {d}.', 'Я не забыл[|а], как ты {d}.'];
const VIEW = {
  good: ['Хорошее дело. Не всякий бы взялся.', 'Вот за это тебя и уважают.', 'Люди тебя теперь добром поминают.', 'Я горжусь, что тебя знаю.'],
  savior: ['Я как услышала — у меня сердце зашлось. Не каждый за таких вступится.', 'Мы, бабы, такое помним. Долго помним.', 'Ты знаешь, что это для них значит? Жизнь. Новая жизнь.'],
  mercy: ['Отпустил — и правильно. По-людски.', 'Пощадить труднее, чем убить. Ты смог.'],
  scorn: ['Отпустил? Ну и дурак. Он тебе это ещё припомнит.', 'Пожалел? Враг жалости не помнит. Помнит слабость.'],
  gold: ['Серебро к тебе липнет. Смотри, чтоб не прилипло лишнее.', 'Говорят, ты при деньгах теперь. Это хорошо — если честные.'],
  oko: [], proud: ['Око видит, кто ему служит. Я за тебя молюсь.', 'Так и надо. Скверну — огнём.', 'Ты делаешь то, на что у других духу нет. Око тебе воздаст.'],
  horror: ['Как ты мог<|ла>… Там же наши. Сёстры.', 'Не подходи. Я не знаю, кто ты теперь.', 'От тебя пахнет дымом. Тем самым.', 'Ты убийца. Ты понимаешь это? Убийца.'],
  fear: ['Мне страшно, когда я про это думаю. Не рассказывай больше.', 'Я не верю. Не хочу верить. Скажи, что врут.', 'Люди творят знак Ока, когда ты проходишь мимо.'],
  dark: ['Жёстко. Мне нравится.', 'Так им и надо. Кто-то должен был.', 'Я бы и сам[|а] так. Только духу бы не хватило.'],
  jeal: ['Поздравлять не стану. Сам<|а> знаешь почему.', 'Ну и живи <с ней|с ним>. А ко мне зачем ходишь?', 'Значит, так. Ладно. Я переживу. Наверное.'],
  gossip: ['Бабы только об этом и судачат.', 'Ну, дело твоё. Люди поговорят и забудут.']};
const fillP = (t, P, h) => String(t).replace(/\[([^\]|]*)\|([^\]]*)\]/g, (_, a, b) => P.sex === 'f' ? b : a).replace(/<([^>|]*)\|([^>]*)>/g, (_, a, b) => h && h.sex === 'f' ? b : a);
C.molvaLine = function (g, P, e, salt) { const h = heroes(g).find(x => x.id === e.hid) || heroes(g)[0], v = C.molvaView(g, P, e), sw = !!P.merc, s = (salt || '') + e.id + (P.pid || P.n);
  const d = fillP(String(e.txt).replace(/: убит[а]? [^.»]*$/, ''), P, h); /* старые записи «убила человека: убит Наёмный убийца» — без хвоста */ const a = pk(sw ? SAW : (e.tone === 'oko' || e.tone === 'dark_big') ? HEARD_BIG : HEARD, s + 'h').replace('{d}', d.replace(/«(.+)»$/, '«$1»'));
  return {t: fillP(a + ' ' + pk(VIEW[v] && VIEW[v].length ? VIEW[v] : VIEW.good, s + 'v'), P, h), v}; };
const relD = v => ({good: K().REL.good, savior: K().REL.good + 2, mercy: K().REL.mercy, scorn: K().REL.scorn, gold: K().REL.gold, proud: K().REL.oko, horror: K().REL.horror, fear: K().REL.fear, dark: K().REL.dark, jeal: K().REL.jeal, gossip: 0})[v] || 0;
const applyRel = (g, P, v) => { const d = relD(v); if (!d) return; try {
  if (P.k === 'kv') { const r = (g.kvLoc || {})[P.id]; if (r) r.rel = Math.max(0, Math.min(100, (r.rel || 0) + d)); }
  else if (P.k === 'm' && C.relAdd) C.relAdd(g, P.role, P.at, d, 'молва');
  else if (P.k === 'tf') { const t = ((g.tf || {})[g.camp + '|' + P.at] || {})[P.id]; if (t) t.rel = Math.max(-100, Math.min(100, (t.rel || 0) + d)); } } catch (e) {} };
/* одно ещё не сказанное дело — новое вперёд */
C.molvaNext = function (g, P) { const S = (g.molvaSaid = g.molvaSaid && typeof g.molvaSaid === 'object' ? g.molvaSaid : {}), key = P.pid || ('n:' + P.n), said = S[key] || [];
  const L = known(g, P).filter(e => !said.includes(e.id)).sort((a, b) => b.d - a.d); if (!L.length) return null; return L[hsh(key + '|' + day(g)) % Math.min(4, L.length)]; };
const markSaid = (g, P, e) => { const S = g.molvaSaid, key = P.pid || ('n:' + P.n); S[key] = (S[key] || []).concat(e.id).slice(-60); };
C.molvaSay = function (g, P, o) { o = o || {}; const e = C.molvaNext(g, P); if (!e) return null; const L = C.molvaLine(g, P, e, o.salt); markSaid(g, P, e); if (!o.dry) applyRel(g, P, L.v); return L.t; };

/* ---------- при встрече ---------- */
const PERSON_SC = {trd: 1, folk: 1, tf_talk: 1, folk_tavern: 1, kv_local: 1, w2_ppl: 1};
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || g.net) return sc; syncDeeds(g);
    if (PERSON_SC[id] && Array.isArray(sc.choices) && Array.isArray(sc.lines) && sc.lines.length) { const tb = sc.choices.find(c => c && c.ttBtn); const P = tb && tb.ttWho && C.ttPerson ? C.ttPerson(g, tb.ttWho) : null;
      if (P && P.n && P.age !== 'kid') { const k = (g.molvaMet = g.molvaMet && typeof g.molvaMet === 'object' ? g.molvaMet : {}), mk = (P.pid || P.n) + '|' + day(g);
        if (k[mk] == null) { k[mk] = hsh(mk + 'mv') % 100 < K().P ? (C.molvaSay(g, Object.assign({}, P, {love: P.k === 'kv' ? (((g.kvLoc || {})[P.id] || {}).rel || 0) >= 55 ? 2 : 1 : 0}), {salt: id}) || '') : ''; }
        const t = k[mk]; if (t) { const nm = first(P.n); const line = `${nm}: «${t}»`; if (!sc.lines.some(l => l && l[1] === line)) sc.lines.splice(Math.min(1, sc.lines.length), 0, ['n', line]); } } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
/* у костра — спутники о том, что видели сами */
if (C.compLine) { const cl0 = C.compLine; C.compLine = function (g, m, where) {
  try { if (g && m && m.kind === 'merc' && !m.dead && hsh([g.seed || 0, day(g), m.id, 'mvc'].join('|')) % 100 < 20) { const P = {pid: 'merc:' + m.id, n: m.name, sex: m.sex, merc: m, nrav: m.nrav, ref: m};
      const t = C.molvaSay(g, P, {salt: 'camp'}); if (t) return `${m.name}: «${t}»`; } } catch (e) {}
  return cl0.apply(this, arguments); }; }
if (C.hireRoad) { const hr0 = C.hireRoad; C.hireRoad = function (g, m) { const n0 = ((g && g.mercs) || []).length, r = hr0.apply(this, arguments); try { ((g && g.mercs) || []).slice(n0).forEach(x => { if (x && x.since == null) x.since = day(g); }); } catch (e) {} return r; }; }

/* ---------- в постели ---------- */
C.molvaPillow = function (g, W, q) { try { const P = {pid: W.key, n: W.n, sex: W.sex, at: (W.kv && W.kv.at) || W.at || g.loc, k: W.kv ? 'kv' : W.role ? 'm' : '', id: W.kv && W.kv.id, role: W.role, merc: W.m || null, ref: W.ref, love: 2};
    if (q === 'talk') { const a = C.molvaSay(g, P, {salt: 'pl1'}), b = a && C.molvaSay(g, P, {salt: 'pl2'}); return [a, b].filter(Boolean).join(' '); }
    if (q === 'me') return C.molvaSay(g, P, {salt: 'plme'}) || ''; } catch (e) {} return ''; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* priv_free.js */
/* Колдовство — снять приворот по-честному (Ник 6.12: «приворот и лесная — можно ли попросить снять его, чтобы было по-честному
   секс? Или только молиться и в храм?» — «Лесные между собой не должны устраивать привороты на тебя. Остальное делай»).
   • Попросить ту, что привязала (банщица в бане; старая привязка от знакомой) — «Сними с меня приворот»: тихая плачет и снимает,
     горячая отказывает со скандалом, иная — «Сниму. Только останься на эту ночь — последнюю такую». Снято — ночи с ней по её
     настоящему нраву.
   • Попросить другую лесную — развязать за серебро (лесные друг на друга не ревнуют).
   • Снять с того, кого приворожили (у лесной или сам, если знаешь «Приворот»): чувство — к настоящему; понял(а), что это было, —
     остывает: «Значит, это было не моё». Ушедшая из дома назад не вернётся. Дальше — честно.
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.sceneOf) return;
C.PRIVF = Object.assign({DROP: 0.2, ACCEPT: 25, GROW: 6, COOL: 2, COOL_AFTER: 10, FLOOR: 30, P: {krot: 70, spok: 65, vesel: 60, bespok: 35}, LOVE: 15, COND: 25, PRICE: 40, SEE: 15}, C.PRIVF || {});
const K = () => C.PRIVF;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
const sx = (x, m, f) => (x && x.sex === 'f' ? f : m);
const heroes = g => (C.alive(g) || []).filter(h => h && h.kind !== 'merc');
const lvl = g => Math.max(1, ...heroes(g).map(h => h.level || 1));
const known = (g, h) => !!(h && h.priv && C.curseKnown && C.curseKnown(g, h).some(x => x.kind === 'priv'));
const decA = (n, sex) => (C.Q && C.Q.decl ? C.Q.decl(first(n), sex || 'f').a : first(n));
const freeHero = (g, h, why) => { if (!h || !h.priv) return; delete h.priv; try { if (C.curseLearnAuto) C.curseLearnAuto(g, h); } catch (e) {} if (why) C.note(g, why); };

/* ---------- снять с того, кого приворожили ---------- */
C.privFree = function (g, P, o) { o = o || {}; const nm = first(P.n), nmG = C.Q && C.Q.decl ? C.Q.decl(nm, P.sex || 'f').g : nm; let t = '';
  const k = P.k === 'kv' || (P.pid && /^kv:/.test(P.pid)) ? (g.kvLoc || {})[P.id || String(P.pid).slice(3)] : null, pv = ((g.charm || {}).pv || {})[P.pid || ('kv:' + (k && k.id))];
  /* Ник 6.12: при снятии чувство всегда падает на пятую часть; поняла, что это было, — изредка смирится, чаще озлобится */
  const saw = R.d(20) + (/(жрец|жрица|знахар|ведьм|волхв|книжн)/i.test(P.t || (k && k.t) || '') ? 4 : 0) >= K().SEE;
  const accept = saw && R.rand() * 100 < K().ACCEPT;
  const cut = v => Math.round((v || 0) * (1 - K().DROP));
  const hate = saw && !accept;
  if (k) { k.rel = hate ? 0 : cut(k.rel); delete k.privDay; delete k.privLeave; delete k.privPre; if (hate) { k.cold = 1; k.hate = day(g); } }
  if (pv) { pv.off = 'freed'; pv.freed = day(g); try { const tf = ((g.tf || {})[g.camp + '|' + pv.at] || {})[pv.id]; if (tf) { tf.rel = hate ? -30 : cut(tf.rel); if (hate) tf.cold = 1; }
    if (pv.k === 'm' && C.relOf) { const fr = C.relOf(g, pv.role, pv.at); fr.rep = hate ? Math.min(fr.rep || 0, 0) : cut(fr.rep); } } catch (e) {} }
  t = `${o.by ? first(o.by) + ' развязывает узел' : 'Ты развязываешь узел'} — и у ${nmG} меняется лицо: будто проснул${sx(P, 'ся', 'ась')} среди дня.`;
  if (!saw) t += ` ${nm} не понимает, что было, — только тянет к тебе теперь чуть меньше. Остальное — уже ${sx(P, 'его', 'её')}, своё.`;
  else if (accept) t += ` ${nm} смотрит на тебя долго, потом говорит тихо: «Я знаю, что ты сделал. Чужое во мне сидело… а теперь его нет — а ты остался. Значит, и правда мой». И не уходит.`;
  else { t += ` ${nm} понимает — сразу, всем телом. «Ты… ты в меня залез. Как вор в избу». Голос у ${sx(P, 'него', 'неё')} срывается в крик: «Чтоб ты сгнил! Чтоб весь твой род сгнил!» Теперь это враг — и молва о том, что ты сделал, пойдёт от ${sx(P, 'него', 'неё')} по всему краю.`;
    try { if (C.molvaAdd) C.molvaAdd(g, {txt: `приворожил<|а> ${nm} чёрным словом`, at: (k && k.at) || (pv && pv.at) || g.loc, hid: ((C.alive(g) || []).find(h => h.kind !== 'merc') || {}).id, tone: 'dark', seen: true, src: 'priv'}); } catch (e) {} }
  if (k && k.st === 'left') t += ` Из дома ${sx(P, 'он', 'она')} уже ${sx(P, 'ушёл', 'ушла')} — и назад не примут.`;
  C.note(g, t); return t; };

/* ---------- попросить ту, что привязала ---------- */
const askBinder = (g, h, who) => { const T = C.temperOf ? C.temperOf(g, who.ref || {n: who.n}) : 'spok', s = h.id + '|' + day(g) + '|pf';
  let p = (K().P[T] || 55) - ((who.rel || 0) >= 80 ? K().LOVE : 0); const nm = first(who.n);
  if (who.rec) { who.rec.binder = who.rec.binder || {d: day(g)}; who.rec.binder.seen = day(g); } /* Ник 6.12: привязала из безответной любви — чувство не падает */
  if (hsh(s) % 100 >= p) { return pk([`${nm} бледнеет, потом вспыхивает: «Снять? Чтобы ты ушёл к другим? Нет. Ты мой — и будешь мой». Дверь хлопает так, что сыплется с полки.`,
    `«Ни за что, — шипит ${nm}. — Я тебя у судьбы выпросила, а ты — снимать?» Она отворачивается и больше с тобой не говорит.`], s + 'n'); }
  freeHero(g, h); if (who.rec) who.rec.privFreed = day(g);
  if (hsh(s + 'c') % 100 < K().COND) return `${nm} долго молчит, потом говорит тихо: «Сниму. Только останься на эту ночь — последнюю такую». Ты остаёшься. А утром она развязывает узелок у тебя в волосах и пускает травинку по ветру: «Иди. Теперь ты свой собственный».`;
  return pk([`${nm} плачет — беззвучно, плечами — и снимает: пальцы её дрожат на узелке. «Я хотела, чтобы ты был мой. А надо было — чтобы ты сам захотел».`,
    `${nm} кивает, не глядя на тебя, шепчет над твоей ладонью на своём — и узел, которого ты не видел, развязывается. Внутри становится тихо и пусто. «Теперь честно. Посмотрим, придёшь ли».`], s + 'y'); };

/* ---------- в сценах ---------- */
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || g.net || !Array.isArray(sc.choices)) return sc; let i = Math.max(930000, sc.choices.length ? Math.max(...sc.choices.map(c => c.i || 0)) + 1 : 0);
    const S = (g.privF = g.privF && typeof g.privF === 'object' ? g.privF : {});
    /* та, что привязала: видишься — чувство быстро растёт, и выше прежнего; перестал — остывает понемногу */
    if (S.tick !== day(g)) { const d0 = S.tick || day(g); S.tick = day(g); Object.values(g.kvLoc || {}).forEach(x => { const B = x && x.binder; if (!B || x.st === 'gone') return;
      const gap = day(g) - (B.seen || B.d); if (gap > K().COOL_AFTER) x.rel = Math.max(K().FLOOR, (x.rel || 0) - K().COOL * Math.min(day(g) - d0, gap - K().COOL_AFTER)); }); }
    if (id === 'kv_local' && g.kvCur) { const r = (g.kvLoc || {})[g.kvCur]; const here = sc.choices.some(c => c && c.ttBtn); if (!r || !here || r.st === 'gone') return sc;
      if (r.binder && r.binder.seen !== day(g)) { r.binder.seen = day(g); r.rel = Math.min(100, (r.rel || 0) + K().GROW); }
      heroes(g).filter(h => known(g, h)).forEach(h => { const own = h.priv.key === 'kv:' + r.id;
        if (own && S['b|' + h.id] !== day(g)) sc.choices.push({i: i++, t: '', own: h.id, ttGrp: 'magic', label: `${heroes(g).length > 1 ? h.name + ': ' : ''}Попросить ${decA(r.n)} снять с тебя приворот`, free: 1, do: g2 => { S['b|' + h.id] = day(g2); const t = askBinder(g2, h, {n: r.n, ref: r, rel: r.rel, rec: r}); C.note(g2, t); g2.kvLast = t; return 'kv_local'; }});
        else if (!own && r.forest && (r.rel || 0) >= 40) { const price = lvl(g) * K().PRICE; sc.choices.push({i: i++, t: '', own: h.id, ttGrp: 'magic', label: `${heroes(g).length > 1 ? h.name + ': ' : ''}Попросить развязать приворот (${R.priceText(price)})`, free: 1, dis: (g.purse || 0) < price ? 'не хватает серебра' : undefined,
          do: g2 => { g2.purse -= price; const hh = heroes(g2).find(x => x.id === h.id); const by = hh && hh.priv ? first(hh.priv.n) : 'та'; freeHero(g2, hh);
            const t = `${first(r.n)} берёт твою голову в ладони, долго смотрит в глаза, потом выдёргивает у тебя из волос что-то невидимое и бросает в огонь. Пахнет палёной травой. «Готово. ${by} крепко вязала — да я крепче». В груди отпускает, как после долгой болезни.`; C.note(g2, t); g2.kvLast = t; return 'kv_local'; }}); } });
      /* снять с того, кого приворожили — у лесной */
      if (r.forest && (r.rel || 0) >= 40) Object.values(g.kvLoc || {}).filter(y => y && y !== r && y.privDay && y.st !== 'gone' && y.camp === r.camp).slice(0, 4).forEach(y => { const mine = y.privBy === r.id, price = mine ? 0 : lvl(g) * Math.round(K().PRICE * 0.75);
        sc.choices.push({i: i++, t: '', ttGrp: 'magic', label: `Попросить снять приворот с ${decA(y.n, y.sex)}${price ? ' (' + R.priceText(price) + ')' : ''}`, free: 1, dis: (g.purse || 0) < price ? 'не хватает серебра' : undefined,
          do: g2 => { g2.purse -= price; const t = `${first(r.n)} ${mine ? 'кивает: «Сама вязала — сама и развяжу»' : 'хмыкает: «Чужую работу развязывать — дороже»'}. ` + C.privFree(g2, {k: 'kv', id: y.id, pid: 'kv:' + y.id, n: y.n, sex: y.sex, t: y.t}, {by: r.n}); g2.kvLast = t; return 'kv_local'; }}); }); }
    if (id === 'kv_banya' || id === 'kv_vesely') heroes(g).filter(h => known(g, h) && /^b:/.test(h.priv.key || '')).forEach(h => { const b = (g.bansh || {})[h.priv.key.slice(2)]; if (!b || b.gone || b.at !== g.loc || S['b|' + h.id] === day(g)) return;
      sc.choices.push({i: i++, t: '', own: h.id, label: `${heroes(g).length > 1 ? h.name + ': ' : ''}Найти ${decA(b.n)} и попросить снять приворот`, free: 1, do: g2 => { S['b|' + h.id] = day(g2); const t = askBinder(g2, h, {n: b.n, ref: {n: b.n, sex: 'f'}, rel: 50, rec: null}); C.note(g2, t); g2.kvLast = t; return id; }}); });
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* curse_blood.js */
/* Колдовство — проклятия держатся кровью (Ник 6.12: «проклятие рода — чтобы работало, поддерживать каждую неделю своей кровью.
   Ты не можешь напроклинать всех безнаказанно. Это касается и сглаза, и приворота: они по чуть-чуть забирают жизнь раз в неделю
   на поддержание. Все такие именно проклятия. Колдун может отменить их когда угодно»).
   • Что держит герой: приворот («Приворот»), проклятие рода, неудачу на торговлю, проклятый товар.
   • Раз в седмицу от наложения каждое берёт у того, кто наложил, немного жизни: приворот и сглаз — понемногу, проклятие рода —
     больше. Не хватает крови (ниже некуда) или заклинатель погиб — нить рвётся сама.
   • Отпустить — когда угодно: в книге заклинаний, у этих чар — «Отпустить: …», без Силы. Приворот — по-честному (priv_free.js).
   • Проклятие рода (spell_privorot.js): в дом приходит беда раз в седмицу-другую — хворь, падёж, пожар, разлад, потом смерть
     (муж знакомой — и она вдова; хозяин двора — и вдова в избе). Иногда знахарка или служитель Ока видят «печать на роду».
   В «Состоянии» — что держит кровью. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.sceneOf || !C.charmS) return;
C.CBLOOD = Object.assign({WEEK: 7, COST: {privorot: 3, rod: 6, luck: 2, curse: 2}, ROD_GAP: [6, 10], SEE: 12}, C.CBLOOD || {});
const K = () => C.CBLOOD;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
const S = g => C.charmS(g);
const heroById = (g, id) => ((g && g.heroes) || []).find(h => h && h.id === id) || null;
const LBL = {privorot: 'приворот', rod: 'проклятие рода', luck: 'неудача на торговлю', curse: 'проклятый товар'};
const gen = (n, sx) => (C.Q && C.Q.decl ? C.Q.decl(first(n), sx || 'f').g : first(n));

/* ---------- что держит герой ---------- */
C.heroCurses = function (g, h) { const s = S(g), out = []; if (!h) return out;
  Object.entries(s.pv || {}).forEach(([k, v]) => { if (v && !v.off && v.h === h.id) out.push({kind: 'privorot', key: k, n: v.n, rec: v}); });
  Object.entries(s.rod || {}).forEach(([k, v]) => { if (v && !v.off && v.h === h.id) out.push({kind: 'rod', key: k, n: v.n, rec: v}); });
  Object.entries(s.sale || {}).forEach(([k, v]) => { if (v && v.by === h.id && day(g) <= v.to) out.push({kind: 'luck', key: k, n: v.n || 'торговец', rec: v}); });
  Object.entries(s.curse || {}).forEach(([k, v]) => { if (v && v.by === h.id && day(g) <= v.to) out.push({kind: 'curse', key: k, n: v.n || 'торговец', rec: v}); });
  return out; };
const labelOf = x => `${LBL[x.kind]} — ${first(x.n)}`;

/* ---------- отпустить ---------- */
C.curseRelease = function (g, kind, key, why) { const s = S(g); let t = '';
  if (kind === 'privorot') { const v = (s.pv || {})[key]; if (!v || v.off) return ''; const P = {k: v.k, id: v.id, pid: key, n: v.n, sex: v.sex, at: v.at, role: v.role};
    t = C.privFree ? C.privFree(g, P) : ''; v.off = why || 'release'; }
  else if (kind === 'rod') t = C.rodRelease(g, key, why || 'release');
  else if (kind === 'luck') { delete s.sale[key]; t = 'Ты стряхиваешь с ладони невидимую соль. Торг у него снова пойдёт своим чередом.'; }
  else if (kind === 'curse') { delete s.curse[key]; t = 'Плесень с его товара сходит, как и не было. Молва поговорит — и забудет.'; }
  if (t && why !== 'quiet') C.note(g, t); return t; };

/* ---------- проклятие рода ---------- */
C.rodCast = function (g, h, P) { const s = S(g); s.rod = s.rod || {};
  s.rod[P.pid] = {h: h.id, d: day(g), up: day(g) + K().WEEK, next: day(g) + K().ROD_GAP[0] + R.d(K().ROD_GAP[1] - K().ROD_GAP[0] + 1) - 1, hits: 0, at: P.at || g.loc, k: P.k, id: P.id, role: P.role, n: P.n, sex: P.sex};
  return `Ты вырываешь у ${gen(P.n, P.sex)} волос, будто случайно, — а ночью, в полной темноте, завязываешь его на воронье перо и шепчешь имя рода задом наперёд. Где-то далеко каркает ворон — один раз. С этого дня на роду ${gen(P.n, P.sex)} — твоя печать. И твоя кровь будет её держать.`; };
C.rodRelease = function (g, key, why) { const v = (S(g).rod || {})[key]; if (!v || v.off) return ''; v.off = why || 'release'; v.end = day(g);
  return why === 'blood' ? `Нить рвётся: крови на неё больше нет. Над домом ${gen(v.n, v.sex)} будто светлеет небо.` : why === 'dead' ? `Тот, кто проклял род ${gen(v.n, v.sex)}, мёртв — и печать сходит сама, как иней к полудню.`
    : `Ты сжигаешь воронье перо с волосом. Пепел пахнет железом. Проклятие с рода ${gen(v.n, v.sex)} снято — беда уйдёт из их дома, хоть и не сразу.`; };
const ROD = [
  t => `${t}: в доме хворь — то один слёг, то другой. Знахарка разводит руками: «Не простая».`,
  t => `${t}: за одну ночь пала скотина — корова и пара овец. Соседи творят знак Ока, проходя мимо.`,
  t => `${t}: ночью загорелся сарай — сам, без огня. Отстояли избу, а хлеб сгорел.`,
  t => `${t}: в роду разлад — сын ушёл из дому, жена не говорит с мужем. Сами не понимают, что на них нашло.`,
  t => `${t}: дети в доме плачут ночами и худеют, хоть кормят их досыта.`];
const rodHit = (g, key, v) => { v.hits = (v.hits || 0) + 1; const nm = first(v.n), at = ((C.CAMPS[g.camp] || {}).map || {}).nodes || {}, place = (at[v.at] || {}).name || 'где-то в округе';
  const ng = gen(v.n, v.sex), who = `${place}, род ${ng}`; let t = '';
  if (v.hits === 4) { /* смерть в роду */
    const r = v.k === 'kv' ? (g.kvLoc || {})[v.id] : null;
    if (r && r.st === 'wife') { const hn = r.husbN; r.st = 'widow'; r.t = 'вдова'; delete r.husbN; delete r.hb; t = `${who}: ${hn ? hn + ', муж ' + ng + ',' : 'муж ' + ng} сгорел в три дня от неведомой хвори. ${nm} — вдова.`; }
    else { try { const p = v.k === 'tf' && C.tfPeople ? C.tfPeople(g, v.at).find(x => x.id === v.id) : null; const sp = p && C.tfPeople(g, v.at).find(x => !x.gone && x !== p && ((x.husb && first(x.husb) === first(p.n)) || (p.husb && first(p.husb) === first(x.n))));
        if (sp) { sp.gone = day(g); if (p.st === 'wife') { p.st = 'widow'; delete p.husb; } t = `${who}: умер${sp.sex === 'f' ? 'ла' : ''} ${first(sp.n)} — ${sp.sex === 'f' ? 'жена' : 'муж'} ${ng}. Без причины, во сне.`; } } catch (e) {}
      if (!t) t = `${who}: в доме умер старший из рода — во сне, без причины. Хоронят тихо, и соседи на похороны не идут.`; } }
  else t = ROD[(hsh(key) + v.hits) % ROD.length](who);
  if (hsh(key + v.hits + 'see') % 100 < K().SEE) t += ' Знахарка, позванная в дом, говорит вполголоса: «На роду — печать. Чёрная, чернобожья. Кто-то держит её кровью».';
  C.note(g, t); try { const r = v.k === 'kv' ? (g.kvLoc || {})[v.id] : null; if (r) r.rodCursed = day(g); } catch (e) {} };

/* ---------- седмица: кровь и беда ---------- */
const tick = g => { const s = S(g); if (!g || g.net || s.cbTick === day(g)) return; const d0 = s.cbTick || day(g); s.cbTick = day(g);
  /* беда в проклятых домах */
  Object.entries(s.rod || {}).forEach(([k, v]) => { if (!v || v.off) return; let guard = 0; while (day(g) >= v.next && guard++ < 6) { rodHit(g, k, v); v.next += K().ROD_GAP[0] + R.d(K().ROD_GAP[1] - K().ROD_GAP[0] + 1) - 1; } });
  /* кровь раз в седмицу */
  const pay = {};
  (g.heroes || []).forEach(h => { if (!h) return; C.heroCurses(g, h).forEach(x => { const v = x.rec; if (v.up == null) v.up = (v.d || day(g)) + K().WEEK;
    let guard = 0; while (day(g) >= v.up && guard++ < 8) { v.up += K().WEEK;
      if (h.dead || !(C.alive(g) || []).includes(h)) { C.curseRelease(g, x.kind, x.key, 'dead'); return; }
      const c = R.d(K().COST[x.kind] || 2); if ((h.hp || 0) - c < 1) { const t = C.curseRelease(g, x.kind, x.key, 'quiet'); C.note(g, `${h.name}: крови не хватило — ${LBL[x.kind]} на ${gen(x.n, x.rec && x.rec.sex)} рвётся.` + (x.kind === 'rod' ? ' ' + C.rodRelease(g, x.key, 'blood') : '')); void t; return; }
      h.hp -= c; (pay[h.id] = pay[h.id] || {h, n: 0, L: []}).n += c; pay[h.id].L.push(LBL[x.kind]); } }); });
  Object.values(pay).forEach(P => C.note(g, `${P.h.name} отдаёт кровь своим проклятиям (${[...new Set(P.L)].join(', ')}): −${P.n} хитов. Порез на ладони не заживает.`)); };
const so0 = C.sceneOf;
C.sceneOf = function (g) { try { if (g && g.heroes) tick(g); } catch (e) { if (C.BF_DEBUG) console.error(e); } return so0.apply(this, arguments); };

/* ---------- отпустить — в книге заклинаний ---------- */
const CURSE_SP = ['black_privorot', 'black_proklyatie_roda', 'black_neudacha', 'black_proklyatie'];
if (C.OUTCAST && C.outCastOpts && C.outCast) {
  CURSE_SP.forEach(id => { if (DATA.spellById[id] && !C.OUTCAST[id]) C.OUTCAST[id] = 'curse'; });
  if (C.PEACE_TEXT) C.PEACE_TEXT.curse = C.PEACE_TEXT.curse || 'Вне боя: то, что держишь кровью, можно отпустить в любой миг.';
  const oo0 = C.outCastOpts; C.outCastOpts = function (g, h, id) { if (!CURSE_SP.includes(id)) return oo0.apply(this, arguments);
    const base = ['black_privorot', 'black_proklyatie_roda'].includes(id) ? [{t: 'Творится в разговоре с человеком', arg: '', why: 'только в разговоре с человеком'}] : [];
    const mine = C.heroCurses(g, h).map(x => ({t: `Отпустить: ${labelOf(x)}`, arg: 'off:' + x.kind + ':' + x.key, why: ''}));
    const bo = id === 'black_privorot' || id === 'black_proklyatie_roda' ? [] : (() => { try { return oo0.apply(this, arguments) || []; } catch (e) { return []; } })();
    return base.concat(bo).concat(mine); };
  const oc0 = C.outCast; C.outCast = function (g, h, id, arg) { const m = /^off:(\w+):(.+)$/.exec(String(arg || ''));
    if (m) { if (!C.heroCurses(g, h).some(x => x.kind === m[1] && x.key === m[2])) return {err: 'уже не держишь'}; const t = C.curseRelease(g, m[1], m[2], 'release'); return {ok: true, text: t || 'Отпущено.'}; }
    return oc0.apply(this, arguments); }; }
/* в «Состоянии» */
if (C.heroStatus) { const hst = C.heroStatus; C.heroStatus = function (g, h) { const out = hst.apply(this, arguments) || [];
  try { const L = C.heroCurses(g, h); if (Array.isArray(out) && L.length) out.push({t: 'держит кровью: ' + L.map(labelOf).join('; '), cls: 'bad', why: 'Раз в седмицу каждое берёт немного жизни. Отпустить — в книге заклинаний, когда угодно.'}); } catch (e) {}
  return out; }; }
/* ---------- кто может знать (Ник 6.12: «проклятие рода в лавке не продаётся; такие вещи никто в здравом уме просто так делать не будет») ----------
   Свитка нет; с уровнем не приходит — только тем, кто на пути Чернобога. Ещё научит чёрная жена своего мужа, если он чёрный маг. */
try { delete DATA.items.sv_black_proklyatie_roda; } catch (e) {}
const chernPath = h => !!h && ((h.fp && h.fp.f === 'chernobog') || (C.faithOf && C.faithOf(h) === 'chernobog'));
if (R.spellPool) { const sp0 = R.spellPool; R.spellPool = function (h) { const L = sp0.apply(this, arguments); return Array.isArray(L) && !chernPath(h) ? L.filter(x => x && x.id !== 'black_proklyatie_roda') : L; }; }
{ const so1 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so1.apply(this, arguments);
  try { if (id === 'bw_home' && sc && Array.isArray(sc.choices) && g.bwitch && g.bwitch.wife) { const W = g.bwitch.wife, h = (C.alive(g) || []).find(x => x.id === W.hid);
      if (h && !(h.spells || []).includes('black_proklyatie_roda') && R.schoolsOf && R.schoolsOf(h).includes('black') && (R.maxCircle ? R.maxCircle(h) : 0) >= 3 && (W.done || 0) >= 2)
        sc.choices.splice(Math.max(0, sc.choices.length - 1), 0, {t: 'Попросить научить проклятию рода', own: h.id, do: g2 => { const hh = (C.alive(g2) || []).find(x => x.id === h.id); if (hh && !hh.spells.includes('black_proklyatie_roda')) hh.spells.push('black_proklyatie_roda');
          const t = `${first(W.n)} долго смотрит на тебя, потом берёт твою ладонь и режет её — неглубоко, ровно. «Это не порча и не сглаз. Это род. Ляжет — будешь кормить его кровью каждую седмицу, пока не отпустишь. Не жалей их — и себя не жалей». И шепчет тебе слова — задом наперёд, по одному, пока ты не повторишь без запинки.`;
          C.note(g2, t); g2.bwSay = t; return 'bw_home'; }}); } } catch (e) {}
  return sc; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* razdor.js */
/* Колдовство — раздор в селе: коварная соблазнительница (Ник 6.12: «отыграть коварную ведьму-соблазнительницу в деревне, где нет Ока,
   чтобы устроить ссоры между всеми жёнами и мужьями… Если ты следуешь пути своего бога — опыт сверху. Охмурённые мужья дарят
   дорогие подарки, могут подарить дом. Твои спальные похождения — тайна для всех: муж ушёл куда-то и под утро завалился спать;
   женщина-герой вне подозрений. Уединились в таверне или где угодно — платит за всё мужчина и тайну обеспечивает. Так что если
   не колдуешь особо заметно — вне подозрений»).
   • Раздор (g.razdor[село]): копится от ночей героини с женатыми (дома у них подозревают мужа, не её), от приворотов, когда
     приворожённые уходят из дома, и от пущенного шёпота («Шепнуть, что её муж ходит к другой»). Сходит понемногу, если не подливать.
   • Что бывает в селе раз в седмицу (по силе раздора): ссоры у колодца → драка мужиков → жена уходит к матери → поджог «разлучницы».
   • Героиня вне подозрений, пока не колдует заметно (тёмная слава в этом месте) и пока шёпот не дошёл до неё. Если заподозрят, а в селе
     есть знахарка или жрец — старейшины велят ей уйти. Где стоит храм Ока — смотрят зорче.
   • Что получает: опыт за каждую беду (на пути Чернобога — вдвое), у чернобожницы — Сила и дух от чужой злобы; разорённые
     продают дёшево; когда село кипит, а она вне подозрений, — «хозяйка села»: её слушают. Охмурённые дарят серебро, украшения,
     а самый богатый и потерявший голову — дом.
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.sceneOf) return;
C.RAZD = Object.assign({NIGHT: 8, LEAVE: 15, WHISPER: 10, DECAY: 3, WEEK: 7, SEEN: 10, GIFT: 35, HOUSE: 20, CHEAP: 0.85, HOME: 80, XP: 12}, C.RAZD || {});
const K = () => C.RAZD;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
const heroes = g => (C.alive(g) || []).filter(h => h && h.kind !== 'merc');
const lvl = g => Math.max(1, ...heroes(g).map(h => h.level || 1));
const S = g => (g.razdor = g.razdor && typeof g.razdor === 'object' ? g.razdor : {});
const V = (g, at) => { const s = S(g); return (s[at] = s[at] || {v: 0, last: day(g), up: day(g) + K().WEEK, sus: 0, n: 0}); };
const chern = h => !!h && ((h.fp && h.fp.f === 'chernobog') || (C.faithOf && C.faithOf(h) === 'chernobog'));
const okoHere = (g, at) => { try { return C.placeFaiths ? C.placeFaiths(g, nodes(g)[at]).includes('oko') : false; } catch (e) { return false; } };
const RANK = {muzhik: 0, master: 1, kupec: 2, starosta: 2, tiun: 3, boyar: 4};
C.razdorOf = (g, at) => (S(g)[at] || {v: 0}).v || 0;
C.razdorAdd = function (g, at, d, who) { if (!g || !at || !d) return; const x = V(g, at); x.v = Math.max(0, Math.min(100, (x.v || 0) + d)); x.last = day(g); if (who) x.hid = who.id; x.n = (x.n || 0) + 1;
  const h = who || heroes(g)[0]; if (h && d > 0) { const xp = Math.round(K().XP * lvl(g) * (chern(h) ? 2 : 1) * d / 10); try { if (C.giveXP) C.giveXP(g, xp, chern(h) ? 'раздор — путь Чернобога' : 'раздор'); } catch (e) {} } };

/* ---------- ночь героини с женатым: тайна; дома подозревают мужа ---------- */
const GIFTS = ['{m} приносит тебе тайком {what} — «чтоб помнила». Глаза у него виноватые и счастливые разом.', '{m} суёт тебе в руку {what}: «Жене не говори. Да что я — ты и так не скажешь».', 'Утром у твоего порога — {what}. Без слов. Ты знаешь от кого.'];
const giftOf = (g, x, h) => { const rk = RANK[x.rank] || 0, sm = x.smit || 0, s = x.id + '|' + day(g) + '|gift'; if (sm < 2 || hsh(s) % 100 >= K().GIFT + rk * 10) return '';
  const L = lvl(g); let what = '', t = '';
  if (sm >= 6 && (x.rel || 0) >= 90 && rk >= 1 && !x.houseGift && hsh(s + 'h') % 100 < K().HOUSE + rk * 5) { const N = nodes(g)[x.at] || {}, kind = N.kind === 'город' ? 'ugol' : 'izba'; x.houseGift = day(g);
    try { if (C.estates) { g.estSeq = (g.estSeq || 0) + 1; const pr = C.estatePrice ? C.estatePrice(kind, 1) : 2000; C.estates(g).push({id: 'est' + g.estSeq, kind, node: x.at, level: 1, day: day(g), acc: 0, store: {}, steward: false, payDay: day(g), trouble: null, blight: 0, invested: pr, bought: N.name, gift: first(x.n)}); } } catch (e) {}
    return `${first(x.n)} совсем потерял голову: ведёт тебя ${kind === 'ugol' ? 'по улице к тёмному крыльцу' : 'за околицу, к избе с новой крышей'} и отдаёт ключ. «Твоё. Записано на тебя, через верного человека — жена не узнает». Теперь у тебя свой ${kind === 'ugol' ? 'угол в городе' : 'надел с избой'}.`; }
  if (hsh(s + 'j') % 100 < 15 + rk * 5 && C.rollMagic) { try { const id = C.rollMagic(L + rk, {jewel: true, noCurse: true}); if (id) { (h.inv = h.inv || []).push(id); const it = R.item(id); what = it ? it.name.toLowerCase() : 'перстень'; } } catch (e) {} }
  if (!what) { const v = Math.round(L * (20 + rk * 25) * (0.7 + (hsh(s + 'v') % 60) / 100) / 10) * 10; g.purse = (g.purse || 0) + v; what = `кошель — ${R.priceText(v)}`; }
  t = pk(GIFTS, s + 't').replace('{m}', first(x.n)).replace('{what}', what); return t; };
if (C.kvLocalNight) { const ln0 = C.kvLocalNight; C.kvLocalNight = function (g2, rid) { const x = C.kvLocOf ? C.kvLocOf(g2, rid) : null, hh = x && (g2.heroes || []).find(h => h.id === x.hid);
  const secret = !!(x && hh && hh.sex === 'f' && x.sex === 'm' && x.st === 'wife'); const hb = secret ? x.hb : null, n0 = x ? (x.nights || 0) : 0; if (secret) delete x.hb;
  let r; try { r = ln0.apply(this, arguments); } finally { if (secret && hb) x.hb = hb; }
  try { if (secret && (x.nights || 0) > n0) { x.smit = (x.smit || 0) + 1; C.razdorAdd(g2, x.at, K().NIGHT, hh);
      const home = pk([`Под утро ${first(x.n)} крадётся домой и заваливается спать. Жена смотрит на него так, что молоко киснет. На тебя никто и не думает — ты ночевала, где ночевала.`, `${first(x.n)} заплатил за всё сам и ушёл первым, задворками. Дома — крик до соседей. Про тебя — ни слова.`, `Жена ${first(x.n)} всю ночь не спала у окна. Утром — посуда об стену. Кто «та» — не знает никто.`], x.id + day(g2) + 'home');
      const gift = giftOf(g2, x, hh); g2.kvLast = (g2.kvLast ? g2.kvLast + '\n' : '') + home + (gift ? '\n' + gift : ''); C.note(g2, home); if (gift) C.note(g2, gift); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; }; }

/* ---------- шёпот ---------- */
const WH = ['Ты наклоняешься к {n} у колодца и говоришь тихо, будто жалеючи: «Слышала, твоего видели у {who}… Да нет, это я так. Не слушай». {n} бледнеет — и уходит, не набрав воды.',
  'Между делом ты роняешь: «А твой-то вчера опять до света где-то был?» {n} смеётся — а через миг перестаёт.', 'Ты гладишь {n} по руке: «Ты бы присмотрела за своим. Я ничего не говорю. Но присмотрела бы».'];
const WHM = ['Ты говоришь {n} вполголоса: «Жена твоя больно часто к мельнику ходит. Мука у вас, что ли, кончается?» {n} темнеет лицом.', 'Ты роняешь, будто между прочим: «Видела твою у реки — с кем-то. Ой, это не моё дело». {n} сжимает кулаки.'];
const whisper = (g, P, h) => { const x = V(g, P.at); const s = (P.pid || P.n) + '|' + day(g) + '|wh'; const f = P.sex === 'f';
  let t = pk(f ? WH : WHM, s).replace(/\{n\}/g, first(P.n)).replace('{who}', pk(['вдовы', 'мельничихи', 'той, рыжей'], s + 'w'));
  C.razdorAdd(g, P.at, K().WHISPER, h);
  if (hsh(s + 'seen') % 100 < K().SEEN + (okoHere(g, P.at) ? 10 : 0)) { x.sus = (x.sus || 0) + 1; t += ` Потом ты слышишь, как ${first(P.n)} говорит кому-то: «А откуда она это знает?..» Нехорошо.`;
    try { if (P.k === 'kv') { const r = (g.kvLoc || {})[P.id]; if (r) r.rel = Math.max(0, (r.rel || 0) - 20); } } catch (e) {} }
  C.note(g, t); return t; };

/* ---------- седмица в кипящем селе ---------- */
const EV = {
  20: ['{at}: у колодца бабы ругаются — кто чей, кто к кому. Две вцепились друг другу в косы, разняли водой.', '{at}: в двух избах ночью кричали. Утром у одной синяк под глазом, у другого — расцарапано лицо.'],
  40: ['{at}: мужики подрались у корчмы — кол из плетня, кровь на земле. Один лежит, не встаёт.', '{at}: сосед на соседа с топором — из-за жены. Еле разняли. Староста разводит руками.'],
  60: ['{at}: жена ушла к матери, забрав детей. Муж пьёт третий день.', '{at}: свадьбу расстроили за день — невеста узнала про жениха то, чего знать не хотела.'],
  80: ['{at}: ночью подожгли избу вдовы — «разлучницы». Вдова ни при чём, но кто это скажет толпе.', '{at}: село раскололось надвое — одни к одним, другие к другим. На торгу не здороваются.']};
const tick = g => { const s = S(g); if (!g || g.net || s.tickD === day(g)) return; s.tickD = day(g);
  Object.entries(s).forEach(([at, x]) => { if (!x || typeof x !== 'object' || at === 'tickD') return; let guard = 0; while (day(g) >= (x.up || 0) && guard++ < 6) { x.up = (x.up || day(g)) + K().WEEK;
      const lvlK = x.v >= 80 ? 80 : x.v >= 60 ? 60 : x.v >= 40 ? 40 : x.v >= 20 ? 20 : 0; const nm = (nodes(g)[at] || {}).name || at;
      if (lvlK) { C.note(g, pk(EV[lvlK], at + x.up).replace('{at}', nm));
        if (lvlK >= 60) try { const w = Object.values(g.kvLoc || {}).find(r => r && r.at === at && r.sex === 'f' && r.st === 'wife' && hsh(r.id + x.up) % 3 === 0); if (w) { w.st = 'left'; w.leftDay = day(g); if (w.hb) w.hb.knows = 1; } } catch (e) {}
        const h = (g.heroes || []).find(y => y.id === x.hid) || heroes(g)[0];
        if (h && !h.dead) { try { if (C.giveXP) C.giveXP(g, Math.round(K().XP * lvl(g) * (lvlK / 20) * (chern(h) ? 2 : 1)), 'чужая злоба'); } catch (e) {}
          if (chern(h)) { h.power = Math.min(h.powerMax > 0 ? h.powerMax : 999, (h.power || 0) + Math.ceil(lvl(g) / 2) + lvlK / 20); try { if (C.spiritAdd) C.spiritAdd(g, 1, 'Чужая злоба — пища Чернобогу.', h); } catch (e) {} } }
        /* заподозрили: колдовала заметно здесь или шёпот дошёл */
        let heat = 0; try { heat = C.djPlaceHeat ? C.djPlaceHeat(g, at) : 0; } catch (e) {}
        if (lvlK >= 60 && (heat > 0 || (x.sus || 0) >= 2) && !x.banned) { x.banned = day(g) + 30; try { if (C.repAdd) C.repAdd(g, at, -8, 'раздор: ведьма'); } catch (e) {}
          C.note(g, `${nm}: старейшины собрались у старосты. Знахарка шепчет, откуда ветер дует. К тебе приходят трое с кольями: «Уходи. Пока по-хорошему». Беды в селе теперь вспоминают с твоим именем.`); }
        if (okoHere(g, at)) x.sus = (x.sus || 0) + 0.5; }
      if (day(g) - (x.last || 0) >= K().WEEK) x.v = Math.max(0, (x.v || 0) - K().DECAY); } }); };

/* ---------- в сценах ---------- */
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { try { if (g && g.heroes) tick(g); } catch (e) {} const sc = so0.apply(this, arguments);
  try { if (!sc || !g || g.net) return sc;
    if (Array.isArray(sc.choices) && (id === 'kv_local' || id === 'tf_talk')) { const tb = sc.choices.find(c => c && c.ttBtn); const P = tb && tb.ttWho && C.ttPerson ? C.ttPerson(g, tb.ttWho) : null;
      const married = P && P.age !== 'kid' && (P.st === 'wife' || P.wife === 'wed'), W = g.rzWh = g.rzWh || {};
      if (married && (W[P.pid] == null || day(g) - W[P.pid] >= 7)) { let i = Math.max(940000, ...sc.choices.map(c => c.i || 0)) + 1;
        sc.choices.push({i: i++, t: '', ttGrp: 'magic', label: P.sex === 'f' ? 'Шепнуть, что её муж ходит к другой' : 'Шепнуть, что его жена гуляет', free: 1, do: g2 => { (g2.rzWh = g2.rzWh || {})[P.pid] = day(g2); const t = whisper(g2, P, heroes(g2)[0]); g2.kvLast = t; return id; }}); } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
/* приворожённая ушла из дома — раздор */
if (C.pass) { const ps0 = C.pass; C.pass = function (g) { const r = ps0.apply(this, arguments); try { Object.values(g.kvLoc || {}).forEach(x => { if (x && x.st === 'left' && x.leftDay && !x.rzLeft) { x.rzLeft = 1; if (day(g) - x.leftDay <= 3) C.razdorAdd(g, x.at, K().LEAVE); } }); } catch (e) {} return r; }; }
/* разорённые продают дёшево */
if (C.buyPrice) { const bp0 = C.buyPrice; C.buyPrice = function (g) { let p = bp0.apply(this, arguments); try { if (p && g && C.razdorOf(g, g.loc) >= 60) p = Math.max(1, Math.round(p * K().CHEAP)); } catch (e) {} return p; }; }
/* в «Состоянии»: хозяйка села, ведьма вне подозрений */
if (C.heroStatus) { const hst = C.heroStatus; C.heroStatus = function (g, h) { const out = hst.apply(this, arguments) || [];
  try { Object.entries(S(g)).forEach(([at, x]) => { if (!x || typeof x !== 'object' || x.hid !== h.id) return; const nm = (nodes(g)[at] || {}).name || at;
      if (x.v >= K().HOME && !x.banned && (x.sus || 0) < 2) out.push({t: `${h.sex === 'f' ? 'хозяйка' : 'хозяин'} села: ${nm}`, cls: '', why: 'Село кипит, а тебя ни в чём не подозревают. Тебя слушают, к тебе идут за советом.'});
      else if (x.v >= 20) out.push({t: `${nm}: в селе раздор`, cls: '', why: x.banned ? 'Тебя заподозрили — старейшины велели уйти.' : 'Ты вне подозрений, пока не колдуешь заметно.'}); }); } catch (e) {}
  return out; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* necro_craft.js */
/* Колдовство — навье ремесло (Ник 6.12: «у некромантии нет божества. Это другой мир, и лишь некроманты знают туда дорогу и вход.
   Их путь и их квесты далеко от войны капищ и Ока… генератор: чем бы занимались мужчина и женщина некроманты»; «1. Это он и есть —
   Навь… Мара, Кощей, Баба-яга — не боги, а духи. Змей Горыныч — страж Калинова моста через Смородину»; «2. Только колдунов
   некромантии и книжников, которые далеко продвинулись в ней»). Без DOM.
   • Кто: чаровник школы Нави; книжник школы Нави с третьего круга. Взрослый. Вера тут ни при чём.
   • Мирское ремесло — прикрытие: мужчина — лекарь, могильщик или переписчик; женщина — плакальщица, повитуха или та, что обмывает покойников.
   • Тихие просьбы живых (в сёлах, городах, на погостах, раз в несколько дней): спросить мёртвого, дать последнее слово,
     упокоить заложного, поднять мертвеца сторожем, выжить чужого, кто ходит по погосту. Увидят — пойдёт дурная молва, Око насторожится.
   • Ходка в Навь (погост, курган или капище, ночью; не чаще раза в двадцать дней): Баба-яга на меже — говорить по обычаю;
     Калинов мост через Смородину — Змей: назваться по обычаю, заплатить или биться; за мостом — Кощей (вещь из тридесятого
     царства или где лежит клад; платят годами жизни) или Мара (Сила до краёв и весть о мёртвом; платят памятью — одно своё дело).
     Пока ходишь — снаружи уходят дни. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, W = G.W;
if (!R || !C || !C.sceneOf) return;
C.NECRO = Object.assign({ASK_GAP: [6, 10], NAV_GAP: 20, SEE: 15, SEE_TOWN: 30, CIRCLE_KN: 3, AGE: 16, DAYS: [1, 3]}, C.NECRO || {});
const K = () => C.NECRO;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
const heroes = g => (C.alive(g) || []).filter(h => h && h.kind !== 'merc' && !h.dead);
const lvl = g => Math.max(1, ...heroes(g).map(h => h.level || 1));
const first = n => String(n || '').split(' ')[0];
const ff = (h, a, b) => h && h.sex === 'f' ? a : b;
const S = g => (g.necro2 = g.necro2 && typeof g.necro2 === 'object' ? g.necro2 : {});
const ageOf = h => C.ageOf ? C.ageOf(h) : (h.age || 20);
const rnd = (a, b) => a + Math.floor(R.rand() * (b - a + 1));

/* ---------- кто знает дорогу ---------- */
C.nkIs = h => { if (!h || h.dead || h.kind === 'merc') return false; try { if (ageOf(h) < K().AGE) return false; } catch (e) {}
  const sc = R.schoolsOf ? R.schoolsOf(h) : []; if (!sc.includes('necro')) return false;
  if (h.cls === 'charovnik') return true; if (h.cls === 'knizhnik') return (R.maxCircle ? R.maxCircle(h) : 0) >= K().CIRCLE_KN; return false; };
const nkHero = g => heroes(g).filter(C.nkIs).sort((a, b) => (b.level || 1) - (a.level || 1))[0] || null;
/* мирское ремесло — для людей */
const COVER = {m: [['лекарь', 'лекаря'], ['могильщик', 'могильщика'], ['переписчик', 'переписчика']], f: [['плакальщица', 'плакальщицы'], ['повитуха', 'повитухи'], ['обмывальщица', 'обмывальщицы']]};
C.nkCover = h => pk(COVER[h.sex === 'f' ? 'f' : 'm'], 'cov' + h.id);
/* кто приносит просьбу — тот, кто сам стоит у смерти */
const BRING = {
  'лекарь': ['Хозяйка, у которой ты лечил<|а> мужа, ловит тебя за рукав у колодца', 'Старик, которому ты вправлял<|а> руку, ждёт у ворот и мнёт шапку'],
  'могильщик': ['Сторож погоста кивает тебе на лавку под липой — «есть разговор, не для улицы»', 'Мальчишка от гробовщика приносит щепку с зарубкой: зовут'],
  'переписчик': ['Купеческая вдова просит переписать долговую грамоту, а когда писарь уходит — говорит о другом', 'Староста, отдавая бересту, понижает голос'],
  'плакальщица': ['После поминок к тебе подходит женщина в чёрном платке — та, по ком ты голосил<|а> вчера', 'Старшая плакальщица села зовёт к себе: «Есть дело не для воя»'],
  'повитуха': ['Молодая мать, которую ты принимал<|а>, шепчет у плетня: «Ты ведь не только этих… встречаешь»', 'Бабка-соседка зовёт «пощупать живот», а в избе — другое'],
  'обмывальщица': ['В доме, где ты вчера обмывал<|а> покойника, тебя ждут — не за платой', 'Сирота с выплаканными глазами тянет тебя за подол к погосту']};
/* ---------- тихие просьбы ---------- */
const ASK = {
  ask: {t: 'спросить мёртвого', why: [
      'Муж ушёл в одну ночь, а серебро, что копил на корову, так и не нашли. «Спроси его. Он тебе скажет — мне не говорил»',
      'Отца нашли в овраге с пробитой головой, сход сказал — сам упал. «Спроси, кто. Я никому не скажу, что ты спрашивал<|а>»',
      'Дед перед смертью хрипел про «третью борть от межи» и не договорил. «Узнай, что там. Половину — тебе»'],
    yes: ['Мёртвый отвечает неохотно, словно сквозь сон. Ты слушаешь его до первых петухов и уходишь с ответом.', 'Холод идёт от земли, свеча гаснет сама. Голос, когда он приходит, говорит больше, чем его просили.'],
    no: ['Мёртвый молчит. Только земля над ним стынет, а у тебя до утра ломит пальцы.', 'Ты зовёшь — и откликается не тот. Ты обрываешь разговор, пока не поздно.'],
    stat: 'int', dc: 12, pay: 40},
  word: {t: 'последнее слово', why: [
      'Сын утонул весной, не попрощавшись. «Один раз. Услышать его — и всё. Я заплачу, чем есть»',
      'Жена умерла родами, а он был в походе. Он стоит перед тобой, огромный, и не может договорить',
      'Мать умерла, пока дочь была замужем за рекой. «Я не успела сказать, что простила»'],
    yes: ['Голос приходит не сразу — сначала дыхание, потом смех, знакомый до боли. Они говорят недолго. Ты отходишь и смотришь в сторону, пока живой плачет.', 'Ты держишь живого за руку, а мёртвого — словом. Когда всё кончается, живой благодарит тебя, не глядя в глаза. Так благодарят за то, о чём не говорят вслух.'],
    no: ['Мёртвый не идёт. Может, ушёл слишком далеко. Ты говоришь живому правду — это тоже надо уметь.'],
    stat: 'cha', dc: 11, pay: 15, spirit: 1},
  lay: {t: 'упокоить заложного', why: [
      'В омуте у мельницы ходит утопленница — та, что не своей смертью. Мельник третью ночь не спит',
      'Удавленника схоронили за оградой, без обряда, и теперь он стучит в ставни к тем, кто его не отпел',
      'На развилке за селом убитый прохожий встаёт ночами и ищет свой кошель'],
    yes: ['Ты говоришь с заложным его словами — теми, что у живых не в ходу. Он слушает и уходит, туда, где ему и место.'],
    no: ['Заложный не слушает слов. Остаётся другое.'],
    stat: 'wis', dc: 13, pay: 35, fight: L => ['mertvyak'].concat(L >= 5 ? ['nav'] : []).concat(L >= 8 ? ['upyr_krovopiytsa'] : [])},
  raise: {t: 'поднять сторожа', dark: 1, why: [
      'Купцу не нужны живые сторожа — живые пьют и спят. «Подними мне мёртвого к амбару. Плачу втрое»',
      'Мельник хочет, чтобы у плотины ночами стоял кто-то, кому не нужно ни хлеба, ни жалованья',
      'Хозяин рудной ямы ищет работников, что не устают. «Я знаю, кто ты. И знаю, что ты можешь»'],
    yes: ['Мертвец встаёт тяжело, как после долгой работы, и идёт туда, куда сказано. Заказчик отводит глаза и отсчитывает серебро.', 'Ты поднимаешь его без жалости и без злобы — как ремесленник делает работу. Платят хорошо.'],
    no: ['Мертвец встаёт — и не слушается. Ты кладёшь его обратно, пока никто не видел.'],
    stat: 'int', dc: 14, pay: 90},
  rival: {t: 'чужой на погосте', why: [
      'На погосте раскопаны три могилы, и кто-то ходит там ночами со светом. «Ты ведь… из таких. Разберись со своим»',
      'Свежие покойники пропадают из домов до похорон. Люди шепчут о «чужом колдуне с болота»',
      'В лесу видели мертвецов, идущих строем. Строем мёртвые сами не ходят'],
    yes: ['Ты находишь его по следам — не по земле, а по холоду. Он недоучка и знает это. Уходит из края, не оглядываясь.'],
    no: ['Он сильнее, чем думалось, и не один.'],
    stat: 'int', dc: 15, pay: 60, fight: L => ['kostyak', 'kostyak', 'mertvyak'].concat(L >= 6 ? ['mertvyy_vityaz'] : []).concat(L >= 10 ? ['kostyanoy_zmey'] : [])}};
const ASK_K = Object.keys(ASK);
const fx = (h, s) => C.heroFx ? C.heroFx(h, s) : String(s || '').replace(/<\|([^>]*)>/g, (m, f) => h && h.sex === 'f' ? f : '');
const okPlace = (g, at) => { const n = nodes(g)[at]; return !!n && ['село', 'город', 'погост', 'хутор', 'подворье'].includes(n.kind); };
const isTown = (g, at) => { const n = nodes(g)[at]; return !!n && n.kind === 'город'; };
const askReady = (g, h) => { const s = S(g); if (s.ask && !s.ask.done) return s.ask.at === g.loc ? s.ask : null;
  if (!okPlace(g, g.loc)) return null; const nx = s.next || 0; if (day(g) < nx) return null;
  const seed = h.id + g.loc + day(g); if (hsh(seed + 'ask') % 100 >= 45) return null;
  const k = ASK_K[hsh(seed + 'k') % ASK_K.length], cov = C.nkCover(h)[0], A = ASK[k];
  s.ask = {k, at: g.loc, d: day(g), hid: h.id, why: pk(A.why, seed + 'w'), bring: pk(BRING[cov], seed + 'b')}; return s.ask; };
const seen = (g, h, a, mul) => { const p = (isTown(g, a.at) ? K().SEE_TOWN : K().SEE) * (mul || 1); if (R.rand() * 100 >= p) return false;
  try { if (C.molvaAdd) C.molvaAdd(g, {txt: `${h.name}, ${C.nkCover(h)[0]}, по ночам говорит с мёртвыми на погосте`, hid: h.id, src: 'nk', tone: 'dark', at: a.at}); } catch (e) {}
  try { if (C.trust && g.chron) C.trust(g, 'oko', -1); } catch (e) {}
  return true; };
const doneAsk = (g, ok) => { const s = S(g); if (s.ask) s.ask.done = 1; s.next = day(g) + rnd(K().ASK_GAP[0], K().ASK_GAP[1]); s.n = (s.n || 0) + (ok ? 1 : 0); };
const SC = {};
SC.nk_ask = g => { const s = S(g), a = s.ask, h = heroes(g).find(x => a && x.id === a.hid) || nkHero(g); if (!a || !h || a.done) return {title: 'Тихая просьба', bg: 'village', lines: [['n', 'Никого. Видно, передумали.']], choices: [{t: 'Назад', free: 1, do: g2 => (nodes(g2)[g2.loc] || {}).scene || 'map'}]};
  const A = ASK[a.k], L = lvl(g), pay = Math.round(A.pay * L / 5) * 5, lines = [['n', fx(h, a.bring) + '.'], ['n', fx(h, a.why) + '.']];
  if (A.dark) lines.push(['n', 'Это работа не для жалости. Если кто увидит — не отмоешься.']);
  const back = g2 => (nodes(g2)[g2.loc] || {}).scene || 'map';
  const ch = [{t: `Взяться: ${A.t}${pay ? ' — ' + R.priceText(pay) : ''}`, do: g2 => { const r = R.check(h, A.stat, null, A.dc - (h.cls === 'charovnik' ? 1 : 0) + Math.floor((L - (h.level || 1)) / 2)); g2.lastCheck = Object.assign({hero: h}, r);
      if (!r.ok && A.fight) { a.fightPay = pay; return {battle: {title: A.t[0].toUpperCase() + A.t.slice(1), foes: A.fight(L), field: C.fieldFor ? C.fieldFor('graveyard', true) : {}, win: 'nk_won', lose: 'map'}}; }
      const t = fx(h, pk(r.ok ? A.yes : A.no, a.at + a.d)); let tail = '';
      if (r.ok) { g2.purse = (g2.purse || 0) + pay; tail = pay ? ` Тебе отдают ${R.priceText(pay)}.` : ''; if (A.spirit && C.spiritAdd) try { C.spiritAdd(g2, A.spirit, ff(h, 'Дала', 'Дал') + ' живому проститься.', h); } catch (e) {}
        if (a.k === 'ask') tail += ' ' + pk(['Серебро лежит под третьей половицей у печи — там и нашли.', 'Мёртвый назвал имя. Что с ним делать — решат живые.', 'В борти у межи — горшок с монетой и чужое кольцо. Кольцо ты оставляешь себе: заказчик о нём не спрашивал.'], a.at + 'tail'); }
      const sw = seen(g2, h, a, A.dark ? 2 : 1); doneAsk(g2, r.ok); g2.nkLast = t + tail + (sw ? ' Под утро ты замечаешь у ограды чужую тень — она уходит быстро. Завтра об этом будут шептаться.' : ''); C.note(g2, `${h.name}: ${A.t} — ${r.ok ? 'сделано' : 'не вышло'}.`); return 'nk_after'; }}];
  ch.push({t: 'Отказать', free: 1, do: g2 => { doneAsk(g2, false); return back(g2); }});
  return {title: 'Тихая просьба', bg: a.k === 'lay' || a.k === 'rival' ? 'forest' : 'village', lines, choices: ch}; };
SC.nk_won = g => { const s = S(g), a = s.ask, h = heroes(g).find(x => a && x.id === a.hid) || nkHero(g); const pay = (a && a.fightPay) || 0; if (a && !a.done) { g.purse = (g.purse || 0) + pay; doneAsk(g, true); }
  g.nkLast = `Когда всё стихает, земля снова просто земля. ${pay ? 'Заказчик платит ' + R.priceText(pay) + ' и не задаёт вопросов.' : ''}`; return SC.nk_after(g); };
SC.nk_after = g => ({title: 'Навье ремесло', bg: 'forest', lines: [['n', g.nkLast || '']], choices: [{t: 'Дальше', free: 1, do: g2 => { g2.nkLast = null; return (nodes(g2)[g2.loc] || {}).scene || 'map'; }}]});

/* ---------- ходка в Навь ---------- */
const navPlace = (g, at) => { const n = nodes(g)[at]; return !!n && ['погост', 'курган', 'капище'].includes(n.kind); };
const navReady = (g, h) => !!h && navPlace(g, g.loc) && C.isNight && C.isNight(g) && day(g) >= (S(g).navNext || 0);
const navEnd = (g, t) => { const s = S(g), n = rnd(K().DAYS[0], K().DAYS[1]); s.navNext = day(g) + K().NAV_GAP; s.nav = null; try { C.pass(g, n * 4); } catch (e) { g.day = day(g) + n; }
  g.nkLast = t + ` Когда ты выходишь, ${n > 1 ? 'прошло ' + ['', 'день', 'два дня', 'три дня'][n] : 'прошли сутки'}: снаружи время идёт иначе.`; return 'nk_after'; };
SC.nk_yaga = g => { const h = nkHero(g), s = S(g); if (!h) return SC.nk_after(g); s.nav = s.nav || {hid: h.id, d: day(g)};
  const lines = [['n', 'Тропа за последней могилой уходит не вперёд, а вниз. Туман пахнет печным дымом и сырой землёй. На опушке, где лес кончается и не начинается ничего, стоит избушка — к лесу задом, к тебе передом.'],
    ['n', 'На пороге старуха, нога у неё костяная, нос — в потолок врос. Она нюхает воздух: «Живым духом пахнет — да не весь. Мертвечиной тоже, да не вся. Ты кто — живой или наш?»']];
  return {title: 'Межа', bg: 'forest', lines, choices: [
    {t: 'Ответить по обычаю: «Ты бы, бабушка, прежде накормила, напоила, в бане выпарила — а потом и спрашивала»', do: g2 => { const r = R.check(h, 'int', null, 12 - Math.floor((h.level || 1) / 4)); g2.lastCheck = Object.assign({hero: h}, r);
        if (r.ok) { s.nav.yaga = 1; g2.nkLast = 'Старуха хохочет, как ворона на снегу: «Знаешь обычай. Значит, наш, хоть и с тёплой кровью». Кормит пустыми щами, поит горькой водой, парит в бане, где пар холодный. Потом показывает клубок: «Иди за ним. До моста доведёт».'; return 'nk_bridge'; }
        if (C.hpDmg) try { C.hpDmg(g2, h, 2 + Math.floor((h.level || 1) / 2)); } catch (e) {} else h.hp = Math.max(1, (h.hp || 1) - 2 - Math.floor((h.level || 1) / 2));
        s.nav.yaga = 1; g2.nkLast = 'Слова выходят не в том порядке. Старуха щурится и долго молчит. Потом берёт тебя за руку и надрезает ладонь ногтем: «Кровью заплатишь — за то, что учен<|а> плохо». Клубок всё-таки катится к реке.'.replace(/<\|а>/g, h.sex === 'f' ? 'а' : ''); return 'nk_bridge'; }},
    {t: 'Повернуть назад', free: 1, do: g2 => { s.nav = null; return navEnd(g2, 'Ты отступаешь в туман, не поворачиваясь к избушке спиной. Старуха смеётся вслед: «Приходи, когда выучишься».'); }}]}; };
SC.nk_bridge = g => { const h = nkHero(g), s = S(g); if (!h || !s.nav) return SC.nk_after(g); const L = lvl(g), toll = Math.round(L * 40 / 10) * 10;
  const lines = [['n', g.nkLast || ''], ['n', 'Река Смородина течёт огнём и не шумит. Через неё — мост, калиновый, горячий, как печной под. На том конце лежит Змей: три головы спят, одна смотрит на тебя.'], ['n', '«Кто идёт по Калинову мосту? Назовись — да не соври. Мост врунов не держит»']];
  g.nkLast = null; const ch = [
    {t: 'Назваться по обычаю: своё имя, имя рода и к кому идёшь', do: g2 => { const r = R.check(h, 'wis', null, 13 - Math.floor((h.level || 1) / 4)); g2.lastCheck = Object.assign({hero: h}, r);
        if (r.ok) { g2.nkLast = 'Голова слушает, моргает медленно, как ящерица на солнце. «Знаешь, как у нас говорят. Иди. Обратно пущу, если вернёшься тем же»'; return 'nk_far'; }
        g2.nkLast = 'Вторая голова просыпается и шипит: «Не так говоришь». Мост под ногами накаляется.'; return 'nk_bridge'; }},
    {t: `Заплатить мостовую: ${R.priceText(toll)}`, if: g2 => (g2.purse || 0) >= toll, off: () => 'не хватает серебра', do: g2 => { g2.purse -= toll; g2.nkLast = 'Серебро падает в огонь реки и не тонет — плывёт к Змею. Голова лениво открывает пасть: «Проходи. Платят тут редко — больше бьются»'; return 'nk_far'; }},
    {t: 'Биться со Змеем', do: () => ({battle: {title: 'Калинов мост', foes: L >= 12 ? ['zmey_ispolin'] : ['zmey'], field: C.fieldFor ? C.fieldFor('plains', true) : {}, win: 'nk_far', lose: 'map'}})},
    {t: 'Вернуться', free: 1, do: g2 => navEnd(g2, 'Ты отходишь от моста. Змей не провожает тебя даже взглядом.')}];
  return {title: 'Калинов мост', bg: 'forest', lines, choices: ch}; };
SC.nk_far = g => { const h = nkHero(g), s = S(g); if (!h) return SC.nk_after(g); s.nav = s.nav || {hid: h.id, d: day(g)}; const L = lvl(g);
  const lines = [['n', g.nkLast || 'Мост остаётся за спиной.'], ['n', 'За рекой — серый край без теней. Направо, за тридевятью землями, блестит кощеево царство: золото на воротах, а за воротами тихо, как в погребе. Налево, у мёрзлого озера, сидит женщина в белом и прядёт — Мара. Нить у неё тонкая, а кудель — без конца.']];
  g.nkLast = null; const ch = [
    {t: 'К Кощею: просить вещь из тридевятого царства', do: g2 => { let id = null; for (let k = 0; k < 20 && !id; k++) { try { const x = C.rollMagic ? C.rollMagic(L + 3, {jewel: true}) : null; if (x && R.item(x)) id = x; } catch (e) { break; } }
        const yrs = rnd(2, 5); h.age = (h.age || 20) + yrs; h.nkYears = (h.nkYears || 0) + yrs; let it = null; if (id) { (h.inv = h.inv || []).push(id); it = R.item(id); }
        C.note(g2, `${h.name}: Кощей взял за вещь годы жизни.`);
        return navEnd(g2, `Кощей худ, как жердь, и весел, как хозяин на чужих поминках. «Вещь? Бери. Платят у меня не серебром — годами. Твоих лет у тебя много, мне — в самый раз». Он отрезает от тебя что-то невидимое, и ты чувствуешь, как разом стареешь.${it ? ' В руках у тебя ' + it.name.toLowerCase() + '. Что в этой вещи на самом деле — узнаешь потом.' : ' Вещь в руках тает, как лёд: Кощей обманул — и смеётся.'}`); }},
    {t: 'К Кощею: спросить, где у живых лежит клад', do: g2 => { const yrs = rnd(1, 2), pay = Math.round(L * 120 / 10) * 10; h.age = (h.age || 20) + yrs; h.nkYears = (h.nkYears || 0) + yrs; g2.purse = (g2.purse || 0) + pay;
        return navEnd(g2, `«Кладов у живых много, а помнят про них только мёртвые», — Кощей называет место. Ты уходишь, постарев на год-другой, а через ночь выкапываешь горшок под старой ивой: ${R.priceText(pay)}.`); }},
    {t: 'К Маре: просить Силы и вести', do: g2 => { const D = h.deeds || []; const gone = D.length ? D[D.length - 1 - (hsh(h.id + day(g2)) % Math.min(3, D.length))] : null; if (gone) h.deeds = D.filter(x => x !== gone);
        h.power = Math.max(h.power || 0, R.powerMax ? R.powerMax(h) : (h.power || 0)); h.nkMara = (h.nkMara || 0) + 1;
        const news = pk(['кто из твоих мёртвых ещё ждёт и почему', 'чья смерть в этом краю была не своей', 'где лежит тот, кого ищут живые'], h.id + day(g2) + 'news');
        return navEnd(g2, `Мара не поднимает глаз от пряжи. «Силы дам. Весть дам — ${news}. А взамен — память. Одно твоё дело я буду помнить вместо тебя». Она тянет нить — и что-то из прожитого уходит, как сон наутро.${gone ? ' Одно твоё дело — «' + gone + '» — ты больше не помнишь. Другие помнят, ты нет.' : ''} Сила стоит в тебе до краёв, холодная и тихая.`); }},
    {t: 'Ничего не просить и уйти', free: 1, do: g2 => navEnd(g2, 'Ты смотришь на тот берег долго, а потом уходишь. В Нави тоже ценят тех, кто умеет ничего не брать.')}];
  return {title: 'Навь', bg: 'forest', lines, choices: ch}; };

/* ---------- будни: строки при входе на погост и в село ---------- */
const DAILY = {m: ['{n} задерживается у свежей могилы дольше, чем нужно живому, и что-то тихо говорит в землю.', 'У {n:g} в суме — кости, завёрнутые в чистое полотно, и тетрадь, в которую лучше не заглядывать.', 'Собаки на погосте не лают на {n:a}. Они ложатся и смотрят.', '{n} берёт горсть земли с могилы, растирает в пальцах и нюхает, как травник — сушёный лист.'],
  f: ['{n} поправляет на могиле венок и шепчет — не молитву, а имя. И ждёт, будто ей ответят.', 'В рукаве у {n:g} — нитка с узелками: сколько узлов, столько мёртвых с ней говорили.', '{n} умеет голосить по покойнику так, что плачет всё село. А потом идёт к могиле одна и говорит уже спокойно.', 'Вороны на ограде не взлетают, когда мимо идёт {n}. Они её знают.']};
const dailyLine = (g, h) => { const D = C.Q && C.Q.decl ? C.Q.decl(first(h.name), h.sex) : {g: first(h.name), a: first(h.name)};
  return pk(DAILY[h.sex === 'f' ? 'f' : 'm'], h.id + day(g) + g.loc).replace('{n:g}', D.g || first(h.name)).replace('{n:a}', D.a || first(h.name)).replace('{n}', first(h.name)); };

/* ---------- в сценах мест ---------- */
const putScenes = camp => { if (camp && camp.scenes) Object.assign(camp.scenes, SC); };
Object.values(C.CAMPS || {}).forEach(putScenes);
if (C.register) { const reg0 = C.register; C.register = function (camp) { const r = reg0.apply(this, arguments); putScenes(camp); return r; }; }
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || g.net || !Array.isArray(sc.choices)) return sc; const N = nodes(g)[g.loc]; if (!N || N.scene !== id) return sc;
    const h = nkHero(g); if (!h) return sc; let i = Math.max(950000, sc.choices.length ? Math.max(...sc.choices.map(c => c.i || 0)) + 1 : 0);
    if (N.kind === 'погост' && hsh(h.id + day(g) + g.loc + 'dl') % 100 < 40) sc.lines = (sc.lines || []).concat([['n', dailyLine(g, h)]]);
    const a = askReady(g, h); if (a && !a.done) sc.choices.unshift({i: i++, t: '', label: `Выслушать тихую просьбу — ${first(h.name)} ждут`, free: 1, go: 'nk_ask'});
    if (navReady(g, h)) sc.choices.splice(Math.max(0, sc.choices.length - 1), 0, {i: i++, t: '', label: 'Сойти в Навь', free: 1, go: 'nk_yaga'});
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
/* в «Состоянии» — мирское ремесло и цена Нави */
if (C.heroStatus) { const hs0 = C.heroStatus; C.heroStatus = function (g, h) { const out = hs0.apply(this, arguments) || [];
  try { if (Array.isArray(out) && C.nkIs(h)) { out.push({t: `для людей — ${C.nkCover(h)[0]}`, cls: '', why: 'Мирское ремесло. Через него приходят тихие просьбы живых.'});
      if (h.nkYears) out.push({t: 'Кощей взял годы', cls: '', why: 'За вещи и клады из тридевятого царства платят годами жизни.'}); } } catch (e) {}
  return out; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* night_necro.js */
/* Колдовство — ночь с некромантом (Ник 6.12: «те, кто поклоняются некромантии, обожают не сам секс, а именно удовольствие. Могут
   довести до оргазма без проникновений и вовсе не слиться, а устроить именно это. После секса с ними персонажи ходят
   одурманенные и хотят ещё на следующий день»).
   • Некромант — герой навьего ремесла (C.nkIs, necro_craft.js) или тот, с кем ночь, если у него метка necro.
   • Чаще всего (C.NNECRO.FULL) ночь без слияния: прохладные пальцы, губы, дыхание, край — и снова край; его (её) самого
     удовольствие не занимает — только твоё. Строки о слиянии из ночи уходят. Иначе — только привкус: строка-другая.
   • Ник 6.12: «им неинтересен цикл жизни — доживают свою оболочку и детей плодить не планируют; книжник просто это использует
     как прелюдию». Колдун Нави (чаровник) — без слияния и без детей; книжник Нави — край и прохладные пальцы сначала, дальше обычная ночь.
   • Наутро тот, кто был с некромантом, ходит как во сне и ищет его глазами; знакомые в сёлах — теплеют и зовут снова.
     Это не чары: просто так с ним (с ней) не было никогда. Эротика, без названий срама. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.nightGen) return;
C.NNECRO = Object.assign({FULL: 85, TASTE: 60, REL: 5, WANT: 2}, C.NNECRO || {});
const K = () => C.NNECRO;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
/* ты — некромант: m — ты мужчина (она с тобой), f — ты женщина (он с тобой) */
const YOU = {m: {open: ['Ты не торопишься раздеваться сам. Тебе нужно другое: её дыхание, её дрожь, то, как она забывает собственное имя.', 'Ты укладываешь её на спину и придерживаешь ладонью: «Ничего не делай. Сегодня только чувствуй».'],
    act: ['Пальцы у тебя прохладные, и она вздрагивает от каждого касания, а ты ведёшь их медленно, как по струне, слушая, где она отзовётся.', 'Ты знаешь тело так, как его знают немногие живые: где бьётся жилка, где стынет кожа, где одно касание губ стоит целой ночи.', 'Губы, дыхание, кончики пальцев — по шее, по груди, по животу, по внутренней стороне бедра, — и снова назад, не давая ей ни мгновения покоя.'],
    edge: ['Ты подводишь её к самому краю — и останавливаешься. И снова. И снова. Она уже не просит, она умоляет.', 'Ты держишь её на краю долго, жестоко-нежно, пока она не начинает всхлипывать твоё имя.'],
    peak: ['Её накрывает от одних твоих рук и губ — долго, волна за волной, — а ты так и не снял рубахи.', 'Когда её уносит, ты смотришь ей в лицо, не отрываясь: вот ради чего всё. Не ради себя.'],
    after: ['«А ты?..» — шепчет она. Ты качаешь головой: «Мне не нужно. Мне нужно было это». Она не понимает — и от этого хочет тебя ещё сильнее.', 'Она лежит без сил и смотрит на тебя, как на чудо. Ты укрываешь её и сидишь рядом — одетый, спокойный, довольный, как сытый.', '«Почему ты не хочешь… до конца?» — «Детей от меня не будет, — говоришь ты. — Жизнь — не моё ремесло. Моё — вот это».']},
  f: {open: ['Ты не даёшь ему ни взять тебя, ни раздеть до конца: «Лежи. Сегодня я тебе, а не ты мне».', 'Ты усаживаешь его и встаёшь на колени рядом — не для того, о чём он подумал: «Закрой глаза. И не смей мне мешать».'],
    act: ['Твои пальцы прохладны, как вода в колодце, и он вздрагивает от каждого касания, а ты ведёшь медленно, слушая, где он отзовётся.', 'Губы, дыхание, ногти по коже — ты играешь на нём, как на гуслях, и не торопишь ни одной струны.', 'Ты знаешь, где у живого бьётся жилка и где стынет кожа, — и находишь на нём такие места, о которых он сам не знал.'],
    edge: ['Ты подводишь его к самому краю и отпускаешь. И снова. Он рычит, просит, ругается — и снова просит.', 'Ты держишь его на краю, пока он не начинает дрожать всем телом, как в лихорадке.'],
    peak: ['Его накрывает от одних твоих рук и губ — так, что он выгибается и долго не может отдышаться. А ты так и не легла с ним.', 'Когда его уносит, ты смотришь ему в лицо — жадно, не мигая: вот это ты и любишь.'],
    after: ['«А ты?» Ты улыбаешься: «Мне хватило смотреть». Он не понимает — и до утра не может от тебя оторваться.', 'Он лежит пустой и счастливый, а ты гладишь его по волосам, как гладят спящего ребёнка, — одетая, спокойная, сытая.', '«Почему не до конца?» — «Детей я плодить не стану, — говоришь ты. — Мне жизнь неинтересна. Мне интересно — вот это».']}};
/* с тобой некромант: f — она некромантка (ты мужчина), m — он некромант (ты женщина) */
const PL = {f: {open: ['Она укладывает тебя на спину и придерживает ладонью: «Не надо. Ничего не надо делать. Сегодня только чувствовать».'],
    act: ['Пальцы у неё прохладные, и ты вздрагиваешь от каждого касания, а она ведёт их медленно, слушая тебя, как слушают мёртвых, — терпеливо.', 'Её губы находят на тебе такие места, о которых ты сам не знал.'],
    edge: ['Она доводит тебя до самого края и останавливается. И снова. Ты уже не помнишь, сколько раз.'],
    peak: ['Тебя накрывает от одних её рук и губ — долго, тяжело, так, что темнеет в глазах. А она даже не легла с тобой.'],
    after: ['«А ты?» — «Мне не нужно, — улыбается она. — Мне нужно было это». И от этой улыбки хочется ещё.']},
  m: {open: ['Он не даёт тебе раздеть его: «Лежи. Сегодня я тебе».'],
    act: ['Пальцы у него прохладные, и ты вздрагиваешь от каждого касания, а он ведёт медленно, слушая тебя, как слушают мёртвых, — терпеливо.', 'Его губы находят на тебе такие места, о которых ты сама не знала.'],
    edge: ['Он доводит тебя до самого края и останавливается. И снова. Ты уже умоляешь — и не стыдишься.'],
    peak: ['Тебя накрывает от одних его рук и губ — волна за волной, так, что ты кричишь в подушку. А он так и не снял рубахи.'],
    after: ['«А ты?» — «Мне хватило смотреть», — говорит он. И от этого его спокойствия ты хочешь его ещё сильнее.']}};
/* книжник Нави: край — только прелюдия, дальше он (она) берёт своё */
const PRE = {m: {you: ['А потом ты перестаёшь её мучить — и берёшь своё.'], pl: ['А потом он перестаёт тебя мучить — и берёт своё, и ты уже готова на всё.']},
  f: {you: ['А потом ты перестаёшь его мучить — и забираешь своё.'], pl: ['А потом она перестаёт тебя мучить — и забирает своё, и ты уже готов на всё.']}};
/* привкус, когда ночь всё же обычная */
const TASTE = {you: {m: ['Тебя занимает не своё, а её: ты то и дело останавливаешься, чтобы растянуть её удовольствие, и смотришь ей в лицо.'], f: ['Тебя занимает не своё, а его: ты останавливаешься, растягиваешь, дразнишь — и смотришь ему в лицо.']},
  pl: {f: ['Она не спешит к своему — ей важнее твоё: то и дело замирает, растягивая, и смотрит тебе в лицо, не мигая.'], m: ['Он не спешит к своему — ему важнее твоё: то и дело замирает, растягивая, и смотрит тебе в лицо.']}};
const MERGE = /входишь|входит|вошёл|вошла|внутр[иь]|толчк|толкаешься|толкается|двигаешься в ней|двигается в тебе|наполня|излива|изольёшь|до последней капли|В меня|принимаешь его|принимает тебя|насажива|оседлыва|садишься (на него|сверху|к нему)|верхом|сверху|подаётся навстречу|бёдрами навстречу|сливаетесь|слиться|глубже|глубоко|ритм|стоя у стены|берёшь её|берёт тебя|берёшь его|отстраняется в последний|не успевает/i;
const split = t => { const out = []; let cur = '', q = 0; for (let i = 0; i < t.length; i++) { const ch = t[i]; cur += ch; if (ch === '«') q++; else if (ch === '»') q = Math.max(0, q - 1);
    if (!q && /[.!?…»]/.test(ch) && t[i + 1] === ' ' && /[А-ЯЁ«]/.test(t[i + 2] || '')) { out.push(cur.trim()); cur = ''; i++; } } if (cur.trim()) out.push(cur.trim()); return out; };
C.nnIs = (g, h, o) => { o = o || {}; const p = o.p || {}, r = o.ref || {}; const you = !!(C.nkIs && C.nkIs(h)); const pl = !!(p.necro || r.necro || (C.nnRoll && /^kl/.test(String(r.id || '')) ? C.nnRoll(r) : r.navya) || (r.cls && C.nkIs && C.nkIs(r))); const plCls = p.necroCls || r.necroCls || r.cls || 'charovnik'; return {you, pl, youCls: h && h.cls, plCls}; };
const ng0 = C.nightGen;
C.nightGen = function (g, h, mode, o) { const out = ng0.apply(this, arguments);
  try { o = o || {}; const p = o.p || {}; if (!out || typeof out !== 'string' || !g || !h || !p.n || mode === 'cold') return out; if (p.sex && h.sex === p.sex) return out;
    const W = C.nnIs(g, h, o); if (!W.you && !W.pl) return out; const hsx = h.sex === 'f' ? 'f' : 'm', psx = p.sex === 'm' ? 'm' : 'f';
    const who = W.you && (o.lead === true || !W.pl || hsh(p.n + day(g) + 'nnw') % 2) ? 'you' : 'pl', salt = [p.n, day(g), h.id, mode, 'nn', o.second ? 2 : 1].join('|');
    let S = split(out); if (S.length < 4) return out; const cls = who === 'you' ? W.youCls : W.plCls, kn = cls === 'knizhnik'; const full = !kn && hsh(salt + 'full') % 100 < K().FULL;
    if (full) { const P = who === 'you' ? YOU[hsx] : PL[psx]; let k = 0; S = S.filter((x, i) => { if (i === 0 || k >= 9 || !MERGE.test(x)) return true; k++; return false; });
      const last = S.length > 2 ? S.pop() : ''; const body = [pk(P.open, salt + 'o'), pk(P.act, salt + 'a'), pk(P.edge, salt + 'e')];
      if (P.act.length > 1) { const a2 = P.act.filter(x => x !== body[1]); body.push(pk(a2, salt + 'a2')); } body.push(pk(P.peak, salt + 'p'), pk(P.after, salt + 'f'));
      S = S.slice(0, Math.min(S.length, 3)).concat(body); if (last && !MERGE.test(last)) S.push(last); }
    else if (kn) { const P = who === 'you' ? YOU[hsx] : PL[psx]; const pre = [pk(P.act, salt + 'a'), pk(P.edge, salt + 'e'), pk(PRE[who === 'you' ? hsx : psx][who], salt + 'pr')]; S.splice(Math.min(2, S.length - 1), 0, ...pre); }
    else if (hsh(salt + 'tst') % 100 < K().TASTE) { const L = who === 'you' ? TASTE.you[hsx] : TASTE.pl[psx]; S.splice(Math.floor(S.length * 0.5), 0, pk(L, salt + 't')); }
    else return out;
    /* наутро — одурманенный: тот, кто был с некромантом (если некромант — ты) или ты сам (если некромант — он/она) */
    const D = (g.nnDaze = g.nnDaze && typeof g.nnDaze === 'object' ? g.nnDaze : {}); const role = (o.ref && (o.ref.role || (o.ref.id ? 'kv:' + o.ref.id : ''))) || '';
    if (who === 'you') D[p.n] = {d: day(g), hid: h.id, sex: psx, role, kv: o.ref && o.ref.id ? o.ref.id : (/^kv:/.test(role) ? role.slice(3) : ''), full: full ? 1 : 0};
    else D['hero:' + h.id] = {d: day(g), hid: h.id, sex: hsx, by: p.n, full: full ? 1 : 0};
    h.nnLast = {d: day(g), who, full};
    return S.join(' '); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return out; };
/* ---------- наутро ---------- */
const DAZE = {f: ['{n} весь день ходит как во сне: роняет то ведро, то ложку, отвечает невпопад и всё ищет {h:a} глазами. Под вечер ловит за рукав: «Придёшь сегодня? Скажи, что придёшь».', '{n} с утра будто хмельная — улыбается сама себе, краснеет без причины. Это не чары: просто так с ней не было никогда. «Ещё, — шепчет она, встретив {h:a}. — Сегодня. Пожалуйста».'],
  m: ['{n} весь день ходит как оглушённый: забывает, куда шёл, и всё ищет {h:a} глазами. Под вечер догоняет: «Сегодня — снова? Скажи, что да».', '{n} с утра будто пьяный, хоть и не пил. Это не чары: просто так с ним не было никогда. «Я думал об этом весь день, — говорит он {h:d}. — Ещё».']};
const SELF = {f: ['Ты весь день ходишь как во сне: всё валится из рук, а мысли возвращаются к одному — к прохладным пальцам {b:g}. К вечеру ноги сами несут тебя туда, где он.'], m: ['Ты весь день ходишь как оглушённый: всё валится из рук, а мысли возвращаются к одному — к прохладным пальцам {b:g}. К вечеру ноги сами несут тебя туда, где она.']};
const decl = (n, sx) => C.Q && C.Q.decl ? C.Q.decl(first(n), sx) : {g: first(n), a: first(n), d: first(n)};
const tick = g => { const D = g.nnDaze; if (!D || g.nnTick === day(g)) return; g.nnTick = day(g); const hs = (C.alive(g) || []);
  Object.keys(D).forEach(k => { const x = D[k]; if (!x || day(g) - x.d > 1) { delete D[k]; return; } if (x.d !== day(g) - 1 || x.told) return; x.told = 1; const h = hs.find(y => y.id === x.hid); if (!h) return;
    if (/^hero:/.test(k)) { const b = decl(x.by, h.sex === 'f' ? 'm' : 'f'); C.note(g, pk(SELF[h.sex === 'f' ? 'f' : 'm'], k + day(g)).replace('{b:g}', b.g)); return; }
    const hd = decl(h.name, h.sex); C.note(g, pk(DAZE[x.sex], k + day(g)).replace(/\{n\}/g, first(k)).replace('{h:a}', hd.a || first(h.name)).replace('{h:d}', hd.d || first(h.name)));
    try { const r = x.kv && C.kvLocOf ? C.kvLocOf(g, x.kv) : null; if (r) { r.rel = Math.min(100, (r.rel || 0) + K().REL * (x.full ? 1 : 0.5)); r.nnWant = day(g); } } catch (e) {} }); };
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (g && !g.net && g.nnDaze) { tick(g); if (sc && id === 'kv_local' && g.kvCur && C.kvLocOf) { const r = C.kvLocOf(g, g.kvCur); if (r && r.nnWant && day(g) - r.nnWant <= K().WANT - 1)
      sc.lines = (sc.lines || []).concat([['n', r.sex === 'm' ? `${first(r.n)} смотрит на тебя так, будто вчерашняя ночь ещё не кончилась. «Ну?..»` : `${first(r.n)} смотрит на тебя так, будто вчерашняя ночь ещё не кончилась, и облизывает губы. «Ну?..»`]]); } } } catch (e) {}
  return sc; };
/* колдун Нави детей не плодит (Ник 6.12) */
if (C.kvMaybeKid) { const mk0 = C.kvMaybeKid; C.kvMaybeKid = function (g, h, o) { if (h && h.cls === 'charovnik' && C.nkIs && C.nkIs(h)) return null; try { const r = o && o.loc && C.kvLocOf ? C.kvLocOf(g, o.loc) : null; if (r && C.nnRoll && C.nnRoll(r)) return null; } catch (e) {} return mk0.apply(this, arguments); }; }
if (C.kidsNight) { const kn0 = C.kidsNight; C.kidsNight = function (g, key) { try { const r = (g.folkRel || {})[key], h = r && (g.heroes || []).find(x => x.id === r.who); if (h && h.cls === 'charovnik' && C.nkIs && C.nkIs(h)) return null; } catch (e) {} return kn0.apply(this, arguments); }; }

/* ---------- редкие навьи колдуньи и колдуны среди живых (Ник 6.12: «можно оба. Но шанс найти куда ниже — редкие персонажи») ---------- */
C.NNECRO.KV = C.NNECRO.KV == null ? 2 : C.NNECRO.KV; C.NNECRO.MERC = C.NNECRO.MERC == null ? 1.5 : C.NNECRO.MERC;
const COV = {f: ['плакальщица', 'повитуха', 'обмывальщица'], m: ['могильщик', 'лекарь', 'переписчик']};
/* 1. тайная — среди знакомых в селе: для людей плакальщица, повитуха, обмывальщица (у мужчин — могильщик, лекарь, переписчик) */
const nkRoll = r => { if (!r || r.nkRoll) return !!(r && r.navya); r.nkRoll = 1; try { if (!r.forest && !r.fromBansh && !r.fwComp && r.st !== 'wife' && r.n && hsh('navya|' + r.n + '|' + (r.at || '') + '|' + r.id) % 1000 < K().KV * 10) { r.navya = 1; r.nkCover = pk(COV[r.sex === 'm' ? 'm' : 'f'], r.id + 'cov'); } } catch (e) {} return !!r.navya; };
C.nnRoll = nkRoll;
const HINT = {f: ['У {n:g} холодные руки — всегда, даже у печи. И она слишком спокойно говорит о мёртвых: будто о соседях.', 'Вороны на плетне у {n:g} не взлетают, когда она выходит во двор. Сидят и смотрят.', 'На столе у {n:g} — горсть земли в чистой тряпице. Ты не спрашиваешь, с какой могилы.'],
  m: ['У {n:g} холодные руки — всегда, даже у печи. И он слишком спокойно говорит о мёртвых: будто о соседях.', 'Собаки у {n:g} во дворе не лают — ложатся и смотрят на хозяина, не мигая.', 'На полке у {n:g} — тетрадь, которую он прячет, едва ты входишь.']};
const TELL = {f: '{n} смотрит на тебя долго, потом говорит тихо: «Ты всё равно догадаешься. Я не только {c}. Я из тех, кто знает дорогу в Навь. Живым это знать не надо — а тебе можно». Больше она к этому не возвращается.',
  m: '{n} смотрит на тебя долго, потом говорит тихо: «Ты всё равно догадаешься. Я не только {c}. Я из тех, кто знает дорогу в Навь. Живым это знать не надо — а тебе можно». Больше он к этому не возвращается.'};
const so1 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so1.apply(this, arguments);
  try { if (sc && g && !g.net && id === 'kv_local' && g.kvCur && C.kvLocOf) { const r = C.kvLocOf(g, g.kvCur); if (r && nkRoll(r)) { const sx = r.sex === 'm' ? 'm' : 'f', dg = decl(r.n, sx).g || first(r.n);
      if (!r.nkTold && (r.rel || 0) >= 85) { r.nkTold = day(g); sc.lines = (sc.lines || []).concat([['n', TELL[sx].replace('{n}', first(r.n)).replace('{c}', r.nkCover || COV[sx][0])]]); }
      else if (!r.nkTold && (r.rel || 0) >= 60 && hsh(r.id + day(g) + 'nkh') % 3 === 0) sc.lines = (sc.lines || []).concat([['n', pk(HINT[sx], r.id + day(g)).replace('{n:g}', dg)]]); } } } catch (e) {}
  return sc; };
/* 2. спутница (спутник) из корчмы: колдунья Нави — редкость */
const NK_SAY = {f: ['Для людей я {c}. Для тебя — та, кто знает дорогу туда, куда живые не ходят. Возьмёшь — не пожалеешь. Испугаешься — я пойму.', 'Я провожаю мёртвых. Иногда — дальше, чем принято. Плати исправно, и я не спрошу, кого ты уже проводил.'],
  m: ['Для людей я {c}. Для тебя — тот, кто знает дорогу туда, куда живые не ходят. Возьмёшь — не пожалеешь.', 'Мёртвые со мной разговорчивее живых. Плати исправно — и я разговорю и твоих врагов.']};
if (C.makeRoadMerc) { const rm0 = C.makeRoadMerc; C.makeRoadMerc = function (g) { const m = rm0.apply(this, arguments);
  try { if (m && m.hero && hsh('navm|' + m.id + '|' + (m.name || '')) % 1000 < K().MERC * 10) { const sx = m.sex === 'f' ? 'f' : 'm', c = pk(COV[sx], m.id + 'cov'); m.hero.cls = 'charovnik'; m.hero.school = 'necro'; m.navya = 1; m.nkCover = c;
      const st = m.hero.stats || {}; if ((st.cha || 0) < 14) { const k = Object.keys(st).sort((a, b) => st[b] - st[a])[0]; const v = st.cha; st.cha = st[k]; st[k] = v; } if ((st.cha || 0) < 9) st.cha = 9;
      m.say = pk(NK_SAY[sx], m.id).replace('{c}', c); } } catch (e) {}
  return m; }; }
if (C.hireRoad) { const hr0 = C.hireRoad; C.hireRoad = function (g, m) { const ok = hr0.apply(this, arguments); try { if (ok && m && m.navya) { const h = (g.mercs || []).find(x => x.mercId === m.id); if (h) { h.navya = 1; h.nkCover = m.nkCover; } } } catch (e) {} return ok; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* god_path.js */
/* Колдовство — путь своего бога: опыт сверху (Ник 6.12: «если ты следуешь пути своего бога — получаешь опыт сверху»).
   • Дело по пути веры героя (его путь веры h.fp.f или служение) — ему опыта на половину сверх обычного; изредка — строка, что бог доволен.
   • Око — путь рвения, нечисть и бесы, подношение в храм. Перун — правда и ратное: облава на разбойников, зверь, дознание, дело в срок.
     Велес — нечисть упокоить, обряд, зверь по обычаю, похороны. Мокошь — исцелить, травы, примирить, найти пропавшего; спасённые девицы,
     отомщённая женская беда; дети. Сварог — труд и огонь: расчистить, кузня, хозяйство. Стрибог — дорога и воля: доставить, проводить,
     весть, найти пропавшее; освобождённые. Чернобог — тихие дела, тёмное (раздор — уже вдвое, razdor.js). Деды — похороны, род, дети.
   • Некромантов пока нет (Ник 6.12: «пока забей»). Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
C.GODPATH = Object.assign({MUL: 0.5, DEED: 15, SAY: 35}, C.GODPATH || {});
const K = () => C.GODPATH;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const heroes = g => (C.alive(g) || []).filter(h => h && h.kind !== 'merc' && !h.dead);
const lvl = g => Math.max(1, ...heroes(g).map(h => h.level || 1));
C.godOfHero = h => { if (!h) return null; const f = (h.fp && h.fp.f) || (C.faithOf ? C.faithOf(h) : null); return f || null; };
/* задания: вид → чьи боги рады */
const JOB = {hunt: ['perun', 'veles'], bandits: ['perun'], missing: ['mokosh', 'stribog'], retrieve: ['stribog'], deliver: ['stribog'], cure: ['mokosh'], haunt: ['oko', 'veles'],
  peace: ['mokosh', 'perun'], investigate: ['perun'], ritual: ['veles', 'dedy'], clear: ['svarog', 'perun'], herbs: ['mokosh'], escort: ['stribog'], message: ['stribog'], contract: ['chernobog']};
/* дела (молва): что в тексте → чьи боги рады */
const DEED = [[/донёс|костёр|костр|капище|отдал<?\|?а?>? на костёр/i, ['oko']], [/спас из бани|спас из весёлого|освободил|вывел из плена/i, ['stribog', 'mokosh']],
  [/убил<?\|?а?>? (десятника|тиуна|боярского сына|служителя Ока|атамана|купца)/i, ['mokosh']], [/похоронил|упокоил|отпел/i, ['veles', 'dedy']],
  [/помог|выручил|вылечил/i, ['mokosh']], [/сдержал|слово/i, ['perun']], [/тихое дело|тихих людей|проклял|приворожил/i, ['chernobog']]];
const SAY = {oko: ['Звезда Ока будто светит ярче над тобой.', 'Ты чувствуешь: Око видит — и не отводит взгляда.'], perun: ['Где-то за лесом коротко громыхнуло. Перун доволен: слово сдержано.', 'Перун доволен — правда за тобой.'],
  veles: ['Велес на тропе: зверь уступает дорогу, мёртвые спят спокойней.', 'Где-то ухнул филин — Велес приметил.'], mokosh: ['Мокошь тянет твою нить ровнее.', 'Нить твоей доли стала крепче — Мокошь видит.'],
  svarog: ['Огонь в горне вспыхивает сам — Сварог доволен трудом.', 'Ладони теплеют, как у горна. Сварог приметил.'], stribog: ['Ветер переменился — теперь он в спину. Стрибог доволен.', 'Попутный ветер — знак Стрибога.'],
  chernobog: ['Ворон садится на плетень и смотрит на тебя, не мигая. Чернобог приметил.', 'Тень за спиной стала гуще. Чернобог доволен.'], dedy: ['Камень под ногой крепок — Деды помнят своих.', 'Деды довольны: род жив.']};
C.godReward = function (g, gods, base, why, key, only) { if (!g || !gods || !gods.length || !(base > 0)) return []; const got = [];
  heroes(g).forEach(h => { if (only && h.id !== only) return; const f = C.godOfHero(h); if (!f || !gods.includes(f)) return; const d = Math.max(1, Math.round(base * K().MUL * (C.xpK ? C.xpK(g, h) : 1)));
    try { if (R.xpMigrate) R.xpMigrate(h); h.xp = (h.xp || 0) + d; if (R.levelUp) R.levelUp(h); } catch (e) {} got.push([h, d, f]); });
  got.forEach(([h, d, f]) => { const s = (key || why || '') + h.id + day(g); C.note(g, `${h.name}: +${d} опыта сверху — по пути ${(C.FAITH && C.FAITH[f] && C.FAITH[f].g) || f}${why ? ' (' + why + ')' : ''}.` + (hsh(s) % 100 < K().SAY && SAY[f] ? ' ' + pk(SAY[f], s) : '')); });
  return got; };
/* задания: вид дела, сторона веры (shrines.js C.jobFaith), заказ тихих людей по выбору, дело в срок — Перуну */
const Q = C.Q; if (Q && Q.finish) { const fi0 = Q.finish; Q.finish = function (g, j, text, mul, ex) { let base = 0; try { base = Q.xp ? Q.xp(g, j) * ((ex && ex.xp) || 1) : 0; } catch (e) {} const r = fi0.apply(this, arguments);
  try { if (g && j && !(ex && ex.how === 'other') && !j.godDone) { j.godDone = 1; let gods = (JOB[j.kind] || []).slice();
      if (j.kind === 'contract') gods = j.choice === 'betray' ? ['oko'] : j.choice === 'spare' ? ['mokosh'] : ['chernobog'];
      const jf = C.jobFaith ? C.jobFaith(j) : null; if (jf === 'oko' && !gods.includes('oko')) gods.push('oko'); if (jf === 'oko') gods = gods.filter(f => f !== 'chernobog');
      if (j.dl != null && day(g) <= j.dl && j.kind !== 'contract' && !gods.includes('perun')) gods.push('perun');
      C.godReward(g, gods, base, Q.title ? Q.title(j) : '', 'job' + j.id); } } catch (e) {}
  return r; }; }
/* бой: нежить — Оку и Велесу, нечисть — Оку, вожак врага — Перуну (с их доли опыта) */
if (C.battleEnd) { const be0 = C.battleEnd; C.battleEnd = function (g, S, spec) { const res = be0.apply(this, arguments);
  try { if (g && S && res && res.won && !g.net) { const n = Math.max(1, (C.alive(g) || []).length), F = (S.units || []).filter(u => u.side === 'foe' && u.kind === 'monster' && u.summonLeft == null && (u.dead || u.fled));
      const xpOf = L => Math.round(L.reduce((s, u) => s + (u.xp || 0) * (C.xpRel ? C.xpRel(g, u.lvl) : 1), 0) / n);
      const und = F.filter(u => u.undead), nch = F.filter(u => u.nechist && !u.undead), ld = F.filter(u => u.leader), k = 'b' + day(g) + '_' + F.length;
      if (und.length) C.godReward(g, ['oko', 'veles'], xpOf(und), 'упокоена нежить', k + 'u');
      if (nch.length) C.godReward(g, ['oko'], xpOf(nch), 'изгнана нечисть', k + 'n');
      if (ld.length) C.godReward(g, ['perun'], xpOf(ld), 'вожак повержен', k + 'l'); } } catch (e) {}
  return res; }; }
/* дела по молве: тёмное — Чернобогу, рвение — Оку, спасённые — Стрибогу и Мокоши… (раздор считает сам, razdor.js) */
if (C.molvaAdd) { const ma0 = C.molvaAdd; C.molvaAdd = function (g, e) { const x = ma0.apply(this, arguments);
  try { if (x && !x.old && e && !['job', 'razdor', 'priv', 'nk'].includes(e.src) && !(e.src === 'deed' && /тихих людей|отпустил того/i.test(x.txt))) { const gods = []; DEED.forEach(([re, L]) => { if (re.test(x.txt)) L.forEach(f => { if (!gods.includes(f)) gods.push(f); }); });
      if (/^dark/.test(x.tone || '') && !gods.includes('chernobog')) gods.push('chernobog'); if (x.tone === 'oko' && !gods.includes('oko')) gods.push('oko');
      if (gods.length) C.godReward(g, gods, K().DEED * lvl(g) * 2, '', x.id, x.hid); } } catch (er) {}
  return x; }; }
/* сцены: подношение (раз в день на месте) и похороны своих — по тому, что изменилось после выбора */
const OLD = ['perun', 'veles', 'mokosh', 'svarog', 'stribog', 'dedy'];
const so0 = C.sceneOf; if (so0) C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (sc && g && !g.net && Array.isArray(sc.choices) && (id === 'ck_gift' || id === 'fn_grave')) sc.choices.forEach(c => { if (!c || typeof c.do !== 'function' || c._gp) return; const d0 = c.do; c._gp = 1;
    c.do = function (g2) { const loc = g2.loc, had = id === 'ck_gift' ? (g2.ckGift || {})[loc] === day(g2) : (g2.fnQ || []).length, kap = C.ckPlaceKind ? C.ckPlaceKind(g2, loc) === 'kap' : false; const r = d0.apply(this, arguments);
      try { if (id === 'ck_gift' && !had && (g2.ckGift || {})[loc] === day(g2)) C.godReward(g2, kap ? OLD : ['oko'], K().DEED * lvl(g2), 'подношение', 'gift' + loc + day(g2));
        if (id === 'fn_grave' && (g2.fnQ || []).length < had && !/наскоро/i.test(c.t || c.label || '')) C.godReward(g2, ['veles', 'dedy'], K().DEED * lvl(g2) * 2, 'павший предан земле по обряду', 'fn' + day(g2) + had); } catch (e) {}
      return r; }; }); } catch (e) {}
  return sc; };
/* прибавление в семье (w2_kids.js — «В семье прибавление.») — Мокоши и Дедам */
if (C.spiritAdd) { const sa0 = C.spiritAdd; C.spiritAdd = function (g, d, why, who) { const r = sa0.apply(this, arguments);
  try { if (g && g.heroes && why === 'В семье прибавление.') C.godReward(g, ['mokosh', 'dedy'], K().DEED * lvl(g) * 3, 'дитя в роду', 'kid' + day(g) + (who && who.id || '')); } catch (e) {}
  return r; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* scroll_frag.js */
/* Колдовство — свиток как обрывок (Ник 6.12: «книжник учит со свитков заклинания на 100%. Сделаем, что свитки — это обрывки
   заклинания. Для первого круга нужно прочитать один свиток, для второго два, для третьего три и так далее. Прогресс изучения
   записывается. Книжник изучает заклинания, а не получает их просто так. Поэтому поиск свитков и гримуаров (книг с несколькими
   свитками) для книжника — основа геймплея. Как и поиск зачарованных предметов»; «книжник со знанием магий — не колдун»).
   • Обрывков на заклинание: по кругу (заговор и первый — один). Понятый обрывок пишется в h.svProg; набралось — заклинание выучено.
   • Свиток: понял — истлевает; не понял — цел, завтра снова, но ветшает (как раньше).
   • Гримуар (C.isGrim): книга из нескольких обрывков одной школы, иногда по два-три на одно заклинание. Книга не истлевает:
     каждый обрывок в ней понимают один раз (h.grUsed). Гримуары — редкая добыча и редкий товар у учёного книжника.
   • Чаровник — по-прежнему без книг. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.studyScroll || !C.canStudy) return;
C.SVF = Object.assign({GRIM_N: 30, GRIM_SHOP: 18, GRIM_DROP: 6}, C.SVF || {});
const K = () => C.SVF;
const ARC = C.ARCANE || ['white', 'alchem', 'astro', 'necro', 'black'];
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const NUM = ['ни одного', 'одного', 'двух', 'трёх', 'четырёх', 'пяти', 'шести', 'семи', 'восьми'];
const SNAME = s => (R.SCHOOL && R.SCHOOL[s]) || s;
C.svNeed = s => Math.max(1, (s && s.circle) | 0);
C.svProg = (h, sid) => (h && h.svProg && h.svProg[sid]) || 0;

/* ---------- гримуары ---------- */
const TITLE = {white: ['Требник пар-насского лекаря', 'Тетрадь светлых слов', 'Книжица целителя из Эдвина', 'Белые листы книжной палаты'],
  alchem: ['Записи варщика с Медного конца', 'Книга огня и купороса', 'Тетрадь подземного рудознатца', 'Гримуар горючих смесей'],
  astro: ['Звёздные таблицы морехода', 'Книга небесных знаков', 'Тетрадь звездочёта с башни', 'Гримуар падучих звёзд'],
  necro: ['Тетрадь утопленного колдуна', 'Книга с солью в переплёте', 'Записи пар-насского некроманта', 'Гримуар Навьей тропы'],
  black: ['Чёрная книжица болотной ведьмы', 'Тетрадь проклятых слов', 'Книга в переплёте из чужой кожи', 'Гримуар тихих людей']};
const pool = (sch, maxC) => DATA.spells.filter(s => s.school === sch && s.circle >= 1 && s.circle <= maxC && (!R.Spells || (R.Spells.learnable || R.Spells.battleUsable)(s)));
for (let i = 1; i <= K().GRIM_N; i++) { const id = 'grimuar_' + i; if (DATA.items[id]) continue; const sch = ARC[i % ARC.length], seed = hsh('grim' + i), maxC = 1 + (seed % 4);
  const P = pool(sch, maxC); if (!P.length) continue; const n = 3 + (seed >> 3) % 4, frag = [];
  for (let k = 0; k < n; k++) { const s = P[hsh(id + k) % P.length]; frag.push(s.id); if (k + 1 < n && s.circle >= 2 && hsh(id + k + 'd') % 3 === 0) { frag.push(s.id); k++; } }
  const T = TITLE[sch], nm = T[(seed >> 5) % T.length];
  DATA.items[id] = {_t: 'g', id, name: 'Гримуар: ' + nm, price: 2500 * maxC + 1500 * frag.length, category: 'свитки', grim: frag, school: sch, circle: maxC,
    notes: `${SNAME(sch)}. Книга в несколько обрывков заклинаний: книжник понимает их по одному, сама книга не истлевает. Что в ней — видно, когда сядешь читать.`}; }
C.isGrim = id => !!(DATA.items[id] && DATA.items[id].grim);
const okSchool = (h, s) => R.schoolsOf(h).includes(s.school) || (C.profTier && C.profTier(h, 'school_' + s.school) >= s.circle);
/* следующий обрывок гримуара, который герою по силам: {k, s} */
C.grimNext = function (h, id) { const x = DATA.items[id]; if (!x || !x.grim || !h) return null; const used = (h.grUsed && h.grUsed[id]) || [];
  for (let k = 0; k < x.grim.length; k++) { if (used.includes(k)) continue; const s = DATA.spellById[x.grim[k]]; if (!s || (h.spells || []).includes(s.id)) continue;
    if (R.maxCircle(h) < s.circle || !okSchool(h, s)) continue; return {k, s}; } return null; };
C.grimLeft = (h, id) => { const x = DATA.items[id]; if (!x || !x.grim) return 0; const used = (h && h.grUsed && h.grUsed[id]) || []; return x.grim.filter((sid, k) => !used.includes(k) && !(h.spells || []).includes(sid)).length; };

/* ---------- можно ли сесть ---------- */
const cs0 = C.canStudy;
C.canStudy = function (h, id, g) { if (!C.isGrim(id)) return cs0.apply(this, arguments);
  if (!h) return 'некому'; if (h.cls !== 'knizhnik') return h.cls === 'charovnik' ? 'чаровник не учит чары по книгам' : 'учиться по гримуарам может только книжник';
  if (!C.grimLeft(h, id)) return 'всё, что в этой книге есть, уже понято';
  const n = C.grimNext(h, id); if (!n) return 'оставшиеся обрывки пока не по силам';
  { const f = h.svFail && h.svFail['grim:' + id]; if (f && g && g.day <= f.day) return 'не далось — вернуться можно завтра'; }
  if (g && h.busy && C.qNow && h.busy.until > C.qNow(g)) return `занят${h.sex === 'f' ? 'а' : ''} до ${C.qText(h.busy.until)}`;
  return ''; };
/* сколько сидеть над обрывком — меньше, чем над целым заклинанием прежде */
const sd0 = C.studyDays; C.studyDays = s => { const d = sd0(s); return Math.max(0.5, Math.round(d / C.svNeed(s) * 2) / 2); };

/* ---------- сесть за обрывок ---------- */
const left = (h, s) => Math.max(0, C.svNeed(s) - C.svProg(h, s.id));
C.studyScroll = function (g, h, id) {
  const why = C.canStudy(h, id, g); if (why) return {err: why};
  const grim = C.isGrim(id); let s, k = -1;
  if (grim) { const n = C.grimNext(h, id); s = n.s; k = n.k; } else { s = C.scrollSpell(id); if (h.inv.indexOf(id) < 0) return {err: 'свитка нет'}; }
  const fx = (a, b) => h.sex === 'f' ? b : a, dayText = C.dayText || (d => d + ' дн.');
  if (!grim) { const risk = C.studyRisk(h, id); if (risk && R.rand() < risk) { const i = h.inv.indexOf(id); if (i >= 0) h.inv.splice(i, 1); if (h.svFail) delete h.svFail[s.id];
    const t = `${h.name} разворачивает свиток «${s.name}» — ветхий лист рассыпается в труху. Прочесть не успел${fx('', 'а')}.`; C.note(g, t); return {ok: false, lost: true, text: t}; } }
  const d = C.studyDays(s); const busyT = C.spendTime ? C.spendTime(g, h, Math.round(d * 4), grim ? 'читает гримуар' : 'изучает свиток') : (C.pass(g, Math.round(d * 4)), '');
  const r = R.learnCheck(h, s); if (!R.schoolsOf(h).includes(s.school)) { r.dc -= 5; r.ok = r.roll === 20 || (r.roll !== 1 && r.total >= r.dc); }
  const src = grim ? `над гримуаром — обрывок «${s.name}»` : `над свитком «${s.name}»`; let text;
  if (r.ok) {
    if (grim) { h.grUsed = h.grUsed || {}; h.grUsed[id] = (h.grUsed[id] || []).concat(k); } else { const j = h.inv.indexOf(id); if (j >= 0) h.inv.splice(j, 1); }
    h.svProg = h.svProg || {}; h.svProg[s.id] = C.svProg(h, s.id) + 1; const need = C.svNeed(s);
    if (h.svProg[s.id] >= need) { delete h.svProg[s.id]; h.spells = (h.spells || []).concat(s.id);
      text = need === 1 ? `${h.name} ${dayText(d)} сидит ${src} — и заклинание ложится в память. «${s.name}» теперь ${fx('его', 'её')} навсегда.${grim ? '' : ' Свиток истлевает.'}` : `${h.name} ${dayText(d)} сидит ${src} — и последний недостающий кусок ложится на место. «${s.name}» теперь ${fx('его', 'её')} навсегда.${grim ? '' : ' Свиток истлевает.'}`; }
    else { const l = need - h.svProg[s.id]; text = `${h.name} ${dayText(d)} сидит ${src} — обрывок понят и записан в память. До целого заклинания недостаёт ещё ${NUM[l] || l} ${l === 1 ? 'обрывка' : 'обрывков'}: искать свитки и книги.${grim ? '' : ' Свиток истлевает.'}`; }
  } else { h.svFail = h.svFail || {};
    if (grim) { h.svFail['grim:' + id] = {n: 1, day: g.day}; text = `${h.name} ${dayText(d)} бьётся ${src} — не даётся. Книга цела, завтра можно снова.`; }
    else { const f0 = h.svFail[s.id], fn = f0 ? (typeof f0 === 'number' ? 1 : f0.n) : 0; h.svFail[s.id] = {n: fn + 1, day: g.day}; text = `${h.name} ${dayText(d)} бьётся ${src} — не даётся. Свиток цел, но обтрепался: снова можно завтра, только старый лист ветшает.`; } }
  text += busyT || ''; C.note(g, text); return {ok: r.ok, text}; };

/* ---------- где добыть: у учёного книжника и в добыче ---------- */
C.grimStock = function (g) { const per = Math.floor(g.day / 3), x = hsh(g.camp + ':' + g.loc + ':' + per + ':grim'); if (x % 100 >= K().GRIM_SHOP) return null;
  const L = Object.keys(DATA.items).filter(C.isGrim); const id = L[(x >> 7) % L.length]; return (g.svSold || []).includes(g.loc + ':' + per + ':' + id) ? null : id; };
const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (sc && id === 'study_book' && g && !g.net && Array.isArray(sc.choices)) { const gid = C.grimStock(g); if (gid) { const x = DATA.items[gid];
      sc.choices.splice(Math.max(0, sc.choices.length - 1), 0, {t: `Купить: ${x.name.replace(/^Гримуар: /, 'гримуар «') + '»'} (${SNAME(x.school).toLowerCase()}) — ${R.priceText(x.price)}`, if: g2 => (g2.purse || 0) >= x.price, off: () => 'не хватает серебра',
        do: g2 => { const per = Math.floor(g2.day / 3); if ((g2.purse || 0) < x.price) return 'study_book'; const h2 = C.alive(g2).find(h => h.cls === 'knizhnik') || C.alive(g2)[0]; if (!h2) return 'study_book';
          g2.purse -= x.price; h2.inv.push(gid); g2.svSold = (g2.svSold || []).concat(g2.loc + ':' + per + ':' + gid); g2.svLast = `${h2.name} бережно убирает в суму ${x.name.replace(/^Гримуар: /, 'гримуар «') + '»'}.`; C.note(g2, g2.svLast); return 'study_book'; }}); } } } catch (e) {}
  return sc; };
const dr0 = C.dropOf; if (dr0) C.dropOf = function (u, g) { const out = dr0.apply(this, arguments); try { if (Array.isArray(out) && out.some(id => C.isScroll && C.isScroll(id)) && R.rand() * 100 < K().GRIM_DROP * 4) { const L = Object.keys(DATA.items).filter(C.isGrim); out.push(L[Math.floor(R.rand() * L.length)]); } } catch (e) {} return out; };
/* в «Состоянии» книжника — недоученные */
if (C.heroStatus) { const hs0 = C.heroStatus; C.heroStatus = function (g, h) { const out = hs0.apply(this, arguments) || [];
  try { if (Array.isArray(out) && h && h.svProg) { const L = Object.keys(h.svProg).map(sid => DATA.spellById[sid]).filter(Boolean).slice(0, 4);
      if (L.length) out.push({t: 'недоучено: ' + L.map(s => `«${s.name}»`).join(', '), cls: '', why: L.map(s => `«${s.name}» — недостаёт ${NUM[left(h, s)] || left(h, s)} ${left(h, s) === 1 ? 'обрывка' : 'обрывков'}`).join('; ') + '. Ищи свитки и гримуары.'}); } } catch (e) {}
  return out; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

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
      if (false && weak.length) out.push({t: 'не по руке: ' + weak.join(', '), cls: '', why: 'Без нужной науки эти вещи дают лишь малую долю пользы. Учиться — у наставников.'}); } } catch (e) {}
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
const sayQ = (g, P, k) => { let t = Q[k].t[P.ctx]; if (k === 'rumor') { const e = rumorOf(g, P.h, P); t = t.replace('{r}', fx(P.h, String((e && e.txt) || 'чудил{|а}').replace(/: убит[а]? [^.»]*$/, '').replace(/<([^>|]*)\|([^>]*)>/g, (_, m, f) => P.h && P.h.sex === 'f' ? f : m).replace(/\[([^\]|]*)\|([^\]]*)\]/g, (_, m, f) => P.sex === 'f' ? f : m))); } /* молва хранит «взял<ся|ась>» — заполнить по полу (Ник 9.12) */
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
   • C.adultOn() — пласт включён: настройка «kldv-adult» = on и сага пройдена до конца — «Суд над капищами» («kldv-suddone», с 11.12; прежде — «Мёртвая вода»).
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
/* Ник 11.12 (вечер): «пока игрок не прошёл первый раз — этих квестов нет вовсе и всех событий тоже; финал кампании „Суд над капищами“
   — это конец и возможность включить режим». Замок — «kldv-suddone»; кто уже включал взрослый режим прежде (тестеры) — не запираем. */
const sudMark = () => { const ls = LS(); if (!ls) return; try { if (ls.getItem('kldv-gate2') !== '1') { if (ls.getItem('kldv-adult') === 'on' && ls.getItem('kldv-dwdone') === '1') ls.setItem('kldv-suddone', '1'); ls.setItem('kldv-gate2', '1'); } } catch (e) {} };
sudMark();
C.adultUnlocked = () => { const ls = LS(); if (!ls) return true; try { return ls.getItem('kldv-suddone') === '1'; } catch (e) { return false; } };
C.adultOn = () => { const ls = LS(); if (!ls) return C.ADULT_TEST !== false; try { return ls.getItem('kldv-adult') === 'on' && C.adultUnlocked(); } catch (e) { return false; } };
const markDw = g => { const ls = LS(); if (!ls || !g) return; try { if (ls.getItem('kldv-dwdone') === '1' && ls.getItem('kldv-suddone') === '1') return; const ch = g.chron || {}, done = (ch.done || []).map(x => typeof x === 'string' ? x : x && x.id);
  const later = (C.SAGA || []).indexOf(g.camp) > 0; if (done.includes('dead_water') || later) ls.setItem('kldv-dwdone', '1'); } catch (e) {}
  try { if (ls.getItem('kldv-suddone') === '1') return; const done = ((g.chron || {}).done || []).map(x => typeof x === 'string' ? x : x && x.id);
    if (done.includes('sud') || (g.camp === 'sud' && ((g.quests || {}).main || {}).stage >= 6)) ls.setItem('kldv-suddone', '1'); } catch (e) {} };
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
if (C.PEACE_TEXT) C.PEACE_TEXT.lichina = 'Вне боя: до суток (пока хватает Силы) принять чужой облик — девицы-красы, молодца-красавца или простого человека другого пола — с иным лицом и именем. Дела в личине молва пишет на чужака; детей и венчания в личине не бывает.';

/* второе «я»: имя и лицо — одни и те же у этого героя */
const aliasOf = (g, h, sex, kind) => { const ak = kind && kind !== 'sex' ? sex + '_' + kind : sex; h.lichAlias = h.lichAlias || {}; if (h.lichAlias[ak]) return h.lichAlias[ak];
  let n = ''; const r0 = R.rand; try { let s = hsh(h.id + '|lich|' + sex); R.rand = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; const p = Q && Q.person ? Q.person(g, sex, h.people || 'nolgrim') : null; n = p && p.n ? String(p.n).split(' ')[0] : ''; } catch (e) {} finally { R.rand = r0; }
  if (!n) n = sex === 'm' ? 'Ждан' : 'Любава';
  let L = sex === 'm' ? (C.PORTRAITS_M || []) : (C.PORTRAITS_F || []);
  if (kind && kind !== 'sex' && C.FACE_AGE) { const Y = L.filter(id => { const f = C.FACE_AGE[id]; return f && f.a === 1 && f.hair !== 'w' && f.hair !== 'g' && (sex === 'f' || !f.beard); }); if (Y.length) L = Y; } // краса — юное лицо
  const face = L.length ? L[hsh(h.id + '|face|' + ak) % L.length] : h.portrait;
  return (h.lichAlias[ak] = {n, face}); };
/* в кого (Ник 8.12: «личина не только в мужика превращает — может и в молодую женщину, что выглядит как с картинки; старухи так
   подшучивают; добавь варианты с иконками: в Аполлона-мальчика или в Афродиту-девочку»): чужой человек другого пола; девица-краса;
   молодец-красавец. Краса — молода и хороша собой: на неё (на него) смотрят иначе (C.kvAttract), фигура — фигуристая (статный). */
const KIND = {sex: null, belle: 'f', beau: 'm'};
C.lichKinds = h => !h ? [] : ['belle', 'beau', 'sex'];
C.lichFace = (g, h, kind) => { const sex = KIND[kind] || other(h.sex); return aliasOf(g, h, sex, kind).face; };

C.lichinaOn = function (g, h, kind) { if (!h || h.lich) return null; kind = KIND[kind] !== undefined ? kind : 'sex'; const sex = KIND[kind] || other(h.sex), a = aliasOf(g, h, sex, kind);
  h.lich = {sex0: h.sex, name0: h.name, face0: h.portrait, until: nowH(g) + HOURS, paid: nowH(g), kind};
  if (kind !== 'sex') { h.lich.build0 = h.build === undefined ? null : h.build; h.build = sex === 'f' ? 'figur' : 'statny'; if (typeof h.age === 'number') { h.lich.age0 = h.age; h.age = sex === 'f' ? 19 : 21; } }
  h.sex = sex; h.name = a.n; h.portrait = a.face; return h.lich; };
C.lichBeauty = h => !!(h && h.lich && h.lich.kind && h.lich.kind !== 'sex');
if (C.kvAttract) { const ka0 = C.kvAttract; C.kvAttract = function (g, h) { const v = ka0.apply(this, arguments); return C.lichBeauty(h) ? Math.round(v * 1.8 * 100) / 100 : v; }; }
C.lichinaOff = function (g, h, why) { if (!h || !h.lich) return null; const L = h.lich, was = h.name;
  h.sex = L.sex0; h.name = L.name0; h.portrait = L.face0; if ('build0' in L) { if (L.build0 == null) delete h.build; else h.build = L.build0; } if (L.age0 != null) h.age = L.age0; delete h.lich;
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
  const hold = C.lichRate(h) === 2 ? 'держится на Силе: одна на два часа' : 'держится на Силе: одна в час';
  return [{t: 'Девица-краса — молода, хороша, как Лада во плоти', arg: 'belle', why, face: C.lichFace(g, h, 'belle'), tip: hold},
    {t: 'Молодец-красавец — статен, как Ярило во плоти', arg: 'beau', why, face: C.lichFace(g, h, 'beau'), tip: hold},
    {t: (h.sex === 'f' ? 'Чужой мужчина' : 'Чужая женщина') + ' — простое лицо, не запомнишь', arg: 'on', why, face: C.lichFace(g, h, 'sex'), tip: hold}]; };
const cast0 = C.outCast;
C.outCast = function (g, h, id, arg) { if (id !== ID) return cast0.apply(this, arguments);
  const o = C.outCastOpts(g, h, id).find(x => x.arg === arg); if (!o || o.why) return {err: o ? o.why : 'нельзя'};
  if (arg === 'off') { const t = C.lichinaOff(g, h, 'self'); return {ok: true, text: t}; }
  h.power -= R.spellCost(h, SP); const n0 = h.name, sex0 = h.sex, old = (typeof h.age === 'number' && h.age >= 50) || (C.ageOf && (() => { try { return C.ageOf(h) >= 50; } catch (e) { return false; } })()); const kind = arg === 'belle' || arg === 'beau' ? arg : 'sex'; C.lichinaOn(g, h, kind);
  if (kind !== 'sex') { const she = h.sex === 'f', tB = she
      ? (old && sex0 === 'f' ? `${n0} шепчет «Rel Quas Mani», хихикая, как девчонка, — и седина сходит с косы, морщины разглаживаются, стан выпрямляется. Из воды на неё глядит девица, какой ${n0} не была и в шестнадцать: кожа как сливки, грудь высокая, бёдра крутые. «Ну, держитесь, мужики», — смеётся она чужим звонким голосом. Пока хватит Силы, ${h.name} — так её и зовут.`
        : `${n0} шепчет «Rel Quas Mani» — и из зеркала воды глядит девица-краса: коса до пояса, глаза в пол-лица, кожа как сливки, грудь высокая, талия — пальцами обхватишь, бёдра крутые. Такую не забудешь. Пока хватит Силы, ${h.name} — так её и зовут.`)
      : `${n0} шепчет «Rel Quas Mani» — и из зеркала воды глядит молодец-красавец: плечи — косая сажень, кудри в кольцо, глаза ясные, улыбка — девки тают. Пока хватит Силы, ${h.name} — так его и зовут.`;
    C.note(g, tB); return {ok: true, text: tB}; }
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
    /* Ник 7.12: «свести в одних» — жители места (town_folk.js: дочь кузнеца, пастух, вдова-пряха…) — те же соседи */
    let tfL = []; try { tfL = C.tfPeople ? C.tfPeople(g, at).filter(p => p.age !== 'kid' && /^[А-ЯЁ]/.test(String(p.n || '')) && !/Ока|дознават/.test(String(p.t || ''))) : []; } catch (e) {}
    tfL.forEach(p => { const id = 'tf:' + p.id; if (!S(g).p[id]) S(g).p[id] = {id, at, n: p.n, sex: p.sex, ppl: p.ppl, face: p.face, kind: 'tf', job: p.t, tf: p.id, house: 'изба', met: 0, rel: 0}; ids.push(id); });
    const nW = tfL.length ? 0 : 3 + h('nw') % 3; for (let i = 0; i < nW; i++) { const sex = h('ws' + i) % 3 === 0 ? 'f' : 'm'; ids.push(mk(g, at, {id: 'w:' + at + ':' + i, sex, kind: 'worker', job: pk(WORK[sex], at + i)}).id); }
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
  tf: p => `«${first(p.n)}, ${p.job}», — ${fx(p.sex, 'кивает он', 'кивает она')} и двигается, давая место.`,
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
  if (p.kind === 'tf' && C.tfChat) { let t = ''; try { t = C.tfChat(g, p.at, p.tf) || ''; } catch (e) {} if (t) { p.rel = Math.min(100, (p.rel || 0) + 6); return genderF(h, first0 ? `«${first(p.n)}, ${p.job}», — ${fx(p.sex, 'кивает он', 'кивает она')}. ` + t : t); } }
  const r = hbOf(g, p); if (r && r.hid === (h && h.id) && r.hb && r.hb.knows) return genderF(h, pk(HB_KNOWS, p.id + day(g))(p));
  p.rel = Math.min(100, (p.rel || 0) + 6); if (first0) return genderF(h, INTRO[p.kind](p)); let t = '';
  if (r && r.hid === (h && h.id) && !first0 && hsh(p.id + day(g)) % 2 === 0) t += (t ? ' ' : '') + pk(HB_BLIND, p.id + day(g))(p, r);
  else t += (t ? ' ' : '') + pk(TOPIC, p.id + '|' + p.talks + '|' + day(g))(g, p, h);
  return genderF(h, t); };

/* ---------- в сценах ---------- */
const spotOf = (id, sc) => (id === 'korchma' || id === 'folk_tavern') ? 'tav' /* только сама корчма — не застолья, не драки, не игры за столом */ : id === 'kv_banya' ? 'bath' : (id === 'trd_hub' || id === 'trd') ? 'torg' : null;
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || !Array.isArray(sc.choices) || g.twalk && g.twalk.on) return sc; const spot = spotOf(id, sc); if (!spot) return sc;
    const Sx = S(g), rep = Sx.reply && Sx.reply.id === id && Sx.reply.day === day(g) ? Sx.reply.t : null; if (Sx.reply) delete Sx.reply; /* Ник 8.12 (сейв дня 107): «подсесть не работают» — в лавке с несколькими людьми (ui.js, hub) строки после чужой реплики прячутся; ответ соседа — в начало */
    const hub = Array.isArray(sc.people) && sc.people.length > 1; const toTalk = t => { const TK = sc.talk || (sc.raw && sc.raw.talk); if (TK && Array.isArray(TK.log)) { TK.log.push({who: 'n', text: t}); if (id === 'trd' || /^trd/.test(id)) { g.trdLast = (g.trdLast || []).filter(x => x.text !== t).concat([{who: 'n', text: t}]); } } }; /* окно-разговор (лавка, ui.js talkWin) берёт строки из talk.log */
    const addRep = () => { if (rep) { sc.lines = hub ? [['n', rep]].concat(sc.lines || []) : (sc.lines || []).concat([['n', rep]]); toTalk(rep); } };
    const hero = (C.alive ? C.alive(g) : g.heroes || []).find(h => h.kind !== 'merc') || (g.heroes || [])[0]; if (!hero) return sc;
    const L = C.sosedHere(g, spot, spot === 'bath' ? hero.sex : null); if (!L.length) { addRep(); return sc; }
    const ln = rep ? '' : lineOf(g, spot, L, hero); if (ln) { sc.lines = hub ? [['n', ln]].concat(sc.lines || []) : (sc.lines || []).concat([['n', ln]]); toTalk(ln); } addRep();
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
/* ---------- на прогулке: соседи — люди на улицах, каждый при своей избе ----------
   Мирные на поле прогулки (walk_folk.js: толпа, свои при домах) получают имена соседей места; у каждого — своя изба
   (жилой двор по хешу), туда он и уходит есть и спать (walk_day.js — посты по времени суток). «Поговорить» — тот же
   разговор, что в корчме. */
(function () {
  const B = G.B; if (!B || !B.BF || !C.walkSetup) return; const BF = B.BF;
  const DWELL = ['izba', 'terem', 'starosta', 'kupec', 'boyar', 'dlin'];
  const ws1 = C.walkSetup;
  C.walkSetup = function (S, g) { const r = ws1.apply(this, arguments);
    try { if (!S || !S.walk || S.walk.wild || S.walk.dg || !g || C.SOSED.noWalk) return r; const L = C.sosedAt(g, g.loc).filter(p => !p.dead); if (!L.length) return r;
      const hs = (BF.houses ? BF.houses(S.field) : []).filter(h => DWELL.includes(h.k)).sort((a, b) => String(a.id).localeCompare(String(b.id)));
      const civ = S.units.filter(u => u.side === 'civ' && u.civ && ['muzhik', 'baba', 'starik'].includes(u.civ.k) && !u.civ.pid);
      const usedU = new Set(); let moved = 0;
      L.forEach(p => { const u = civ.find(x => !usedU.has(x) && (x.civ.sex || (x.civ.k === 'baba' ? 'f' : 'm')) === p.sex); if (!u) return; usedU.add(u);
        u.name = `${p.n.split(' ')[0]}, ${p.job.split(',')[0]}`; u.civ.pid = p.id; if (p.face) u.face = p.face;
        if (u.civ.home != null) p.homeId = u.civ.home; }); /* изба у соседа — та, при которой он живёт на поле (walk_day: туда и ходит есть и спать) */
    } catch (e) { if (C.BF_DEBUG) console.error(e); }
    return r; };
  C.walkActsX = C.walkActsX || []; C.walkDoX = C.walkDoX || {};
  C.walkActsX.push((S, u, out, g) => { const Wk = S.walk; if (!Wk || Wk.wild || Wk.dg || Wk.fight || Wk.night || u.lying) return;
    const t = S.units.find(x => x !== u && x.c != null && x.civ && x.civ.pid && B.active(x) && B.dist(x, u) <= 1 && !x.civ.sleep); if (!t) return;
    out.push({v: 'sosTalk', t: t.id, label: 'Поговорить: ' + String(t.name).split(',')[0], title: 'О жизни, о соседях, о слухах.', grp: 'Люди'}); });
  C.walkDoX.sosTalk = (S, u, a, t, g) => { g = g || (C._walkG && C._walkG()); if (!t || !g) return ''; const p = S0(g).p[t.civ.pid]; if (!p) return '';
    const h = u.ref || (g.heroes || [])[0]; const txt = C.sosedTalk(g, h, p); t.say = {t: txt.replace(/^[^«]*«/, '').replace(/».*$/, '').slice(0, 90), r: S.walk.rnd}; B.log(S, txt, ''); S.walk.min += 5; return ''; };
  const S0 = g => { g.sosed = g.sosed || {at: {}, p: {}}; return g.sosed; };
  /* вошёл в избу — чья она */
  const wt1 = C.walkTick;
  if (wt1) C.walkTick = function (S) { const r = wt1.apply(this, arguments);
    try { const Wk = S.walk; if (!Wk || Wk.wild || Wk.dg || !BF.inHouse) return r; Wk.hAnn = Wk.hAnn || {};
      S.units.filter(u => u.side === 'party' && !u.pet && B.active(u) && u.c != null).forEach(u => { const hid = BF.inHouse(S, u); if (hid == null || Wk.hAnn[hid]) return;
        const own = S.units.filter(x => x.civ && x.civ.pid && x.civ.home === hid); if (!own.length) return; Wk.hAnn[hid] = 1;
        const nm = own.map(x => String(x.name).split(',')[0]); const home = own.filter(x => BF.inHouse(S, x) === hid);
        B.log(S, `Изба ${D(nm[0], own[0].civ.sex).g}${nm.length > 1 ? ' (живут тут ' + nm.join(', ') + ')' : ''}. ${home.length ? 'Хозя' + (home.length > 1 ? 'ева дома' : (own[0].civ.sex === 'f' ? 'йка дома' : 'ин дома')) + '.' : 'Хозяев нет — ушли по делам.'}`, ''); }); } catch (e) { if (C.BF_DEBUG) console.error(e); }
    return r; };
})();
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
    if ((id === 'kv_vesely' || id === 'kv_banya') && g.kvLast) return sc;   /* Ник 12.12: ночь в доме (или пар) только что была — сперва её рассказ, а не «днём спит» */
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

/* job_field.js */
/* Колдовство — дело на месте: поле вместо текста (Ник 7.12: «квесты чаще всего однообразные — плот, лодка, звери. Уменьшить
   шанс таких текстовых квестов; при прибытии герои попадают на открытую карту и ходят по ней, как в режиме города; там стоят
   те или иные люди; реплики с ними ведут дело как задумано — или не так; засады прячутся, и если подвела скрытая проверка
   (на шум) — нападают; рядом можно оставить свои ловушки… Потому что нет погружения: игрок должен ощутить своего героя на поле»).
   • Пришли на место дела (q_site) — чаще всего (C.JF.P) это поле: местность клетки (как «Осмотреться»), а на ней —
     – цель: логово или стан (охота, разбойники, нежить, нечисть, обряд), пленник (розыск), тайник (вернуть вещь),
       разрыв-трава (травы), получатель (доставить, передать весть), трое подозреваемых (найти виноватого);
     – свидетель у тропы: расспросить (Убеждение), заплатить, надавить (Запугивание) — укажет место на миникарте, а может
       соврать или напутать (поворот «лжец» — пока не почуешь ложь); иногда скажет и про засаду;
     – засада на подходе (люди — с самострелами, звери — в кустах): подошли — тайная проверка на шум (Скрытность лучшего,
       пригнулся — легче, бежит — громче). Удалось — засаду видно первыми; нет — залп из кустов и бой;
     – чужие ловушки у стана: глазастый (Поиск) заметит и снимет; не заметил — наступил;
     – свои ловушки: «Поставить ловушку» (Выживание, ловчий, тать или верёвка/капкан) — враг, что на неё ступит, ранен и стоит.
   • Стан замечает чужих близко; пригнувшись можно подкрасться (вывести пленника тихо, забрать тайник).
   • Сделано — «Закончить»: плата, опыт, слава — как обычно (Q.finish). Ушли, не доделав, — дело ждёт.
   Без DOM. Числа — C.JF. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C, W = G.W;
if (!R || !B || !C || !B.BF || !W || !C.walkSetup || !C.Q) return;
const Q = C.Q, BF = B.BF; C.walkActsX = C.walkActsX || []; C.walkDoX = C.walkDoX || {};
const K = C.JF = Object.assign({P: 0.8, CAMP_SEE: 4, CAMP_CLOSE: 2, AMB_R: 3, TRAP_N: 2, GROW: 13, L1: [32, 40], TGT: [50, 70], CAMP_EYE: 10, WANDER: [2, 4]}, C.JF || {});
const KINDS = ['hunt', 'bandits', 'missing', 'retrieve', 'deliver', 'message', 'haunt', 'clear', 'ritual', 'herbs', 'investigate', 'cure', 'peace', 'escort'];
const KILL = ['hunt', 'bandits', 'haunt', 'clear', 'ritual'];
const hsh = s => { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const lg = (S, t, cls) => { if (t) B.log(S, t, cls || ''); };
const key = (c, r) => c + ',' + r;
const at = (S, p) => { if (!p) return null; const [c, r] = String(p).split(',').map(Number); return B.cell(S, c, r); };
const nameOf = u => String((u && u.name) || '').split(',')[0];
const heroes = S => S.units.filter(u => u.side === 'party' && !u.pet && B.active(u) && u.c != null);
const okCell = (S, x) => x && B.passable(S, x.c, x.r) && !B.unitAt(S, x.c, x.r) && !(B.TERRAIN[x.t] || {}).block;
const D = (n, sex) => { try { return Q.decl(String(n || '').split(' ')[0], sex); } catch (e) { const x = String(n || ''); return {n: x, g: x, d: x, a: x, i: x}; } };
const ck = (u, stat, skill, dc) => { const h = u.ref || u, r = R.d(20), tot = r + (R.mod ? R.mod((h.stats || {})[stat] || 10) : 0) + (R.skill && skill ? R.skill(h, skill) : 0); return {ok: r === 20 || (r !== 1 && tot >= dc), r, tot}; };
const JOB = (g, S) => { const id = S && S.walk && S.walk.jf; return id ? Q.byId(g, id) : null; };
const G_ = () => (C._walkG ? C._walkG() : null);
const dc = (g, j, add) => { try { return Q.dc(g, j, add || 0); } catch (e) { return 12 + (add || 0); } };

/* ---------- на месте дела: поле или слова ----------
   Ник 8.12: «чуток больше текстовых — но тех, где события в текстовой части по логике дела ложатся лучше». Поле — где надо
   выслеживать, красться, драться, искать на земле; слова — где дело в разговоре и в дороге: примирить, вылечить, разузнать,
   передать весть; доставка и проводы — посередине. Место подправляет: в доме (в сарае, в избе) и за рекой — переправа, сени,
   разговор через порог — словам сподручнее. */
K.KIND_P = Object.assign({hunt: 0.92, bandits: 0.92, haunt: 0.9, clear: 0.9, ritual: 0.88, missing: 0.88, retrieve: 0.85, herbs: 0.85,
  deliver: 0.55, escort: 0.6, investigate: 0.4, message: 0.35, cure: 0.3, peace: 0.25}, K.KIND_P || {});
C.jfChance = function (j) { if (!j) return K.P; let p = K.KIND_P[j.kind] != null ? K.KIND_P[j.kind] : K.P; const pl = (j.v && j.v.place) || {};
  if (pl.in) p -= 0.12; if (/за рекой|на острове|за болотом/.test(String(pl.at || ''))) p -= 0.12;
  return Math.max(0.1, Math.min(0.95, p)); };

C.jfOk = function (g, j) { if (!g || !j || j.status !== 'open' || !KINDS.includes(j.kind) || !j.site || !W.isHex || !W.isHex(g) || !g.pos) return false;
  if (g.pos.c !== j.site.c || g.pos.r !== j.site.r) return false; if (j.stage > 0 && !j.jfField) return false; // начали словами — словами и кончим
  if (j.jfField == null) j.jfField = (hsh(j.id + '|jf|' + g.camp) % 1000) / 1000 < C.jfChance(j) ? 1 : 0;
  return !!j.jfField; };
C.jfBegin = function (g, j) { g.curJob = j.id;
  g.twalk = {v: 1, node: g.loc, wild: {c: g.pos.c, r: g.pos.r}, night: !!C.isNight(g), who: null, day: g.day, time: g.time, snap: null, min: 0, jf: j.id};
  const sp = C.walkSpec(g); sp.title = Q.title(j); sp.jf = j.id; return {battle: sp}; };
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (id !== 'q_site' || !sc || !g) return sc; const j = Q.byId(g, g.curJob); if (!C.jfOk(g, j)) return sc;
    const T = Q.THREAT[j.thr] || {}, pl = j.v && j.v.place ? j.v.place.n : 'место';
    const lines = [['n', `${pl.charAt(0).toUpperCase() + pl.slice(1)} — вот оно, перед вами. Дальше — своими ногами: смотреть, слушать, говорить с теми, кто тут есть, и не шуметь.${T.human ? ' Где-то рядом — люди, и вряд ли они рады гостям.' : ''}`]];
    return Object.assign({}, sc, {lines: (j.notes.length && j.jfOut ? [['n', j.notes[j.notes.length - 1]]] : []).concat(lines),
      choices: [{i: 990100, t: j.jfOut ? 'Вернуться на место' : 'Выйти на место', free: 1, do: g2 => { const jj = Q.byId(g2, j.id); jj.jfOut = 1; return C.jfBegin(g2, jj); }}, {t: 'Отступить пока', go: 'map'}]});
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };

/* ---------- расстановка ---------- */
const mkCiv = (S, kind, x, name, sex, ex) => { const m = C.MON[kind === 'f' ? 'civ_baba' : 'civ_muzhik'] || C.MON.civ_muzhik; if (!m) return null; const u = B.fromMonster(m, 'civ', {});
  u.c = x.c; u.r = x.r; u.ai = true; u.morale = false; u.init = R.d(20); u.name = name; u.civ = Object.assign({k: sex === 'f' ? 'baba' : 'muzhik', sex, hold: 1, wild: 1, home: null}, ex || {}); S.units.push(u); try { if (C.civDress) C.civDress(u); } catch (e) {} u.civ.k = 'jnpc'; /* одет — и больше не сельский: распорядок дня и толпа его не водят */ return u; };
const mkFoe = (S, id, x, grp) => { const m = C.beast(id); if (!m) return null; const u = B.fromMonster(m, 'civ', {}); u.c = x.c; u.r = x.r; u.ai = true; u.morale = false; u.init = R.d(20);
  u.civ = {k: 'jfoe', hold: 1, wild: 1, grp}; S.units.push(u); return u; };
const ring = (S, x, n, used) => { const out = []; for (let rad = 1; rad <= 3 && out.length < n; rad++) Object.values(S.field.cells).filter(y => B.dist(y, x) === rad && okCell(S, y) && !used.has(key(y.c, y.r))).forEach(y => { if (out.length < n) { out.push(y); used.add(key(y.c, y.r)); } }); return out; };
C.jfSetup = function (S, g, j) {
  const Wk = S.walk; Wk.jf = j.id; Wk.jfDone = 0; const v = j.v || {}, T = Q.THREAT[j.thr] || {}, hs = heroes(S); if (!hs.length) return;
  let q = hsh('jf|' + j.id + '|' + g.day); const rnd = () => { q = Math.imul(q ^ (q >>> 15), 2246822507) >>> 0; return (q % 100000) / 100000; };
  /* Ник 10.12: «задания на открытых картах — длиннее, чтобы не два-три кадра пройти… первая зацепка минимум в 30–40 клетках от начала,
     другие где угодно, а указание цели — за 50–70 от замеченных». Поле заранее дорастает в сторону от отряда:
     первое звено — в 32–40 шагах, прочие — вокруг него (5–16 шагов в любую сторону), цель — в 50–70 шагах от ближнего звена, дальше от отряда.
     Можно и наткнуться на цель случайно — она стоит на поле с самого начала. */
  let side = 'E'; try { if (BF.grow && S.field.big && K.GROW > 0) { const b = BF.bounds(S.field), mc = hs.reduce((a, h) => a + h.c, 0) / hs.length; side = mc - b.c0 < b.c1 - mc ? 'E' : 'W';
    for (let i = 0; i < K.GROW; i++) BF.grow(S, side); BF.grow(S, 'N'); BF.grow(S, 'S'); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  const cells = Object.values(S.field.cells).filter(x => x.hb == null && okCell(S, x)), used = new Set();
  const h0 = hs[0], dH = x => Math.min(...hs.map(h => B.dist(h, x))), Hc = hs.reduce((a, h) => a + h.c, 0) / hs.length, Hr = hs.reduce((a, h) => a + h.r, 0) / hs.length, fwd = x => (side === 'E' ? 1 : -1) * (x.c - Hc);
  const roomy = x => { const b = BF.bounds ? BF.bounds(S.field) : null; if (b && (x.c - b.c0 < 3 || b.c1 - x.c < 3 || x.r - b.r0 < 3 || b.r1 - x.r < 3)) return false; return B.neigh(x.c, x.r).filter(p => okCell(S, B.cell(S, p.c, p.r))).length >= 4; }; /* не в углу и не в чаще: подойти к цели должно быть можно (прогон дел 7.12) */
  const pickR = L => L.length ? L[Math.floor(rnd() * L.length)] : null;
  const nL = Math.max(1, (j.stages || []).length), LA = [];
  const p1 = pickR(cells.filter(x => dH(x) >= K.L1[0] && dH(x) <= K.L1[1] && fwd(x) > 0 && Math.abs(x.r - Hr) <= 12 && roomy(x)));
  if (p1) { LA.push(p1); for (let i = 1; i < nL; i++) { const x = pickR(cells.filter(y => B.dist(y, p1) >= 5 && B.dist(y, p1) <= 16 && dH(y) >= 24 && roomy(y) && LA.every(z => B.dist(z, y) >= 4))); if (x) LA.push(x); } }
  const dL = x => LA.length ? Math.min(...LA.map(z => B.dist(z, x))) : dH(x);
  let tgt = pickR(cells.filter(x => LA.length && dL(x) >= K.TGT[0] && dL(x) <= K.TGT[1] && fwd(x) > 0 && roomy(x)));
  if (!tgt) { const far0 = cells.filter(x => dH(x) >= 30 && roomy(x)), far = (far0.length ? far0 : cells.slice()).sort((a, b) => dH(b) - dH(a)); tgt = far[Math.floor(rnd() * Math.min(8, far.length))]; } if (!tgt) return;
  if (LA.length) Wk.jfLinkAt = LA.map(x => ({c: x.c, r: x.r}));
  const FAR = Math.max(12, dH(tgt));
  Wk.jfT = {c: tgt.c, r: tgt.r}; used.add(key(tgt.c, tgt.r));
  /* цель */
  const foes = (() => { try { return Q.foes(g, j.thr, j.diff); } catch (e) { return []; } })();
  const camp = KILL.includes(j.kind) || ['missing', 'retrieve', 'herbs', 'cure'].includes(j.kind) ? foes : j.kind === 'peace' || j.kind === 'escort' ? [] : (rnd() < 0.3 ? foes.slice(0, 2) : []);
  const spot = (k, lb, ex) => { tgt.wf = Object.assign({k: 'find', id: 'jf_' + k, jf: k, lb}, ex || {}); S.wildSpots = S.wildSpots || []; S.wildSpots.push({c: tgt.c, r: tgt.r}); };
  if (j.kind === 'missing') { const vic = v.vic || {n: 'пленник', sex: 'm'}; const u = mkCiv(S, vic.sex, tgt, vic.n, vic.sex, {jf: 'vic'}); if (u) u.jfTied = 1; }
  else if (j.kind === 'retrieve') spot('take', 'тайник');
  else if (j.kind === 'herbs') spot('herb', 'разрыв-трава');
  else if (j.kind === 'deliver' || j.kind === 'message') { const rc = v.rcp || {n: 'получатель', sex: 'm'}; mkCiv(S, rc.sex, tgt, rc.n, rc.sex, {jf: 'rcp'}); }
  else if (j.kind === 'cure') { spot('src', 'источник хвори'); const pts = cells.filter(x => dH(x) >= 2 && dH(x) <= 5 && !used.has(key(x.c, x.r)));
    for (let i = 0; i < 2 && pts.length; i++) { const x = pts.splice(Math.floor(rnd() * pts.length), 1)[0]; used.add(key(x.c, x.r)); const sx = rnd() < 0.5 ? 'f' : 'm'; mkCiv(S, sx, x, `${sx === 'f' ? 'Больная баба' : 'Больной мужик'}`, sx, {jf: 'sick', si: i}); } }
  else if (j.kind === 'peace') { const a0 = v.vic || {n: 'Глава двора', sex: 'm'}, b0 = v.rcp || {n: 'Сосед', sex: 'm'}; const pts = cells.filter(x => dH(x) >= 6 && dH(x) <= Math.max(10, Math.round(FAR * 0.7)) && !used.has(key(x.c, x.r)));
    const xa = pts.splice(Math.floor(rnd() * pts.length), 1)[0], xb = pts.filter(y => xa && B.dist(y, xa) >= 6).sort(() => rnd() - 0.5)[0];
    [[a0, xa, 0], [b0, xb, 1]].forEach(([p, x, si]) => { if (!x) return; used.add(key(x.c, x.r)); mkCiv(S, p.sex, x, `${p.n}, глава двора`, p.sex, {jf: 'head', si}); ring(S, x, 2, used).forEach((y, k) => mkCiv(S, k ? 'f' : 'm', y, k ? 'Родня, баба' : 'Родня, мужик', k ? 'f' : 'm', {jf: 'kin', si})); });
    Wk.jfPeace = {ok: [0, 0], bad: 0}; }
  else if (j.kind === 'escort') { const vic = v.vic || {n: 'путник', sex: 'f'}; const x = cells.filter(y => !used.has(key(y.c, y.r)) && dH(y) === 1)[0]; if (x) { used.add(key(x.c, x.r)); const u = mkCiv(S, vic.sex, x, vic.n, vic.sex, {jf: 'esc'}); if (u) u.civ.jfFollow = h0.id; }
    spot('dest', 'конец пути'); }
  else if (j.kind === 'investigate') { const sus = (j.suspects || []).slice(0, 3); const pts = cells.filter(x => dH(x) >= 6 && dH(x) <= Math.max(11, Math.round(FAR * 0.8)) && !used.has(key(x.c, x.r)));
    sus.forEach((p, i) => { const x = pts.splice(Math.floor(rnd() * pts.length), 1)[0]; if (x) { used.add(key(x.c, x.r)); mkCiv(S, p.sex, x, `${p.n}, ${p.role || 'подозреваемый'}`, p.sex, {jf: 'sus', si: i}); } }); }
  ring(S, tgt, camp.length, used).forEach((x, i) => mkFoe(S, camp[i], x, 'camp'));
  /* засада на подходе */
  const ambOk = (T.human || T.beast) && j.kind !== 'investigate' && j.kind !== 'peace' && (j.kind === 'escort' || rnd() < 0.55 || (j.stages || []).some(k => ['guard', 'trap', 'beast', 'ambush'].includes(k)));
  if (ambOk && foes.length) { const mid = cells.filter(x => !used.has(key(x.c, x.r)) && dH(x) >= Math.round(FAR * 0.4) && dH(x) <= Math.round(FAR * 0.65) && B.dist(x, tgt) >= 5).sort((a, b) => B.dist(a, tgt) - B.dist(b, tgt))[0];
    if (mid) { const n = Math.max(1, Math.min(3, Math.round(foes.length / 2))); const pos = ring(S, mid, n, used); Wk.jfAmb = {c: mid.c, r: mid.r, seen: 0, sprung: 0, human: !!T.human};
      pos.forEach((x, i) => { const u = mkFoe(S, foes[i % foes.length], x, 'amb'); if (u) { u.jfPos = {c: x.c, r: x.r}; u.c = null; } }); } }
  /* чужие ловушки у стана (люди) */
  if (T.human && camp.length) { Wk.jfTraps = []; cells.filter(x => !used.has(key(x.c, x.r)) && B.dist(x, tgt) >= 2 && B.dist(x, tgt) <= 4).sort(() => rnd() - 0.5).slice(0, K.TRAP_N).forEach(x => { used.add(key(x.c, x.r)); Wk.jfTraps.push({c: x.c, r: x.r, seen: 0, done: 0}); }); }
  /* Ник 10.12: «помимо квестовых врагов — иногда и случайные: бандиты, дикие звери, торговцы, жители — чтобы это было приключение».
     Встречные на поле: лихие люди и звери — замечают, как увидят, и бьют (за дело не считаются); коробейник, дровосек, травница,
     пастух — с ними можно заговорить, иной видал чужих и укажет, куда идти (field_talk.js). */
  try { const night = !!(S.field && S.field.night), tr = j.terr || (v.place && v.place.t) || 'forest', lvl = Q.lvl(g);
    const FOLK = {forest: [['Дровосек', 'm'], ['Бортник', 'm'], ['Травница', 'f'], ['Грибница', 'f'], ['Смолокур', 'm']], marsh: [['Клюквенница', 'f'], ['Рыбак', 'm'], ['Травница', 'f']],
      steppe: [['Табунщик', 'm'], ['Пастух', 'm'], ['Кочевая баба', 'f']], hills: [['Пастух', 'm'], ['Козья пастушка', 'f'], ['Рудознатец', 'm']], _: [['Пастух', 'm'], ['Косарь', 'm'], ['Жница', 'f'], ['Странник', 'm']]};
    const NM = {m: ['Фрол', 'Ерёма', 'Степан', 'Лука', 'Демид', 'Савва', 'Тихон', 'Гаврила'], f: ['Марфа', 'Устинья', 'Агаша', 'Дуня', 'Феша', 'Палашка']};
    const kinds = night ? ['band', 'beast', 'beast', 'band'] : ['band', 'beast', 'trader', 'folk', 'folk', 'beast', 'pilgrim'];
    const nW = K.WANDER[0] + Math.floor(rnd() * (K.WANDER[1] - K.WANDER[0] + 1)); Wk.jfWander = [];
    const spotOk = x => !used.has(key(x.c, x.r)) && dH(x) >= 12 && B.dist(x, tgt) >= 12 && (!LA.length || dL(x) >= 6) && roomy(x);
    for (let i = 0; i < nW; i++) { const k = kinds[Math.floor(rnd() * kinds.length)], x = pickR(cells.filter(y => spotOk(y) && Wk.jfWander.every(w => B.dist(w, y) >= 14))); if (!x) break; used.add(key(x.c, x.r));
      const grp = 'w' + i; Wk.jfWander.push({c: x.c, r: x.r, k, grp});
      if (k === 'band' || k === 'beast') { const thr = k === 'band' ? (rnd() < 0.7 ? 'bandits' : 'deserters') : (['steppe', 'marsh'].includes(tr) ? 'wolves' : rnd() < 0.6 ? 'wolves' : 'boar');
        let ids = []; try { ids = Q.foes(g, thr, 'easy') || []; } catch (e) {} ids = ids.slice(0, k === 'band' ? 2 + (lvl >= 4 ? 1 : 0) : 1 + Math.floor(rnd() * 2)); if (!ids.length) continue;
        const pos = [x].concat(ring(S, x, ids.length - 1, used)); ids.forEach((id, n) => { const p = pos[n]; if (p) { const u = mkFoe(S, id, p, grp); if (u) { u.civ.wander = k; if (k === 'band') u.civ.loot = 1; } } }); }
      else { const L = k === 'trader' ? [['Коробейник', 'm'], ['Коробейница', 'f']] : k === 'pilgrim' ? [['Странник', 'm'], ['Странница', 'f'], ['Калика перехожий', 'm']] : FOLK[tr] || FOLK._;
        const [role, sx] = L[Math.floor(rnd() * L.length)], nm = NM[sx][Math.floor(rnd() * NM[sx].length)]; const u = mkCiv(S, sx, x, `${role} ${nm}`, sx, {wander: k}); if (u) { u.civ.k = sx === 'f' ? 'baba' : 'muzhik'; u.civ.hold = 1; u.civ.wild = 1; } } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  /* свидетель у тропы */
  if (!['investigate', 'deliver', 'message', 'peace', 'escort'].includes(j.kind) && v.wit) { const x = pickR(cells.filter(y => !used.has(key(y.c, y.r)) && dH(y) >= K.L1[0] - 4 && dH(y) <= K.L1[1] && fwd(y) > 0 && roomy(y))) || cells.filter(y => !used.has(key(y.c, y.r)) && dH(y) >= 2 && dH(y) <= 4)[0]; if (x) { used.add(key(x.c, x.r)); mkCiv(S, v.wit.sex, x, `${v.wit.n}, ${WIT[j.kind] || 'местный'}`, v.wit.sex, {jf: 'wit'}); } }
  lg(S, START[j.kind] ? START[j.kind](v, T) : 'Место дела. Тихо — слишком тихо.', 'round');
};
const WIT = {hunt: 'пастух', bandits: 'возчик', missing: 'грибник', retrieve: 'бортник', haunt: 'старуха из ближней деревни', clear: 'углежог', ritual: 'бортник', herbs: 'травница'};
const START = {hunt: (v, T) => `Здесь ходит ${T.n || 'зверь'}: обглоданные кости, клочья шерсти на сучьях. Логово где-то впереди.`,
  bandits: (v, T) => `Дымок над деревьями, запах каши и дёгтя — стан где-то рядом. ${T.n ? (T.n.charAt(0).toUpperCase() + T.n.slice(1)) + ' гостей не ждут.' : ''}`,
  missing: v => `Где-то здесь ${v.vic ? v.vic.n : 'пропавший'}. ${v.vic && v.vic.sex === 'f' ? 'Жива ли' : 'Жив ли'} — неизвестно.`, retrieve: v => `${v.item ? v.item.n.charAt(0).toUpperCase() + v.item.n.slice(1) : 'Вещь'} — где-то тут, в тайнике у тех, кто её унёс.`,
  deliver: v => `${v.rcp ? v.rcp.n : 'Получатель'} должен ждать где-то здесь. Если дошёл.`, message: v => `Связной — ${v.rcp ? v.rcp.n : 'свой человек'} — ждёт тайно. Лишних глаз бы не было.`,
  haunt: () => 'Здесь холоднее, чем должно быть. Вороны молчат.', clear: (v) => `${v.place ? v.place.n.charAt(0).toUpperCase() + v.place.n.slice(1) : 'Место'} — гнилое, тёмное. Тут кто-то есть.`,
  ritual: () => 'Ветер доносит обрывки напева — низкого, нечеловеческого. Обряд уже начался.', herbs: () => 'Разрыв-трава растёт там, куда лишний раз не ходят. Говорят, её стерегут.',
  cure: () => 'Над дворами — дым от можжевельника: так гонят хворь. Где-то здесь — её начало.', peace: () => 'Два двора, две родни. Каждый уверен, что прав, и каждый держит под рукой топор.',
  escort: (v) => `${v.vic ? v.vic.n : 'Путник'} — рядом, держится поближе. Дорога впереди, и на ней шалят.`,
  investigate: () => 'Трое на подозрении — и один из них врёт. Спросить каждого, где был в ту ночь и кто подтвердит, — а потом сверить.'};
const bs0 = C.battleStart;
C.battleStart = function (g, spec) { const S = bs0.apply(this, arguments);
  try { if (S && S.walk && spec && spec.jf && !S.walk._jfDone) { S.walk._jfDone = 1; const j = Q.byId(g, spec.jf); if (j) BF.ownRng(g, Object.assign({}, spec, {seedX: 'jf'}), () => C.jfSetup(S, g, j)); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return S; };

/* ---------- ход ---------- */
const sneak = (S, h, add) => { const s = ck(h, 'dex', 'Скрытность', 0); return s.tot + (C.walkStealthMod ? C.walkStealthMod(S, h) : 0) + (add || 0); };
/* ударил по затаившимся или по стану — чарами ли, стрелой ли — вскакивают все разом: бой (Ник 9.12: «могу их массовой магией убить, пока они нейтралы») */
{ const dmJ = B.damage; B.damage = function (S, t, d, src, by) { const grp = t && t.civ && t.civ.k === 'jfoe' && t.side !== 'foe' ? t.civ.grp : null; const r = dmJ.apply(this, arguments);
  try { if (grp && S && S.walk && by && by.side === 'party' && !(S.walk._jfHot && S.walk._jfHot[grp])) { (S.walk._jfHot = S.walk._jfHot || {})[grp] = 1; hostileGrp(S, grp, by, grp === 'amb' ? 'Засада раскрыта — враги вскакивают с оружием!' : 'В стане крик — хватаются за оружие!'); } } catch (e) {}
  return r; }; }
const hostileGrp = (S, grp, h, why) => { const L = S.units.filter(u => u.civ && u.civ.k === 'jfoe' && u.civ.grp === grp && B.active(u) && u.c != null && u.side !== 'foe'); if (!L.length) return; lg(S, why, 'bad');
  const Wk = S.walk; Wk.alarm = Wk.alarm || Wk.rnd + 1; Wk.hot = 1; Wk.fight = Wk.rnd + 1; /* свой бой: без стражи и мужиков с кольями (C.walkAlarm — для сёл) */
  S.units.filter(f => f.civ && f.civ.k === 'jfoe' && B.active(f) && f.c != null && (f.civ.grp === grp || f.side === 'foe')).forEach(f => { f.side = 'foe'; f.ai = true; f.morale = true; f.civ.hostile = 1; delete f.civ.waiting; if (!S.order.includes(f.id)) S.order.push(f.id); });
  S.units.filter(f => f.side === 'party' && f.gait === 'run').forEach(f => { f.gait = 'walk'; }); };
/* глаза и уши места дела: засада, ждущая засада, стан, чужие ловушки. Раз в круг — как прежде; в свободной ходьбе
   (free_walk.js) — ещё и на каждом шаге: засаду и ловушку не проскочить между кругами; стан бросает кости, только когда
   подошли ближе, чем были (на каждом шаге — не чаще, чем прежде за круг). */
function jfSense(S, g, j, step) {
  const Wk = S.walk, hs = heroes(S), lv = Q.lvl(g);
  /* засада */
  const A = Wk.jfAmb; if (A && !A.sprung) { const h = hs.slice().sort((a, b) => B.dist(a, A) - B.dist(b, A))[0];
    if (h && B.dist(h, A) <= K.AMB_R) { A.sprung = 1; const amb = S.units.filter(u => u.civ && u.civ.grp === 'amb' && u.jfPos); amb.forEach(u => { if (!B.unitAt(S, u.jfPos.c, u.jfPos.r)) { u.c = u.jfPos.c; u.r = u.jfPos.r; } delete u.jfPos; });
      const need = 10 + Math.floor(lv / 2) + (j.diff === 'hard' ? 2 : 0), roll = sneak(S, h, A.known ? 8 : 0);
      if (roll >= need) { lg(S, `${nameOf(h)} замирает: ${A.human ? 'в кустах впереди — люди, самострелы наготове. Ждут на тропе, а вас пока не видят' : 'в зарослях впереди кто-то затаился — ждёт добычу на тропе. Вас пока не почуял'}. Можно обойти, приготовиться — или ударить первыми.`, 'buff'); amb.forEach(u => { u.civ.waiting = 1; }); }
      else { const hit = amb.slice(0, 3); lg(S, A.human ? 'Щелчок тетивы — и из кустов летят болты! Засада!' : 'Кусты взрываются рыком — засада!', 'bad');
        hit.forEach(u => { const t = hs[Math.floor(R.rand() * hs.length)]; if (!t) return; const d = Math.max(1, Math.min(R.d(6) + Math.floor(lv / 3), (t.hp || 1) - 1)); try { B.damage(S, t, d, 'засада', u); } catch (e) { t.hp = Math.max(1, (t.hp || 1) - d); } lg(S, `${nameOf(t)} ранен${t.ref && t.ref.sex === 'f' ? 'а' : ''} — ${d}.`, 'bad'); });
        hostileGrp(S, 'amb', h, 'Бой!'); } } }
  /* ждущая засада: подошёл вплотную — бой */
  /* Ник 9.12: «я их вижу, а они нейтралы» — затаившиеся тоже смотрят: подошёл вплотную — бой; в трёх шагах и не крадёшься — заметят */
  ambWake(S, hs);
  /* стан замечает */
  if (!Wk.fight) { (Wk.jfWander || []).filter(w => w.k === 'band' || w.k === 'beast').forEach(w => { if (Wk.fight) return; const U = S.units.filter(u => u.civ && u.civ.grp === w.grp && B.active(u) && u.c != null && u.side !== 'foe'); if (!U.length) return;
      for (const h of hs) { const u = U.find(z => B.dist(z, h) <= (w.k === 'beast' ? 7 : K.CAMP_EYE) && (BF.sees ? BF.sees(S, z, h) : B.dist(z, h) <= 4)); if (!u) continue;
        if (h.crouch && B.dist(u, h) > 2 && sneak(S, h) >= 11 + Math.floor(lv / 2)) continue;
        hostileGrp(S, w.grp, h, w.k === 'band' ? `${nameOf(u)} замечает вас: «Гляди-ка, гости! Кошели — сюда!» Лихие люди хватаются за оружие.` : `${nameOf(u)} поднимает голову, принюхивается — и бросается!`); break; } }); }
  if (!Wk.fight) { const campU = S.units.filter(u => u.civ && u.civ.grp === 'camp' && B.active(u) && u.c != null && u.side !== 'foe');
    /* Ник 10.12: «нежить сагрилась, когда я подошёл в упор, а не из поля видимости» — стан замечает того, кого видит:
       в пределах взгляда (CAMP_EYE, ночью и в тумане меньше — BF.sees) и по прямой, не за деревьями. Идёт в рост — бой.
       Пригнулся — тайная проверка Скрытности при каждом шаге ближе; вплотную — труднее. */
    /* Ник 11.12: «я шумлю, хожу по лесу — а им всё равно»: стан и слышит — в пределах шума шагов (шагом, бегом, звон железа) и без прямой видимости */
    const noiseOf = h => { try { return Math.max(1, (C.walkNoiseR ? C.walkNoiseR(S, h) : 3) + (C.gearNoise && h.ref ? (C.gearNoise(h.ref) || 0) : 0)); } catch (e) { return 3; } };
    const seer = h => campU.filter(u => (B.dist(u, h) <= K.CAMP_EYE && (BF.sees ? BF.sees(S, u, h) : B.dist(u, h) <= K.CAMP_SEE)) || (!h.crouch && B.dist(u, h) <= noiseOf(h) + 2)).sort((a, b) => B.dist(a, h) - B.dist(b, h))[0];
    for (const h of hs) { const u = seer(h); if (!u) { delete h._jfCampD; continue; } const d = B.dist(u, h);
      if (!h.crouch) { hostileGrp(S, 'camp', h, `${nameOf(u)} замечает ${D(nameOf(h), h.ref && h.ref.sex).a} издали — ${u.undead || /нав|упыр|мертв|умрун|костя|скелет|вурдал/i.test(u.name || '') ? 'и разворачивается навстречу' : 'крик, в стане хватаются за оружие'}!`); break; }
      if (step) { if (h._jfCampD != null && d >= h._jfCampD) continue; h._jfCampD = d; } /* на шаге — только подойдя ближе */
      if (sneak(S, h) < (d <= K.CAMP_CLOSE ? 16 : 11) + Math.floor(lv / 2)) { hostileGrp(S, 'camp', h, d <= K.CAMP_CLOSE ? `${nameOf(h)} — заметили! В стане кричат, хватаются за оружие.` : `Под ногой у ${D(nameOf(h), h.ref && h.ref.sex).g} хрустит ветка — в стане оборачиваются!`); break; } } }
  /* чужие ловушки */
  (Wk.jfTraps || []).forEach(T0 => { if (T0.done) return; hs.forEach(h => { const d = B.dist(h, T0); if (d === 1 && !T0.seen && !(T0.tried || {})[h.id]) { (T0.tried = T0.tried || {})[h.id] = 1; const c = ck(h, 'wis', 'Поиск', 11 + Math.floor(lv / 2)); if (c.ok || ['tat', 'lovchiy', 'dushegub'].includes((h.ref || {}).cls)) { T0.seen = 1; const x = B.cell(S, T0.c, T0.r); if (x) { x.wf = {k: 'find', id: 'jft', jf: 'trapF', lb: 'ловушка'}; S.wildSpots.push({c: T0.c, r: T0.r}); } lg(S, `${nameOf(h)}: «Стой! Жилка натянута — самострел». Ловушку видно.`, 'buff'); } }
      if (d === 0) { T0.done = 1; const dd = Math.max(1, Math.min(R.d(8) + Math.floor(lv / 3), (h.hp || 1) - 1)); try { B.damage(S, h, dd, 'ловушка'); } catch (e) { h.hp = Math.max(1, h.hp - dd); } lg(S, `Щелчок под ногой — ${nameOf(h)} попадает в ловушку! Рана — ${dd}. Шум слышен далеко.`, 'bad'); hostileGrp(S, 'camp', h, 'В стане услышали.'); } }); });
}
if (C.walkSenseX) C.walkSenseX.push(S => { const Wk = S.walk, g = G_(); if (!Wk || !Wk.jf || S.over || !g) return; const j = Q.byId(g, Wk.jf); if (j) jfSense(S, g, j, true); });
else C.walkSenseX = [S => { const Wk = S.walk, g = G_(); if (!Wk || !Wk.jf || S.over || !g) return; const j = Q.byId(g, Wk.jf); if (j) jfSense(S, g, j, true); }];
const wt0 = C.walkTick;
C.walkTick = function (S) { const r = wt0.apply(this, arguments);
  try { const Wk = S.walk, g = G_(); if (!Wk || !Wk.jf || S.over || !g) return r; const j = Q.byId(g, Wk.jf); if (!j) return r; const hs = heroes(S); const lv = Q.lvl(g);
    jfSense(S, g, j, false);
    /* идущие следом (спасённый, провожаемый) */
    S.units.filter(u => u.civ && u.civ.jfFollow && B.active(u) && u.c != null).forEach(u => { const h = hs.find(x => x.id === u.civ.jfFollow) || hs[0]; if (!h || B.dist(u, h) <= 1 || (u.civ.jf === 'esc' && Wk.jfT && B.dist(u, Wk.jfT) <= 1)) { u.civ.lag = 0; return; } const d0 = B.dist(u, h), m0 = S.moved; try { S.moved = Math.max(0, (u.steps || 6) - 3); B.goNear(S, u, h); } catch (e) {} finally { S.moved = m0; }
      /* застрял (река, чаща, бурелом) — догоняет сам, обходом (Ник 8.12: «я стою на точке — а что делать дальше?») */
      if (B.dist(u, h) >= d0 && B.dist(u, h) > 2) u.civ.lag = (u.civ.lag || 0) + 1; else u.civ.lag = 0;
      if (u.civ.lag >= 2) { const y = B.neigh(h.c, h.r).map(p => B.cell(S, p.c, p.r)).filter(z => z && B.passable(S, z.c, z.r) && !B.unitAt(S, z.c, z.r) && !(B.TERRAIN[z.t] || {}).block).sort((a, b) => B.dist(a, u) - B.dist(b, u))[0];
        if (y) { u.c = y.c; u.r = y.r; u.civ.lag = 0; lg(S, `${nameOf(u)} догоняет — обошёл${u.civ.sex === 'f' ? 'а' : ''} кругом, запыхавшись.`, 'round'); } } });
    if (!Wk.jfDone && j.kind === 'escort') { const e = S.units.find(u => u.civ && u.civ.jf === 'esc'); if (e && !B.active(e)) { Wk.jfDone = 'escLost'; lg(S, `${nameOf(e)} не дошёл до конца пути. Не уберегли.`, 'bad'); } else if (e && Wk.jfT && (B.dist(e, Wk.jfT) <= 2 || (hs.some(h => B.dist(h, Wk.jfT) <= 1) && B.dist(e, Wk.jfT) <= 4))) { Wk.jfDone = 'escort'; lg(S, `${nameOf(e)} на месте — цел${e.civ.sex === 'f' ? 'а' : ''} и невредим${e.civ.sex === 'f' ? 'а' : ''}. Дело сделано.`, 'round'); } }
    /* дело: всех одолели */
    if (!Wk.jfDone && KILL.includes(j.kind)) { const left = S.units.some(u => u.civ && u.civ.k === 'jfoe' && u.civ.grp === 'camp' && B.active(u) && u.c != null); const any = S.units.some(u => u.civ && u.civ.k === 'jfoe' && u.civ.grp === 'camp');
      if (any && !left) { Wk.jfDone = 'kill'; lg(S, 'Тихо. Больше тут некому вредить — можно возвращаться за платой.', 'round'); } }
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; };
/* свои ловушки: враг ступил — ранен и стоит */
/* чужая ловушка срабатывает и на ходу — на любой клетке пути, а не только там, где встал (Ник 7.12: «прошёлся по ней — и всё равно»);
   видел её и всё равно наступил — тоже срабатывает. Ловушка держит: дальше в этот ход не пройти. */
const trapHit = (S, h, T0, lv, seen) => { T0.done = 1; const dd = Math.max(1, Math.min(R.d(8) + Math.floor(lv / 3), (h.hp || 1) - 1)); try { B.damage(S, h, dd, 'ловушка'); } catch (e) { h.hp = Math.max(1, h.hp - dd); }
  const x = B.cell(S, T0.c, T0.r); if (x && x.wf) x.wf.done = 1;
  lg(S, `Щелчок под ногой — ${nameOf(h)} ${seen ? 'всё-таки наступает в замеченную' : 'попадает в'} ловушку! Рана — ${dd}. Шум слышен далеко.`, 'bad'); hostileGrp(S, 'camp', h, 'В стане услышали.'); };
const mvT = B.move;
B.move = function (S, u, c, r) { let path = null;
  try { if (S && S.walk && S.walk.jf && u && u.side === 'party' && (S.walk.jfTraps || []).some(T => !T.done)) { const RC = B.reach(S, u); let x = RC[B.key(c, r)]; if (x && x.path) path = x.path; else { path = []; let n = 0; while (x && n++ < 60) { path.unshift({c: x.c, r: x.r}); x = typeof x.prev === 'string' ? RC[x.prev] : null; } } } } catch (e) { path = null; }
  const res = mvT.apply(this, arguments);
  try { if (path && path.length) { const g = G_(), j = g ? JOB(g, S) : null, lv = j ? Q.lvl(g) : 1;
      for (const p of path.slice(1)) { const T0 = (S.walk.jfTraps || []).find(T => !T.done && T.c === p.c && T.r === p.r); if (T0) { u.c = p.c; u.r = p.r; S.moved = u.steps; trapHit(S, u, T0, lv, !!T0.seen); break; } } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return res; };
const mv0 = B.move;
B.move = function (S, u, c, r) { const res = mv0.apply(this, arguments);
  try { if (S && S.walk && S.walk.jf && u && (u.side === 'foe' || (u.civ && u.civ.k === 'jfoe'))) { const P = (S.walk.jfMine || []).find(t => !t.done && t.c === u.c && t.r === u.r);
      if (P) { P.done = 1; const d = R.d(6) + 2 + (P.tier || 0) * 2; try { B.damage(S, u, d, 'ловушка'); } catch (e) { u.hp -= d; } u.conds = Object.assign(u.conds || {}, {stuck: 2}); u.steps = 0; lg(S, `${nameOf(u)} наступает в вашу ловушку! Рана — ${d}, и ни шагу дальше.`, 'buff'); } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return res; };

/* затаившаяся засада: подошёл вплотную — бой; в трёх шагах и не крадёшься — заметят. Звери (Ник 10.12: «волки — декор? не напали») чуют:
   им хватает четырёх шагов, а пригнувшегося — двух. Проверка — и на шаге, и когда отряд сменил поступь или стоит */
const ambWake = (S, hs) => { if (S.walk.fight) return; const A = S.walk.jfAmb || {};
  S.units.filter(u => u.civ && u.civ.grp === 'amb' && u.civ.waiting && B.active(u) && u.c != null && u.side !== 'foe').some(u => { const far = A.human ? 3 : 4, near = A.human ? 1 : 2;
    const h = hs.find(x => B.dist(x, u) <= near) || hs.find(x => B.dist(x, u) <= far && !x.crouch); if (!h) return false;
    hostileGrp(S, 'amb', h, A.human ? `${nameOf(u)} вскакивает — заметили!` : `${nameOf(u)} вскидывает морду, втягивает ветер — и рыча бросается!`); return true; }); };
if (C.walkDo && !C.walkDo._amb) { const wd0 = C.walkDo; C.walkDo = function (S) { const r = wd0.apply(this, arguments); try { if (S && S.walk && S.walk.jf && !S.walk.fight && !S.over) ambWake(S, heroes(S)); } catch (e) {} return r; }; C.walkDo._amb = 1; }
/* на большом поле дела дальние полосы не срезаем раньше времени: цель и звенья — за сотню шагов */
if (BF.trim && !BF.trim._jf) { const tr0 = BF.trim; BF.trim = function (S) { if (!(S && S.walk && S.walk.jf)) return tr0.apply(this, arguments); const m0 = BF.GROW.maxCells; BF.GROW.maxCells = Math.max(m0, K.MAXC || 9000); try { return tr0.apply(this, arguments); } finally { BF.GROW.maxCells = m0; } }; BF.trim._jf = 1; }
/* ---------- кнопки ---------- */
const adj = (S, u, f) => S.units.filter(t => t !== u && t.c != null && B.dist(t, u) <= 1 && f(t));
C.walkActsX.push((S, u, out, g) => { const Wk = S.walk; if (!Wk || !Wk.jf || u.lying) return; g = g || G_(); const j = g && Q.byId(g, Wk.jf); if (!j) return;
  const used = S.acted ? 'Основное действие уже потрачено.' : '', add = (v, label, title, extra) => out.push(Object.assign({v, label, title, grp: 'Дело'}, extra || {}));
  /* Ник 10.12: «Никанора сковал — и не могу развязать, зависло»: развязать пленника можно и посреди схватки (основное действие) */
  adj(S, u, t => t.civ && t.civ.jf === 'vic' && t.jfTied && B.active(t)).slice(0, 1).forEach(t => add('jfFree', 'Развязать ' + D(nameOf(t), t.civ.sex).a + ' и увести', Wk.fight ? 'Под шум драки — режь верёвки.' : 'Тихо — пока стан не видит.', {t: t.id, dis: used}));
  if (!Wk.fight) {
    adj(S, u, t => t.civ && t.civ.jf === 'wit' && B.active(t)).slice(0, 1).forEach(t => { if (t.civ.told) return; const n = D(nameOf(t), t.civ.sex);
      add('jfAsk', 'Расспросить ' + n.a, 'Убеждение: где то, за чем пришли, и что там ждёт.', {t: t.id, dis: used});
      add('jfPay', `Заплатить ${n.d} за правду — ${R.priceText(10 * Q.lvl(g))}`, 'Серебро развязывает язык надёжнее уговоров.', {t: t.id, dis: (g.purse || 0) < 10 * Q.lvl(g) ? 'не хватает серебра' : used});
      add('jfPress', 'Надавить на ' + n.a, 'Запугивание: скажет — или сбежит.', {t: t.id, dis: used}); });
    adj(S, u, t => t.civ && t.civ.jf === 'rcp' && B.active(t)).slice(0, 1).forEach(t => { if (Wk.jfDone) return; add('jfGive', j.kind === 'message' ? `Передать весть ${D(nameOf(t), t.civ.sex).d}` : `Отдать ${D(nameOf(t), t.civ.sex).d}: ${(j.v.item && j.v.item.a) || 'груз'}`, 'Ради этого и шли.', {t: t.id}); });
    adj(S, u, t => t.civ && t.civ.jf === 'sick' && B.active(t) && !t.civ.helped).slice(0, 1).forEach(t => add('jfSick', 'Осмотреть ' + (t.civ.sex === 'f' ? 'больную' : 'больного'), 'Медицина: облегчить жар — и понять, откуда хворь.', {t: t.id, dis: used}));
    if (Wk.jfPeace) adj(S, u, t => t.civ && t.civ.jf === 'head' && B.active(t)).slice(0, 1).forEach(t => { if (Wk.jfDone || Wk.jfPeace.ok[t.civ.si]) return; const n = D(nameOf(t), t.civ.sex);
      add('jfPeace', 'Уговорить ' + n.a + ' мириться', 'Дипломатия: выслушать, рассудить, найти, что каждому уступить.', {t: t.id, dis: used}); add('jfPeaceF', 'Пригрозить ' + n.d, 'Запугивание: быстрее — но злоба останется.', {t: t.id, dis: used}); });
    adj(S, u, t => t.civ && t.civ.jf === 'sus' && B.active(t)).slice(0, 1).forEach(t => { if (Wk.jfDone) return; const n = D(nameOf(t), t.civ.sex); if (!(t.civ.asked || {})[u.id]) add('jfSus', 'Спросить ' + n.a + ', где был' + (t.civ.sex === 'f' ? 'а' : '') + ' в ту ночь', 'Кто подтвердит — и не врёт ли. Проницательность подскажет, как держится.', {t: t.id, dis: used}); add('jfAccuse', 'Обвинить ' + n.a, 'Ошибёшься — виноватый уйдёт, а слава подмокнет.', {t: t.id}); });
  }
  const near = B.neigh(u.c, u.r).concat([{c: u.c, r: u.r}]).map(p => B.cell(S, p.c, p.r)).filter(x => x && x.wf && x.wf.jf && !x.wf.done);
  near.forEach(x => { const p = key(x.c, x.r); /* у ловушки и тайника рядом — обе кнопки (Ник 7.12) */ if (x.wf.jf === 'take') add('jfTake', `Забрать из тайника: ${(j.v.item && j.v.item.a) || 'вещь'}`, 'Тихо — если стан не видит.', {p, dis: used}); if (x.wf.jf === 'herb') add('jfHerb', 'Сорвать разрыв-траву', 'Знахарство: сорвать так, чтобы сила не ушла.', {p, dis: used}); if (x.wf.jf === 'src') add('jfSrc', 'Очистить источник хвори', 'Знахарство или вера: вычистить, отчитать, засыпать солью и полынью.', {p, dis: used}); if (x.wf.jf === 'trapF') add('jfDisarm', 'Снять чужую ловушку', 'Ловкость рук: самострел — в мешок.', {p, dis: used}); });
  if (!Wk.fight) { const ref = u.ref || {}, can = ['lovchiy', 'tat', 'dushegub'].includes(ref.cls) || (C.profTier && (C.profTier(ref, 'lovushki') || C.profTier(ref, 'vyzhiv'))) || (ref.inv || []).some(id => /^verevka|kapkan|silok/.test(id));
    if (can && !(Wk.jfMine || []).some(t => t.c === u.c && t.r === u.r)) add('jfTrap', 'Поставить ловушку здесь', 'Петля, колья, натянутая верёвка: враг, что ступит сюда, ранен и застрянет.', {dis: used}); }
  if (Wk.jfDone) add('jfEnd', 'Дело сделано — закончить', 'За платой — как обычно.', {}); });

const hint = (S, x, label, good) => { S.walk.hints = (S.walk.hints || []).filter(h => h.label !== label).concat([{c: x.c, r: x.r, rad: good ? 3 : 4, col: good ? '#ffd36a' : '#d8b070', label}]); };
const offset = (S, x, n) => { const L = Object.values(S.field.cells).filter(y => B.dist(y, x) >= n && B.dist(y, x) <= n + 2); return L[Math.floor(R.rand() * L.length)] || x; };
const tell = (S, u, t, g, j, mode) => { const Wk = S.walk, T0 = Wk.jfT, lie = j.twist === 'liar' && !t.civ.caught, A = Wk.jfAmb;
  if (mode === 'bad') { hint(S, offset(S, T0, 6), 'где-то там', false); lg(S, `${nameOf(t)} машет рукой куда-то в сторону: «Там, кажись… или нет». Толку мало: куда-то туда, а куда — не понять.`, ''); return; }
  if (lie) { hint(S, offset(S, T0, 7), 'где-то там', false); lg(S, `${nameOf(t)} охотно показывает: «Вон туда, за ручей!» — и отводит глаза.`, ''); return; }
  hint(S, T0, 'цель', true); let s = `${nameOf(t)} показывает: «Вон там, ${['за ольшаником', 'у трёх сосен', 'за оврагом', 'у старой гари'][hsh(j.id) % 4]}». Круг на миникарте.`;
  if (A && !A.sprung) { A.known = 1; hint(S, A, 'засада', false); s += ` И тише: «${A.human ? 'На тропе сидят — с самострелами' : 'В зарослях у тропы — зверь караулит'}. Обойдите». Ещё круг.`; }
  lg(S, s, 'buff'); t.civ.told = 1; };
C.walkDoX.jfAsk = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; S.acted = true; const c = ck(u, 'cha', 'Убеждение', dc(g, j));
  if (j.twist === 'liar' && !t.civ.caught) { const p = ck(u, 'wis', 'Проницательность', dc(g, j, 1)); if (p.ok) { t.civ.caught = 1; lg(S, `${nameOf(u)} ловит взгляд ${D(nameOf(t), t.civ.sex).g}: врёт. Под нажимом тот сдаётся и говорит как есть.`, 'buff'); } }
  tell(S, u, t, g, j, c.ok ? 'ok' : 'bad'); if (!c.ok) t.civ.told = 0; return ''; };
C.walkDoX.jfPay = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; const p = 10 * Q.lvl(g); if ((g.purse || 0) < p) return 'Не хватает серебра.'; g.purse -= p; S.acted = true; t.civ.caught = 1; tell(S, u, t, g, j, 'ok'); return ''; };
C.walkDoX.jfPress = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; S.acted = true; const c = ck(u, 'cha', 'Запугивание', dc(g, j));
  if (c.ok) { t.civ.caught = 1; tell(S, u, t, g, j, 'ok'); } else { lg(S, `${nameOf(t)} пятится — и бегом прочь, только пятки сверкают. Спросить больше некого.`, 'bad'); t.gone = true; t.c = null; } return ''; };
C.walkDoX.jfFree = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; S.acted = true; t.jfTied = 0; S.walk.jfDone = 'rescue'; t.civ.jfFollow = u.id; if (t.conds) ['held', 'sleep', 'charm', 'fear'].forEach(k => delete t.conds[k]); if (t.side === 'foe') { t.side = 'civ'; if (t.civ) t.civ.hostile = 0; }
  lg(S, `${nameOf(u)} режет верёвки. ${nameOf(t)} — ${t.civ.sex === 'f' ? 'живая' : 'живой'}, только ${t.civ.sex === 'f' ? 'бледная' : 'бледный'} и трясётся: «Вы… за мной?» Теперь — увести ${t.civ.sex === 'f' ? 'её' : 'его'} домой.`, 'buff'); return ''; };
C.walkDoX.jfGive = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; S.walk.jfDone = 'deliver'; t.civ.told = 1;
  lg(S, j.kind === 'message' ? `${nameOf(t)} слушает, не перебивая, кивает: «Понял. Передам, кому надо. А вас тут не было».` : `${nameOf(t)} принимает ${(j.v.item && j.v.item.a) || 'груз'}, развязывает, проверяет — и выдыхает: «Дошло. Цело. Спасибо вам».`, 'buff'); return ''; };
/* Ник 10.12: «если хотел сделать детектив — не получилось: не понимаю, что я спросил и о чём они говорят».
   Теперь допрос — вопрос и ответ словами: где был в ту ночь и кто подтвердит. Двое невиновных были вместе и друг за друга ручаются;
   виноватый ссылается на одного из них — а тот его не видел. Проницательность добавляет, как человек держится. Обойди всех троих — и сложится. */
const ACT = ['лучину щепали', 'шерсть пряли', 'сеть латали', 'брагу пили', 'лапти плели', 'репу перебирали'];
const susOf = (S, j, i) => { const p = (j.suspects || [])[i] || {}; const u = S.units.find(x => x.civ && x.civ.jf === 'sus' && x.civ.si === i); return {n: String(p.n || (u && u.name) || '').split(' ')[0], sex: p.sex || (u && u.civ.sex) || 'm', role: p.role || ''}; };
const susPlot = j => { const c = j.culprit | 0, inn = [0, 1, 2].filter(i => i !== c), lie = inn[hsh(j.id + 'lie') % 2], act = ACT[hsh(j.id + 'act') % ACT.length]; return {c, inn, lie, act}; };
C.walkDoX.jfSus = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; S.acted = true; (t.civ.asked = t.civ.asked || {})[u.id] = 1;
  const c = ck(u, 'wis', 'Проницательность', dc(g, j)), i = t.civ.si, P = susPlot(j), me = susOf(S, j, i), v = j.v || {}, vg = (v.vic && v.vic.g) || 'хозяина';
  const fem = me.sex === 'f', hf = (u.ref || {}).sex === 'f';
  const hd = (C.caseHead && C.caseHead(g, j)) || '', theft = /кон[яь]|казн|увели|унесли/.test(hd) || (!/овин|сгорел|горел|пожар/.test(hd) && (j.hook | 0) % 2 === 1);
  const q = theft ? `Где ты был${fem ? 'а' : ''}, когда у ${vg} увели коня и унесли общинную казну?` : `Где ты был${fem ? 'а' : ''} в ту ночь, когда горел овин у ${vg}?`;
  const lines = ['— ' + q]; let note = '';
  if (i === P.c) { const o = susOf(S, j, P.lie), od = D(o.n, o.sex);
    lines.push(`«У ${od.g} я был${fem ? 'а' : ''}, весь вечер — ${ACT[(ACT.indexOf(P.act) + 3) % ACT.length]}. Спроси ${od.a}, ${o.sex === 'f' ? 'она' : 'он'} скажет».`);
    const askedL = S.units.some(x => x.civ && x.civ.jf === 'sus' && x.civ.si === P.lie && x.civ.asked && Object.keys(x.civ.asked).length && x !== t);
    if (askedL) lines.push(`А ${o.n} говорил${o.sex === 'f' ? 'а' : ''}, что всю ночь был${o.sex === 'f' ? 'а' : ''} с ${D(susOf(S, j, P.inn.find(x => x !== P.lie)).n, susOf(S, j, P.inn.find(x => x !== P.lie)).sex).i} — и ${D(me.n, me.sex).g} там не видел${o.sex === 'f' ? 'а' : ''}.`);
    note = c.ok ? `${me.n} отвечает слишком быстро, будто заучил${fem ? 'а' : ''}, и всё поглядывает на ${od.a}.` : ''; }
  else { const other = P.inn.find(x => x !== i), o = susOf(S, j, other), od = D(o.n, o.sex);
    lines.push(`«${/^[ЗзСсШшЖжВв][бвгджзклмнпрстфхцчшщ]/.test(od.i) ? 'Со' : 'С'} ${od.i} мы были, до самых петухов — ${P.act}. ${o.n} подтвердит».`);
    const askedC = S.units.some(x => x.civ && x.civ.jf === 'sus' && x.civ.si === P.c && x.civ.asked && Object.keys(x.civ.asked).length);
    if (i === P.lie && askedC) { const cc = susOf(S, j, P.c), cd = D(cc.n, cc.sex); lines.push(`— А ${cc.n}? ${cc.sex === 'f' ? 'Она' : 'Он'} говорит, что был${cc.sex === 'f' ? 'а' : ''} у тебя.`, `«${cc.n}? Ко мне? Не было ${cc.sex === 'f' ? 'её' : 'его'} у меня той ночью. С чего ${cc.sex === 'f' ? 'она' : 'он'} так говорит?»`); }
    note = c.ok ? `${me.n} говорит прямо, не путается и на других не валит. Похоже, правда.` : ''; }
  if (!c.ok) note = `${me.n} отвечает ровно — по лицу не прочесть, правда или нет.`;
  if (note) lines.push(note);
  lg(S, `${nameOf(u)} расспрашивает ${D(nameOf(t), me.sex).a}: ${lines.slice(1).join(' ')}`, c.ok ? 'buff' : '');
  try { if (C.caseKnow) lines.slice(1).filter(x => /^«|^А .* говорил|Не было/.test(x)).forEach(x => C.caseKnow(g, j, `${me.n}: ${x}`)); } catch (e) {}
  S.walk.talkPop = {name: nameOf(t), face: t.portrait || (t.civ && t.civ.face) || '', lines}; return ''; };
C.walkDoX.jfAccuse = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; S.walk.jfAcc = t.civ.si; const guilty = t.civ.si === j.culprit;
  if (guilty) { S.walk.jfDone = 'accuse'; lg(S, `«Ты», — говорит ${nameOf(u)}. ${nameOf(t)} бледнеет — и вдруг сникает: «Я… Не хотел я…» Люди вокруг молчат: все услышали.`, 'buff'); }
  else { S.walk.jfDone = 'wrong'; lg(S, `${nameOf(t)} вспыхивает: «Я?! Да вы что!» Люди качают головами. А настоящий виноватый тем временем тихо уходит со двора.`, 'bad'); } return ''; };
C.walkDoX.jfTake = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); const x = at(S, a.p); if (!x || !j) return ''; S.acted = true; x.wf.done = 1; S.walk.jfDone = 'take'; lg(S, `${nameOf(u)} разгребает тайник — вот ${(j.v.item && j.v.item.n) || 'она'}. Теперь — уйти.`, 'buff'); return ''; };
C.walkDoX.jfHerb = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); const x = at(S, a.p); if (!x || !j) return ''; S.acted = true; x.wf.done = 1; const c = ck(u, 'wis', 'Знахарство', dc(g, j)); S.walk.jfDone = c.ok ? 'herb' : 'herbHalf';
  lg(S, c.ok ? `${nameOf(u)} срывает разрыв-траву с корнем, бережно, как учили, — сила при ней.` : `${nameOf(u)} срывает траву — неловко, стебель лопается. Что-то от силы ушло, но взяли.`, c.ok ? 'buff' : ''); return ''; };
C.walkDoX.jfDisarm = (S, u, a, t, g) => { const x = at(S, a.p); if (!x) return ''; S.acted = true; x.wf.done = 1; const T0 = (S.walk.jfTraps || []).find(q => q.c === x.c && q.r === x.r); if (T0) T0.done = 1; const c = ck(u, 'dex', 'Ловкость рук', 11);
  if (c.ok) { lg(S, `${nameOf(u)} снимает самострел — пригодится.`, 'buff'); (S.walk.jfMine = S.walk.jfMine || []); S.walk.jfKit = (S.walk.jfKit || 0) + 1; } else lg(S, `Щёлк — болт уходит в землю. Ловушки больше нет, но шум был.`, ''); return ''; };
C.walkDoX.jfTrap = (S, u) => { S.acted = true; const tier = C.profTier ? Math.max(C.profTier(u.ref || {}, 'lovushki'), C.profTier(u.ref || {}, 'vyzhiv')) : 0; (S.walk.jfMine = S.walk.jfMine || []).push({c: u.c, r: u.r, tier, done: 0}); S.walk.min += 10;
  const x = B.cell(S, u.c, u.r); if (x && !x.wf) { x.wf = {k: 'track', id: 'jfm', lb: 'ваша ловушка'}; S.wildSpots.push({c: u.c, r: u.r}); } lg(S, `${nameOf(u)} ставит ловушку: петля, колышки, присыпано листвой. Кто сюда ступит — пожалеет.`, 'buff'); return ''; };
C.walkDoX.jfSick = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); if (!t || !j) return ''; S.acted = true; t.civ.helped = 1; const c = ck(u, 'wis', 'Медицина', dc(g, j, -1));
  if (c.ok) { hint(S, S.walk.jfT, 'источник', true); lg(S, `${nameOf(u)} отпаивает ${t.civ.sex === 'f' ? 'больную' : 'больного'} отваром — жар спадает. «Пили мы из ключа, что ${['за оврагом', 'у старой мельницы', 'под ивами'][hsh(j.id) % 3]}… после того и слегли». ${nameOf(u)} запоминает: искать там.`, 'buff'); }
  else lg(S, `${nameOf(u)} щупает лоб, качает головой: жар не спадает, и толком ${t.civ.sex === 'f' ? 'она' : 'он'} ничего не говорит.`, ''); return ''; };
C.walkDoX.jfSrc = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); const x = at(S, a.p); if (!x || !j) return ''; S.acted = true; const ref = u.ref || {}; const st = ['zhrets', 'volhv'].includes(ref.cls) ? 'wis' : 'wis'; const c = ck(u, st, ['zhrets', 'volhv'].includes(ref.cls) ? 'Религия' : 'Знахарство', dc(g, j));
  if (c.ok) { x.wf.done = 1; S.walk.jfDone = 'cure'; lg(S, `${nameOf(u)} вычищает ключ: гнилое — вон, соль и полынь — в воду, слово — над водой. Вода светлеет на глазах. Хворь уйдёт.`, 'buff'); }
  else lg(S, `${nameOf(u)} бьётся над ключом — вода всё такая же мутная. Попробовать ещё.`, ''); return ''; };
C.walkDoX.jfPeace = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); const P = S.walk.jfPeace; if (!t || !j || !P) return ''; S.acted = true; const c = ck(u, 'cha', 'Дипломатия', dc(g, j));
  if (c.ok) { P.ok[t.civ.si] = 1; lg(S, `${nameOf(t)} долго молчит, потом машет рукой: «Ладно. Коли и он уступит — и я уступлю».`, 'buff'); } else { P.bad++; lg(S, `${nameOf(t)} краснеет: «Мне — мириться?! Пусть сперва он…» Злоба только крепче.`, 'bad'); }
  return peaceCheck(S); };
C.walkDoX.jfPeaceF = (S, u, a, t, g) => { g = g || G_(); const j = JOB(g, S); const P = S.walk.jfPeace; if (!t || !j || !P) return ''; S.acted = true; const c = ck(u, 'cha', 'Запугивание', dc(g, j, 1));
  if (c.ok) { P.ok[t.civ.si] = 2; lg(S, `${nameOf(t)} бледнеет и бурчит: «Ну… будь по-вашему». Уступил — но запомнил.`, ''); } else { P.bad++; lg(S, `${nameOf(t)} хватается за топор: «Ты кто такой, чтоб мне грозить?!» Родня за спиной ворчит.`, 'bad'); }
  return peaceCheck(S); };
const peaceCheck = S => { const P = S.walk.jfPeace; if (P.ok[0] && P.ok[1]) { S.walk.jfDone = P.ok.includes(2) ? 'peaceHalf' : 'peace'; lg(S, 'Оба двора сходятся у межи. Пожимают руки — нехотя, но при людях. Мир.', 'round'); }
  else if (P.bad >= 3) { S.walk.jfDone = 'peaceFail'; lg(S, 'Хватит слов: родня с обоих дворов сходится стенка на стенку. Кулаки, колья, крик. Мира не вышло.', 'bad'); } return ''; };
C.walkDoX.jfEnd = (S) => { S.walk.end = {k: 'back'}; S.over = 'walk'; return ''; };

/* ---------- конец: дело сделано — плата; нет — ждёт ---------- */
const wf0 = C.walkFinish;
C.walkFinish = function (g, S) { const Wk = S && S.walk; const id = Wk && Wk.jf; const done = Wk && Wk.jfDone; const ek = Wk && Wk.end && Wk.end.k; const r = wf0.apply(this, arguments);
  try { if (!id) return r; if (ek === 'wait' && r && r.battle) return r; if (ek === 'pause' && !done) return r; /* отошли поговорить — поле ждёт, а не «ушли, не доделав» (Ник 7.12: «заговорить с Гедасом — и выкинуло в начало») */ const j = Q.byId(g, id); if (!j || j.status !== 'open') return r; g.curJob = j.id;
    if (!done) { j.notes.push('Ушли с места, не доделав. Дело ждёт — и те, кто там, теперь насторожены.'); return {map: 1}; }
    return C.jfFinish(g, j, done); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; };
/* слова развязки — и для окна «Дело сделано» на поле (ui.js) */
const jfTxt = j => {
    const T = Q.THREAT[j.thr] || {}, v = j.v || {};
    const TXT = {kill: `${(T.n || 'Враг').charAt(0).toUpperCase() + (T.n || 'враг').slice(1)} — всё. Больше тут некому вредить.`, rescue: `${v.vic ? v.vic.n : 'Пропавший'} — живы и при вас. Дома будут слёзы и пироги.`,
      deliver: 'Дошло, отдано из рук в руки.', take: `${v.item ? v.item.n.charAt(0).toUpperCase() + v.item.n.slice(1) : 'Вещь'} — при вас. Те, кто её унёс, остались ни с чем.`, herb: 'Разрыв-трава — с корнем, при силе.', herbHalf: 'Разрыв-трава — взяли, хоть и неловко.',
      accuse: 'Виноватый найден и сознался при людях.', cure: 'Источник хвори вычищен. Жар спадёт, люди встанут.', peace: 'Два двора помирились — при людях, по-честному.', peaceHalf: 'Помирились — под угрозой. Надолго ли — неизвестно.',
      peaceFail: 'Мира не вышло: дворы сошлись стенка на стенку. За такое и платить не за что.', escort: `${v.vic ? v.vic.n : 'Путник'} — дошли. Цел${v.vic && v.vic.sex === 'f' ? 'а' : ''}.`, escLost: `${v.vic ? v.vic.n : 'Путник'} — не уберегли.`, wrong: 'Обвинили не того. Настоящий виноватый ушёл, а люди ещё долго будут об этом шептаться.'};
    return TXT; };
C.jfDoneInfo = (g, j, done) => { const v = j.v || {}; let pay = 0; try { pay = j.pay || 0; } catch (e) {} return {title: Q.title(j), text: jfTxt(j)[done] || 'Дело сделано.', who: v.giver ? v.giver.n : null, whoD: v.giver ? v.giver.d : null, pay, bad: ['wrong', 'peaceFail', 'escLost'].includes(done)}; };
/* развязка дела на месте: плата, опыт, слава (и с поля, и из сцены места — walk_resume.js) */
C.jfFinish = function (g, j, done) { {
    const TXT = jfTxt(j);
    const mul = done === 'wrong' ? 0.4 : done === 'herbHalf' || done === 'peaceHalf' ? 0.8 : done === 'peaceFail' || done === 'escLost' ? 0.2 : 1;
    if (['wrong', 'peaceFail', 'escLost'].includes(done)) g.fame = (g.fame || 0) - 1;
    Q.finish(g, j, TXT[done] || 'Дело сделано.', mul, ['wrong', 'peaceFail', 'escLost'].includes(done) ? {} : {fame: 1});
    delete j.jfDone; return {scene: 'q_done'}; } };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* dg_mapmode.js */
/* Колдовство — подземелья по карте (Ник 7.12: «в пещерах наверно протестить вообще режим без текстовых выборов, а именно
   в режиме путешествия по карте»). Настройка «Подземелья: по карте / кнопками» (меню; по умолчанию — по карте).
   По карте: в окне каморы, где никого нет, — одна кнопка «Осмотреться: пройти по каморе» (dg_walk.js): всё остальное —
   простучать стену, дверь, ход, сундук, ловушка, заночевать, выбраться — руками на поле. Камора с врагами, сюжетный выбор
   (d.pending) — как было. Вне браузера (проверки) — по-старому. Без DOM. */
(function (G) {
'use strict';
const C = G.C;
if (!C || !C.dgWalkBegin) return;
C.dgMapOn = () => { try { if (typeof localStorage === 'undefined' || !localStorage) return !!C.DGMAP_TEST; return localStorage.getItem('kldv-dgmap') !== 'off'; } catch (e) { return false; } };
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (id !== 'dungeon' || !sc || !g || !g.dungeon || g.twalk || !C.dgMapOn() || !Array.isArray(sc.choices)) return sc; const d = g.dungeon;
    if (d.pending || d.fight) return sc; const walk = sc.choices.find(c => c && c.i === 9800); if (!walk || walk.dis) return sc;
    const keep = sc.choices.filter(c => c && c.i !== 9800 && /^(Выбраться наружу|Выйти наружу|Покинуть подземелье)/.test(String(c.label || c.t || '')));
    /* Ник 8.12: «верни классический режим перемещения по тем кускам, где ты уже был: при входе всегда можно осмотреться
       или перейти в уже открытые каморы; остальные кнопки можно не выводить» — ходы в знакомые каморы и короткий отдых */
    const go = sc.choices.filter(c => c && c.dgTo != null && d.seen && d.seen[c.dgTo]);
    const rest = sc.choices.filter(c => c && c.dgRest);
    return Object.assign({}, sc, {choices: [Object.assign({}, walk, {t: 'Пройти по каморе', label: 'Пройти по каморе'})].concat(go, rest, keep)});
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* doll_wear.js */
/* Колдовство — что надето на кукле (Ник 7.12, листы 116–122): «зачем нужен голый герой — помыться в реке, ограбили и сняли
   доспех, сняли проклятый доспех».
   • Без доспеха — видно, что под ним: наряд из ячейки «Наряд» (рубаха крашеная, вышитая, кафтан, сарафан, летник, шуба…)
     или плащ-телом (вотола, корзно, облачение). Ничего нет — нижнее: у мужчин рубаха-порты, у женщин сорочка, по телосложению
     героя (C.buildOf): жилистый, статный, дородный, крепкий; худая … фигуристая.
   • Купание (h.bare — «Искупаться» у воды на прогулке, wild_walk) — нижнее поверх всего, пока не оденется.
   • Тела, которых нет в атласе (старый браузер, проверки), — прежние (m_shirt / f_dress). Без DOM. */
(function (G) {
'use strict';
const B = G.B, C = G.C, R = G.R;
if (!B || !B.lookFor || !C) return;
const DRESS = {m: {nar_m1: 'm_shirt', rubaha_prostaya: 'm_shirt', nar_m2: 'm_nar2', nar_m3: 'm_nar3', rubaha_vyshitaya: 'm_nar3', nar_m4: 'm_nar4', nar_m5: 'm_nar5', kaftan_shelkovyy: 'm_kaftan_silk', svita_sherstyanaya: 'm_svita', shuba_sobolya: 'm_nar5'},
  f: {nar_f1: 'f_dress', plate_rubaha_s_ponevoy: 'f_poneva', nar_f2: 'f_nar2', nar_f3: 'f_nar3', nar_f4: 'f_nar4', nar_f5: 'f_nar5', shuba_sobolya: 'f_shuba'}};
const CLOAK = {m: {mantiya_grubaya_votola: 'm_votola', korzno_knyazheskoe: 'm_korzno', mantiya_rasshitaya_oblachenie: 'm_oblachenie'}, f: {mantiya_grubaya_votola: 'f_votola'}};
const M_B = ['zhil', 'statny', 'dorodny', 'krepky'], F_B = ['hudaya', 'stroynaya', 'izyash', 'podzhar', 'krepkaya', 'ladnaya', 'polnogr', 'statnaya', 'pyshnaya', 'figur'];
const has = base => { try { const A = (typeof window !== 'undefined' && window.ATLAS) || null; if (!A || !A.heroes) return C.DOLL_TEST !== false; return !!A.heroes[base + '_stand']; } catch (e) { return false; } };
const baseId = id => { try { return R && R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
const GENERIC = /^(m_shirt|f_dress)$/;
C.dollUnder = function (h) { const f = h && h.sex === 'f'; let b = null; try { b = C.buildOf ? C.buildOf((C._walkG && C._walkG()) || null, h) : null; } catch (e) { try { b = C.buildOf({}, h); } catch (e2) {} }
  const L = f ? F_B : M_B; if (!L.includes(b)) b = L[0]; return (f ? 'f_under_' : 'm_under_') + b; };
const lf0 = B.lookFor;
B.lookFor = function (h, D) { const L = lf0.apply(this, arguments);
  try { if (!L || !h || h.kind === 'merc' && !h.eq) return L; const f = h.sex === 'f' ? 'f' : 'm', body = D && D.body;
    if (h.bare) { const u = C.dollUnder(h); if (has(u)) return Object.assign({}, L, {base: u, cloak: null, helm: null}); return L; }
    if (body) return L; const eq = h.eq || {};
    const dr = eq.dress && DRESS[f][baseId(eq.dress)]; if (dr && has(dr)) return Object.assign({}, L, {base: dr, tint: null});
    const ck = eq.cloak && CLOAK[f][baseId(eq.cloak)]; if (ck && has(ck)) return Object.assign({}, L, {base: ck, cloak: null, tint: null});
    if (!eq.dress) { /* ни доспеха, ни наряда — нижнее, у любого ремесла (Ник 7.12: «не показывает наши модели без одежды») */ const u = C.dollUnder(h); if (has(u)) return Object.assign({}, L, {base: u, tint: null}); }
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return L; };
/* купание у воды на прогулке (Ник 7.12: «действие помыться в реке в свободном режиме») */
C.walkActsX = C.walkActsX || []; C.walkDoX = C.walkDoX || {};
const waterNear = (S, u) => B.neigh(u.c, u.r).concat([{c: u.c, r: u.r}]).some(p => { const x = B.cell(S, p.c, p.r); return x && (x.t === 'water' || x.t === 'ford' || x.t === 'shallow' || x.t === 'pool' || x.t === 'lake' || x.river); });
C.walkActsX.push((S, u, out, g0) => { const Wk = S.walk; if (!Wk || Wk.fight || u.lying || !u.ref || u.ref.kind === 'merc') return;
  if (u.ref.bare) { out.push({v: 'dwDress', label: 'Одеться', title: 'Обратно в своё — с доспехом и оружием.', grp: 'Округа'}); return; }
  if (!Wk.dg && waterNear(S, u)) { const g = g0 || (C._walkG && C._walkG()) || C.__g, warm = !g || !C.kvWarm || C.kvWarm(g); out.push({v: 'dwBathe', label: 'Искупаться', title: 'Смыть дорожную грязь. Доспех и оружие — на берегу: напасть сейчас — худшее время.', grp: 'Округа', dis: S.acted ? 'Основное действие уже потрачено.' : !warm ? 'Вода подо льдом или ледяная — не зимой же.' : ''}); } });
const BARE = {weapon: null, wm: null, wr: null, off: null, shield: null, helm: null, cloak: null};
C.walkDoX.dwBathe = (S, u) => { const h = u.ref; S.acted = true; h.bare = 1; u.look0 = u.look; u.look = Object.assign({}, u.look || {}, BARE, {base: C.dollUnder(h), tint: null}); S.walk.min += 20;
  try { if (C.grimeWash) C.grimeWash(h); } catch (e) {}
  B.log(S, `${String(u.name || h.name).split(',')[0]} скидывает доспех на берегу и лезет в воду — холодно, аж дух захватывает. Грязь дороги уходит по течению.`, 'buff'); return ''; };
C.walkDoX.dwDress = (S, u) => { const h = u.ref; delete h.bare; if (u.look0) { u.look = u.look0; delete u.look0; } S.walk.min += 10; B.log(S, `${String(u.name || h.name).split(',')[0]} одевается — мокрые волосы под шапку, доспех на плечи.`, ''); return ''; };
/* бой застал в воде — так и дерутся в нижнем; прогулка кончилась — оделись */
if (C.walkFinish) { const wf0 = C.walkFinish; C.walkFinish = function (g, S) { try { (S && S.units || []).forEach(u => { if (u.ref && u.ref.bare) { delete u.ref.bare; if (u.look0) { u.look = u.look0; delete u.look0; } } }); } catch (e) {} return wf0.apply(this, arguments); }; }
G.B = B;
})(typeof window !== 'undefined' ? window : globalThis);

/* robes.js */
/* Колдовство — заговорённые наряды (Ник 7.12): «стёганку не могут носить маги и колдуны — она мешает их заклинаниям;
   они не носят доспех вовсе, только наряды. Но у них могут быть ЗАЧАРОВАННЫЕ колдовством наряды — дропа таких нет вовсе;
   в них может быть что угодно из колдовских пассивок. И работают они только для колдунов и магов — другие магии в них не видят».
   • Наряд с чарами — та же волшебная вещь (magic.js, «m:основа:…»), основа — наряд из ячейки «Наряд».
   • Свойства — колдовские: Сила стихий, Запас Силы, Защита от чар и разума, ум и ведовство, удача, защиты от стихий,
     Крепость, Заживление, Морок, Ночное зрение, Здравие; изредка — вложенные чары с зарядами; бывает и проклятие.
   • Чары наряда слышат только книжник и чаровник (C.robeSees в magic.js): на другом наряд — просто одежда,
     ни прибавок, ни опознания при надевании.
   • Падает с колдунов и ведьм чаще, с прочих — изредка. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.rollMagic || !C.magicId) return;
/* чары из молитв и заклинаний, приспособленные под наряд (Ник 7.12: «обычных прибавок нет; спасброски, защита от типов урона,
   регенерация — из нашего ассортимента молитв и заклинаний»). Только на нарядах, ложатся в начале каждого боя. */
const RP = {
  ob_shchit: {name: 'Чародейский щит', effect: 'Вражьи чары, направленные на носящего, иногда гаснут; чем выше ступень, тем чаще (как «Магический щит»).'},
  ob_smert: {name: 'Оберег от смерти', flat: 1, effect: 'Раз в бой первый смертельный удар оставляет носящего с одним хитом (как «Защита от Смерти»).'},
  ob_kamen: {name: 'Каменная кожа', effect: 'В начале боя кожа твердеет: удары оружием по носящему слабеют втрое, пока кожа не впитает свою меру урона; ступень — мера больше (как «Каменная кожа»).'},
  ob_vihr: {name: 'Вихрь', effect: 'Ветер вокруг носящего сбивает стрелы, болты и метательное; ступень — сильнее (как «Воздушная броня», только от стрел).'},
  ob_ogon: {name: 'Несгораемость', flat: 1, effect: 'Урон огнём по носящему вдвое меньше (как «Защита от Огня»).'},
  ob_holod: {name: 'Нестужа', flat: 1, effect: 'Урон холодом по носящему вдвое меньше (как «Защита от Холода»).'},
  ob_molniya: {name: 'Громоотвод', flat: 1, effect: 'Урон молнией по носящему вдвое меньше (как «Защита от Молнии»).'},
  ob_otvar: {name: 'Отвар героя', effect: 'В начале боя у носящего временные хиты; ступень — больше (как «Отвар Героя»).'},
};
if (C.EN) Object.entries(RP).forEach(([id, x]) => { if (!C.EN[id]) C.EN[id] = {id, kind: 'свойство', name: x.name, effect: x.effect, robe: 1}; });
const FLAT = new Set(Object.keys(RP).filter(k => RP[k].flat));
const ROBE_P = ['sila_ogon', 'sila_holod', 'sila_molniya', 'sila_kislota', 'sila_smert', 'sila_yad', 'sila_sveta', 'zapas_sily', 'zapas_sily',
  'zashch_magiya', 'zashch_razuma', 'mudrost', 'razum', 'ocharovanie', 'udacha', 'udacha_mudryh', 'udacha_lovkih', 'udacha_stoykih',
  'zashch_ogon', 'zashch_holod', 'zashch_molniya', 'zashch_yad', 'zashch_kislota', 'zashch_smert', 'zashch_svet',
  'krepost', 'regeneratsiya', 'regeneratsiya', 'maskirovka', 'nochnoe_zrenie', 'zdravie'].concat(Object.keys(RP), Object.keys(RP));
const dressBases = () => Object.keys(C.WEAR || {}).filter(id => C.WEAR[id] && C.WEAR[id].slot === 'dress' && R.item(id));
C.robeBases = dressBases;
const CURSES = () => Object.values(C.EN || {}).filter(x => x.kind === 'проклятое свойство').map(x => x.id);
/* заговорённый наряд уровня L */
C.rollRobe = function (L, opt) {
  opt = opt || {}; L = Math.max(1, L || 1);
  const B = dressBases(); if (!B.length) return null;
  const cap = C.lootCap ? C.lootCap(C.__g) : 5;
  /* под колдуна отряда: мужская рубаха ведьме ни к чему */
  let pool = B; try { const g = C.__g, cs = g && C.alive ? C.alive(g).filter(C.robeSees) : []; if (cs.length && C.dressSex) { const sx = R.pick(cs).sex || 'm'; const f = B.filter(id => { const s0 = C.dressSex(id); return !s0 || s0 === sx; }); if (f.length) pool = f; } } catch (e) {}
  const base = R.pick(pool), n = 1 + (L >= 5 && R.rand() < 0.35 ? 1 : 0) + (L >= 10 && R.rand() < 0.2 ? 1 : 0);
  const props = R.shuffle([...new Set(ROBE_P)]).slice(0, n).map(id => ({id, lvl: FLAT.has(id) ? 1 : Math.max(1, Math.min(cap, 5, 1 + Math.floor(R.rand() * Math.ceil(L / 4))))}));
  let special = '';
  if (R.rand() < 0.15 + L * 0.01) { const sp = R.pick((DATA.spells || []).filter(s => s.circle >= 1 && s.circle <= Math.min(4, 1 + Math.floor(L / 4)) && R.Spells && R.Spells.battleUsable(s))); if (sp) special = `v.${sp.id}.${2 + R.d(4)}`; }
  const curse = opt.noCurse ? '' : (R.rand() < (opt.curse != null ? opt.curse : 0.1) ? R.pick(CURSES()) : '');
  return C.magicId({unknown: opt.unknown !== false, base, bonus: 0, props, special, curse});
};
C.isRobe = id => { const o = C.magicParse && C.magicParse(id); return !!(o && C.WEAR && C.WEAR[o.base] && C.WEAR[o.base].slot === 'dress'); };
/* в добычу: с колдунов — часто, с прочих — изредка; украшения (jewel) не трогаем */
const rm0 = C.rollMagic;
C.rollMagic = function (L, opt) {
  const o = opt || {};
  if (!o.jewel && !o.noRobe) { const p = o.src === 'caster' ? 0.3 : o.src === 'priest' || o.src === 'warrior' ? 0.04 : 0.1;
    if (R.rand() < p) { const id = C.rollRobe(L, o); if (id) return id; } }
  return rm0.apply(this, arguments);
};
/* подпись: чьи это чары */
const item0 = R.item;
R.item = function (id) { const x = item0.apply(this, arguments);
  try { if (x && !x._robeNote && C.isMagic && C.isMagic(id) && C.isRobe(id)) { x._robeNote = 1;
    x.notes = (x.notes ? x.notes + ' · ' : '') + 'Чары в наряде слышат только колдун и книжник; на другом это просто одежда.'; } } catch (e) {}
  return x; };
/* в бою: чары наряда ложатся на носящего (sumProp видит наряд только у колдуна и книжника — magic.js) */
const B = G.B;
if (B && B.fromHero && C.sumProp) { const fh0 = B.fromHero; B.fromHero = function (h) { const u = fh0.apply(this, arguments);
  try { if (u && h && C.robeSees(h) && h.eq && C.isMagic(h.eq.dress)) { const l = id => C.sumProp(h, id), LONG = 999; u.fx = u.fx || {};
      if (l('ob_shchit')) u.fx.ward = {n: LONG, p: Math.min(0.6, 0.12 * l('ob_shchit')), robe: 1};
      if (l('ob_smert')) u.fx.deathWard = {n: LONG, robe: 1};
      if (l('ob_kamen')) u.fx.stone = {n: LONG, left: (4 + (h.level || 1)) * l('ob_kamen'), robe: 1};
      if (l('ob_vihr')) u.fx.robeWind = {n: LONG, defR: 2 * l('ob_vihr'), robe: 1};
      [['ob_ogon', 'fire'], ['ob_holod', 'ice'], ['ob_molniya', 'storm']].forEach(([k, e]) => { if (l(k)) u.fx['res_' + e] = {n: LONG, robe: 1}; });
      if (l('ob_otvar')) u.thp = Math.max(u.thp || 0, R.dice(l('ob_otvar') + 'd6')); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return u; }; }
/* стартовый набор книжника и чаровника: без стёганки — простой наряд */
const CAST = ['knizhnik', 'charovnik'];
const unArm = h => { if (!h || !h.eq || !CAST.includes(h.cls)) return; const b = h.eq.body; if (b && R.baseId(b) === 'steganka') { h.eq.body = null; const i = (h.inv || []).indexOf(b); if (i >= 0) h.inv.splice(i, 1); }
  if (!h.eq.dress) { const d = h.sex === 'f' ? 'nar_f1' : 'nar_m1'; if (R.item(d)) { h.eq.dress = d; if (Array.isArray(h.inv) && !h.inv.includes(d)) h.inv.push(d); } } };
if (R.newHero) { const nh0 = R.newHero; R.newHero = function () { const h = nh0.apply(this, arguments); try { unArm(h); } catch (e) {} return h; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* robes.js */
/* Колдовство — заговорённые наряды (Ник 7.12): «стёганку не могут носить маги и колдуны — она мешает их заклинаниям;
   они не носят доспех вовсе, только наряды. Но у них могут быть ЗАЧАРОВАННЫЕ колдовством наряды — дропа таких нет вовсе;
   в них может быть что угодно из колдовских пассивок. И работают они только для колдунов и магов — другие магии в них не видят».
   • Наряд с чарами — та же волшебная вещь (magic.js, «m:основа:…»), основа — наряд из ячейки «Наряд».
   • Свойства — колдовские: Сила стихий, Запас Силы, Защита от чар и разума, ум и ведовство, удача, защиты от стихий,
     Крепость, Заживление, Морок, Ночное зрение, Здравие; изредка — вложенные чары с зарядами; бывает и проклятие.
   • Чары наряда слышат только книжник и чаровник (C.robeSees в magic.js): на другом наряд — просто одежда,
     ни прибавок, ни опознания при надевании.
   • Падает с колдунов и ведьм чаще, с прочих — изредка. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.rollMagic || !C.magicId) return;
/* чары из молитв и заклинаний, приспособленные под наряд (Ник 7.12: «обычных прибавок нет; спасброски, защита от типов урона,
   регенерация — из нашего ассортимента молитв и заклинаний»). Только на нарядах, ложатся в начале каждого боя. */
const RP = {
  ob_shchit: {name: 'Чародейский щит', effect: 'Вражьи чары, направленные на носящего, иногда гаснут; чем выше ступень, тем чаще (как «Магический щит»).'},
  ob_smert: {name: 'Оберег от смерти', flat: 1, effect: 'Раз в бой первый смертельный удар оставляет носящего с одним хитом (как «Защита от Смерти»).'},
  ob_kamen: {name: 'Каменная кожа', effect: 'В начале боя кожа твердеет: удары оружием по носящему слабеют втрое, пока кожа не впитает свою меру урона; ступень — мера больше (как «Каменная кожа»).'},
  ob_vihr: {name: 'Вихрь', effect: 'Ветер вокруг носящего сбивает стрелы, болты и метательное; ступень — сильнее (как «Воздушная броня», только от стрел).'},
  ob_ogon: {name: 'Несгораемость', flat: 1, effect: 'Урон огнём по носящему вдвое меньше (как «Защита от Огня»).'},
  ob_holod: {name: 'Нестужа', flat: 1, effect: 'Урон холодом по носящему вдвое меньше (как «Защита от Холода»).'},
  ob_molniya: {name: 'Громоотвод', flat: 1, effect: 'Урон молнией по носящему вдвое меньше (как «Защита от Молнии»).'},
  ob_otvar: {name: 'Отвар героя', effect: 'В начале боя у носящего временные хиты; ступень — больше (как «Отвар Героя»).'},
};
if (C.EN) Object.entries(RP).forEach(([id, x]) => { if (!C.EN[id]) C.EN[id] = {id, kind: 'свойство', name: x.name, effect: x.effect, robe: 1}; });
const FLAT = new Set(Object.keys(RP).filter(k => RP[k].flat));
const ROBE_P = ['sila_ogon', 'sila_holod', 'sila_molniya', 'sila_kislota', 'sila_smert', 'sila_yad', 'sila_sveta', 'zapas_sily', 'zapas_sily',
  'zashch_magiya', 'zashch_razuma', 'mudrost', 'razum', 'ocharovanie', 'udacha', 'udacha_mudryh', 'udacha_lovkih', 'udacha_stoykih',
  'zashch_ogon', 'zashch_holod', 'zashch_molniya', 'zashch_yad', 'zashch_kislota', 'zashch_smert', 'zashch_svet',
  'krepost', 'regeneratsiya', 'regeneratsiya', 'maskirovka', 'nochnoe_zrenie', 'zdravie'].concat(Object.keys(RP), Object.keys(RP));
const dressBases = () => Object.keys(C.WEAR || {}).filter(id => C.WEAR[id] && C.WEAR[id].slot === 'dress' && R.item(id));
C.robeBases = dressBases;
const CURSES = () => Object.values(C.EN || {}).filter(x => x.kind === 'проклятое свойство').map(x => x.id);
/* заговорённый наряд уровня L */
C.rollRobe = function (L, opt) {
  opt = opt || {}; L = Math.max(1, L || 1);
  const B = dressBases(); if (!B.length) return null;
  const cap = C.lootCap ? C.lootCap(C.__g) : 5;
  /* под колдуна отряда: мужская рубаха ведьме ни к чему */
  let pool = B; try { const g = C.__g, cs = g && C.alive ? C.alive(g).filter(C.robeSees) : []; if (cs.length && C.dressSex) { const sx = R.pick(cs).sex || 'm'; const f = B.filter(id => { const s0 = C.dressSex(id); return !s0 || s0 === sx; }); if (f.length) pool = f; } } catch (e) {}
  const base = R.pick(pool), n = 1 + (L >= 5 && R.rand() < 0.35 ? 1 : 0) + (L >= 10 && R.rand() < 0.2 ? 1 : 0);
  const props = R.shuffle([...new Set(ROBE_P)]).slice(0, n).map(id => ({id, lvl: FLAT.has(id) ? 1 : Math.max(1, Math.min(cap, 5, 1 + Math.floor(R.rand() * Math.ceil(L / 4))))}));
  let special = '';
  if (R.rand() < 0.15 + L * 0.01) { const sp = R.pick((DATA.spells || []).filter(s => s.circle >= 1 && s.circle <= Math.min(4, 1 + Math.floor(L / 4)) && R.Spells && R.Spells.battleUsable(s))); if (sp) special = `v.${sp.id}.${2 + R.d(4)}`; }
  const curse = opt.noCurse ? '' : (R.rand() < (opt.curse != null ? opt.curse : 0.1) ? R.pick(CURSES()) : '');
  return C.magicId({unknown: opt.unknown !== false, base, bonus: 0, props, special, curse});
};
C.isRobe = id => { const o = C.magicParse && C.magicParse(id); return !!(o && C.WEAR && C.WEAR[o.base] && C.WEAR[o.base].slot === 'dress'); };
/* в добычу: с колдунов — часто, с прочих — изредка; украшения (jewel) не трогаем */
const rm0 = C.rollMagic;
C.rollMagic = function (L, opt) {
  const o = opt || {};
  if (!o.jewel && !o.noRobe) { const p = o.src === 'caster' ? 0.3 : o.src === 'priest' || o.src === 'warrior' ? 0.04 : 0.1;
    if (R.rand() < p) { const id = C.rollRobe(L, o); if (id) return id; } }
  return rm0.apply(this, arguments);
};
/* подпись: чьи это чары */
const item0 = R.item;
R.item = function (id) { const x = item0.apply(this, arguments);
  try { if (x && !x._robeNote && C.isMagic && C.isMagic(id) && C.isRobe(id)) { x._robeNote = 1;
    x.notes = (x.notes ? x.notes + ' · ' : '') + 'Чары в наряде слышат только колдун и книжник; на другом это просто одежда.'; } } catch (e) {}
  return x; };
/* в бою: чары наряда ложатся на носящего (sumProp видит наряд только у колдуна и книжника — magic.js) */
const B = G.B;
if (B && B.fromHero && C.sumProp) { const fh0 = B.fromHero; B.fromHero = function (h) { const u = fh0.apply(this, arguments);
  try { if (u && h && C.robeSees(h) && h.eq && C.isMagic(h.eq.dress)) { const l = id => C.sumProp(h, id), LONG = 999; u.fx = u.fx || {};
      if (l('ob_shchit')) u.fx.ward = {n: LONG, p: Math.min(0.6, 0.12 * l('ob_shchit')), robe: 1};
      if (l('ob_smert')) u.fx.deathWard = {n: LONG, robe: 1};
      if (l('ob_kamen')) u.fx.stone = {n: LONG, left: (4 + (h.level || 1)) * l('ob_kamen'), robe: 1};
      if (l('ob_vihr')) u.fx.robeWind = {n: LONG, defR: 2 * l('ob_vihr'), robe: 1};
      [['ob_ogon', 'fire'], ['ob_holod', 'ice'], ['ob_molniya', 'storm']].forEach(([k, e]) => { if (l(k)) u.fx['res_' + e] = {n: LONG, robe: 1}; });
      if (l('ob_otvar')) u.thp = Math.max(u.thp || 0, R.dice(l('ob_otvar') + 'd6')); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return u; }; }
/* стартовый набор книжника и чаровника: без стёганки — простой наряд */
const CAST = ['knizhnik', 'charovnik'];
const unArm = h => { if (!h || !h.eq || !CAST.includes(h.cls)) return; const b = h.eq.body; if (b && R.baseId(b) === 'steganka') { h.eq.body = null; const i = (h.inv || []).indexOf(b); if (i >= 0) h.inv.splice(i, 1); }
  if (!h.eq.dress) { const d = h.sex === 'f' ? 'nar_f1' : 'nar_m1'; if (R.item(d)) { h.eq.dress = d; if (Array.isArray(h.inv) && !h.inv.includes(d)) h.inv.push(d); } } };
if (R.newHero) { const nh0 = R.newHero; R.newHero = function () { const h = nh0.apply(this, arguments); try { unArm(h); } catch (e) {} return h; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* loot_strip.js */
/* Колдовство — обобрать до нитки (Ник 7.12): «убивая врагов, с них почти ничего не падает — ни оружия, ни стрел, ни доспехов,
   ни одежды, ни экипировки. Игрок пусть сам потом выбрасывает лишнее. Обобрать до нитки — это раздеть именно».
   С павших людей (разбойники, дикари, горцы, лесные, подземные) — то, что на них было:
   • оружие — по их ударам из бестиария (нож, меч, топор, кистень, лук, самострел, посох…);
   • стрелы и болты — к луку и самострелу;
   • доспех — по их Защите (стёганка, кожа, кожа с бляхами, кольчуга), шлем или шапка, щит;
   • одежда — рубаха с портами (у ведьм — платье), обувь, пояс, плащ, иногда рукавицы и поножи.
   У колдунов и ведьм доспеха нет — зато бывает заговорённый наряд (robes.js). Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.dropOf) return;
const PEOPLE = /^(люди|степные дикари|лесные племена|народы-горцы|люди Подземья)/;
const CASTER = /колдун|чародей|ведьм|шаман|ведун|заклинат|чаровни|кудесник|жрец|волхв/i;
const FEM = /ведьм|ведун|колдунья|разбойница|девка|баба|женщин|ворожея|знахарка/i;
const has = id => !!R.item(id);
const one = (...ids) => { const x = ids.filter(has); return x.length ? R.pick(x) : null; };
const WPN = [[/кистен/i, ['kisten']], [/дубин/i, ['dubina']], [/алебард|совн/i, ['sovnya']], [/двуруч/i, ['sekira_dvuruch']], [/секир/i, ['sekira']], [/топор/i, ['topor', 'sekira']],
  [/сабл/i, ['sablya']], [/меч|длинный клинок|серебрян/i, ['mech']], [/скрамасакс|тесак/i, ['skramasaks']], [/копь|рогатин/i, ['kopyo', 'rogatina']], [/булав|палиц/i, ['bulava', 'palitsa']],
  [/молот/i, ['molot']], [/цеп/i, ['tsep']], [/посох/i, ['posoh']], [/серп/i, ['serp']], [/вил/i, ['vily']], [/острог/i, ['ostroga']], [/сулиц|дротик/i, ['sulitsa', 'drotik']],
  [/кинжал/i, ['kinzhal']], [/нож|клинок/i, ['nozh', 'kinzhal']],
  [/самострел|ручной/i, ['samostrel']], [/степн.*лук/i, ['luk_stepnoy']], [/лук/i, ['luk_ohot', 'luk_sostavnoy']], [/праща/i, ['prashcha']]];
const wpnOf = name => { const f = WPN.find(([rx]) => rx.test(name)); return f ? one(...f[1]) : null; };
const AMMO = {luk: 'strely_legkie_12', samostrel: 'bolty_k_samostrelu_10', prashcha: 'svintsovye_shariki_k_prashche_10'};
const kindOf = id => { const x = R.item(id); return x ? x._t === 'w' ? 'w' : x._t === 'a' ? (x.slot || 'a') : (C.WEAR && C.WEAR[R.baseId(id)] && C.WEAR[R.baseId(id)].slot) || 'g' : 'g'; };
C.stripOf = function (u) {
  const m = u.ref || {}, grp = m.group || u.group || '', name = (m.name || u.name || '') + ' ' + (m.id || '');
  if (!PEOPLE.test(grp) || u.summonLeft != null) return [];
  const out = [], caster = CASTER.test(name), fem = FEM.test(name) || u.sex === 'f', def = m.def || u.def || 12, L = Math.max(1, u.level || m.level || 1);
  /* оружие и снаряды */
  const atk = (m.attacks || []).map(a => String(a.name || '')); const seen = new Set();
  atk.forEach((a, i) => { const id = wpnOf(a); if (!id || seen.has(id)) return; seen.add(id); if (R.rand() < (i ? 0.5 : 0.8)) out.push(id);
    const w = R.item(id) || {}; const k = /самострел/i.test(w.name || '') ? 'samostrel' : /лук/i.test(w.name || '') ? 'luk' : /праща/i.test(w.name || '') ? 'prashcha' : null;
    if (k && has(AMMO[k])) { const n = 1 + (R.rand() < 0.4 ? 1 : 0); for (let j = 0; j < n; j++) out.push(AMMO[k]); } });
  if (!atk.length && R.rand() < 0.5) { const id = one('nozh', 'topor', 'dubina'); if (id) out.push(id); }
  /* доспех — у тех, кто его носит; колдуны без брони */
  if (!caster) {
    const body = def >= 17 ? one('kolchuga_korot', L >= 6 ? 'kolchuga_dolgaya' : 'kolchuga_korot') : def >= 15 ? one('kozhanyi_blyahi', 'kozhanyi') : def >= 13 ? one('kozhanyi', 'steganka') : R.rand() < 0.4 ? 'steganka' : null;
    if (body && R.rand() < 0.65) out.push(body);
    const head = def >= 15 ? one('shelom', L >= 5 ? 'shlem_barmitsa' : 'shelom') : one('shapka', 'kapyushon');
    if (head && R.rand() < (def >= 15 ? 0.4 : 0.3)) out.push(head);
    const twoH = out.some(id => { const x = R.item(id); return x && x._t === 'w' && (x.hands === 2 || /лук|самострел/i.test(x.name || '')); });
    if (!twoH && def >= 14 && R.rand() < 0.3) { const s = one('shchit_kruglyi', 'shchit_malyi', def >= 16 ? 'shchit_mindal' : 'shchit_kruglyi'); if (s) out.push(s); }
    if (def >= 15 && R.rand() < 0.15) { const x = one('perchatki_kozh', 'ponozhi_kozh', def >= 17 ? 'rukavitsy_kolch' : 'perchatki_kozh'); if (x) out.push(x); }
  } else if (C.rollRobe && R.rand() < 0.12) { const r = C.rollRobe(L + 1, {unknown: true}); if (r) out.push(r); }
  /* одежда: раздеть до нитки */
  if (/ведьм|ведун/i.test(name) && has('rvanina_lesnaya') && R.rand() < 0.5) out.push('rvanina_lesnaya');
  else if (R.rand() < 0.6) { const d = fem ? one('nar_f1', 'plate_rubaha_s_ponevoy') : one('nar_m1', 'rubaha_prostaya'); if (d) out.push(d); }
  if (R.rand() < 0.55) { const f = one('lapti', 'sapogi_tyazh', 'sapogi_sred', L >= 4 ? 'sapogi_myagk' : 'sapogi_sred'); if (f) out.push(f); }
  if (R.rand() < 0.3) { const b = one('remen_kozh', 'poyas_kozh'); if (b) out.push(b); }
  if (R.rand() < 0.2) { const c = one('plashch_pohodnyy_korzno_prostoe', 'mantiya_grubaya_votola'); if (c) out.push(c); }
  if (R.rand() < 0.2 && has('kolchan') && out.some(id => /luk/.test(id))) out.push('kolchan');
  return out;
};
const d0 = C.dropOf;
C.dropOf = function (u, g) {
  const out = d0.apply(this, arguments) || [];
  try { const extra = C.stripOf(u); if (extra.length) {
      // что уже выпало прежним путём (оружие, доспех на тело) — второй раз того же рода не кладём
      const got = new Set(out.map(kindOf)); extra.forEach(id => { const k = kindOf(id); if ((k === 'w' && got.has('w') && !/strel|bolt/.test(id)) || (k === 'тело' && got.has('тело'))) return; out.push(id); }); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return out;
};
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* wear_look.js */
/* Колдовство — износ наряда на кукле (Ник 7.12): «пятна, оторванные рукава, порезы, куски оторванной одежды —
   чинить у швеи или портного». Доспехи не рвутся — «доспехи на то и доспехи».
   • Тело-наряд (doll_wear.js) получает в облике метку look.wear = {t, s, k, u}:
     t — рваньё по износу наряда (C.dressCond): как новый 0, поношенный 1 (порезы), потрёпанный 2 (дыры, рукав), лохмотья 3;
     s — пятна по грязи героя (C.grimeStage) и крови после тяжёлого рванья; k — зерно узора (свой у каждого наряда, не мигает);
     u — нижнее того же телосложения: оно видно в прорехах.
   • Рисует ui.js (wearSprite). Починка у швеи и баня/купание убирают метку сами. Без DOM. */
(function (G) {
'use strict';
const B = G.B, C = G.C, R = G.R;
if (!B || !B.lookFor || !C) return;
const hash = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return (x >>> 0) % 100000; };
const ARMOR = /_(gambeson|leather|mail|scale|lamellar2?|barb_mail|barb_leather)$|^(m|f)_under_/;
/* рванина лесной ведьмы (Ник 7.12: «лесные ведьмы вовсе могут ходить в лохмотьях — рванина на них»): наряд-лохмотья,
   всегда в клочьях, тёмный, с мхом; чинить нечего. Падает с лесных ведьм; бывает и заговорённой (robes.js). */
const I = (typeof DATA !== 'undefined' ? DATA : G.DATA || {}).items;
if (I && !I.rvanina_lesnaya) I.rvanina_lesnaya = {_t: 'g', id: 'rvanina_lesnaya', category: 'одежда', name: 'Рванина лесная', price: 200, weight_kg: 1, dressSex: 'f',
  notes: 'Когда-то это было платье. Теперь — лохмотья в мху и тине: подол клочьями, рукав оторван. Лесные ведьмы так и ходят.'};
if (C.WEAR && !C.WEAR.rvanina_lesnaya) C.WEAR.rvanina_lesnaya = {slot: 'dress', sk: {Выживание: 1}, fx: 'лохмотья лесной ведьмы: +1 к Выживанию; добрые люди сторонятся'};
if (C.DRESS_T) C.DRESS_T.rvanina_lesnaya = 1;
const RAG = /^rvanina_/;
const lf0 = B.lookFor;
B.lookFor = function (h, D) { const L = lf0.apply(this, arguments);
  try { if (!L || !h || !h.eq || !h.eq.dress || h.bare || (D && D.body) || ARMOR.test(L.base)) return L;
    if (RAG.test(R.baseId(h.eq.dress))) return Object.assign({}, L, {base: h.sex === 'm' ? L.base : 'f_dress', tint: '#55503c', wear: {t: 4, s: Math.max(2, C.grimeStage ? C.grimeStage(h) : 0), k: hash((h.id || h.name) + ':rag'), u: C.dollUnder ? C.dollUnder(h) : '', moss: 1}});
    const c = C.dressCond ? C.dressCond(h) : 100, t = c >= 80 ? 0 : c >= 50 ? 1 : c >= 20 ? 2 : c >= 6 ? 3 : 5, /* 5 — рваньё (Ник 10.12): клочья на плечах да лоскут на бёдрах */ g = C.grimeStage ? C.grimeStage(h) : 0;
    if (!t && !g) return L;
    return Object.assign({}, L, {wear: {t, s: g, k: hash((h.id || h.name) + ':' + R.baseId(h.eq.dress)), u: C.dollUnder ? C.dollUnder(h) : ''}});
  } catch (e) { return L; } };
G.B = B;
})(typeof window !== 'undefined' ? window : globalThis);

/* walk_resume.js */
/* Колдовство — бой на поле кончился — снова поле (Ник 7.12: «после боя выкинуло в Таррен окном, потом вернуло назад;
   исход боя должен выкидывать на обычный режим без боя»).
   • Прогулка за городом и место дела (wild_walk, job_field): победили — после итогов боя отряд снова стоит там же,
     в мирном режиме; павшие лежат (добыча с них уже взята), дело можно доделать. Проиграли или бежали — как прежде.
   • Прогулка по городу — как была: там после драки суд и стража (town_walk).
   • Сцена tw_resume — мостик: ui.js сразу поднимает прогулку из снимка. Без DOM. */
(function (G) {
'use strict';
const C = G.C, B = G.B;
if (!C || !C.battleEnd || !C.walkPack) return;
const be0 = C.battleEnd;
C.battleEnd = function (g, S, spec) {
  const Wk = S && S.walk, keep = !!(Wk && Wk.wild && g && g.twalk && !Wk.end);
  if (!keep) return be0.apply(this, arguments);
  const wc0 = C.walkClose; let res;
  C.walkClose = function () { return null; }; /* не закрывать прогулку — ниже решим сами */
  try { res = be0.apply(this, arguments); } finally { C.walkClose = wc0; }
  try { const alive = (C.alive(g) || []).length;
    if (res && res.won && alive) {
      S.over = null; Wk.fight = 0; Wk.hot = 0; Wk.end = null; S.acted = false; S.bonus = false; S.moved = 0;
      (S.units || []).forEach(u => { if (u.side === 'foe' && (u.dead || u.down)) { u.side = 'civ'; u.looted = 1; if (u.civ) u.civ.hostile = 0; } if (u.side === 'party') { u.pose = 'stand'; } });
      g.twalk.snap = C.walkPack(S); g.twalk.ret = 1;
      try { B.log && B.log(S, 'Бой кончен. Отдышались — и дальше, по своим делам.', 'round'); } catch (e) {}
      if (spec) { spec.win = 'tw_resume'; }
    } else { const r = wc0(g, S, {lost: !!(res && !res.won && !res.fled && alive)}); if (spec && r && r.scene) { spec.win = r.scene; spec.lose = r.scene; } }
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return res;
};
/* дело на поле: сделанное помнится на самом деле (j.jfDone), а не только на поле — бой, обрыв, выход в город его не теряют
   (Ник 7.12: «квест надо досдать — я не могу его досдать»). На месте дела тогда сразу «Дело сделано — за платой». */
const Q = C.Q, campDead = S => { const c = (S.units || []).filter(u => u.civ && u.civ.k === 'jfoe' && u.civ.grp === 'camp'); return c.length && !c.some(u => B.active(u) && u.c != null && !u.dead); };
const keepDone = (g, S) => { try { const Wk = S && S.walk; if (!Wk || !Wk.jf || !g || !Q) return; const j = Q.byId(g, Wk.jf); if (!j || j.status !== 'open') return;
  if (!Wk.jfDone && ['hunt', 'bandits', 'clear', 'haunt', 'ritual'].includes(j.kind) && campDead(S)) Wk.jfDone = 'kill';
  if (Wk.jfDone) j.jfDone = Wk.jfDone; } catch (e) {} };
if (C.walkTick) { const wt0 = C.walkTick; C.walkTick = function (S) { const r = wt0.apply(this, arguments); try { if (S && S.walk && S.walk.jf && S.walk.jfDone && C.__g) keepDone(C.__g, S); } catch (e) {} return r; }; }
{ const be1 = C.battleEnd; C.battleEnd = function (g, S) { keepDone(g, S); return be1.apply(this, arguments); }; }
if (C.walkClose) { const wc1 = C.walkClose; C.walkClose = function (g, S) { keepDone(g, S); return wc1.apply(this, arguments); }; }
if (C.jfSetup) { const js0 = C.jfSetup; C.jfSetup = function (S, g, j) { const r = js0.apply(this, arguments);
  try { if (j && j.jfDone && S && S.walk) { S.walk.jfDone = j.jfDone; if (j.jfDone === 'kill') S.units = S.units.filter(u => !(u.civ && u.civ.k === 'jfoe'));
      B.log(S, 'Здесь вы уже управились. Осталось «Закончить» — и за платой.', 'round'); } } catch (e) {} return r; }; }
if (C.sceneOf && Q) { const so1 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so1.apply(this, arguments);
  try { if (id === 'q_site' && sc && g) { const j = Q.byId(g, g.curJob); if (j && j.status === 'open' && j.jfDone && C.jfFinish) {
      sc.choices = [{i: 990101, t: 'Дело сделано — за платой', label: 'Дело сделано — за платой', do: g2 => { const jj = Q.byId(g2, j.id); g2.twalk = null; const r = C.jfFinish(g2, jj, jj.jfDone); return r && r.scene ? r.scene : 'q_done'; }}].concat((sc.choices || []).filter(c => c.i !== 990100)); } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; }; }
/* мостик: если ui не подхватит снимок сам — кнопка «Дальше» */
const SC = {tw_resume: g => ({title: 'После боя', bg: 'road', lines: [['n', 'Бой кончен. Отдышались, перевязали, что надо, — и снова оглядываетесь.']],
  choices: [{t: 'Дальше', do: g2 => (g2.twalk && g2.twalk.snap && C.walkSpec ? {battle: C.walkSpec(g2)} : 'map')}, {t: 'Уйти', go: 'map'}]})};
const reg = camp => { if (camp && camp.scenes && !camp.scenes.tw_resume) camp.scenes.tw_resume = SC.tw_resume; };
Object.values(C.CAMPS || {}).forEach(reg);
if (C.register) { const r0 = C.register; C.register = function (camp) { const r = r0.apply(this, arguments); reg(camp); return r; }; }
/* кнопки без подписи (Ник 7.12: «вот такие кнопки — пустые „—“ — начали часто встречаться»): поверх сцены добавленные выборы
   несут только t, а ui пишет label — подписываем сами */
if (C.sceneOf) { const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (sc && Array.isArray(sc.choices)) sc.choices.forEach(c => { if (c && c.label == null && c.t != null) { try { c.label = typeof c.t === 'function' ? c.t(g, C.ctx ? C.ctx(g) : {}) : c.t; } catch (e) { c.label = ''; } } }); } catch (e) {}
  return sc; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* walk_dress.js */
/* Колдовство — переодеться в походе, купаться вместе, что скажут свои (Ник 7.12: «как будут сопартийцы реагировать, если ты
   ходишь голый или моешься в реке? можно ли в режиме похода вызвать инвентарь и переодеться?» — «давай все три»).
   1. Переодевание на поле. Сменил вещь в окне героя — фигурка и цифры на поле (Защита, удары, стрелковое, чары наряда)
      меняются сразу. В тишине — по времени: доспех долго, наряд и плащ недолго, прочее мигом. В бою — только оружие, щит,
      стрелковое и то, что на шее и пальцах: доспех и одежду посреди драки не сменить. Купающийся (h.bare) — без доспеха и
      оружия и по цифрам, а не только на картинке.
   2. Свои отзываются: купается кто-то или ходит в одном нижнем — рядом стоящий спутник скажет слово. Кто — тот и говорит:
      свой пол — подначит или покараулит; иной пол — смутится и отвернётся; влюблённый (C.kvLovers) или супруг — заглядится
      (жарче — только при взрослом режиме, без откровенного); недовольный наёмник — заворчит. Каждый — раз за прогулку на одно.
   3. «Позвать искупаться»: стоящий рядом свой лезет в воду тоже. С влюблённым — ближе (C.mwAdd), обоим — дух выше.
   Без DOM: ui.js зовёт C.gearSwapWhy / C.gearSwapDone. */
(function (G) {
'use strict';
const B = G.B, C = G.C, R = G.R;
if (!B || !C || !B.fromHero) return;
const gOf = (S, g) => g || C.__g || (C._walkG && C._walkG()) || null;
const fem = u => ((u && u.ref && u.ref.sex) || (u && u.sex)) === 'f';
const nm = u => String((u && (u.name || (u.ref && u.ref.name))) || '').split(',')[0];
const pick = a => a[Math.floor(R.rand() * a.length)];
const lg = (S, t, k) => { try { B.log(S, t, k || ''); } catch (e) {} };

/* ---------- 1. пересчитать бойца на поле по нынешним вещам ---------- */
const KEEP = new Set(['id', 'side', 'kind', 'ref', 'name', 'portrait', 'level', 'sex', 'hp', 'hpMax', 'power', 'conds', 'ai', 'xp', 'morale', 'c', 'r', 'fx', 'thp',
  'acted', 'init', 'turns', 'spells', 'layOnHands', 'rage', 'poison', 'belt', 'civ', 'pose', 'gait', 'crouch', 'face', 'lying', 'dead', 'down', 'gone', 'escaped', 'mount', 'look0']);
const BARE_SLOTS = ['body', 'shield', 'head', 'weapon', 'ranged', 'hands', 'legs', 'cloak', 'dress'];
C.walkRefresh = function (S, u) {
  if (!S || !u || !u.ref) return; const h = u.ref; let src = h;
  if (h.bare) { try { src = JSON.parse(JSON.stringify(h)); src.eq = Object.assign({}, src.eq); BARE_SLOTS.forEach(k => { src.eq[k] = null; }); src.bare = 1; } catch (e) { src = h; } }
  let f; try { f = B.fromHero(src, u.side, u.ai); } catch (e) { if (C.BF_DEBUG) console.error(e); return; }
  Object.keys(f).forEach(k => { if (KEEP.has(k) || k.charAt(0) === '_' || f[k] === undefined) return; u[k] = f[k]; });
  u.fx = u.fx || {}; Object.keys(u.fx).forEach(k => { if (u.fx[k] && u.fx[k].robe) delete u.fx[k]; }); Object.entries(f.fx || {}).forEach(([k, v]) => { if (v && v.robe) u.fx[k] = v; });
};
const unitOf = (S, h) => (S && S.units || []).find(u => u.ref === h || (u.ref && h && u.ref.id === h.id && u.side === 'party'));
const QUICK = ['weapon', 'shield', 'ranged', 'neck', 'ring1', 'ring2', 'belt', 'mount'];
/* можно ли сейчас менять вещь в этой ячейке: '' — да */
C.gearSwapWhy = function (S, h, k) {
  if (!S || !h || !S.units || !unitOf(S, h)) return '';
  const fight = S.walk ? !!S.walk.fight : !S.over;
  if (fight && !QUICK.includes(k)) return 'Посреди драки не переодеться: доспех и одежду — только когда тихо. Оружие, щит, стрелковое — можно.';
  return '';
};
const MIN = {body: 10, dress: 4, cloak: 2, legs: 3, hands: 1, head: 1, feet: 2};
C.gearSwapDone = function (S, h, k) {
  const u = unitOf(S, h); if (!u) return; C.walkRefresh(S, u);
  const Wk = S.walk; if (!Wk || Wk.fight) return;
  const m = MIN[k] || 0; if (m) { Wk.min = (Wk.min || 0) + m; lg(S, k === 'body' ? `${nm(u)} ${fem(u) ? 'возится' : 'возится'} с ремнями и застёжками — доспех ${h.eq.body ? 'надет' : 'снят'}.` : `${nm(u)} переодевается.`, ''); }
};

/* ---------- купание: теперь и по цифрам ---------- */
const bathe0 = C.walkDoX && C.walkDoX.dwBathe, dress0 = C.walkDoX && C.walkDoX.dwDress;
if (bathe0) C.walkDoX.dwBathe = function (S, u) { const r = bathe0.apply(this, arguments); try { delete u.look0; C.walkRefresh(S, u); } catch (e) {} return r; };
if (dress0) C.walkDoX.dwDress = function (S, u) { const r = dress0.apply(this, arguments); try { delete u.look0; C.walkRefresh(S, u); } catch (e) {} return r; };

/* ---------- 2. что скажут свои ---------- */
const LINES = {
  bathe: {
    same: ['«Холодная, небось?» — {m} пробует воду носком и передумывает. — «Я лучше тут покараулю».', '{m} садится на берегу лицом к лесу: «Плещись. Я гляжу, чтоб никто не подкрался».',
      '«Гляди, раки за пятки схватят», — хмыкает {m}.', '{m} швыряет в воду камешек — рядом, чтоб брызнуло: «Это чтоб не заснул{hs} там».'],
    shy: ['{m} краснеет и отворачивается к лесу: «Я… тут постою. Не смотрю я».', '{m} вдруг очень занят{ms} ремнём на суме и глаз от него не поднимает.', '«Предупреждать надо!» — {m} поспешно отходит за куст.'],
    love: ['{m} улыбается и отводит глаза — но не сразу.', '{m} держит на берегу сухую рубаху и ждёт. Смотрит — тепло.', '«Не застуди{hv}ся», — говорит {m} тихо и не уходит.'],
    hot: ['{m} смотрит с берега дольше, чем надо, и не думает отводить глаза. «Красиво плывёшь», — говорит негромко.', '«Вода, говоришь, холодная?» — {m} усмехается краем губ. — «А по тебе не скажешь».',
      '{m} садится у самой воды, обхватив колени, и любуется — открыто, без стыда.'],
    grump: ['«Нашли время плескаться», — ворчит {m}. — «А случись что — в одной рубахе драться будешь?»', '{m} сплёвывает: «Баня тебе тут, что ли».']},
  under: {
    same: ['«Эк тебя обобрали», — качает головой {m}.', '«Ну, хоть не мёрзнешь?» — косится {m}.', '{m} хмыкает: «В таком виде только ворон пугать».'],
    shy: ['{m} старательно смотрит в сторону: «Ты бы… прикрылся{hs} чем».', '«Срам-то прикрой, люди кругом», — бурчит {m}, отводя глаза.'],
    love: ['{m} снимает с плеч свою накидку и молча отдаёт: «Накинь».', '«Замёрзнешь ведь», — {m} становится ближе, заслоняя от ветра.'],
    hot: ['{m} косится и усмехается: «А мне так даже нравится».', '{m} задерживает взгляд и чуть заметно краснеет — но не отворачивается.'],
    grump: ['«Позорище», — цедит {m}. — «Оденься, глаза б не глядели».']}
};
const fill = (t, m, h) => t.replace(/\{m\}/g, nm(m)).replace(/\{ms\}/g, fem(m) ? 'а' : '').replace(/\{hs\}/g, fem(h) ? 'а' : '').replace(/\{hv\}/g, '');
const relOf = (g, m, h) => { const mr = m.ref, hr = h.ref; if (!mr || !hr) return 'same';
  if (mr.kind === 'merc' && (mr.loyal === false || (C.spiritOf && C.spiritOf(mr) < 0))) return 'grump';
  const close = (C.kvLovers && C.kvLovers(g, hr).includes(mr)) || (hr.spouse && hr.spouse.mw && hr.spouse.mw.id === mr.id) || (mr.mw && mr.mw.tier === 'wed' && mr.mw.who === hr.id);
  if (mr.sex === hr.sex) return 'same';
  if (close) return C.adultOn && C.adultOn() ? 'hot' : 'love';
  return 'shy'; };
const underNow = u => !!(u && u.look && /_under_/.test(u.look.base || '') && !(u.ref && u.ref.bare));
C.walkDressTalk = function (S, g) {
  const Wk = S && S.walk; if (!Wk || Wk.fight || S.over) return; g = gOf(S, g); if (!g) return;
  Wk.dsSaid = Wk.dsSaid || {}; if ((Wk.dsLast || -9) > (Wk.rnd || 0) - 3) return;
  const ps = S.units.filter(u => u.side === 'party' && u.ref && B.active(u) && u.c != null);
  for (const h of ps) { const kind = h.ref.bare ? 'bathe' : underNow(h) ? 'under' : null; if (!kind) continue;
    const near = ps.filter(m => m !== h && !m.ref.bare && B.dist(m, h) <= 6 && !Wk.dsSaid[m.id + '|' + h.id + '|' + kind]);
    if (!near.length || R.rand() > 0.45) continue; const m = pick(near), rel = relOf(g, m, h);
    Wk.dsSaid[m.id + '|' + h.id + '|' + kind] = 1; Wk.dsLast = Wk.rnd || 0;
    lg(S, fill(pick(LINES[kind][rel]), m, h), rel === 'grump' ? 'bad' : rel === 'hot' || rel === 'love' ? 'buff' : '');
    try { if (C.spiritAdd && (rel === 'hot' || rel === 'love')) C.spiritAdd(g, 1, 'на тебя так смотрели', h.ref); } catch (e) {}
    return; } };
if (C.walkTick) { const wt0 = C.walkTick; C.walkTick = function (S) { const r = wt0.apply(this, arguments); try { if (S && S.walk && !S.walk.dg) C.walkDressTalk(S); } catch (e) { if (C.BF_DEBUG) console.error(e); } return r; }; }

/* ---------- 3. позвать искупаться ---------- */
C.walkActsX = C.walkActsX || []; C.walkDoX = C.walkDoX || {};
C.walkActsX.push((S, u, out) => { const Wk = S.walk; if (!Wk || Wk.fight || !u.ref || !u.ref.bare) return;
  S.units.filter(m => m !== u && m.side === 'party' && m.ref && !m.ref.bare && B.active(m) && m.c != null && B.dist(m, u) <= 2).slice(0, 3).forEach(m =>
    out.push({v: 'dwCall', t: m.id, label: `Позвать искупаться: ${nm(m)}`, title: 'Вода холодная, а вдвоём веселей. Доспех и оружие — на берег.', grp: 'Округа'})); });
const CALL = {
  same: ['{m} хмыкает, скидывает сапоги — и с разбегу в воду, обдав всех брызгами.', '«А, была не была!» — {m} лезет следом, ухая от холода.'],
  shy: ['{m} мнётся, краснеет — но лезет в воду поодаль, в одной рубахе, и держится спиной.', '{m} заходит по колено, плещет на лицо и шею — и дальше ни шагу: «Мне и так хорошо».'],
  love: ['{m} смеётся и заходит в воду рядом, плечом к плечу. Холодно — а уходить не хочется.', '{m} брызгает водой — и тут же получает в ответ. Смех — на всю реку.'],
  hot: ['{m} раздевается на берегу не спеша, глаза в глаза, — и входит в воду рядом. Холодная вода, тёплые руки.', '{m} подплывает сзади и обнимает за плечи. Вода вокруг будто теплеет.'],
  grump: ['«Ещё чего», — бурчит {m} и остаётся на берегу, с оружием наготове.']};
C.walkDoX.dwCall = function (S, u, a, t, g) { g = gOf(S, g); const m = (S.units || []).find(x => x.id === (a && a.t)) || t; if (!m || !m.ref) return '';
  const rel = g ? relOf(g, m, u) : 'same'; lg(S, fill(pick(CALL[rel]), m, u), rel === 'grump' ? 'bad' : 'buff');
  if (rel === 'grump') return '';
  m.ref.bare = 1; C.walkRefresh(S, m); try { if (C.grimeWash) C.grimeWash(m.ref); } catch (e) {} S.walk.min = (S.walk.min || 0) + 15;
  try { if (g && C.spiritAdd) { C.spiritAdd(g, 1, 'искупались вместе', u.ref); C.spiritAdd(g, 1, 'искупались вместе', m.ref); }
    if (g && (rel === 'love' || rel === 'hot') && m.ref.kind === 'merc' && C.mwAdd) C.mwAdd(g, m.ref, 1); } catch (e) {}
  return ''; };
/* «Одеться» — одеваются и те, кого звали (наёмники купаются по зову, своих кнопок у них нет) */
{ const dr1 = C.walkDoX.dwDress; if (dr1) C.walkDoX.dwDress = function (S, u) { const r = dr1.apply(this, arguments);
  try { (S.units || []).filter(m => m !== u && m.side === 'party' && m.ref && m.ref.bare && m.ref.kind === 'merc').forEach(m => { delete m.ref.bare; delete m.look0; C.walkRefresh(S, m); }); } catch (e) {} return r; }; }
/* бой застал в воде — так и дерутся: кто в воде, тот без доспеха; конец прогулки — оделись и пересчитались не нужно (поле уходит) */
/* ---------- наёмники на прогулке: поодаль и не сразу (Ник 7.12: «в подземелье ходят слишком впритык и могут заблокировать
   дорогу; пусть держатся поодаль и идут за тобой, когда ты их из виду почти теряешь — а то лаги») ----------
   Пока свой в пределах видимости (под землёй — четыре шага, наверху — шесть), наёмник стоит; встал вплотную — отступает
   на шаг; отстал — подходит на два-три шага, не ближе. Путь считается только когда надо идти — без лишнего счёта каждый круг. */
{ const ai1 = B.ai; B.ai = function (S, u) {
  try { const Wk = S && S.walk; if (Wk && !Wk.fight && u && u.side === 'party' && u.ai && B.active(u)) {
      const hs = S.units.filter(x => x.side === 'party' && !x.ai && x.ref && B.active(x) && x.c != null); if (!hs.length) { S.acted = true; return; }
      const dg = !!(Wk.dg || (S.field && S.field.bf && S.field.bf.kind === 'dungeon')), FAR = dg ? 4 : 6, h = hs.slice().sort((a, b) => B.dist(a, u) - B.dist(b, u))[0], d = B.dist(h, u);
      if (d > FAR && (d > FAR + 4 || !((Wk.rnd || 0) % 2))) { const reach = B.reach(S, u); let best = null; /* без поиска пути по всему полю — по прямой к своему (лаги, Ник 7.12); идут через круг */
        for (const k in reach) { const x = reach[k]; if (B.unitAt(S, x.c, x.r) && !(x.c === u.c && x.r === u.r)) continue; const w = B.dist(x, h); const sc = Math.abs(w - 3) * 10 + (w < 2 ? 50 : 0) + x.cost;
          if (!best || sc < best.sc) best = {c: x.c, r: x.r, sc}; }
        if (best && (best.c !== u.c || best.r !== u.r)) B.move(S, u, best.c, best.r); }
      else if (d <= 1) { const reach = B.reach(S, u); let best = null;
        for (const k in reach) { const x = reach[k]; if (B.unitAt(S, x.c, x.r) && !(x.c === u.c && x.r === u.r)) continue; const m = Math.min(...hs.map(y => B.dist(x, y))); if (m < 2 || m > 3) continue; if (!best || x.cost < best.cost) best = {c: x.c, r: x.r, cost: x.cost}; }
        if (best) B.move(S, u, best.c, best.r); }
      S.acted = true; return; } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return ai1.apply(this, arguments); }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* dg_hints.js */
/* Колдовство — подсказки на поле каморы (Ник 7.12: «опции старого режима — прислушаться, простукать — пропали?
   подсказки, где стучать, от мудрости — „заметил что-то у стены“ — значком ! возле стен»).
   • Тайный ход из этой каморы: при входе тайная проверка Мудрости (с Поиском, лучший из своих) — вышла: у той стены «!»,
     в журнале — что заметили. Не вышла — ничего (стучите наугад).
   • Кнопки «Прислушаться у хода» и «Простукать стену» видны всегда; не у хода и не у стены — неактивны, с подсказкой, куда встать.
   Без DOM. */
(function (G) {
'use strict';
const B = G.B, C = G.C, R = G.R;
if (!B || !C || !C.battleStart) return;
const DG = g => g && g.dungeon;
const DXY = {n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0]};
const SIDE_W = {n: 'у северной стены', s: 'у южной стены', e: 'у восточной стены', w: 'у западной стены'};
const sideOf = (S, x, room) => { const fl = Object.values(S.field.cells).filter(z => z.room === room && z.t === 'floor'); if (!fl.length) return null; const cx = fl.reduce((s, z) => s + z.c, 0) / fl.length, cy = fl.reduce((s, z) => s + z.r, 0) / fl.length;
  const dx = x.c - cx, dy = (x.r - cy) * 1.15; return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : (dy > 0 ? 's' : 'n'); };
const bestEye = S => { let best = null; (S.units || []).filter(u => u.side === 'party' && u.ref && B.active(u)).forEach(u => { const h = u.ref, v = R.mod((h.stats || {}).wis || 10) + (R.skill ? (R.skill(h, 'Поиск') || 0) : 0); if (!best || v > best.v) best = {u, v}; }); return best; };
C.dgHints = function (S, g) {
  const d = DG(g); if (!d || !S || !S.walk) return; const room = d.at, A = d.rooms[room]; if (!A) return;
  d.hintSeen = d.hintSeen || {}; const sec = (d.edges || []).filter(e => e.secret && !e.found && (e.a === room || e.b === room)); if (!sec.length) return;
  const eye = bestEye(S); if (!eye) return;
  sec.forEach(e => { const key = room + ':' + e.id; let ok = d.hintSeen[key];
    if (ok == null) { const roll = R.d(20) + eye.v; ok = d.hintSeen[key] = roll >= 13 + Math.floor((d.lvl || 1) / 2) ? eye.u.ref.name : 0; }
    if (!ok) return;
    const T = d.rooms[e.a === room ? e.b : e.a]; if (!T) return; const k = Object.keys(DXY).find(q => A.x + DXY[q][0] === T.x && A.y + DXY[q][1] === T.y); if (!k) return;
    const walls = Object.values(S.field.cells).filter(z => (z.t === 'wall' || z.t === 'niche') && B.neigh(z.c, z.r).some(p => { const y = B.cell(S, p.c, p.r); return y && y.room === room && y.t === 'floor'; }) && sideOf(S, z, room) === k);
    if (!walls.length) return; const w = walls[Math.floor(walls.length / 2)];
    const fl = B.neigh(w.c, w.r).map(p => B.cell(S, p.c, p.r)).find(y => y && y.room === room && y.t === 'floor') || w;
    if (!fl.wf) { fl.wf = {k: 'dgHint', lb: '!'}; S.wildSpots = (S.wildSpots || []).concat([{c: fl.c, r: fl.r}]); }
    if (!S.walk.dgHintSaid) { S.walk.dgHintSaid = 1; try { B.log(S, `${String(ok).split(',')[0]} косится ${SIDE_W[k]}: кладка там не такая — швы свежее, и тянет холодком. Простучать бы.`, 'buff'); } catch (x) {} } }); };
const bs0 = C.battleStart;
C.battleStart = function (g, spec) { const S = bs0.apply(this, arguments); try { if (S && S.walk && S.walk.dg && !S.walk._dgHint) { S.walk._dgHint = 1; C.dgHints(S, g); } } catch (e) { if (C.BF_DEBUG) console.error(e); } return S; };
/* кнопки — всегда видны: не у хода / не у стены — неактивны с подсказкой */
C.walkActsX = C.walkActsX || [];
C.walkActsX.push((S, u, out, g) => { const Wk = S.walk; if (!Wk || !Wk.dg || Wk.fight) return; const d = DG(g); if (!d) return;
  if (!out.some(o => /^Прислушаться/.test(o.label || ''))) out.push({v: 'dgNoop', label: 'Прислушаться у хода', title: 'Встань у хода — у края каморы, где он уходит в темноту.', grp: 'Камора', dis: 'встань у хода'});
  if (!out.some(o => /^Просту[кч]/.test(o.label || ''))) out.push({v: 'dgNoop', label: 'Простукать стену', title: 'Встань вплотную к стене. Где кладка не такая — там и стучи.', grp: 'Камора', dis: 'встань у стены'}); });
C.walkDoX = C.walkDoX || {}; C.walkDoX.dgNoop = () => '';
})(typeof window !== 'undefined' ? window : globalThis);

/* walk_cast.js */
/* Колдовство — чары на прогулке, без «К бою!» (Ник 7.12: «да, делаем; заклинания все перепроверь»).
   В мирном ходе у героя с чарами — группа «Чары»: только то, что он знает, и только то, что в тишине к месту.
   • Свои и на себя из боевых (лечение, щиты, кожа, отвары, ускорение, оберег…) — творятся тем же путём, что в бою,
     на себя или на самого израненного своего рядом; что легло (щит, кожа, оберег) держится до конца прогулки.
   • Чутьё (Засечь зло — у всех вер, Чувствовать животных, нежить, Гороскоп): отметки на миникарте — где враг, засада, зверь, нежить.
   • Чувствовать яд, Открыть секреты: ловушки — видны; в каморе — «!» у тайной стены без проверки.
   • Поиск трав, Найти потерянное, Гипноз: травы проявляются, нить — к тому, за чем пришли.
   • Ветер-разведчик, Звериная речь: округа видна на восемь шагов вокруг своих до конца прогулки.
   • Тихий шаг: отряд идёт тенью — Скрытность выше до конца прогулки.
   • Поиск лжи, Чуять ложь: у дела «найти виноватого» — над лжецом знак.
   • Личина — фигурка меняется сразу; Отвод глаз — свидетели не видят, кто колдует и кто бьёт.
   Колдовать в городе на виду — как с оружием: кто увидел, запомнил (ночью — подозрение). Сила — как обычно, по цене чар.
   Без DOM: кнопки — C.walkActsX, дело — C.walkDoX.wcast. */
(function (G) {
'use strict';
const B = G.B, C = G.C, R = G.R;
if (!B || !C || !B.Spells || !C.walkActsX) return;
const S_ = B.Spells, BF = B.BF;
const gOf = g => g || C.__g || (C._walkG && C._walkG()) || null;
const nm = u => String((u && (u.name || (u.ref && u.ref.name))) || '').split(',')[0];
const lg = (S, t, k) => { try { B.log(S, t, k || ''); } catch (e) {} };
const SP = id => (G.DATA && DATA.spellById && DATA.spellById[id]) || null;
const KIND = id => (C.OUTCAST || {})[id] || null;
const FIELD = new Set(['sense', 'traps', 'secrets', 'herbs', 'trace', 'scout', 'truth', 'veil', 'lichina', 'map', 'sense2']);
const SUMMON = /Встаёт|встают|призыв|Призыв|вызыв|Вызов/;
const HEALISH = s => KIND(s.id) === 'heal' || /хит/.test(s.effect || '') && /(Возвращает|затягиваются|лечит|восстанавл)/i.test(s.effect || '');
const ownSp = (S, s) => s && (s.targets === 'self' || s.targets === 'ally') && S_.battleUsable(s) && !SUMMON.test(s.effect || '');
const peace = S => S && S.walk && !S.walk.fight && !S.walk.armed;
const cost = (h, s) => { try { return R.spellCost(h, s); } catch (e) { return s.cost || 1; } };
const hint = (S, x, label, col, rad) => { if (!x) return; S.walk.hints = (S.walk.hints || []).filter(H => !(H.c === x.c && H.r === x.r && H.label === label)).concat([{c: x.c, r: x.r, rad: rad || 2, col: col || '#ffd36a', label}]); };

/* ---------- кнопки ---------- */
C.walkActsX.push((S, u, out, g) => { if (!peace(S) || !u || u.ai || !u.ref || !B.active(u) || u.ref.bare) return; const h = u.ref; g = gOf(g);
  (h.spells || []).forEach(id => { const s = SP(id); if (!s) return; const k = KIND(id), own = ownSp(S, s); if (!own && !FIELD.has(k)) return;
    const c = cost(h, s), dis = (u.power != null ? u.power : h.power || 0) < c ? `нужно ${c} Силы` : '';
    out.push({v: 'wcast', p: id, label: s.name, title: (s.effect || '').slice(0, 220), grp: 'Чары', dis}); }); });

/* ---------- что делает чара на поле ---------- */
const party = S => S.units.filter(x => x.side === 'party' && x.ref && B.active(x) && x.c != null);
const posOf = x => (x.c != null ? {c: x.c, r: x.r} : x.jfPos || null);
const within = (u, x, d) => { const p = posOf(x); return p && B.dist(u, p) <= d; };
const EVIL = x => x.side === 'foe' || (x.civ && (x.civ.hostile || x.civ.k === 'jfoe')) || x.nechist || x.undead;
const BEAST = x => (x.civ && x.civ.k === 'beast') || (x.ref && x.ref.group === 'звери') || x.group === 'звери';
const DEAD = x => x.undead || x.nechist || (x.ref && ['нежить', 'нечисть', 'духи'].includes(x.ref.group));
const markUnits = (S, u, f, d, label, col) => { const L = S.units.filter(x => x !== u && !x.dead && f(x) && within(u, x, d)); L.forEach(x => hint(S, posOf(x), label, col, 1)); return L.length; };
const FX = {
  sense: (S, u, s, g) => { const id = s.id; let n = 0, what = '';
    if (/zhivotnyh/.test(id)) { n = markUnits(S, u, BEAST, 50, 'зверь', '#c8a070'); (S.wildSpots || []).forEach(q => { const x = B.cell(S, q.c, q.r); if (x && x.wf && x.wf.k === 'track') { hint(S, x, 'след', '#c8a070', 1); n++; } }); what = n ? `чует зверьё: ${n === 1 ? 'один' : 'несколько'} рядом — отметки на миникарте` : 'зверья поблизости нет'; }
    else if (/zrenie_dush/.test(id)) { n = markUnits(S, u, x => x.side !== 'party' && !x.undead, 15, 'живой', '#e8e0c0'); what = n ? 'видит живых сквозь стены и кусты  — отметки на миникарте' : 'живых рядом нет'; }
    else if (/nezhit/.test(id)) { n = markUnits(S, u, DEAD, 15, 'нежить', '#a0a0ff'); what = n ? 'чует мёртвое — отметки на миникарте' : 'мёртвых рядом нет'; }
    else { n = markUnits(S, u, EVIL, 15, 'зло', '#ff7a5a'); what = n ? `чует недоброе: ${n === 1 ? 'кто-то один' : 'несколько'} — отметки на миникарте` : 'дурного рядом никто не замышляет'; }
    try { if (g) g.sense = Math.max(g.sense || 0, (g.day || 0) + 1); } catch (e) {} return what; },
  traps: (S, u) => { let n = 0; (S.walk.jfTraps || []).forEach(T => { if (T.done) return; T.seen = 1; const x = B.cell(S, T.c, T.r); if (x && !x.wf) { x.wf = {k: 'find', lb: 'ловушка', jf: 'trap'}; (S.wildSpots = S.wildSpots || []).push({c: x.c, r: x.r}); } hint(S, T, 'ловушка', '#ff9a3a', 1); n++; });
    Object.values(S.field.cells).forEach(x => { if (x.trap && !x.trapSeen && B.dist(u, x) <= 10) { x.trapSeen = 1; hint(S, x, 'ловушка', '#ff9a3a', 1); n++; } });
    return n ? 'чует яд и железо — ловушки отмечены' : 'ни яда, ни ловушек рядом'; },
  secrets: (S, u, s, g) => { let n = FX.traps(S, u) !== 'ни яда, ни ловушек рядом' ? 1 : 0; const d = g && g.dungeon;
    if (S.walk.dg && d && C.dgHints) { (d.edges || []).filter(e => e.secret && !e.found && (e.a === d.at || e.b === d.at)).forEach(e => { d.hintSeen = d.hintSeen || {}; d.hintSeen[d.at + ':' + e.id] = nm(u); n++; }); S.walk.dgHintSaid = 1; C.dgHints(S, g); }
    (S.wildSpots || []).forEach(q => { const x = B.cell(S, q.c, q.r); if (x && x.wf && x.wf.k === 'find' && !x.wf.done) { hint(S, x, 'тайник', '#ffd36a', 1); n++; } });
    return n ? 'видит скрытое: тайники, ловушки, тайные ходы отмечены' : 'тайного здесь нет'; },
  herbs: (S, u) => { let n = 0; (S.wildSpots || []).forEach(q => { const x = B.cell(S, q.c, q.r); if (x && x.wf && (x.wf.k === 'herb' || x.wf.jf === 'herb') && !x.wf.done) { x.wf.seen = 1; hint(S, x, 'травы', '#7fd06a', 1); n++; } });
    return n ? 'находит травы — отмечены на поле' : 'нужных трав здесь не растёт'; },
  trace: (S, u) => { const W = S.walk; let x = W.jfT ? B.cell(S, W.jfT.c, W.jfT.r) : null;
    if (!x) (S.wildSpots || []).some(q => { const y = B.cell(S, q.c, q.r); if (y && y.wf && y.wf.k === 'find' && !y.wf.done) { x = y; return true; } return false; });
    if (!x) { const t = (W.hints || [])[0]; if (t) x = t; }
    if (!x) return 'нить вьётся и гаснет: здесь ничего не ждёт'; hint(S, x, 'нить', '#ffd36a', 2); return 'нить тянется — туда, где ждёт искомое'; },
  scout: (S, u) => { S.walk.scout = {rad: 8}; try { if (BF && BF.touch) BF.touch(S); } catch (e) {} return 'округа как на ладони — на восемь шагов вокруг своих'; },
  sense2: (S, u, s) => { if (/dalnee_zrenie/.test(s.id)) { S.walk.scout = {rad: Math.max(10, (S.walk.scout || {}).rad || 0)}; try { if (BF && BF.touch) BF.touch(S); } catch (e) {} return 'глаз видит вдвое дальше — округа открыта'; }
    if (/zrenie_nezhiti/.test(s.id)) { const n = markUnits(S, u, x => x.side !== 'party', 15, 'кто-то', '#a0a0ff'); return n ? 'глазами мёртвых видит всех вокруг  — отметки на миникарте' : 'вокруг ни души'; }
    (S.units || []).filter(x => x.side === 'party' && x.ref).forEach(x => { x.ref._walkSilent = 1; }); S.walk.silent = 1; return 'отряд идёт тенью: шаги не слышны'; },
  truth: (S, u, s, g) => { const j = g && C.Q && S.walk.jf ? C.Q.byId(g, S.walk.jf) : null; S.walk.truth = 1;
    if (j && j.kind === 'investigate') { const c = S.units.find(x => x.civ && x.civ.jf === 'sus' && x.civ.si === j.culprit); if (c && B.dist(u, c) <= 10) { hint(S, c, 'лжёт', '#ff7a5a', 1); return 'слышит ложь — один из троих врёт, знак над ним'; } return 'тот, кто врёт, далеко — подойти ближе'; }
    return 'ложь будет слышна — в разговорах сегодня не обманут'; },
  veil: (S, u) => { u.fx = u.fx || {}; u.fx.veil = {n: 999}; return 'кажется чужим: кто глянет — не узнает'; },
  map: (S, u) => 'знает, где стоит, и куда ведут тропы',
  lichina: (S, u) => { try { if (C.walkRefresh) C.walkRefresh(S, u); } catch (e) {} return ''; }
};
/* Тихий шаг — Скрытность выше, пока идёт прогулка */
if (R.skill) { const sk0 = R.skill; R.skill = function (h, skill) { const v = sk0.apply(this, arguments); return h && h._walkSilent && (skill === 'Скрытность' || skill === 'Бесшумность') ? v + 5 : v; }; }
if (C.walkFinish) { const wf0 = C.walkFinish; C.walkFinish = function (g, S) { try { (S && S.units || []).forEach(x => { if (x.ref) delete x.ref._walkSilent; }); } catch (e) {} return wf0.apply(this, arguments); }; }
/* разведка — видно вокруг своих */
if (BF && BF.vis) { const vis0 = BF.vis; BF.vis = function (S) { const v = vis0.apply(this, arguments); try { if (v && S && S.walk && S.walk.scout) { const R0 = S.walk.scout.rad || 8; const v2 = Object.assign({}, v);
      S.units.filter(x => x.side === 'party' && x.ref && x.c != null && !x.dead).forEach(p => { for (let dr = -R0; dr <= R0; dr++) for (let dc = -R0 - 1; dc <= R0 + 1; dc++) { const x = B.cell(S, p.c + dc, p.r + dr); if (x && B.dist(p, x) <= R0 && !v2[x.c + ',' + x.r]) v2[x.c + ',' + x.r] = 1; } }); return v2; } } catch (e) {} return v; }; }
/* отвод глаз — свидетели не видят */
if (C.walkWitness) { const ww0 = C.walkWitness; C.walkWitness = function (S, h) { if (h && h.fx && h.fx.veil) return []; return ww0.apply(this, arguments); }; }

C.walkDoX.wcast = function (S, u, a, t, g) { g = gOf(g); const s = SP(a && a.p); const h = u && u.ref; if (!s || !h || !peace(S)) return 'Не сейчас.'; if (!(h.spells || []).includes(s.id)) return 'Таких чар не знает.';
  const c = cost(h, s), pw = u.power != null ? u.power : h.power || 0; if (pw < c) return `Не хватает Силы: нужно ${c}.`;
  const k = KIND(s.id); let said = '';
  if (ownSp(S, s) && !FIELD.has(k)) {
    /* боевые свои — тем же путём, что в бою: на себя или на израненного своего */
    let tg = u; if (s.targets === 'ally') { const P = party(S).filter(x => B.dist(x, u) <= 6); if (HEALISH(s)) tg = P.slice().sort((a2, b2) => (a2.hp / a2.hpMax) - (b2.hp / b2.hpMax))[0] || u; }
    const fx0 = Object.assign({}, tg.fx || {}), thp0 = tg.thp || 0, hp0 = tg.hp; S.acted = false;
    try { S_.cast(S, u, s, tg); } catch (e) { if (C.BF_DEBUG) console.error(e); return 'Чары сорвались.'; }
    Object.keys(tg.fx || {}).forEach(key => { if (!fx0[key] || tg.fx[key] !== fx0[key]) { tg.fx[key].n = Math.max(tg.fx[key].n || 0, 999); } });
    if (tg.ref && tg !== u) tg.ref.hp = Math.min(tg.ref.hpMax, Math.max(tg.ref.hp || 0, tg.hp));
    if (tg.ref && tg === u) h.hp = Math.min(h.hpMax, Math.max(h.hp || 0, u.hp));
    said = tg.hp > hp0 ? '' : (tg.thp || 0) > thp0 ? '' : '';
    h.power = u.power != null ? u.power : Math.max(0, (h.power || 0) - c);
  } else {
    /* вне боя: что даёт сама игра (если можно сейчас) — и что видно на поле */
    let done = false; try { if (C.outCast && C.outCastOpts && k !== 'herbs' && k !== 'map') { const o = (C.outCastOpts(g, h, s.id) || []).find(x => !x.why); if (o) { const r = C.outCast(g, h, s.id, o.arg); if (r && !r.err) { done = true; if (r.text) said = r.text; } } } } catch (e) {}
    if (!done) h.power = Math.max(0, (h.power || 0) - c);
    if (u.power != null) u.power = h.power;
    const f = FX[k]; const what = f ? f(S, u, s, g) : ''; lg(S, `${nm(u)} творит «${s.name}»${what ? ': ' + what : ''}.`, 'buff');
    if (said && k !== 'lichina') { /* текст игры — не повторяем на поле, он уже в журнале игры */ }
  }
  S.walk.min = (S.walk.min || 0) + 2; S.acted = true;
  /* на виду — как с оружием: кто увидел, запомнил */
  try { const Wk = S.walk; if (!Wk.wild && !Wk.dg && C.walkWitness && !(u.fx && u.fx.veil)) { const ws = C.walkWitness(S, u); if (ws.length) { lg(S, `${nm(ws[0].f)} видит, как ${nm(u)} творит чары, — и отводит глаза, запоминая.`, 'bad'); Wk.sus = Wk.sus || {}; Wk.sus[u.id] = Wk.rnd; } } } catch (e) {}
  return ''; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* walk_ux.js */
/* Колдовство — на поле прогулки и дела видно, куда идти и что творится (Ник 7.12: «не видно, куда идти; где значок Цель?
   где радиусы шумов? нет меню инвентаря; пропали диалоги — выводить окно общения»).
   • Цель: на месте дела — круг «где-то здесь» (примерно, шире самой цели: точно покажет свидетель); подозреваемые, главы
     дворов, получатель — подписаны над головой кругом. За краем экрана — стрелка (как у прочих меток).
   • Шум: C.walkNoiseR — на сколько шагов слышно того, кто ходит (ui рисует круг «слышно»): крадучись — шаг, шагом — три,
     бегом — шесть; тяжёлый доспех — шаг лишний; «Тихий шаг» — тише.
   • «Сума и снаряжение» — кнопка на поле: окно героя (ui).
   • Разговор на поле (расспросить, надавить, заплатить, обвинить, мирить, передать) — окном с лицом собеседника (S.walk.talkPop).
   Без DOM. */
(function (G) {
'use strict';
const B = G.B, C = G.C, R = G.R;
if (!B || !C || !C.walkActsX) return;
C.walkNoiseR = function (S, u) { if (!u || !u.ref) return 0; let r = u.gait === 'run' ? 6 : (u.crouch || u.gait === 'sneak') ? 1 : 3;
  try { const b = u.ref.eq && u.ref.eq.body && R.item(R.baseId(u.ref.eq.body)); if (b && b.def >= 5 && !u.ref.bare) r += 1; } catch (e) {}
  if (u.ref._walkSilent) r = Math.max(0, r - 2); return r; };
C.walkActsX.push((S, u, out) => { if (!S.walk || !u || u.ai || !u.ref || u.ref.kind === 'merc') return;
  out.push({v: 'inv', label: 'Сума и снаряжение', title: 'Окно героя: переодеться, взять из сумы, поесть. В драке — только оружие и щит.', grp: 'Прогулка'}); });
C.walkDoX = C.walkDoX || {}; C.walkDoX.inv = () => '';
/* разговор — окном */
const TALK = ['jfAsk', 'jfPay', 'jfPress', 'jfSus', 'jfAccuse', 'jfPeace', 'jfPeaceF', 'jfGive', 'jfFree', 'jfSick', 'sosTalk'];
const wrapTalk = () => TALK.forEach(v => { const f0 = C.walkDoX[v]; if (!f0 || f0._tp) return; const f = function (S, u, a, t) { const L0 = (S.log || []).length, tp0 = S.walk && S.walk.talkPop; if (S.walk) S.walk.talkPop = null; const r = f0.apply(this, arguments);
    try { if (S.walk && S.walk.talkPop) return r; /* разговор сам собрал окно (вопрос — ответ) */ if (S.walk && !S.walk.talkPop && tp0 && false) S.walk.talkPop = tp0; const tt = t || (a && a.t != null ? (S.units || []).find(x => x.id === a.t) : null); const lines = (S.log || []).slice(L0).map(x => x && x.t).filter(x => typeof x === 'string' && x.trim());
      if (lines.length && S.walk) S.walk.talkPop = {name: tt ? String(tt.name || '').split(',')[0] : '', face: tt ? (tt.portrait || (tt.civ && tt.civ.face) || '') : '', lines}; } catch (e) {}
    return r; }; f._tp = 1; C.walkDoX[v] = f; });
wrapTalk(); if (C.walkDo) { const wd0 = C.walkDo; C.walkDo = function () { wrapTalk(); return wd0.apply(this, arguments); }; }
/* цель на поле дела */
if (C.jfSetup) { const js0 = C.jfSetup; C.jfSetup = function (S, g, j) { const r = js0.apply(this, arguments);
  try { const W = S.walk; if (!W || !j) return r; const H = (x, label, col, rad) => { if (x) W.hints = (W.hints || []).filter(h => h.label !== label || h.c !== x.c || h.r !== x.r).concat([{c: x.c, r: x.r, rad: rad || 2, col: col || '#ffd36a', label}]); };
    const who = {sus: 'подозреваемый', head: 'глава двора', rcp: 'получатель', sick: 'больной', vic: null};
    (S.units || []).forEach(u => { const k = u.civ && u.civ.jf; if (k && who[k]) H(u, who[k], '#e8d8a0', 1); });
    if (W.jfT && !['investigate', 'peace'].includes(j.kind)) { let q = (String(j.id).split('').reduce((a, ch) => a + ch.charCodeAt(0), 0)) % 7; const x = B.cell(S, W.jfT.c + (q % 3) - 1, W.jfT.r + ((q >> 1) % 3) - 1) || W.jfT; H(x, 'цель где-то здесь', '#ffd36a', 6); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; }; }
/* ---------- приказы своим на поле (Ник 7.12: «как попросить напарников атаковать или что-то подобное?») ----------
   «Отряду: за мной» — идут следом (как обычно); «Отряду: стоять здесь» — ждут на месте; «Отряду: напасть на …» — ближний
   видимый враг (стан, засада, зверь, нежить): свои бросаются в бой, и мирный ход становится дракой. Мирных так не тронуть. */
const hostileT = x => x && !x.dead && x.c != null && B.active(x) && (x.side === 'foe' || (x.civ && (x.civ.k === 'jfoe' || x.civ.k === 'beast' || x.civ.hostile)));
const squad = (S, u) => (S.units || []).filter(x => x.side === 'party' && x.ref && B.active(x) && x !== u && (x.ai || (S.walk && S.walk.fw && !x.pet && C.fwFollowers && (C.fwFollowers(S, u).includes(x) || (x.hold && C.fwSameOwner && C.fwSameOwner(x, u)))))); /* свои герои — в свободной ходьбе (free_walk.js) */
C.walkActsX.push((S, u, out) => { const W = S.walk; if (!W || !u || u.ai || !u.ref) return; const ms = squad(S, u).filter(x => x.ai || !W.fight); if (!ms.length) return;
  if (!W.fight) { const hold = ms.some(m => m.hold); out.push({v: 'ordHold', label: hold ? 'Отряду: за мной' : 'Отряду: стоять здесь', title: hold ? 'Наёмники снова идут следом.' : 'Наёмники ждут на месте, пока не позовёшь.', grp: 'Отряд', on: hold ? 1 : 0}); }
  const vis = x => { try { return !(B.bfHidden && B.bfHidden(S, x)); } catch (e) { return true; } };
  const T = (S.units || []).filter(x => hostileT(x) && vis(x) && B.dist(u, x) <= 14).sort((a, b) => B.dist(u, a) - B.dist(u, b))[0];
  if (T) out.push({v: 'ordAtk', t: T.id, label: `Отряду: напасть на ${String(T.name || 'врага').split(',')[0].toLowerCase()}`, title: 'Свои бросаются на ближнего врага — и начинается драка.', grp: 'Отряд'}); });
C.walkDoX.ordHold = (S, u) => { const ms = squad(S, u); const on = !ms.some(m => m.hold); ms.forEach(m => { m.hold = on ? 1 : 0; });
  try { B.log(S, on ? `${String(u.name).split(',')[0]}: «Стойте здесь. Ждите».` : `${String(u.name).split(',')[0]}: «За мной!»`, ''); } catch (e) {} return ''; };
C.walkDoX.ordAtk = (S, u, a, t) => { const T = t || S.units.find(x => x.id === (a && a.t)); if (!hostileT(T)) return 'Некого.'; const W = S.walk;
  const grp = T.civ && T.civ.grp; S.units.filter(x => x === T || (grp && x.civ && x.civ.k === 'jfoe' && x.civ.grp === grp && B.active(x) && x.c != null)).forEach(f => { f.side = 'foe'; f.ai = true; f.morale = true; if (f.civ) { f.civ.hostile = 1; delete f.civ.waiting; } if (S.order && !S.order.includes(f.id)) S.order.push(f.id); });
  S.units.filter(x => x.side === 'party' && x.ai).forEach(m => { m.hold = 0; m.focus = T.id; });
  W.alarm = W.alarm || (W.rnd || 0) + 1; W.hot = 1; W.fight = (W.rnd || 0) + 1;
  try { B.log(S, `${String(u.name).split(',')[0]}: «Бей!» — и свои бросаются на ${String(T.name).split(',')[0].toLowerCase()}.`, 'bad'); } catch (e) {} return ''; };
/* стоять — значит стоять; в драке — бить того, на кого указали, пока он жив */
{ const ai0 = B.ai; B.ai = function (S, u) { try { if (S && S.walk && u && u.side === 'party' && u.ai) {
      if (!S.walk.fight && u.hold) { S.acted = true; return; }
      if (S.walk.fight && u.focus) { const T = S.units.find(x => x.id === u.focus); if (!T || !B.active(T)) delete u.focus; else if (B.dist(u, T) > 1 && B.goNear) { B.goNear(S, u, T); } } } } catch (e) {}
  return ai0.apply(this, arguments); }; }
/* ---------- отряд идёт цепочкой за героем, в такт, а не пошагово (Ник 7.12: «как в Ультиме 6 бегала четвёрка за героем —
   это ж и лаги уберёт») ----------
   На прогулке без драки: герой сделал ход — наёмники тут же встают на его след (через клетку друг от друга), без своих ходов
   и без поиска пути. «Стоять здесь» — стоят. В драке — каждый сам, как в бою. */
const CHAIN = {gap: 2};
{ const mvC = B.move; B.move = function (S, u, c, r) { let path = null, from = null;
    try { if (S && S.walk && !S.walk.fight && u && u.side === 'party' && !u.ai && u.ref) { from = {c: u.c, r: u.r}; const RC = B.reach(S, u), x = RC[B.key(c, r)]; path = x && x.path ? x.path : [from, {c, r}]; } } catch (e) { path = null; }
    const res = mvC.apply(this, arguments);
    try { if (path && S.walk && !S.walk.fight && (u.c !== from.c || u.r !== from.r)) { const W = S.walk; W.trail = (W.trail || []);
        const stepped = path.slice(0, -1).filter(p => !(p.c === u.c && p.r === u.r)); for (const p of stepped) W.trail.unshift({c: p.c, r: p.r}); W.trail = W.trail.slice(0, 40);
        const ms = (C.fwFollowers ? C.fwFollowers(S, u) : S.units.filter(x => x.side === 'party' && x.ai && x.ref && B.active(x) && !x.hold && x.c != null)).sort((a, b) => B.dist(a, from) - B.dist(b, from)); /* в свободной ходьбе — и свои герои того же игрока (free_walk.js) */
        const taken = new Set([B.key(u.c, u.r)]); let k = CHAIN.gap - 1;
        ms.forEach(m => { let spot = null;
          for (; k < W.trail.length && !spot; k += 1) { const p = W.trail[k]; const key = B.key(p.c, p.r), oc = B.unitAt(S, p.c, p.r); if (taken.has(key) || (oc && oc !== m) || !B.passable(S, p.c, p.r)) continue; spot = p; }
          if (!spot) return; taken.add(B.key(spot.c, spot.r)); m.c = spot.c; m.r = spot.r; m._chain = W.rnd || 0; m.face = u.face; k += CHAIN.gap - 1; });
        try { if (B.BF && B.BF.touch) B.BF.touch(S); } catch (e) {} } } catch (e) { if (C.BF_DEBUG) console.error(e); }
    return res; }; }
/* кто идёт цепочкой — своего хода на прогулке не тратит (ни пути, ни шагов — лагов нет) */
{ const aiC = B.ai; B.ai = function (S, u) { try { if (S && S.walk && !S.walk.fight && u && u.side === 'party' && u.ai && u.ref && !u.hold && (S.walk.trail || []).length) { S.acted = true; return; } } catch (e) {} return aiC.apply(this, arguments); }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* free_walk.js */
/* Колдовство — свободная ходьба вне драки (Ник 7.12: «наш режим перемещения пошаговый даже в мирном режиме — из-за этого всё
   идёт рывками: каждый (наёмники, стража, прохожие, звери) по очереди считает путь и анимирует шаг. В Ультиме 6 ты бегаешь
   в реальном времени, а в бою включается пошаговость»).
   • Вне драки (город, округа, место дела, камора по карте) нет очереди ходов, бюджета шагов и «Дальше»: клик по клетке — герой
     идёт весь путь (u.fwTo), свои — цепочкой за ним (walk_ux.js). Мир идёт тактами (C.fwBeat): за такт идущий делает шаг
     (бегом — два, крадучись — шаг через такт, грязь и чаща — медленнее), шесть тактов — круг прогулки (C.walkTick: время,
     жители, стража, псы, засады, рыбалка). На каждом шаге — глаза и уши (C.walkSense: засада, стан, ловушки, зверь);
     случилось что-то — заметили, крик, засада, ловушка, заговорили, драка — герой встаёт.
   • Мирные ходят пачкой в круге: путь к цели считается один раз и по нему — шаг за шагом (B.goNear на прогулке —
     без B.walkDist по всему полю на каждого).
   • Кнопки на прогулке — без «основного действия»: что по смыслу занимает время (основное действие) — проходит круг.
     «Переждать» — постоять круг-другой (вместо прежнего «Дальше»), рыбалка идёт сама, пока снасть в воде.
   • Драка (S.walk.fight): раунды, как в бою, но в очереди только те, кого драка касается — враги и свои не дальше
     C.FW.FIGHT_R клеток от врага; остальные (u.fwOut) ходят свободно, подошёл — втянулся. Кончилась — снова свободно.
   • Сеть: хозяин считает такты за всех идущих; игрок шлёт «иду сюда» своим героем (ui.js). Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !C || !B.BF || !C.walkTick || !C.walkSetup) return;
const K = C.FW = Object.assign({BEAT: 6, FIGHT_R: 12, IDLE: 12, PATH_N: 12000, WAIT: 3}, C.FW || {});
const key = (c, r) => c + ',' + r;
const nm = u => String((u && u.name) || '').split(/[,(]/)[0].trim();
const act = u => !!u && B.active(u) && u.c != null;
const gOf = () => (C._walkG && C._walkG()) || C.__g || null;
const ownerOf = (g, u) => { if (!u || !u.ref) return null; const n = g && g.net; if (!n || !n.own) return 'p0'; return n.own[u.ref.id] || (u.ai || u.ref.kind === 'merc' ? (n.leader || 'p0') : 'p0'); };

/* ---------- когда ходим свободно ---------- */
C.fwOn = S => !!(S && S.walk && !S.walk.fight && !S.over);
C.fwFree = (S, u) => !!(S && S.walk && !S.over && u && u.side === 'party' && act(u) && (!S.walk.fight || u.fwOut));
const foesOf = S => S.units.filter(x => x.side === 'foe' && act(x));
const nearFight = (S, u, R0) => foesOf(S).some(f => B.dist(f, u) <= (R0 || K.FIGHT_R));

/* ---------- путь: A* по клеткам поля, один раз на цель ---------- */
/* o.unit — кто идёт (своим нельзя сквозь врагов, мирные расступаются); o.near — дойти до соседней клетки цели */
C.fwPath = function (S, from, to, o) {
  o = o || {}; const F = S.field, u = o.unit, max = o.max || K.PATH_N;
  if (!B.cell(S, from.c, from.r) || !to) return null;
  const goalCell = B.cell(S, to.c, to.r);
  const foeAt = {}; if (u && u.side === 'party') S.units.forEach(x => { if (x.side === 'foe' && act(x) && !x.down) foeAt[key(x.c, x.r)] = 1; });
  const pass = x => x && !B.blockAt(S, x) && !foeAt[key(x.c, x.r)] && !(o.avoid && o.avoid[key(x.c, x.r)]);
  const freeEnd = x => { const oc = B.unitAt(S, x.c, x.r); return !oc || oc === u; };
  let goals = null;
  if (o.near) { goals = new Set(B.neigh(to.c, to.r).map(p => B.cell(S, p.c, p.r)).filter(x => pass(x)).map(x => key(x.c, x.r))); if (goalCell && pass(goalCell)) goals.add(key(to.c, to.r)); }
  else if (!goalCell || !pass(goalCell) || !freeEnd(goalCell)) { // занято или не пройти — встать рядом
    goals = new Set(); for (let rad = 1; rad <= 3 && !goals.size; rad++) Object.values(F.cells).forEach(x => { if (B.dist(x, to) === rad && pass(x) && freeEnd(x)) goals.add(key(x.c, x.r)); });
    if (!goals.size) return null; }
  const isGoal = (c, r) => goals ? goals.has(key(c, r)) : (c === to.c && r === to.r);
  if (isGoal(from.c, from.r)) return [{c: from.c, r: from.r}];
  const h = (c, r) => B.dist({c, r}, to);
  // куча по f
  const heap = [], push = n => { heap.push(n); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p].f <= n.f) break; heap[i] = heap[p]; i = p; } heap[i] = n; };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { let i = 0; for (;;) { let l = 2 * i + 1, r = l + 1, m = i; if (l < heap.length && heap[l].f < (m === i ? last.f : heap[m].f)) m = l; if (r < heap.length && heap[r].f < (m === i ? last.f : heap[m].f)) m = r; if (m === i) break; heap[i] = heap[m]; i = m; } heap[i] = last; } return top; };
  const gs = {}, prev = {}, k0 = key(from.c, from.r); gs[k0] = 0; push({c: from.c, r: from.r, g: 0, f: h(from.c, from.r)});
  let n = 0, end = null;
  while (heap.length && n++ < max) {
    const x = pop(), kx = key(x.c, x.r); if (x.g > gs[kx]) continue;
    if (isGoal(x.c, x.r) && (o.near || freeEnd(B.cell(S, x.c, x.r)))) { end = kx; break; }
    for (const p of B.neigh(x.c, x.r)) { const y = B.cell(S, p.c, p.r); if (!pass(y)) continue;
      const kp = key(p.c, p.r), gv = x.g + (B.costAt(S, y) || 1); if (gs[kp] != null && gs[kp] <= gv) continue;
      gs[kp] = gv; prev[kp] = kx; push({c: p.c, r: p.r, g: gv, f: gv + h(p.c, p.r)}); } }
  if (!end) return null;
  const path = []; for (let k = end; k != null; k = prev[k]) { const [c, r] = k.split(',').map(Number); path.unshift({c, r}); }
  return path;
};

/* ---------- ход от имени героя (свой ход на время действия; бой не сбивается) ---------- */
C.fwAs = function (S, u, fn) {
  if (!S.order.includes(u.id)) S.order.push(u.id);
  const k = {cur: S.cur, m: S.moved, a: S.acted, b: S.bonus, f: S.freeHit, at: S.attacked, sd: S.sneakDone};
  S.cur = S.order.indexOf(u.id); S.moved = 0; S.acted = false; S.bonus = false; S.freeHit = {}; S.attacked = false; S.sneakDone = {};
  let r; try { r = fn(); } finally { S._fwSt = {acted: !!S.acted, bonus: !!S.bonus, moved: S.moved || 0};
    S.cur = k.cur; S.moved = k.m; S.acted = k.a; S.bonus = k.b; S.freeHit = k.f; S.attacked = k.at; S.sneakDone = k.sd; }
  return r;
};

/* ---------- что случилось за шаг: тогда — стоп ---------- */
const STOP_CLS = new Set(['bad', 'buff', 'kill', 'round', 'death']);
const mark = (S, u) => { const W = S.walk; return {last: S.log[S.log.length - 1], fight: W.fight, alarm: W.alarm, hp: u ? u.hp : 0, inv: W.inv ? W.inv.until : null, hail: Object.keys(W.hail || {}).length, hints: (W.hints || []).length, pop: W.talkPop, over: S.over, end: W.end}; };
const newLines = (S, m) => { const i = m.last ? S.log.lastIndexOf(m.last) : -1; return S.log.slice(i + 1); };
/* why: '' — ничего; иначе — почему встали */
const happened = (S, m, u, mine) => { const W = S.walk; if (S.over !== m.over || W.end !== m.end) return 'over'; if (W.fight && !m.fight) return 'fight'; if (W.alarm && !m.alarm) return 'alarm';
  if (u && (u.hp < m.hp || !act(u))) return 'hurt'; if (W.talkPop && W.talkPop !== m.pop) return 'talk';
  if (Object.keys(W.hail || {}).length !== m.hail) return 'hail'; if ((W.hints || []).length !== m.hints) return 'hint';
  if (W.inv && W.inv.until !== m.inv && !W.fight) return 'noise';
  const L = newLines(S, m); if (L.some(l => STOP_CLS.has(l.cls) && (!mine || !u || l.cls === 'bad' || l.cls === 'kill' || String(l.t).includes(nm(u))))) return 'log';
  return ''; };

/* ---------- глаза и уши на каждом шаге (засада, стан, ловушки, зверь — job_field.js, wild_walk.js) ---------- */
C.walkSenseX = C.walkSenseX || [];
C.walkSense = function (S, u) { (C.walkSenseX || []).forEach(f => { try { if (S.walk && !S.over) f(S, u); } catch (e) { if (C.BF_DEBUG) console.error(e); } }); };

/* ---------- куда идти ---------- */
C.fwGo = function (S, u, c, r, o) {
  if (!C.fwFree(S, u)) return 'Сейчас не время ходить.';
  if (u.lying) return 'Сперва встаньте.';
  if (u.conds && (u.conds.held || u.conds.rooted || u.conds.stuck)) return 'Не сдвинуться с места.';
  const path = C.fwPath(S, u, {c, r}, {unit: u, near: !!(o && o.near)});
  if (!path) { delete u.fwTo; return 'Туда не пройти.'; }
  if (path.length < 2) { delete u.fwTo; return ''; }
  const end = path[path.length - 1];
  u.fwTo = {c: end.c, r: end.r, path, i: 0, mv: 1 - Math.min(0.999, pace(u)), /* первый шаг — в тот же такт, что клик (Ник 9.12: «после клика долго») */ w: 0, act: (o && o.act) || null};
  S.walk.fw = 1; S.walk.fwIdle = 0;
  return '';
};
C.fwStop = (S, u) => { if (u) delete u.fwTo; else (S.units || []).forEach(x => { delete x.fwTo; }); };
C.fwIdle = function (S, n) { if (!C.fwOn(S)) return 'Сейчас не до того.'; S.walk.fwIdle = n || K.IDLE; S.walk.fw = 1; return ''; };
C.fwBusy = S => !!(S && S.walk && !S.over && ((S.units || []).some(u => u.fwTo && C.fwFree(S, u)) || (C.fwOn(S) && ((S.walk.fwIdle || 0) > 0 || (S.units || []).some(u => u.fishing && act(u))))));

/* скорость за такт: шаги за круг / шесть (бегом — вдвое, крадучись — вполовину; замедлен — вполовину) */
const pace = u => { const st = Math.max(1, (u.steps || 6) - (u.conds && u.conds.slow ? Math.ceil((u.steps || 6) / 2) : 0)); return st / K.BEAT; };
const occ = (S, p, u) => { const o = B.unitAt(S, p.c, p.r); return o && o !== u ? o : null; };
const passable = (S, o, u) => !o || o.down || o.side === u.side || (o.side === 'civ' && u.side === 'party');
/* один шаг идущего; что вышло: 'step' | 'arrive' | 'wait' | 'stop' */
function stepUnit(S, u, res) {
  const T = u.fwTo; if (!T || !T.path) { delete u.fwTo; return 'stop'; }
  T.mv = Math.min(4, (T.mv || 0) + pace(u));
  let moved = 0;
  while (T.mv >= 1 && T.i < T.path.length - 1) {
    // следующая свободная клетка пути: сквозь мирных и своих можно, встать — только на пустую
    let k = T.i + 1, blocked = false;
    while (k < T.path.length) { const o = occ(S, T.path[k], u); if (!o) break; if (!passable(S, o, u)) { blocked = true; break; } k++; }
    if (k >= T.path.length) { /* цель занята — дошли, встали рядом */ delete u.fwTo; return moved ? 'arrive' : 'arrive'; }
    const nx = T.path[k], cell = B.cell(S, nx.c, nx.r);
    if (blocked || !cell || B.blockAt(S, cell)) { T.w = (T.w || 0) + 1; if (T.w > K.WAIT) { /* в обход занятой клетки; не вышло трижды — встать (Ник 8.12, сейв дня 99: «не могу ходить дальше» — «Идёт» без конца) */
        T.av = Object.assign({}, T.av || {}, {[nx.c + ',' + nx.r]: 1}); T.rp = (T.rp || 0) + 1; if (T.rp > 3) { delete u.fwTo; res.why = res.why || ''; return 'stop'; }
        const p = C.fwPath(S, u, {c: T.c, r: T.r}, {unit: u, avoid: T.av}); if (!p || p.length < 2) { delete u.fwTo; return 'stop'; } Object.assign(T, {path: p, i: 0, w: 0}); } return moved ? 'step' : 'wait'; }
    let cost = 0; for (let j = T.i + 1; j <= k; j++) { const y = B.cell(S, T.path[j].c, T.path[j].r); cost += (y && B.costAt(S, y)) || 1; }
    if (T.mv < Math.min(cost, 3)) break; // грязь, чаща: копим шаг
    const m0 = mark(S, u), from = {c: u.c, r: u.r}, n0 = S.fxn || 0;
    const ok = C.fwAs(S, u, () => { S.moved = Math.max(0, (u.steps || 6) - cost); return B.move(S, u, nx.c, nx.r); });
    // шаги — разом со всеми (показ не ждёт по очереди)
    (S.evq || []).forEach(e => { if (e.n > n0 && e.kind === 'move') e.par = 1; });
    if (!ok || (u.c === from.c && u.r === from.r)) { T.w = (T.w || 0) + 1; if (T.w > K.WAIT) { delete u.fwTo; return 'stop'; } break; }
    T.mv -= cost; moved++;
    const at = T.path.findIndex(p => p.c === u.c && p.r === u.r); if (at >= 0) T.i = at; else { /* сдвинуло (ловушка, плетень) — путь заново */ const p = C.fwPath(S, u, {c: T.c, r: T.r}, {unit: u}); if (!p) { delete u.fwTo; return 'stop'; } Object.assign(T, {path: p, i: 0}); }
    C.walkSense(S, u);
    const why = happened(S, m0, u, true);
    if (why) { res.why = res.why || why; delete u.fwTo; return 'stop'; }
    if (S.walk && S.walk.fight && u.fwOut && nearFight(S, u)) { joinFight(S, u); return 'stop'; }
  }
  if (T.i >= T.path.length - 1) { delete u.fwTo; return 'arrive'; }
  return moved ? 'step' : 'wait';
}

/* ---------- такт ---------- */
C.fwBeat = function (S) {
  const out = {moved: 0, arrived: [], stopped: [], fight: false, tick: false};
  const W = S && S.walk; if (!W || S.over) return out;
  C.fwPeace(S);
  const walkers = S.units.filter(u => u.fwTo && C.fwFree(S, u));
  for (const u of walkers) { if (S.over) break; if (!u.fwTo || !C.fwFree(S, u)) continue;
    const T = u.fwTo, res = {}, r = stepUnit(S, u, res);
    if (r === 'step' || r === 'arrive') { out.moved++; if (u.fwTo) u.fwTo.st = 0; }
    if (r === 'wait' && u.fwTo && (u.fwTo.st = (u.fwTo.st || 0) + 1) > 24) { delete u.fwTo; out.stopped.push({u, why: ''}); B.log(S, `${String(u.name || '').split(',')[0]}: дальше не пройти — путь загорожен.`, ''); }
    if (r === 'arrive') out.arrived.push({u, act: T.act});
    if (r === 'stop') out.stopped.push({u, why: res.why || ''});
    if (W.fight && !W.fwFight) { out.fight = true; C.fwFightStart(S, u); } }
  if (S.over) return out;
  if (W.fight) { // драка: свободные ходят, время — раундами драки
    S.units.forEach(u => { if (u.side === 'party' && u.fwOut && act(u) && nearFight(S, u)) joinFight(S, u); });
    return out; }
  // мир: шесть тактов — круг
  if ((W.fwIdle || 0) > 0) W.fwIdle--;
  W.fwAcc = (W.fwAcc || 0) + 1;
  if (W.fwAcc >= K.BEAT) { W.fwAcc = 0; out.tick = true; const m0 = mark(S, null);
    C.walkTick(S);
    const why = happened(S, m0, null, false);
    if (why && why !== 'hint') { S.units.forEach(u => { if (u.fwTo) { out.stopped.push({u, why}); delete u.fwTo; } }); if (why !== 'log' || newLines(S, m0).some(l => l.cls === 'bad')) W.fwIdle = 0; }
    if (W.fight && !W.fwFight) { out.fight = true; C.fwFightStart(S, null); } }
  return out;
};
/* круг целиком (действие заняло время) */
C.fwRound = function (S) { const W = S.walk; if (!C.fwOn(S)) return; W.fwAcc = 0; C.walkTick(S); if (W.fight && !W.fwFight) C.fwFightStart(S, null); };
/* до конца: для проверок и хозяина без окна */
C.fwRun = function (S, max) { let n = 0; const all = {arrived: [], stopped: [], fight: false};
  while (C.fwBusy(S) && n++ < (max || 600)) { const o = C.fwBeat(S); all.arrived.push(...o.arrived); all.stopped.push(...o.stopped); if (o.fight) { all.fight = true; break; } if (S.over) break; }
  all.beats = n; return all; };

/* ---------- драка с частичным участием (Ник 7.12, как в D&D) ---------- */
function joinFight(S, u) { delete u.fwOut; delete u.fwTo; if (!S.order.includes(u.id)) S.order.push(u.id); B.log(S, `${nm(u)} подходит к драке.`, 'round'); }
C.fwFightStart = function (S, actor) {
  const W = S.walk; if (!W || !W.fight || W.fwFight) return false;
  W.fwFight = W.fight; W.fwIdle = 0; S.round = 1;
  const foes = foesOf(S); S.units.forEach(f => { if (f.side === 'foe' && !S.order.includes(f.id)) S.order.push(f.id); });
  const party = S.units.filter(u => u.side === 'party' && act(u));
  let inv = party.filter(u => !foes.length || nearFight(S, u));
  if (!inv.length && party.length) { const sorted = party.slice().sort((a, b) => Math.min(...foes.map(f => B.dist(f, a))) - Math.min(...foes.map(f => B.dist(f, b)))); inv = [sorted[0]]; }
  party.forEach(u => { if (inv.includes(u)) { delete u.fwOut; delete u.fwTo; } else u.fwOut = 1; if (!S.order.includes(u.id)) S.order.push(u.id); });
  if (actor && inv.includes(actor)) { S.cur = S.order.indexOf(actor.id); S.moved = 0; S.acted = false; S.bonus = false; S.freeHit = {}; S.attacked = false; S.sneakDone = {}; }
  else { S.cur = -1; B.next(S); }
  return true;
};
/* драка кончилась — снова свободно */
C.fwPeace = function (S) { const W = S && S.walk; if (!W || W.fight || !W.fwFight) return; W.fwFight = 0; (S.units || []).forEach(u => { delete u.fwOut; }); };
/* в очереди драки — только те, кого она касается: далёкий свой пропускает раунд и ходит свободно; подошёл — втянулся */
{ const st0 = B.startTurn; B.startTurn = function (S, u) {
  try { if (S && S.walk && S.walk.fight && u && u.side === 'party' && u.fwOut) { if (act(u) && nearFight(S, u)) joinFight(S, u); else return false; } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return st0.apply(this, arguments); }; }
{ const ce0 = B.checkEnd; B.checkEnd = function (S) { const r = ce0.apply(this, arguments); try { if (S && S.walk && !S.walk.fight) C.fwPeace(S); } catch (e) {} return r; }; }

/* ---------- мирные: путь один раз — и по нему шаг за шагом ---------- */
const PATHS = new WeakMap(); // S → Map(id → {k, v, p}) — не в состояние боя (не уходит в сеть и сохранение)
const cacheOf = S => { let m = PATHS.get(S); if (!m) { m = new Map(); PATHS.set(S, m); } return m; };
const gn0 = B.goNear;
B.goNear = function (S, u, t) {
  if (!(S && S.walk && !S.walk.fight && u && u.side === 'civ' && t && t.c != null && u.c != null)) return gn0.apply(this, arguments);
  try { return civNear(S, u, t); } catch (e) { if (C.BF_DEBUG) console.error(e); return gn0.apply(this, arguments); }
};
function civNear(S, u, t) {
  if (B.dist(u, t) <= 1) return true;
  const M = cacheOf(S), tk = key(t.c, t.r), v = S.bfTerrV || 0; let P = M.get(u.id);
  const fresh = () => { const p = C.fwPath(S, u, t, {near: 1, unit: u, max: 6000}); P = p ? {k: tk, v, p} : {k: tk, v, p: null}; M.set(u.id, P); };
  if (!P || P.k !== tk || P.v !== v) fresh();
  if (!P.p) return false;
  let i = P.p.findIndex(p => p.c === u.c && p.r === u.r); if (i < 0) { fresh(); if (!P.p) return false; i = 0; }
  const left = (u.steps || 6) - (S.moved || 0) - (u.conds && u.conds.slow ? Math.ceil((u.steps || 6) / 2) : 0);
  let j = i, cost = 0; const cand = [];
  while (j + 1 < P.p.length) { const x = B.cell(S, P.p[j + 1].c, P.p[j + 1].r); if (!x || B.blockAt(S, x)) { M.delete(u.id); break; }
    cost += B.costAt(S, x) || 1; if (cost > left) break; j++; const o = B.unitAt(S, x.c, x.r); if (!o) cand.push(j); else if (o.side !== u.side && !o.down) break; }
  for (let q = cand.length - 1; q >= 0; q--) { const p = P.p[cand[q]]; if (B.move(S, u, p.c, p.r)) break; }
  return B.dist(u, t) <= 1;
}

C.fwSameOwner = (a, b) => { const g = gOf(); return ownerOf(g, a) === ownerOf(g, b); };
/* ---------- кто идёт цепочкой за героем ----------
   наёмники — за героем вожатого (в одиночной игре — за любым); в свободной ходьбе — и свои герои того же игрока */
C.fwFollowers = function (S, lead) {
  const W = S.walk, g = gOf(), own = ownerOf(g, lead), lp = (g && g.net && g.net.leader) || 'p0';
  return S.units.filter(x => x !== lead && x.side === 'party' && x.ref && act(x) && !x.hold && !x.fwTo && !x.lying && !x.fwOut === !lead.fwOut &&
    (x.ai ? (!(g && g.net) || own === lp) : !!(W && W.fw) && !x.pet && ownerOf(g, x) === own));
};

/* ---------- действие на прогулке: что заняло время ---------- */
C.fwAfter = function (S, st) { if (!st || !C.fwOn(S)) return; if (st.acted) C.fwRound(S); };

G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* dg_rooms.js */
/* Колдовство — подземелье по карте: камора живая, карта под рукой (Ник 7.12: «самое гигантское и самое скучное подземелье,
   и карта та классная пропала»; «просто пусто было вообще»).
   • Дела в каждой каморе: на поле одна–три метки по виду подземелья (пещера, шахта, курган, руины, логово, копи) —
     тайник, старая ловушка, следы, кости с поклажей, надпись, спящая тварь, лужа с чем-то на дне, грибы и мох, обвал,
     старый очаг, ниша с подношением, рудная жила, брошенный инструмент. Подойди — кнопка; проверка навыка — и исход в
     журнал (и в блок рассказчика). Сделанное помнится на каморе (d.rooms[i].dgx) — назад придёшь, второй раз не обшаришь.
   • Обстановка каморы (ящики, бочки, лежанки, гробы, урны, осыпь, котёл, ниша…) — «Осмотреть» рядом, раз на вещь.
   • «Карта подземелья» — кнопка в каморе: та же карта, что в окне подземелья, во весь экран поверх поля (dungeon_map.js);
     щелчок по пройденной каморе без врагов — отряд переходит туда сразу, по уже пройденным ходам (время — как за переходы).
     В сети переход — решение вожатого.
   • Вошли в новую (ещё не виденную) камору — сперва окно подземелья: общая карта и что за камора, кнопка «Пройти по каморе»
     (dg_mapmode.js); в виденные — сразу поле.
   Без DOM, кроме открытия карты (C.dgFieldMapOpen — в браузере). Ник 7.12. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !C || !B.BF || !C.walkActsX || !C.dgWalkBegin) return;
const DG = g => g && g.dungeon;
const lg = (S, t, cls) => { if (t) B.log(S, t, cls || ''); };
const nm = u => String((u && u.name) || '').split(',')[0];
const hsh = s => { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const key = (c, r) => c + ',' + r;
const gOf = g => g || (C._walkG && C._walkG()) || C.__g || null;
const ck = (u, stat, skill, dc) => { const h = u.ref || u, r = R.d(20), tot = r + (R.mod ? R.mod((h.stats || {})[stat] || 10) : 0) + (R.skill && skill ? R.skill(h, skill) : 0); return {ok: r === 20 || (r !== 1 && tot >= dc), r, tot}; };
const has = id => { try { return !!R.item(id); } catch (e) { return false; } };
const give = (u, id) => { if (!u.ref || !has(id)) return ''; u.ref.inv = u.ref.inv || []; u.ref.inv.push(id); return R.item(id).name.toLowerCase().replace(/,? ?\d.*$/, '').replace(/\s*\(.*\)\s*$/, ''); }; // имя без чисел (Ник: интерфейс словами)
const pick = (a, q) => a[q % a.length];
const price = v => (R.priceText ? R.priceText(v) : v + ' мм');
const purse = (g, m) => { if (g && m > 0) g.purse = (g.purse || 0) + m; };
const hurt = (S, u, d) => { try { B.damage(S, u, Math.max(1, Math.min(d, (u.hp || 1) - 1)), 'подземелье'); } catch (e) { u.hp = Math.max(1, (u.hp || 1) - d); } };
const lvl = d => Math.max(1, (d && d.lvl) || 1);

/* ---------- дела по видам подземелий ---------- */
const DEEDS = {
  tainik: {lb: 'тайник', btn: 'Пошарить под камнем', skill: ['wis', 'Поиск'], dc: 12,
    ok: (S, u, d, g, q) => { const m = (8 + (q % 25)) * lvl(d), it = pick(['bz_persten', 'bz_kolco', 'agat', 'yantar', 'nozh', 'zele_lecheniya', 'bz_busina'], q >> 3); purse(g, m); const n = q % 2 ? give(u, it) : '';
      return `${nm(u)} выворачивает плоский камень — под ним тряпица, а в ней ${price(m)}${n ? ' и ' + n : ''}. Кто-то прятал на чёрный день — и не вернулся.`; },
    no: (S, u) => `${nm(u)} ворочает камни, сбивает пальцы — только мокрицы да холодная глина.`},
  lovushka: {lb: 'старая ловушка', btn: 'Разрядить старую ловушку', skill: ['dex', 'Ловкость рук'], dc: 12,
    ok: (S, u) => { const n = give(u, pick(['verevka_konoplyanaya_15', 'verevka', 'nozh'], hsh(u.id))); return `${nm(u)} нащупывает жилу у самого пола и тихо снимает спуск. Ржавое лезвие так и остаётся в стене${n ? '; ' + n + ' — в суму' : ''}.`; },
    no: (S, u) => { hurt(S, u, 2 + R.d(4)); return `Щелчок — ${nm(u)} отдёргивает руку, да поздно: ржавый зуб полоснул по пальцам.`; }, bad: 1},
  sledy: {lb: 'следы', btn: 'Прочесть следы', skill: ['wis', 'Выживание'], dc: 11,
    ok: (S, u, d) => { const boss = (d.rooms || []).find(r => r.type === 'boss' && !r.cleared); return `${nm(u)} присаживается над пылью: ${boss && !d.seen[boss.id] ? 'тяжёлые следы уходят вглубь, к логову, — хозяин здесь ходит часто' : 'кто-то шёл здесь недавно, торопился и волок что-то за собой'}. Кровь на камне — не своя.`; },
    no: (S, u) => `${nm(u)} разглядывает пол — затоптано, ничего не понять.`},
  kosti: {lb: 'кости', btn: 'Разобрать кости и поклажу', skill: ['wis', 'Внимательность'], dc: 11,
    ok: (S, u, d, g, q) => { const it = pick(['nozh', 'fakel', 'zele_lecheniya', 'bz_zerkalce', 'luchina_puchok_10', 'tr_obereg'], q); const n = give(u, it), m = (3 + q % 12) * lvl(d); purse(g, m);
      return `Кости в истлевшей одёже, ремень, сума. ${nm(u)} перебирает: ${n ? n + ', ' : ''}в кошеле ${price(m)}. Кто ты был — уже не скажешь.`; },
    no: (S, u) => `${nm(u)} трогает кости — они рассыпаются в пальцах. Сума пустая, давно обобрали.`},
  nadpis: {lb: 'надпись', btn: 'Разобрать надпись на стене', skill: ['int', 'История'], dc: 13,
    ok: (S, u, d, g) => { try { if (C.spiritAdd) C.spiritAdd(g, 1, 'старые письмена'); } catch (e) {} return pick([`${nm(u)} разбирает резы: «Кто войдёт с огнём — уйдёт с огнём. Кто с жадностью — останется». Ниже — чьи-то зарубки, много.`,
      `${nm(u)} шепчет вслух выцарапанное: «Здесь шли трое. Дошёл один». Кто-то потом добавил: «Не дошёл никто».`, `Старые знаки — счёт мер и чей-то оберег. ${nm(u)} узнаёт руку мастера-каменщика: здесь когда-то работали, а не прятались.`], hsh(d.seed + d.at)); },
    no: (S, u) => `${nm(u)} водит пальцем по резам — знаки стёрты, смысла не поймать.`},
  zver: {lb: 'спит тварь', btn: 'Прокрасться мимо твари', skill: ['dex', 'Скрытность'], dc: 12,
    ok: (S, u, d) => `${nm(u)} обходит спящую тварь по стенке — ${pick(['летучие мыши висят гроздью и не шелохнутся', 'огромная крыса дёргает усом во сне', 'змея свернулась кольцом на тёплом камне'], hsh(d.seed + d.at))}. Ни звука.`,
    no: (S, u) => { hurt(S, u, 1 + R.d(3)); return `Под ногой хрустит — тварь взвивается, кусает ${nm(u)} за руку и уносится во тьму.`; }, bad: 1},
  luzha: {lb: 'лужа', btn: 'Достать что-то со дна лужи', skill: ['dex', 'Атлетика'], dc: 11,
    ok: (S, u, d, g, q) => { const n = give(u, pick(['bz_kolco', 'bz_busina', 'agat', 'tr_visochnoe_koltso', 'bz_persten'], q)); return `${nm(u)} закатывает рукав и шарит в ледяной воде — ${n ? 'со дна блестит ' + n : 'попадается только склизкий камень'}.`; },
    no: (S, u) => `Вода ледяная, дно уходит из-под пальцев — ${nm(u)} отступает с мокрым рукавом и пустой ладонью.`},
  griby: {lb: 'грибы и мох', btn: 'Собрать грибы и мох', skill: ['wis', 'Знахарство'], dc: 11,
    ok: (S, u, d, g, q) => { const a = give(u, 'griby_1_funt'), b = give(u, pick(['koren_paporotnika', 'polyn', 'kaplya_rosy', 'pahuchiy_tsvetok'], q)); return `${nm(u)} срезает бледные шляпки и седой мох со стены — ${[a, b].filter(Boolean).join(', ')}. Для зелий сгодится.`; },
    no: (S, u) => `${nm(u)} нюхает бледные грибы и откладывает: такими только травиться.`},
  obval: {lb: 'обвал', btn: 'Разобрать обвал', skill: ['str', 'Атлетика'], dc: 12, min: 15,
    ok: (S, u, d, g, q) => { const m = (5 + q % 20) * lvl(d), n = q % 3 ? give(u, pick(['tr_rzhavyi_mech', 'zhelezo_1_ed', 'nozh'], q)) : ''; purse(g, m); return `${nm(u)} отваливает камни один за другим. Под завалом — придавленный когда-то путник: ${n ? n + ', ' : ''}${price(m)} в истлевшем кошеле.`; },
    no: (S, u) => `Камни не поддаются — ${nm(u)} отступает, когда сверху сыплется пыль. Не стоит.`},
  ochag: {lb: 'старый очаг', btn: 'Осмотреть старый очаг', skill: ['wis', 'Выживание'], dc: 10,
    ok: (S, u, d, g, q) => { const m = (2 + q % 8) * lvl(d); purse(g, m); return `Зола холодная, но не древняя: ${nm(u)} находит обглоданные кости, обрывок сапога и в золе ${price(m)}. Тут ночевали — и ушли в спешке.`; },
    no: (S, u) => `${nm(u)} ворошит холодную золу — давно погасло, ничего.`},
  nisha: {lb: 'ниша с подношением', btn: 'Взять подношение из ниши', skill: ['wis', 'Религия'], dc: 12,
    ok: (S, u, d, g, q) => { const m = (6 + q % 18) * lvl(d); purse(g, m); return `${nm(u)} шепчет слово мёртвым и только потом берёт: ${price(m)} старой чеканки. В нише остаётся щепоть соли — так правильно.`; },
    no: (S, u, d, g, q) => { const m = (6 + q % 18) * lvl(d); purse(g, m); try { if (C.spiritAdd) C.spiritAdd(g, -1, 'взяли у мёртвых без слова'); } catch (e) {} return `${nm(u)} сгребает ${price(m)} из ниши, не сказав ни слова. По спине — холодок, будто кто-то смотрит.`; }, bad: 1},
  zhila: {lb: 'рудная жила', btn: 'Отбить руду из жилы', skill: ['str', 'Атлетика'], dc: 12, min: 20,
    ok: (S, u) => { const n = [give(u, has('mednaya_ruda') ? 'mednaya_ruda' : 'zhelezo_1_ed'), give(u, 'zhelezo_1_ed')].filter(Boolean); return `${nm(u)} бьёт по жиле — сыплется рыжая крошка, выпадают куски получше: ${n.join(', ')}.`; },
    no: (S, u) => `${nm(u)} колотит камень, пока не немеют руки, — жила пустая, отработанная.`},
  instr: {lb: 'брошенный инструмент', btn: 'Перебрать брошенный инструмент', skill: ['int', 'Ремесло'], dc: 10,
    ok: (S, u, d, g, q) => { const n = give(u, pick(['zhelezo_1_ed', 'nozh', 'fakel', 'luchina_puchok_10'], q)); return `Сломанные кирки, клин, рукавица. ${nm(u)} отбирает годное: ${n || 'ничего толкового'}. Работали тут недолго — бросили вдруг.`; },
    no: (S, u) => `${nm(u)} перебирает ржавчину — всё в труху.`},
  urna: {lb: 'черепки', btn: 'Разобрать черепки с золой', skill: ['wis', 'Внимательность'], dc: 11,
    ok: (S, u, d, g, q) => { const m = (4 + q % 14) * lvl(d), n = q % 3 === 0 ? give(u, pick(['tr_bronzovaya_fibula', 'tr_visochnoe_koltso', 'bz_busina'], q)) : ''; purse(g, m); return `В разбитой корчаге — зола и ${price(m)}${n ? ', а с ними ' + n : ''}. Кого-то здесь проводили, как положено.`; },
    no: (S, u) => `Черепки да зола. ${nm(u)} отряхивает руки.`},
};
const BY_KIND = {
  peshchera: ['griby', 'luzha', 'zver', 'kosti', 'sledy', 'obval', 'tainik', 'ochag'],
  shakhta: ['zhila', 'obval', 'instr', 'kosti', 'lovushka', 'ochag', 'sledy', 'tainik'], kopi: ['zhila', 'obval', 'instr', 'kosti', 'lovushka', 'ochag'],
  kurgan: ['nisha', 'nadpis', 'kosti', 'urna', 'lovushka', 'tainik', 'zver'], kapishche: ['nisha', 'nadpis', 'urna', 'kosti', 'tainik', 'sledy'],
  ruiny: ['nadpis', 'tainik', 'ochag', 'kosti', 'lovushka', 'nisha', 'zver', 'luzha'], logovo: ['kosti', 'sledy', 'zver', 'griby', 'obval', 'ochag'],
  _: ['tainik', 'kosti', 'sledy', 'nadpis', 'luzha', 'griby', 'obval', 'ochag', 'zver']};
/* обстановка: что за вещь и что за ней */
const FURN = {crate: 'ящик', barrels: 'бочки', bed: 'лежанку', table: 'стол', cauldron: 'котёл', urns: 'урны', coffin: 'гроб', dslab: 'плиту', niche: 'нишу', grave: 'могилу', rubble: 'осыпь', barrow: 'тачку', cairn: 'тур', dladder: 'лестницу'};
const FURN_TX = {crate: ['Гнилые доски, мышиный помёт и черепки.', 'Пусто — выгребли до вас.'], barrels: ['На дне — прокисшая жижа.', 'Пустые, рассохшиеся.'], bed: ['Солома, тряпьё, вши.', 'Под тюфяком — ничего, кроме сырости.'],
  table: ['Объедки, глиняная кружка, сальный огарок.', 'Нацарапаны чьи-то счёты — давние.'], cauldron: ['Пригорелое варево — свежее, чем хотелось бы.', 'Котёл холодный, на дне — кости.'], urns: ['Зола и черепки.', 'Пепел — и больше ничего.'],
  coffin: ['Крышка сдвинута — внутри только прах.', 'Гроб пуст: того, кто лежал, унесли или ушёл сам.'], dslab: ['Плита тяжёлая, на ней стёртые знаки.', 'Под плитой — сухая земля.'], niche: ['Пусто, только паутина.', 'Огарок лучины и сухой венок.'],
  grave: ['Холм осел, знак сгнил.', 'Земля рыхлая — копали недавно.'], rubble: ['Камень и пыль.', 'Из-под осыпи торчит истлевшая рукоять.'], barrow: ['Колесо лопнуло, в кузове — порода.', 'Пустая тачка, ручки вытерты до блеска.'], cairn: ['Камни сложены в тур — не трогать.', 'Под верхним камнем — щепоть соли.'], dladder: ['Ступени гнилые — держат еле-еле.', 'Наверху — дыра в небо, не пролезть.']};
const FURN_FIND = ['bz_igla', 'bz_busina', 'luchina_puchok_10', 'nozh', 'bz_zerkalce'];

/* ---------- раскладка дел на поле каморы ---------- */
const stateOf = (d, at) => { const r = d.rooms[at]; if (!r) return {done: {}, f: {}}; r.dgx = r.dgx || {done: {}, f: {}}; r.dgx.done = r.dgx.done || {}; r.dgx.f = r.dgx.f || {}; return r.dgx; };
C.dgDeeds = function (S, g) {
  const d = DG(g); if (!d || !S || !S.walk || !S.walk.dg) return [];
  const at = d.at, st = stateOf(d, at), q0 = hsh(d.seed + '|dgx|' + at), pool = BY_KIND[d.kind] || BY_KIND._;
  const n = 1 + (q0 % 3), kinds = []; for (let i = 0; kinds.length < n && i < 12; i++) { const k = pool[(q0 + i * 5 + (q0 >> 7)) % pool.length]; if (!kinds.includes(k)) kinds.push(k); }
  const cs = Object.values(S.field.cells).filter(z => z.room === at && z.t === 'floor' && !z.wf && !B.unitAt(S, z.c, z.r) && !B.neigh(z.c, z.r).some(p => { const y = B.cell(S, p.c, p.r); return y && y.cor != null; }))
    .sort((a, b) => hsh(q0 + key(a.c, a.r)) - hsh(q0 + key(b.c, b.r)));
  const out = []; S.wildSpots = S.wildSpots || [];
  kinds.forEach((k, i) => { const id = k + i; if (st.done[id]) return; const z = cs.find(c => !out.some(o => B.dist(o, c) < 3)); if (!z) return;
    z.wf = {k: 'dgx', x: k, id, lb: DEEDS[k].lb}; S.wildSpots.push({c: z.c, r: z.r}); out.push(z); });
  return out;
};
/* после раскладки каморы (dg_walk.js C.dgSpots) — и дела */
{ const sp0 = C.dgSpots; C.dgSpots = function (S, g) { const r = sp0.apply(this, arguments); try { if (!(S.wildSpots || []).some(q => { const x = B.cell(S, q.c, q.r); return x && x.wf && x.wf.k === 'dgx'; })) C.dgDeeds(S, g); } catch (e) { if (C.BF_DEBUG) console.error(e); } return r; }; }

/* ---------- кнопки ---------- */
const near = (S, u, f) => [{c: u.c, r: u.r}].concat(B.neigh(u.c, u.r)).map(p => B.cell(S, p.c, p.r)).filter(x => x && f(x));
C.walkActsX.push((S, u, out, g) => { const W = S.walk; if (!W || !W.dg || W.fight || !u || u.ai || !u.ref) return; g = gOf(g); const d = DG(g); if (!d) return;
  const st = stateOf(d, d.at), used = S.acted ? 'Основное действие уже потрачено.' : '';
  near(S, u, x => x.wf && x.wf.k === 'dgx' && !x.wf.done && !st.done[x.wf.id]).slice(0, 2).forEach(x => { const D = DEEDS[x.wf.x]; if (D) out.push({v: 'dgx', p: key(x.c, x.r), label: D.btn, title: 'Проверка: ' + D.skill[1] + '. Займёт время.', grp: 'Камора', dis: used}); });
  const seen = new Set(); near(S, u, x => FURN[x.t] && !st.f[key(x.c, x.r)] && !(x.wf && x.wf.k === 'dg')).forEach(x => { if (seen.has(x.t)) return; seen.add(x.t); out.push({v: 'dgFurn', p: key(x.c, x.r), label: 'Осмотреть ' + FURN[x.t], title: 'Что тут есть — может, и ничего.', grp: 'Камора'}); });
  out.push({v: 'dgMap', label: 'Карта подземелья', title: 'Вся карта, что уже прошли: щелчок по пройденной каморе — перейти туда сразу.', grp: 'Камора'}); });
const at = (S, p) => { if (!p) return null; const [c, r] = String(p).split(',').map(Number); return B.cell(S, c, r); };
C.walkDoX.dgx = (S, u, a, t, g) => { g = gOf(g); const d = DG(g), x = at(S, a.p); if (!d || !x || !x.wf || x.wf.k !== 'dgx') return 'Тут уже ничего.'; const st = stateOf(d, d.at); if (st.done[x.wf.id]) return 'Тут уже ничего.';
  const D = DEEDS[x.wf.x]; if (!D) return 'Тут ничего.'; S.acted = true; st.done[x.wf.id] = 1; x.wf.done = 1; if (D.min) S.walk.min = (S.walk.min || 0) + D.min;
  const c = ck(u, D.skill[0], D.skill[1], D.dc + Math.floor(lvl(d) / 3)), q = hsh(d.seed + '|' + d.at + '|' + x.wf.id);
  const txt = c.ok ? D.ok(S, u, d, g, q) : D.no(S, u, d, g, q); lg(S, txt, c.ok ? 'buff' : D.bad ? 'bad' : 'round'); return ''; };
C.walkDoX.dgFurn = (S, u, a, t, g) => { g = gOf(g); const d = DG(g), x = at(S, a.p); if (!d || !x || !FURN[x.t]) return 'Нечего.'; const st = stateOf(d, d.at), k = key(x.c, x.r); if (st.f[k]) return 'Уже смотрели.';
  st.f[k] = 1; const q = hsh(d.seed + '|f|' + d.at + '|' + k), L = FURN_TX[x.t] || ['Ничего.']; let t0 = `${nm(u)} осматривает ${FURN[x.t]}. ${L[q % L.length]}`;
  if (q % 4 === 0) { const n = give(u, FURN_FIND[(q >> 3) % FURN_FIND.length]); if (n) t0 += ` Впрочем, кое-что есть: ${n}.`; }
  else if (q % 5 === 1) { const m = (1 + q % 6) * lvl(d); purse(g, m); t0 += ` В щели — ${price(m)}.`; }
  lg(S, t0, /Впрочем|В щели/.test(t0) ? 'buff' : 'round'); return ''; };
C.walkDoX.dgMap = () => ''; // окно карты открывает ui.js (C.dgFieldMapOpen)

/* ---------- переход по карте: в пройденную камору без врагов, по пройденным ходам ---------- */
const liveFoes = r => (r.foes || []).length > 0 && !r.cleared && !r.friendly;
C.dgJumpPath = function (g, to) {
  const d = DG(g); if (!d || to == null || to === d.at || !d.rooms[to]) return null; if (!d.seen[to] || liveFoes(d.rooms[to])) return null;
  const ok = e => (!e.secret || e.found) && !(e.lock && !e.open);
  const prev = {[d.at]: null}, q = [d.at];
  while (q.length) { const x = q.shift(); if (x === to) break; d.edges.forEach(e => { if (!ok(e) || (e.a !== x && e.b !== x)) return; const y = e.a === x ? e.b : e.a; if (y in prev || !d.seen[y] || liveFoes(d.rooms[y])) return; prev[y] = x; q.push(y); }); }
  if (!(to in prev)) return null; const path = []; for (let y = to; y != null; y = prev[y]) path.unshift(y); return path;
};
C.dgJumpWhy = function (g, to) { const d = DG(g); if (!d) return 'Подземелья нет.'; if (to === d.at) return 'Вы и так здесь.'; const r = d.rooms[to]; if (!r || !d.seen[to]) return 'Туда ещё не ходили.';
  if (liveFoes(r)) return 'Там враги — так просто не пройти.'; if (d.pending || liveFoes(d.rooms[d.at] || {})) return 'Сперва разберитесь здесь.'; if (!C.dgJumpPath(g, to)) return 'Пройденного пути туда нет: запертая дверь или враги на дороге.'; return ''; };
C.dgJump = function (g, to) { const why = C.dgJumpWhy(g, to); if (why) return why; const d = DG(g), path = C.dgJumpPath(g, to), hops = path.length - 1;
  d.from = path[path.length - 2]; d.at = to; d.steps = (d.steps || 0) + hops; d.knock = null; d.msg = [];
  try { if (C.passH) C.passH(g, (C.HOURS && C.HOURS.dungeonStep || 1) * hops); } catch (e) {}
  return ''; };
C.walkDoX.dgJump = (S, u, a, t, g) => { g = gOf(g); const to = +a.p; const why = C.dgJumpWhy(g, to); if (why) return why; const d = DG(g), rn = ((d.rooms[to] || {}).name || 'камору').toLowerCase();
  C.dgJump(g, to); lg(S, `Отряд идёт знакомыми ходами — в ${rn}.`, 'round'); S.walk.end = {k: 'dg', res: 'next'}; S.over = 'walk'; return ''; };
/* кнопку перехода видно только из окна карты: в walkDo она проверяется по списку кнопок — добавим её туда невидимо */
{ const wa0 = C.walkActs; C.walkActs = function (S, u) { const out = wa0.apply(this, arguments); try { if (S && S.walk && S.walk.dg && !S.walk.fight && u && !u.ai) { const g = gOf(), d = DG(g); if (d) d.rooms.forEach(r => { if (r.id !== d.at && d.seen[r.id]) out.push({v: 'dgJump', p: String(r.id), label: '', hidden: 1, grp: '_'}); }); } } catch (e) {} return out; }; }
{ const bp0 = B.bfPanel; B.bfPanel = function () { const L = bp0.apply(this, arguments); return Array.isArray(L) ? L.filter(x => !(x.k === 'tw' && x.v === 'dgJump')) : L; }; }

/* ---------- дошёл до края поля по ходу — дальше, в ту камору (Ник 7.12, s79: «карта не двигается»: дойдя до края, отряд
   упирался в темноту — кнопки перехода не было, если край — пол соседней каморы или камора за ней) ---------- */
const exitTo = (S, x) => { const F = S.field, ex = F.bf && F.bf.exits; if (!x || !ex) return null; const to = ex[key(x.c, x.r)]; return to == null ? null : +to; };
const firstHop = (g, to) => { const d = DG(g), ok = e => (!e.secret || e.found); const prev = {[d.at]: null}, q = [d.at];
  while (q.length) { const x = q.shift(); if (x === to) break; d.edges.forEach(e => { if (!ok(e) || (e.a !== x && e.b !== x)) return; const y = e.a === x ? e.b : e.a; if (y in prev) return; prev[y] = x; q.push(y); }); }
  if (!(to in prev)) return null; let y = to; while (prev[y] != null && prev[y] !== d.at) y = prev[y]; return y; };
const exitChoice = (S, g, x) => { const to = exitTo(S, x); if (to == null) return null; const hop = firstHop(g, to); if (hop == null) return null; let sc = null; try { sc = C.sceneOf(g, 'dungeon'); } catch (e) { return null; }
  return (sc.choices || []).find(c => c.dgTo === hop) || (sc.choices || []).find(c => c.dgDoor === hop) || null; };
C.walkActsX.push((S, u, out, g) => { const W = S.walk; if (!W || !W.dg || W.fight || !u || u.ai || (S.field && S.field.dgWhole)) return; g = gOf(g); if (!DG(g)) return;
  const cs = [{c: u.c, r: u.r}].concat(B.neigh(u.c, u.r)).map(p => B.cell(S, p.c, p.r)); for (const x of cs) { const c = exitChoice(S, g, x); if (!c) continue;
    if (!out.some(a => a.v === 'dgAct' && a.p === c.label)) out.push({v: 'dgAct', p: c.label, label: String(c.label).replace(/\s*\([^)]*\)\s*$/, ''), title: c.label, grp: 'Камора', dis: c.dis || (c.if && !c.if(g) ? c.off || 'нельзя' : '')}); break; } });
/* в одиночной игре — шагнул на край по ходу: идём дальше сами; в сети — решает вожатый (кнопка) */
C.walkSenseX = C.walkSenseX || [];
C.walkSenseX.push((S, u) => { const W = S.walk; if (!W || !W.dg || W.fight || S.over || !u || u.ai || !u.ref) return; const g = gOf(); if (!DG(g)) return;
  if (S.field && S.field.dgWhole) return; /* всё подземелье полем — переходы по входу в камору (ниже), не по краю */
  const x = B.cell(S, u.c, u.r); if (exitTo(S, x) == null) return; const c = exitChoice(S, g, x); if (!c || c.dis || (c.if && !c.if(g))) return;
  if (g.net && g.net.own && (g.net.own[u.ref.id] || 'p0') !== (g.net.leader || 'p0')) { if (!W._exitSaid) { W._exitSaid = 1; lg(S, 'Ход ведёт дальше — куда идти отряду, решает вожатый.', 'round'); } return; }
  if (u.fwTo) delete u.fwTo; const e = C.walkDoX.dgAct(S, u, {v: 'dgAct', p: c.label}, null, g); if (e) lg(S, e, ''); });

/* ---------- всё подземелье одним полем (Ник 7.12: «отрисуй комнаты 1 в 1, как они на карте»): вошёл ногами в другую камору —
   отряд там (d.at), по правилам подземелья: переход (время, ловушка, тревога, стража у порога). Новая камора — окно каморы;
   враги, ловушка, сюжет — окно подземелья или бой; знакомая тихая — идём дальше, не останавливаясь. В сети камору меняет вожатый. */
C.walkSenseX.push((S, u) => { const W = S.walk; if (!W || !W.dg || W.fight || S.over || !u || u.ai || !u.ref || !S.field || !S.field.dgWhole) return; const g = gOf(), d = DG(g); if (!d) return;
  const x = B.cell(S, u.c, u.r); if (!x || x.room == null || x.room === d.at) return; const to = x.room;
  if (g.net && g.net.own && (g.net.own[u.ref.id] || 'p0') !== (g.net.leader || 'p0')) return; // камору отряда меняет вожатый
  let sc = null; try { sc = C.sceneOf(g, 'dungeon'); } catch (e) { return; } const c = (sc.choices || []).find(q => q.dgTo === to);
  const back = why => { const y = B.neigh(u.c, u.r).map(p => B.cell(S, p.c, p.r)).filter(z => z && z.room !== to && B.passable(S, z.c, z.r) && !B.unitAt(S, z.c, z.r))[0]; if (y) { u.c = y.c; u.r = y.r; } delete u.fwTo; lg(S, why, 'bad'); };
  if (!c) { if (C.FW_DEBUG) console.log('нет перехода', d.at, '→', to, (sc.choices || []).map(q => q.label + (q.dgTo != null ? '→' + q.dgTo : '')).join(' | ')); return; } if (c.dis || (c.if && !c.if(g))) return back('Дальше нельзя: ' + (c.off || c.dis || 'путь закрыт') + '.');
  const seen0 = !!d.seen[to], keep = u.fwTo; let res; g._dgFoot = 1; try { res = C.choose(g, 'dungeon', c.i); } catch (e) { if (C.BF_DEBUG) console.error(e); return; } finally { delete g._dgFoot; }
  (d.msg || []).forEach(m => lg(S, Array.isArray(m) ? m[1] : m, '')); delete u.fwTo;
  const live = r => (r.foes || []).length > 0 && !r.cleared && !r.friendly;
  if (res && typeof res === 'object' && res.battle) { W.end = {k: 'dg', res}; S.over = 'walk'; return; }
  if (res && typeof res === 'string' && res !== 'dungeon') { W.end = {k: 'dg', res}; S.over = 'walk'; return; }
  if (!DG(g)) { W.end = {k: 'dg', res: 'map'}; S.over = 'walk'; return; }
  if (d.pending || live(d.rooms[d.at] || {})) { W.end = {k: 'dg', res: 'dungeon'}; S.over = 'walk'; return; }
  if (!seen0) { W.end = {k: 'dg', res: 'next', fresh: 1}; S.over = 'walk'; return; }
  d.msg = []; try { C.dgSpots(S, g); } catch (e) {}
  /* знакомая тихая камора — идём дальше, куда шли; «входит» пишем, только если здесь давно не были */
  if (keep && keep.path) u.fwTo = keep;
  if (W._dgLastIn !== d.at) lg(S, `Отряд входит: ${(((d.rooms[d.at] || {}).name) || 'камора').toLowerCase()}.`, 'round'); W._dgLastIn = d.at; });

/* ---------- новая камора: сперва окно подземелья (карта и описание) ---------- */
{ const da0 = C.walkDoX.dgAct; if (da0) C.walkDoX.dgAct = function (S, u, a, t, g) { g = gOf(g); const d = DG(g), seen0 = d ? Object.assign({}, d.seen) : {}; const r = da0.call(this, S, u, a, t, g);
    try { const E = S.walk && S.walk.end; if (E && E.k === 'dg' && E.res === 'next' && d && DG(g) && !seen0[DG(g).at]) E.fresh = 1; } catch (e) {} return r; }; }
{ const wf0 = C.walkFinish; C.walkFinish = function (g, S) { const E = S && S.walk && S.walk.dg && S.walk.end; if (E && E.k === 'dg' && E.res === 'next' && E.fresh) { try { C.walkClose(g, S); } catch (e) {} delete g.twalk; return {scene: 'dungeon'}; } return wf0.apply(this, arguments); }; }

/* ---------- карта на поле (браузер) ---------- */
C.dgFieldMapOpen = function (onPick) {
  if (typeof document === 'undefined') return; const g = gOf(window.__kldv && window.__kldv.g ? window.__kldv.g() : null), d = DG(g); if (!d || !C.dgPaint) return;
  if (C.dgMapClose) C.dgMapClose();
  const ov = document.createElement('div'); ov.id = 'dgbig';
  const wrap = document.createElement('div'); wrap.className = 'dgbmap';
  const hd = document.createElement('div'); hd.className = 'dgbname'; hd.textContent = d.name;
  const cv = document.createElement('canvas'); wrap.appendChild(cv); wrap.appendChild(hd); ov.appendChild(wrap);
  const side = document.createElement('aside'); side.className = 'dgbside';
  side.innerHTML = `<div class="dgbnews"><p>Щёлкните по пройденной каморе — отряд перейдёт туда знакомыми ходами. Где враги или запертая дверь на пути — не пройти.</p></div><div class="dgbch"></div><button class="btn dgbclose" type="button">Закрыть карту</button>`;
  ov.appendChild(side); document.body.appendChild(ov);
  const close = () => { if (ov._off) ov._off(); ov.remove(); };
  const msg = t => { const b = side.querySelector('.dgbch'); b.innerHTML = `<p class="note">${String(t).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[c])}</p>`; };
  const paint = () => { if (!cv.isConnected) return; C.dgPaint(cv, d, false, true);
    cv.onmousemove = e => { const r = cv.getBoundingClientRect(), id = cv._dgRoomAt ? cv._dgRoomAt(e.clientX - r.left, e.clientY - r.top) : null; cv.style.cursor = id != null && id !== d.at ? 'pointer' : 'default'; };
    cv.onclick = e => { e.stopPropagation(); const r = cv.getBoundingClientRect(), id = cv._dgRoomAt ? cv._dgRoomAt(e.clientX - r.left, e.clientY - r.top) : null; if (id == null) return;
      const why = C.dgJumpWhy(g, id); if (why) return msg(why); close(); onPick(id); }; };
  const key0 = e => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); } };
  ov._off = () => { window.removeEventListener('keydown', key0, true); window.removeEventListener('resize', paint); };
  window.addEventListener('keydown', key0, true); window.addEventListener('resize', paint);
  side.querySelector('.dgbclose').onclick = e => { e.stopPropagation(); close(); }; side.onclick = e => e.stopPropagation(); wrap.onclick = close;
  requestAnimationFrame(paint); return ov;
};
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* no_wed.js */
/* Колдовство — кому венца не бывает (Ник 8.12: «заслать сватов, наверно, не должно работать»): однополые — только дружба;
   уведённая героиней из весёлого дома — спасти можно, в жёны нет («обожает тебя»). Снимает сватовство, сговор,
   «взять в жёны», «повенчаться» у знакомой (kv_local) и у мастерицы (folk). Последней обёрткой sceneOf. Без DOM. */
(function (G) {
'use strict';
const C = G.C;
if (!C || !C.sceneOf) return;
const WED = /^(Посвататься|Взять в жёны|Взять в мужья|Заслать сватов|Принять сватов|Сговор|Повенчаться|Венчаться|Свадьб)|ответить «да»/i;
const heroById = (g, id) => ((g && g.heroes) || []).find(h => h.id === id) || null;
const who = (g, id) => { try {
  if (id === 'kv_local') { const r = C.kvLocOf && C.kvLocOf(g, g.kvCur); if (!r) return null; return {sex: r.sex, h: heroById(g, r.hid) || (C.alive ? C.alive(g)[0] : null), paid: /весёлого дома|из бани/.test(String(r.t || '')) || !!r.ves}; }
  if (id === 'folk' && g.folkRole && C.folkPerson) { const p = C.folkPerson(g, g.folkRole, g.loc); const r = C.relOf ? C.relOf(g, g.folkRole, g.loc) : null; if (!p) return null; return {sex: p.sex, h: heroById(g, r && r.who) || (C.alive ? C.alive(g)[0] : null), paid: false}; }
  } catch (e) {} return null; };
C.noWedWhy = (h, sex, paid) => !h || !sex ? '' : h.sex === sex ? 'same' : ''; /* уведённая героем из бани или весёлого дома — лесная жена по лесному закону (bansh_love.js): можно; героине — только дружба */
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || (id !== 'kv_local' && id !== 'folk') || !Array.isArray(sc.choices)) return sc; const w = who(g, id); if (!w) return sc;
    if (!C.noWedWhy(w.h, w.sex, w.paid)) return sc; sc.choices = sc.choices.filter(c => !(c && WED.test(String(c.label || c.t || '')))); } catch (e) {}
  return sc; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* dg_torch.js */
/* Колдовство — огни врагов под землёй (Ник 8.12: «захожу в камору, а там горят факелы, враги с факелами ходят — их же я из темноты
   видеть должен, и что они освещают вокруг своим факелом»).
   • В бою в подземелье (и ночью на поле) люди — разбойники, горцы, дикари, лесные, люди Подземья — не спящие и не видящие во тьме,
     несут факел: часовой — всегда, из прочих бодрствующих — через одного. Факел светит вокруг несущего (BF.light), освещённое
     видно издалека (bf_sight.js): отряд из темноты видит и врага, и то, что вокруг него.
   • Спящие на лежанках факелов не держат: в казарме темно, разве что очаг или светильник на стене.
   • Звери, нежить, твари Подземья видят во тьме — им огонь ни к чему.
   • Факел и на кукле врага (look.torch). Пал несущий — огонь гаснет (BF.light берёт только живых). Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !C || !C.battleStart) return;
const PEOPLE = /^(люди|степные дикари|лесные племена|народы-горцы|люди Подземья)/;
const dark = u => !!(B.darkSight && B.darkSight(u));
const asleep = u => !!((u.conds && u.conds.sleep) || u.bfWatch === 'sleep');
const grp = u => String(u.group || (u.ref && u.ref.group) || '');
C.foeTorches = function (S) {
  if (!S || !S.units || !S.field || (S.walk && !S.walk.fight)) return 0;
  const under = !!(S.field.bf && S.field.bf.kind === 'dungeon'), night = !!(S.wx && S.wx.night);
  if (!under && !night) return 0;
  let n = 0, i = 0;
  S.units.filter(u => u.side !== 'party' && u.side !== 'civ' && !u.dead && u.c != null && PEOPLE.test(grp(u)) && !dark(u) && !asleep(u) && !u.summonLeft)
    .sort((a, b) => (b.bfWatch === 'post') - (a.bfWatch === 'post')).forEach(u => { // часовой — с огнём всегда
    if (u.bfWatch === 'post' || i++ % 2 === 0) { u.torch = true; if (u.look) u.look = Object.assign({}, u.look, {torch: true}); n++; } });
  if (n && B.BF && B.BF.touch) B.BF.touch(S);
  return n;
};
const bs0 = C.battleStart;
C.battleStart = function () { const S = bs0.apply(this, arguments);
  try { const n = C.foeTorches(S); if (n && S.log) S.log.push({t: n > 1 ? 'У недругов огни: факелы в руках, и свет пляшет по стенам — их видно издалека, как и всё, что вокруг них.' : 'У одного из недругов в руке факел: свет пляшет по стенам — его видно издалека.', cls: '', round: S.round || 0, n: ''}); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return S; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* spell_range.js */
/* Колдовство — дальность боевых чар (Ник 8.12: «а чем обусловлена дальность? три и пять клеток — это же мизер; ряд спеллов
   можно пересмотреть, в основном те, что грозу кидают или стреляют чем-то; мою колдунью чуть не прирезали несколько раз»).
   Дальности пришли из правил WitchCraft в метрах, клетка — два метра. Боевые чары-снаряды и чары с неба (молния, луч, искра,
   стрела, шип, кнут, огонь с неба, звездопад) — дальше в полтора раза и не меньше двенадцати клеток (до двадцати);
   касание, «вплотную», отнятие жизни, поддержка и чары на себя — как были. Алхимические склянки — бросок рукой, как были.
   Текст описания («на 4 клетки») правится вместе с числом. Без DOM. */
(function (G) {
'use strict';
const B = G.B, R = G.R;
if (!B || !B.Spells || typeof DATA === 'undefined' || !DATA.spells) return;
const S_ = B.Spells;
const SKIP = /вплотную|касани|тянет из врага|из тела живой цели/i;
DATA.spells.forEach(s => {
  try {
    if (!s || s.retired || s._rangeUp || s.school === 'alchem' || !S_.battleUsable(s)) return;
    const tm = S_.targetMode(s); if (tm !== 'enemy' && tm !== 'area') return;
    if (!(s.kind || []).includes('damage')) return;
    if (s.area && s.area.shape === 'cone') return;
    const r = S_.range(s); if (!(r >= 4 && r <= 12)) return;
    if (SKIP.test(String(s.effect || '')) || /^(Порча|Хворь|Огневица)$/.test(s.name)) return; // порчу и хворь насылают, а не мечут
    const n = Math.min(20, Math.max(12, Math.round(r * 1.5)));
    s._range0 = s.range; s.range = n; s._rangeUp = 1;
    if (s.effect) s.effect = String(s.effect).replace(new RegExp('на ' + r + ' клетк[иау]?'), 'на ' + n + ' клеток');
  } catch (e) {}
});
G.B = B;
})(typeof window !== 'undefined' ? window : globalThis);

/* heroine_allure.js */
/* Колдовство — фигура и наряд героини работают (Ник 8.12: «нарядил Малефикту в самые дорогие наряды — ни один мужик не соблазняется;
   фигуристая дама — там должны уже слюни пускать; сделай особые варианты для телосложений с большой грудью и/или ягодицами —
   не целует их никто и никуда; хотелось бы, чтобы кто-то меня в реке подловил; никого на реку увести не вышло, даже старого Мирона;
   на колдунью с таким нарядом и фигурой чужие мужья должны приглашения на встречу кидать — если у них жёны страшные, — чтобы
   уговорить сойтись и развестись»).
   1. Телосложение в привлекательности (C.kvAttract): фигуристая — заметно, полногрудая, пышная, статная — побольше, ладная — чуть;
      у мужчины — статный. Работает везде, где мерят привлекательность: сами заговаривают (kv_flirt), уловки, ночи.
   2. Ночной генератор (C.nightGen): у кого из двоих женская пышная фигура — ему (ей) достаётся своя строка: грудь, бёдра, ягодицы —
      поцелуи, ладони, восхищение. За героиню — он тебе; за героя — ты ей. Эротика, без органов.
   3. «Позвать искупаться»: наёмники держатся поодаль (walk_dress.js) — звать можно в пределах видимости, позванный подходит сам.
   4. Подловили в реке: героиня купается на прогулке в округе — на берег выходит мужчина (рыбак, пастух, проезжий кметь, бортник):
      окно с его словами и кнопки — «Позвать в воду», «Прогнать», «Не замечать». Позвала — знакомый (kv_local) и ночь у реки
      генератором. Раз за прогулку, шанс от привлекательности.
   5. Чужой муж зовёт (событие места, C.TL_EV.kv_husband): женатый, у кого жена — не ровня ей (сварливая, рябая, постылая), тайком
      зовёт встретиться. Согласилась — знакомый, женатый (раздор в селе: razdor.js — ночи с женатыми, ушёл от жены). После встреч,
      когда он без памяти, просит: «Уйду от неё — будь со мной» — согласиться (он уходит от жены) или отказать.
   Только взрослые и разнополые; не для обетниц Ока (C.vowChaste). Без чисел в словах. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, B = G.B;
if (!R || !C) return;
C.ALLURE = Object.assign({BUILD: {figur: 1.5, polnogr: 1.3, pyshnaya: 1.3, statnaya: 1.3, ladnaya: 1.15, statny: 1.2}, RIVER_P: 0.05, RIVER_MAX: 0.25, HUSB_W: 1.1, ASK_MEETS: 3, ASK_REL: 70}, C.ALLURE || {});
const K = () => C.ALLURE;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').split(' ')[0];
const chaste = h => !!(C.vowChaste && h && C.vowChaste(h));
const adult = h => { if (!h) return false; let a = h.age; try { if (C.ageOf && h.kind !== 'merc') a = C.ageOf(h); } catch (e) {} return !(typeof a === 'number' && a < 18); };
const buildOf = (g, x) => { try { return C.buildOf ? C.buildOf(g, x) : null; } catch (e) { return null; } };

/* ---------- 1. телосложение в привлекательности ---------- */
if (C.kvAttract) { const ka0 = C.kvAttract; C.kvAttract = function (g, h) { const v = ka0.apply(this, arguments);
  try { const b = buildOf(g, h), m = b && K().BUILD[b]; if (m) return Math.round(v * m * 100) / 100; } catch (e) {} return v; }; }

/* ---------- 2. ночной генератор: пышной фигуре — своё ---------- */
const BUST = ['polnogr', 'figur', 'statnaya', 'pyshnaya'], HIPS = ['figur', 'pyshnaya', 'statnaya', 'ladnaya'];
/* he — он тебе (героиня); you — ты ей (герой) */
const ADORE = {
  bust: {he: ['Он долго не может оторваться от твоей груди: целует её медленно, жадно, будто голодный, и ты слышишь, как он шепчет что-то бессвязное.',
      'Он берёт твою грудь в ладони, взвешивает, как дорогое, и смеётся тихо, счастливо: «Боги… ну и богатство», — а потом целует, пока ты не выгибаешься ему навстречу.',
      'Он зарывается лицом между твоих грудей и затихает там, как в тепле после мороза; ты чувствуешь его дыхание и улыбку.',
      'Он не спешит: целует твою грудь по кругу, всё ближе, ближе, дразнит, пока ты сама не притягиваешь его за волосы.',
      'Его губы скользят по тяжёлой груди, и ты видишь в полумраке его глаза — шальные, как у мальчишки, которому разрешили всё.'],
    you: ['Ты не можешь оторваться от её груди — тяжёлой, тёплой; целуешь её, а она запускает пальцы тебе в волосы и смеётся: «Нравится?»',
      'Её грудь едва помещается в ладонях; она сама подаётся навстречу твоим губам и тихо стонет, закусив губу.',
      'Ты зарываешься лицом в её пышную грудь, и она обнимает тебя, прижимая к себе, как к печке в мороз.',
      'Ты целуешь её грудь медленно, по кругу, и она дышит всё чаще, а потом сама направляет тебя: «Здесь… ещё».']},
  hips: {he: ['Он ведёт ладонями по твоим бёдрам, по крутым ягодицам — и сжимает их так, что ты ахаешь, а он смеётся тебе в шею.',
      'Он опускается ниже и целует твои бёдра, ягодицы — неторопливо, с благоговением, будто молится, — и ты уже сама не знаешь, где у тебя голос.',
      'Его руки не уходят с твоих ягодиц всю ночь — держат, притягивают, гладят, — и он шепчет, что таких не видел ни у одной.',
      'Он разворачивает тебя спиной и долго целует поясницу, ямочки над ягодицами, крутой изгиб бедра, — медленно, как пьёт мёд.',
      'Он сжимает твои бёдра обеими руками и рычит, как медведь у борти: «Моя», — и ты смеёшься, а потом уже не до смеха.'],
    you: ['Ты ведёшь ладонями по её крутым бёдрам, по налитым ягодицам — и сжимаешь их так, что она ахает и тут же притягивает тебя ближе.',
      'Ты целуешь её бёдра, ямочки над ягодицами, изгиб поясницы — неторопливо, а она лежит, раскинувшись, и тихо смеётся от щекотки.',
      'Твои руки всю ночь возвращаются к её ягодицам — тяжёлым, тёплым; она шепчет: «Ну и руки у тебя… не отпускай».',
      'Она перекатывается на живот, подставляя спину и бёдра твоим губам, и вздрагивает от каждого поцелуя ниже поясницы.']}};
if (C.nightGen) { const ng0 = C.nightGen; C.nightGen = function (g, h, mode, o) { const t = ng0.apply(this, arguments);
  try { if (!t || !g || !h || mode === 'cold' || (C.adultOn && !C.adultOn())) return t; /* Ник 10.12: без взрослого режима — молчит */ o = o || {}; const p = o.p || {};
    const she = h.sex === 'f' ? h : (p.sex === 'f' ? Object.assign({}, o.ref || {}, {n: p.n, sex: 'f'}) : null); if (!she) return t;
    const b = buildOf(g, she); if (!b || !(BUST.includes(b) || HIPS.includes(b))) return t;
    const salt = (p.n || '') + '|' + day(g) + '|' + (h.id || '') + '|adore', side = h.sex === 'f' ? 'he' : 'you';
    const kind = BUST.includes(b) && HIPS.includes(b) ? (hsh(salt) % 2 ? 'bust' : 'hips') : BUST.includes(b) ? 'bust' : 'hips';
    let line = pk(ADORE[kind][side], salt + kind); if (side === 'you') line = line.replace(/\{n\}/g, first(p.n));
    /* в середину — после тела и ласк, до вершины: перед третьим с конца предложением */
    const S = t.split(/(?<=[.!?…»])\s+/); const at = Math.max(1, S.length - 3); S.splice(at, 0, line); return S.join(' '); } catch (e) { return t; }
  }; }

/* ---------- 3. «Позвать искупаться» — в пределах видимости ---------- */
const relCall = (S, u) => (S.units || []).filter(m => m !== u && m.side === 'party' && m.ref && !m.ref.bare && B.active(m) && m.c != null && B.dist(m, u) > 2 && B.dist(m, u) <= 7);
if (C.walkActsX) C.walkActsX.push((S, u, out) => { const Wk = S.walk; if (!Wk || Wk.fight || !u.ref || !u.ref.bare) return;
  const have = new Set(out.filter(a => a.v === 'dwCall').map(a => a.t)); relCall(S, u).filter(m => !have.has(m.id)).slice(0, 3).forEach(m =>
    out.push({v: 'dwCall', t: m.id, label: `Позвать искупаться: ${String(m.name || '').split(',')[0]}`, title: 'Крикнуть с воды — подойдёт сам. Вода холодная, а вдвоём веселей.', grp: 'Округа'})); });
if (C.walkDoX && C.walkDoX.dwCall) { const dc0 = C.walkDoX.dwCall; C.walkDoX.dwCall = function (S, u, a, t, g) {
  try { const m = (S.units || []).find(x => x.id === (a && a.t)) || t; if (m && u && B.dist(m, u) > 2) { const near = B.neigh(u.c, u.r).map(q => B.cell(S, q.c, q.r)).filter(z => z && B.passable(S, z.c, z.r) && !B.unitAt(S, z.c, z.r)).sort((x, y) => B.dist(x, m) - B.dist(y, m))[0]; if (near) { m.c = near.c; m.r = near.r; if (B.BF && B.BF.touch) B.BF.touch(S); } } } catch (e) {}
  return dc0.apply(this, arguments); }; }

/* ---------- 4. подловили в реке ---------- */
const RIVER_MEN = [{t: 'рыбак', say: ['«Ох… я ж только сети проверить, — говорит он и не уходит. — Вода нынче тёплая, да?»', '«Рыбы сегодня не будет, — смеётся он, не сводя глаз. — Всю распугала, русалка».']},
  {t: 'пастух', say: ['«Корову ищу… — говорит он, глядя совсем не на корову. — А нашёл вот… тебя».', '«Тут, говорят, русалки водятся. Брешут: русалки такими не бывают», — и садится на корточки у самой воды.']},
  {t: 'проезжий кметь', say: ['«Коня напоить хотел, — он спешивается, не отводя глаз. — А теперь уж и не знаю, кому из нас жарче».', '«Я бы отвернулся, — говорит он честно, — да шея не слушается».']},
  {t: 'бортник', say: ['«Медку не хочешь? — он смеётся и показывает туесок. — Хотя ты и сама будто медовая».', '«Я по пчёлам, — говорит он, присаживаясь на корягу. — Но такое увидеть — слаще мёда».']},
  {t: 'молодой охотник', say: ['«Тише, — шепчет он, — я не со зла… просто глаз отвести не могу».', '«Я за уткой шёл, — говорит он, краснея до ушей, — а тут ты. Утка пусть живёт».']}];
const bareHeroine = S => (S.units || []).find(u => u.side === 'party' && !u.ai && u.ref && u.ref.bare && u.ref.sex === 'f' && u.ref.kind !== 'merc' && B.active(u) && adult(u.ref) && !chaste(u.ref));
if (C.walkTick) { const wt0 = C.walkTick; C.walkTick = function (S) { const r = wt0.apply(this, arguments);
  try { const W = S && S.walk; if (!W || W.fight || W.dg || W.rvDone || S.over || (C.isNet && C.isNet())) return r; const u = bareHeroine(S); if (!u) return r;
    const g = C.__g || (C._walkG && C._walkG()); if (!g || g.net) return r; if ((C.isNight && C.isNight(g)) && R.rand() < 0.5) return r;
    const p = Math.min(K().RIVER_MAX, K().RIVER_P * (C.kvAttract ? C.kvAttract(g, u.ref, 28) : 1)); if (R.rand() >= p) return r;
    W.rvDone = 1; const seed = (g.day || 1) + '|' + (g.loc || '') + '|' + u.ref.id + '|rv', M = pk(RIVER_MEN, seed);
    const who = C.tlPerson ? C.tlPerson(g, {seed}, {role: 'rv', sex: 'm', sub: M.t}) : {name: 'Ждан', sex: 'm', face: '', ppl: 'nolgrim'};
    W.rvMan = {name: who.name, face: who.face, ppl: who.ppl, t: M.t, hid: u.ref.id, uid: u.id, st: pk(['maid', 'widow', 'wife'], seed + 'st')};
    const lines = [{who: 'n', text: `На берег из ивняка выходит ${M.t} — ${first(who.name)} — и замирает, увидев ${u.ref.name} в воде.`}, {who: 'o', text: pk(M.say, seed + 's')}];
    W.talkPop = {name: first(who.name), face: who.face || '', lines};
    B.log(S, `На берегу — ${M.t} ${first(who.name)}: стоит и смотрит на ${u.ref.name} в воде.`, 'round'); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; }; }
if (C.walkActsX) C.walkActsX.push((S, u, out, g) => { const W = S.walk, M = W && W.rvMan; if (!M || W.fight || !u.ref || u.ref.id !== M.hid) return;
  out.push({v: 'rvCall', label: `Позвать в воду: ${first(M.name)}`, title: 'Он сам этого хочет. Дальше — как сложится.', grp: 'Округа'},
    {v: 'rvShoo', label: `Прогнать ${first(M.name)}`, title: 'Плеснуть водой и прикрикнуть.', grp: 'Округа'},
    {v: 'rvIgnore', label: 'Не замечать', title: 'Пусть смотрит — от погляда не убудет.', grp: 'Округа'}); });
if (C.walkDoX) {
  C.walkDoX.rvShoo = (S, u) => { const W = S.walk, M = W.rvMan; if (!M) return ''; delete W.rvMan; B.log(S, pk([`Брызги, окрик — и ${first(M.name)} пятится в ивняк, смущённо смеясь.`, `«Иди, иди, — ${u.ref.name} плещет в него водой. — Насмотрелся». ${first(M.name)} уходит, оглядываясь.`], M.name + 'sh'), ''); return ''; };
  C.walkDoX.rvIgnore = (S, u) => { const W = S.walk, M = W.rvMan; if (!M) return ''; delete W.rvMan; B.log(S, `${first(M.name)} ещё долго сидит на берегу, глядя на воду, потом вздыхает и уходит. Видно, вернётся сюда не раз.`, ''); return ''; };
  C.walkDoX.rvCall = (S, u) => { const W = S.walk, M = W.rvMan; if (!M) return ''; const g = C.__g || (C._walkG && C._walkG()); delete W.rvMan; if (!g) return '';
    const h = u.ref; let r = null;
    try { r = C.kvMakeLoc(g, {at: g.loc, hid: h.id, n: M.name, sex: 'm', face: M.face, ppl: M.ppl || 'nolgrim', st: M.st, t: M.t}, 70); } catch (e) {}
    const lines = [`${first(M.name)} не заставляет звать дважды: рубаха летит на траву, и он входит в воду, не сводя с ${h.name} глаз.`];
    try { const o = {p: {n: M.name, sex: 'm'}, ref: r || {n: M.name, sex: 'm'}, place: 'reka', st: M.st, gapH: day(g) - (h.nhLast || 0)}; const mode = C.nightHeatMode ? (C.nightHeatMode(g, h, o) || 'usual') : 'usual';
      const x = C.adultOn && !C.adultOn() ? null : (C.nightGen ? C.nightGen(g, h, mode, o) : null); if (x) lines.push(x); else lines.push('Вода тёплая, ивы клонятся низко, и до самых сумерек на этом берегу никого больше не бывает.');
      h.nhLast = day(g); if (r) { r.nhLast = day(g); r.nights = (r.nights || 0) + 1; r.meets = (r.meets || 0) + 1; } } catch (e) {}
    if (r && M.st === 'wife') lines.push(`Уходя, ${first(M.name)} оглядывается: «Дома жена… да что мне жена. Найди меня — я ${M.t}, меня тут всякий знает».`);
    else lines.push(`Уходя, ${first(M.name)} оглядывается: «Найди меня. Я ${M.t}, меня тут всякий знает».`);
    W.talkPop = {name: first(M.name), face: M.face || '', lines: lines.map((t, i) => ({who: i ? 'n' : 'n', text: t}))};
    lines.forEach(t => B.log(S, t, 'round')); try { if (C.note) C.note(g, `${h.name}: ${M.t} ${first(M.name)} у реки.`); } catch (e) {}
    S.walk.min = (S.walk.min || 0) + 60; try { if (C.spiritAdd) C.spiritAdd(g, 1, 'жаркий час у реки', h); } catch (e) {}
    return ''; };
}

/* ---------- 5. чужой муж зовёт ---------- */
const WIFE_BAD = ['жена у него — сварливая, на весь околоток слышно', 'жена у него рябая и злая, а ещё и скупая', 'жену ему сосватали за приданое — постылая, хоть волком вой',
  'жена у него ворчит с утра до ночи и спину ему не греет', 'жена у него тощая, как жердь, и холодная, как колодезная вода'];
const INVITE = ['«Приходи вечером к старой мельнице. Я буду ждать — хоть до утра».', '«В баню после захода. Там никого — я уговорился с банщиком».',
  '«Комната над корчмой — моя на эту ночь. Хозяин не спросит, я заплатил вперёд».', '«За околицей, у трёх берёз. Приду с гостинцем — не пожалеешь».',
  '«Завтра я на торг еду, а сегодня — свободен. Скажи только где».'];
const MESSENGER = ['Мальчишка-посыльный суёт {h_d} в руку берестяную записку и убегает.', 'Служанка шепчет {h_d} на ухо, оглядываясь по сторонам.', 'Старуха у колодца, будто невзначай, передаёт {h_d} привет — от кого, ясно без слов.'];
const heroinesOf = g => (g && g.heroes ? C.alive(g) : []).filter(h => h && h.sex === 'f' && h.kind !== 'merc' && adult(h) && !chaste(h));
if (C.TL_EV && C.kvMakeLoc) C.TL_EV.kv_husband = {id: 'kv_husband', grp: ['torg', 'ulica', 'korchma'], safe: 1,
  ok: x => !!(x && x.g && heroinesOf(x.g).length && !x.g.net),
  w: x => { const hs = heroinesOf(x.g); if (!hs.length) return 0; return K().HUSB_W * Math.max(...hs.map(h => C.kvAttract ? C.kvAttract(x.g, h, 35) : 1)) - (x.grime >= 3 ? 1 : 0); },
  who: (g, E) => { const hs = heroinesOf(g).map(h => ({h, w: C.kvAttract ? C.kvAttract(g, h, 35) : 1})).sort((a, b) => b.w - a.w); const h = hs[0] && hs[0].h; if (!h) return null;
    const t = pk(['кузнец', 'бондарь', 'мельник', 'лавочник', 'гончар', 'плотник', 'тиунов сын', 'кожевник'], E.seed + 't');
    E.data.hid = h.id; E.data.t = t; E.data.bad = pk(WIFE_BAD, E.seed + 'w'); E.hid = h.id;
    return C.tlPerson ? C.tlPerson(g, E, {role: 'kvhb', sex: 'm', sub: t}) : {name: 'Ждан', sex: 'm', face: ''}; },
  open: (g, E) => { const h = heroinesOf(g).find(y => y.id === E.data.hid); if (!h) return; const fill = C.kvFill || ((s) => s);
    E.log.push({who: 'n', text: fill(pk(MESSENGER, E.seed + 'm'), {h, p: {n: E.who.name, sex: 'm'}})});
    E.log.push({who: 'n', text: `Зовёт ${E.data.t} ${first(E.who.name)} — женатый; по селу говорят, ${E.data.bad}. Он давно на тебя заглядывается.`});
    E.log.push({who: 'o', text: pk(INVITE, E.seed + 'i')}); },
  opts: (g, E) => { const h = heroinesOf(g).find(y => y.id === E.data.hid); if (!h) return [];
    const mk = (g2, rel) => C.kvMakeLoc(g2, {hid: h.id, at: g2.loc, n: E.who.name, sex: 'm', face: E.who.face, ppl: E.who.ppl || 'nolgrim', st: 'wife', t: E.data.t}, rel);
    return [
      {t: `${h.name}: прийти`, k: 'yes', do: (g2, X) => { X.log.push({who: 'n', text: `Он ждёт там, где сказал, — и вспыхивает, увидев ${h.name}. Принёс гостинец, мнёт шапку в руках, как мальчишка.`});
        const r = mk(g2, 60); r.husb = {ask: 0}; g2.kvCur = r.id; X.step = 'end'; X.after = {scene: 'kv_local'}; }},
      {t: `${h.name}: посмеяться и не прийти`, k: 'joke', do: (g2, X) => { X.log.push({who: 'n', text: 'Записку ты отдаёшь обратно со смешком. Пусть помучается — может, оно ему и полезно.'}); mk(g2, 25).husb = {ask: 0}; X.step = 'end'; }},
      {t: `${h.name}: отказать — у него жена`, k: 'no', do: (g2, X) => { X.log.push({who: 'n', text: 'Ты велишь передать: женатым — не к тебе. Посыльный пожимает плечами и уходит.'}); X.step = 'end'; }}]; },
  stay: (g, E) => { E.log.push({who: 'n', text: 'Ты делаешь вид, что не поняла, о чём речь.'}); }};
/* просит уйти от жены */
if (C.sceneOf) { const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (id !== 'kv_local' || !sc || !g || !Array.isArray(sc.choices) || !C.kvLocOf) return sc; const r = C.kvLocOf(g, g.kvCur); if (!r || !r.husb || r.sex !== 'm' || r.st !== 'wife') return sc;
    const h = (g.heroes || []).find(x => x.id === r.hid); if (!h || h.sex !== 'f') return sc;
    if (r.husb.ask || (r.meets || 0) < K().ASK_MEETS || (r.rel || 0) < K().ASK_REL) return sc;
    (sc.lines = Array.isArray(sc.lines) ? sc.lines : []).push(['o', `«Не могу я так больше, — ${first(r.n)} берёт тебя за руки. — Прятаться, врать… Уйду от неё. Скажи только — и уйду. Будь со мной».`]);
    let i = Math.max(960000, ...sc.choices.map(c => c.i || 0)) + 1;
    sc.choices.splice(Math.max(0, sc.choices.length - 1), 0,
      {i: i++, label: 'Сказать «уходи от неё»', t: 'Сказать «уходи от неё»', do: g2 => { const x = C.kvLocOf(g2, g2.kvCur); if (x) { x.husb.ask = 1; x.st = 'left'; x.leftDay = day(g2); x.rel = Math.min(100, (x.rel || 0) + 15); if (C.note) C.note(g2, `${first(x.n)} ушёл от жены — ради ${h.name}. Село гудит.`); } return 'kv_local'; }},
      {i: i++, label: 'Отказать: «у тебя жена»', t: 'Отказать: «у тебя жена»', do: g2 => { const x = C.kvLocOf(g2, g2.kvCur); if (x) { x.husb.ask = 2; x.rel = Math.max(0, (x.rel || 0) - 10); if (C.note) C.note(g2, `${first(x.n)} просил уйти от жены — ${h.name} отказала.`); } return 'kv_local'; }});
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* sky_spells.js */
/* Колдовство — чары с неба и огонь по месту (Ник 8.12: «гроза не будет работать нормально: в лесу — молния может бить в деревья,
   в пещерах — её там нет. То же смерч. А вот пожар в лесу будет гореть даже немного больше, и в пещере работает»).
   • С неба — гроза, смерч, метеор, звездопад, огненный дождь, Перунова стрела, Громовой удар, падучая звезда: под землёй
     (подземелье, пещера) не творятся вовсе — «под каменным сводом неба нет»; ИИ их там не выбирает.
   • В лесу — молния, гроза и смерч слабее: кто стоит у деревьев, того молния обходит (бьёт в дерево — щепа, дым), вихрь гасят стволы.
     Каждый у деревьев — через раз мимо; Перунова стрела и Громовой удар по цели у деревьев — через раз уходят в дерево.
   • Пожар в лесу — жарче: деревья у тех, кого опалило, занимаются огнём (BF.burn, горит несколько кругов, жжёт стоящих),
     и опалённым у деревьев — ещё огня сверху. В пещере пожар — как везде. Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !B.Spells) return;
const S_ = B.Spells;
const SKY = new Set(['black_groza', 'black_smerch', 'astro_meteor', 'astro_zvezdopad', 'white_ognennyy_dozhd', 'druid_perunova_strela', 'druid_gromovoy_udar', 'astro_paduchaya_zvezda']);
const BOLT = new Set(['black_groza', 'druid_perunova_strela', 'druid_gromovoy_udar']); // молния: бьёт в деревья
const WIND = new Set(['black_smerch']);
const FIRE = new Set(['black_pozhar']);
const under = S => !!(S && S.field && ((S.field.bf && S.field.bf.kind === 'dungeon') || S.field.dgWhole || S.field.bg === 'cave' || S.field.kind === 'cave'));
const isTree = x => !!(x && (x.t === 'tree' || x.t === 'brush'));
const byTrees = (S, u) => { if (!u || u.c == null) return false; const x = B.cell(S, u.c, u.r); if (isTree(x)) return true; return B.neigh(u.c, u.r).map(p => B.cell(S, p.c, p.r)).filter(isTree).length >= 2; };
const woods = S => { try { const cs = Object.values(S.field.cells); return cs.filter(isTree).length >= cs.length * 0.12; } catch (e) { return false; } };
C.skyWhy = (S, s) => (s && SKY.has(s.id) && under(S) ? 'под каменным сводом неба нет' : '');
/* под землёй — не выбрать */
if (S_.usableNow) { const un0 = S_.usableNow; S_.usableNow = function (S, u) { const L = un0.apply(this, arguments); return under(S) ? L.filter(s => !SKY.has(s.id)) : L; }; }
const cast0 = S_.cast;
S_.cast = function (S, u, s, target) {
  if (s && SKY.has(s.id) && under(S)) { B.log(S, `${u.name} поднимает руки — но над головой камень: «${s.name}» под землёй не творится.`, 'miss', 'под каменным сводом неба нет'); return; }
  /* одиночная молния в лесу: цель у деревьев — через раз в дерево */
  if (s && BOLT.has(s.id) && S_.targetMode(s) === 'enemy' && target && target.c != null && woods(S) && byTrees(S, target) && R.rand() < 0.5) {
    const cost = u.ref && u.ref.cls ? R.spellCost(u.ref, s) : s.cost; u.power -= cost; S.acted = true;
    B.log(S, `Молния «${s.name}» сходит с неба — и бьёт в дерево рядом с ${target.name}: щепа, дым, а ${target.name} цел${target.sex === 'f' ? 'а' : ''}.`, 'miss', 'в лесу молния уходит в деревья');
    return; }
  return cast0.apply(this, arguments);
};
/* площадные: в лесу у деревьев — через раз мимо */
const at0 = S_.areaTargets;
S_.areaTargets = function (S, u, s, target) { let xs = at0.apply(this, arguments);
  try { if (s && (BOLT.has(s.id) || WIND.has(s.id)) && woods(S)) { const miss = xs.filter(x => byTrees(S, x) && R.rand() < 0.5); if (miss.length) { xs = xs.filter(x => !miss.includes(x));
      B.log(S, BOLT.has(s.id) ? `Молнии бьют в деревья: ${miss.map(x => x.name).join(', ')} — под кронами уцелели.` : `Стволы ломают вихрь: ${miss.map(x => x.name).join(', ')} устояли у деревьев.`, 'miss', 'в лесу деревья принимают удар'); } } } catch (e) {}
  if (s && FIRE.has(s.id)) { try { S._pozhar = {s, xs: xs.slice()}; } catch (e) {} }
  return xs; };
/* пожар в лесу: деревья занимаются, у деревьев — жарче */
const cast1 = S_.cast;
S_.cast = function (S, u, s, target) { const r = cast1.apply(this, arguments);
  try { if (s && FIRE.has(s.id) && S._pozhar && woods(S) && B.BF && B.BF.burn) { const P = S._pozhar; delete S._pozhar; let lit = 0;
      const cen = target && target.c != null ? target : null; const cells = cen ? Object.values(S.field.cells).filter(x => isTree(x) && B.dist(x, cen) <= ((s.area && s.area.size) || 4)) : [];
      cells.sort((a, b) => B.dist(a, cen) - B.dist(b, cen)).slice(0, 8).forEach(x => { if (B.BF.burn(S, x, 4, u)) lit++; });
      P.xs.filter(x => x && !x.dead && x.hp > 0 && byTrees(S, x)).forEach(x => { const d = R.dice('1d6'); B.log(S, `${x.name}: горящие ветви сыплются сверху — ещё огня.`, 'bad', `огонь: ${d}`); B.damage(S, x, d, 'огонь', u); });
      if (lit) B.log(S, 'Лес занимается: смола трещит, огонь бежит по кронам — и будет гореть ещё не один круг.', 'bad', 'в лесу пожар жарче'); }
    else if (s && FIRE.has(s.id)) delete S._pozhar; } catch (e) { if (C && C.BF_DEBUG) console.error(e); }
  return r; };
/* описания */
try { (DATA.spells || []).forEach(s => { if (!s || s.retired) return;
  if (SKY.has(s.id) && !/под землёй/.test(s.effect || '')) s.effect = String(s.effect || '').replace(/\s*Под каменным сводом не достаёт\.?/, '') + ' Под землёй не творится — неба нет.' + (BOLT.has(s.id) ? ' В лесу молния часто уходит в деревья.' : WIND.has(s.id) ? ' В лесу вихрь ломают стволы.' : '');
  if (FIRE.has(s.id) && !/В лесу/.test(s.effect || '')) s.effect = String(s.effect || '') + ' В лесу жарче: деревья занимаются и горят ещё несколько кругов.'; }); } catch (e) {}
G.B = B;
})(typeof window !== 'undefined' ? window : globalThis);

/* allure_gaze.js */
/* Колдовство — на кого засматриваются и кого замечаешь сам (Ник 8.12: «прогони, как часто обращают внимание на такую героиню —
   в таверне, в разговоре с мужиками; отмечают ли они твою фигуру, засматриваются ли. И наоборот: твой герой замечает красивых
   женщин? В тексте рассказчика можно же. И когда женщиной играешь и видишь мужика — генератор даст описания одежды, фигуры
   и харизмы?»).
   Было: смотрели только знакомые и мастера, когда уже расположены (npc_look.js), и фигура с нарядом на это не влияли.
   • Взгляд чужого (C.allureGaze): человек иного пола, взрослый, не служитель Ока — в разговоре с жителем (tf_talk), у мастера
     ещё до дружбы (folk), за столом в корчме («Подсесть к…», C.sosedTalk). Шанс — от привлекательности героя (C.kvAttract: Обаяние,
     наряд, фигура, личина-краса): простой — изредка, фигуристая в богатом — через раз. Что заметил — по её (его) фигуре: грудь,
     бёдра, талия, плечи; по наряду; по лицу. Разное каждый раз.
   • Что замечаешь сам (C.allureNotice): у жителя иного пола, молодого и видного (пышная, статная, фигуристая; статный, крепкий),
     — строка рассказчика: твой взгляд сам задерживается. Героине о мужчине — одежда, стать, повадка («харизма»): описание
     целиком при первой встрече (C.npcLook) и строка о том, как держится.
   Только взрослые, только разнополые. Эротика без пошлости. Без чисел. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.sceneOf) return;
C.AGAZE = Object.assign({K: 0.13, B: 0.05, MAX: 0.75, NOTICE: 0.55}, C.AGAZE || {});
const K = () => C.AGAZE;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').replace(/^(сестра|брат) /, '').split(' ')[0];
const heroes = g => (C.alive ? C.alive(g) : g.heroes || []).filter(h => h && h.kind !== 'merc');
const adultH = h => { try { return !(C.ageOf && C.ageOf(h) < 18); } catch (e) { return true; } };
const AGEW = {young: 22, single: 24, mid: 35, old: 60, kid: 10};
const ageOf = p => typeof p.age === 'number' ? p.age : AGEW[p.age] != null ? AGEW[p.age] : null;
const buildOf = (g, x) => { try { return C.buildOf ? C.buildOf(g, x) : null; } catch (e) { return null; } };
const rich = h => { try { return (C.dressTier ? C.dressTier(h) : 0) >= 3; } catch (e) { return false; } };
const pOf = (g, h, viewerAge) => { const a = C.kvAttract ? C.kvAttract(g, h, viewerAge || 30) : 1; return Math.max(0, Math.min(K().MAX, K().K * a - K().B)); };

/* ---------- что он замечает в ней (героиня) / она в нём (герой) ---------- */
const HE = {bust: ['{n} невольно скользит взглядом по твоей груди — и краснеет до ушей, поймав себя.', '{n} говорит с тобой, а глаза у него то и дело сбегают ниже твоего лица — туда, где натянута рубаха.',
    '{n} теряет нить разговора: взгляд его застрял где-то у тебя на груди, и он сам этого не замечает.'],
  hips: ['Когда ты оборачиваешься, {n} провожает глазами твои бёдра — и спохватывается, кашлянув.', '{n} смотрит тебе вслед так, что ясно: смотрит он не на косу.',
    '{n} невольно засматривается на изгиб твоего бедра под подолом и забывает, о чём спрашивал.'],
  waist: ['{n} задерживает взгляд на твоей талии, перехваченной поясом, — тонкой, как у девчонки.', '{n} смотрит, как ты стоишь, — легко, прямо, — и не может отвести глаз.'],
  dress: ['{n} оглядывает твой наряд и присвистывает: «Таких у нас и на ярмарке не видали».', '{n} смотрит на шитьё, на бусы у тебя на шее — и на шею тоже.', 'Наряд твой {n} замечает сразу — и глядит так, будто ты боярыня, а он тебе не ровня.'],
  face: ['{n} смотрит тебе в глаза чуть дольше, чем принято у чужих.', '{n} улыбается, сам не зная чему, — просто потому, что ты рядом.', '{n} приглаживает волосы и расправляет плечи, едва ты подходишь.']};
const SHE = {chest: ['{n} задерживает взгляд на твоих плечах и груди — и, поймав твой, улыбается, не отводя глаз.', '{n} оглядывает тебя с ног до головы, медленно, будто прикидывает обновку.'],
  arms: ['{n} смотрит на твои руки — сильные, в жилах — и чуть заметно прикусывает губу.', 'Когда ты снимаешь шапку, {n} невольно поправляет волосы.'],
  dress: ['{n} косится на твой кафтан, на пряжку пояса — и уже смотрит иначе, приветливей.', '{n} замечает твой наряд и вдруг начинает говорить тише и мягче.'],
  face: ['{n} смотрит на тебя чуть дольше, чем принято у чужих, — и опускает ресницы.', '{n} смеётся твоей шутке громче, чем она того стоит, и щёки у неё розовеют.', '{n} поправляет платок и украдкой глядит на тебя из-под него.']};
const BUST = ['polnogr', 'figur', 'statnaya', 'pyshnaya'], HIPS = ['figur', 'pyshnaya', 'statnaya', 'ladnaya'], WAIST = ['stroynaya', 'izyash', 'figur', 'podzhar'];
C.allureGaze = function (g, h, p, salt) { if (!g || !h || !p || !p.sex || !h.sex || p.sex === h.sex || g.net || !adultH(h)) return '';
  const a = ageOf(p); if (a != null && (a < 18 || a >= 58)) return ''; if (/жрец|служител|Ока/.test(String(p.t || p.job || ''))) return '';
  const s = (salt || '') + '|' + day(g) + '|' + (p.id || p.n) + '|' + h.id; if ((hsh(s + 'gz') % 1000) / 1000 >= pOf(g, h, a || 30)) return '';
  const nm = first(p.n || p.name), b = buildOf(g, h);
  let pool;
  if (h.sex === 'f') { const ks = []; if (BUST.includes(b)) ks.push('bust', 'bust'); if (HIPS.includes(b)) ks.push('hips'); if (WAIST.includes(b)) ks.push('waist'); if (rich(h)) ks.push('dress'); ks.push('face'); pool = HE[pk(ks, s + 'k')]; }
  else { const ks = ['face']; if (['statny', 'krepky'].includes(b)) ks.push('chest', 'arms'); if (rich(h)) ks.push('dress'); pool = SHE[pk(ks, s + 'k')]; }
  let t = pk(pool, s + 'l').replace(/\{n\}/g, nm); if (p.st === 'wife' || p.st === 'married') t += h.sex === 'f' ? ' Жена его, верно, этого бы не одобрила.' : ' Мужу её, верно, это бы не понравилось.';
  return t; };

/* ---------- что замечаешь сам ---------- */
const FINE = {f: ['figur', 'polnogr', 'statnaya', 'pyshnaya', 'ladnaya', 'stroynaya'], m: ['statny', 'krepky']};
const SEE_F = {figur: 'Ты ловишь себя на том, что смотришь, как {n} идёт: тонкая талия, крутые бёдра — на такую оборачиваются.', polnogr: 'Взгляд сам собой задерживается на {n}: рубаха на груди натянута так, что не заметить невозможно.',
  statnaya: 'Ты невольно любуешься {n}: прямая спина, высокая грудь, голову держит, как княжна.', pyshnaya: '{n} — пышная, румяная, мягкая; ты ловишь себя на мысли, каково это — обнять такую.',
  ladnaya: 'Ты отмечаешь про себя: {n} ладная — всё при ней, и улыбка тоже.', stroynaya: '{n} стройная и лёгкая — ты провожаешь её взглядом, пока она не замечает.'};
const SEE_M = {statny: ['{n} широкоплечий и статный — ты невольно задерживаешь взгляд на его плечах.', 'Ты отмечаешь про себя: {n} высок и прям, а ладони у него большие, тёплые на вид.'],
  krepky: ['{n} крепкий, весь из мышц — рубаха на плечах вот-вот треснет; ты отводишь глаза не сразу.', 'Ты замечаешь, как у {n} ходят под рубахой мышцы, когда он берётся за дело.']};
/* повадка — «харизма» мужчины глазами героини */
const MANNER = ['Держится он уверенно, говорит негромко, а смеётся — так, что хочется смеяться с ним.', 'Повадка у него лёгкая, глаза весёлые, наглые — привык, что девки сами на шею вешаются.',
  'Говорит мало, смотрит прямо — от такого взгляда тепло под рёбрами.', 'В нём есть что-то медвежье: неторопливый, спокойный, надёжный, как печь зимой.',
  'Балагур: шутит, подмигивает, а сам цепко примечает всё вокруг.', 'Застенчив, как отрок, хоть и вымахал под притолоку, — краснеет, когда ты на него глядишь.'];
C.allureManner = (p, salt) => { const a = ageOf(p); if (!p || p.sex !== 'm' || (a != null && (a < 18 || a >= 58))) return ''; return pk(MANNER, (salt || '') + '|' + (p.id || p.n) + 'mn'); };
C.allureNotice = function (g, h, p, salt) { if (!g || !h || !p || !p.sex || !h.sex || p.sex === h.sex || !adultH(h)) return '';
  const a = ageOf(p); if (a != null && (a < 18 || a >= 45)) return ''; const b = buildOf(g, {n: p.n || p.name, sex: p.sex, id: p.id, face: p.face, ppl: p.ppl, age: a}); if (!FINE[p.sex === 'f' ? 'f' : 'm'].includes(b)) return '';
  const s = (salt || '') + '|' + (p.id || p.n) + '|' + h.id; if ((hsh(s + 'nt' + Math.floor(day(g) / 7)) % 100) / 100 >= K().NOTICE) return '';
  const nm = first(p.n || p.name); let t = p.sex === 'f' ? (SEE_F[b] || '') : pk(SEE_M[b], s);
  t = t.replace(/\{n\}/g, nm); if (p.sex === 'm') t += ' ' + pk(MANNER, s + 'mn'); return t; };

/* ---------- в сцены ---------- */
const add = (sc, L) => { L = L.filter(Boolean); if (!L.length || !sc) return; sc.lines = Array.isArray(sc.lines) ? sc.lines : []; const at = Math.min(sc.lines.length, 1); sc.lines.splice(at, 0, ...L.map(t => ['n', t])); };
const lead = (g, sex) => heroes(g).filter(h => h.sex && h.sex !== sex).sort((a, b) => (C.kvAttract ? C.kvAttract(g, b, 30) - C.kvAttract(g, a, 30) : 0))[0] || null;
const seenK = (g, k) => { g.agSeen = g.agSeen && typeof g.agSeen === 'object' ? g.agSeen : {}; const v = g.agSeen[k]; g.agSeen[k] = day(g); return v; };
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !g || g.net) return sc;
    if (id === 'tf_talk' && g.tfCur && C.tfPeople) { const p = C.tfPeople(g, g.loc).find(x => x.id === g.tfCur); if (!p || !p.sex) return sc; const h = (C.actorHero && C.actorHero(g)) || lead(g, p.sex); if (!h || h.sex === p.sex) return sc;
      const L = [], k = 'tf:' + g.loc + ':' + p.id, was = seenK(g, k);
      if (!was && C.npcLook && h.sex === 'f' && p.sex === 'm') { const x = {n: p.n, sex: p.sex, age: ageOf(p), st: p.st, ppl: p.ppl, face: p.face, id: p.id}; const lk = C.npcLook(g, x, {salt: p.id}); if (lk) L.push(lk + (C.allureManner(p, 'tf') && !C.allureNotice(g, h, p, 'tf') ? ' ' + C.allureManner(p, 'tf') : '')); }
      if (was !== day(g)) { L.push(C.allureNotice(g, h, p, 'tf')); L.push(C.allureGaze(g, h, p, 'tf')); }
      add(sc, L); }
    else if (id === 'folk' && g.folkRole && C.folkPerson) { const at = g.folkAt || g.loc, p = C.folkPerson(g, g.folkRole, at); if (!p || !p.n) return sc; let r = null; try { r = C.relOf ? C.relOf(g, g.folkRole, at) : null; } catch (e) {}
      if (r && (r.bond || (r.rep || 0) >= 50)) return sc; // дальше — свои взгляды (npc_look.js)
      const h = lead(g, p.sex); if (!h) return sc; const k = 'fk:' + g.folkRole + '@' + at, was = seenK(g, k); if (was === day(g)) return sc;
      const q = Object.assign({}, p, {id: g.folkRole + '@' + at}); add(sc, [C.allureNotice(g, h, q, 'fk'), C.allureGaze(g, h, q, 'fk')]); }
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
/* за столом в корчме */
if (C.sosedTalk) { const st0 = C.sosedTalk; C.sosedTalk = function (g, h, p) { const t = st0.apply(this, arguments);
  try { if (!g || !h || !p || !p.sex || p.sex === h.sex) return t; const q = {id: p.id, n: p.n, sex: p.sex, age: p.age, st: p.st || (p.wife === 'wed' ? 'wife' : ''), t: p.job, face: p.face, ppl: p.ppl};
    const x = [C.allureNotice(g, h, q, 'sd'), C.allureGaze(g, h, q, 'sd')].filter(Boolean); return x.length ? [t].concat(x).join(' ') : t; } catch (e) { return t; } }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* kiss_bye.js */
/* Колдовство — опыт партнёра и прощальный поцелуй (Ник 8.12: «доделаем реализм: генератор жарких радовал отлично, но сами события
   могут быть не так насыщены — в зависимости от опыта партнёров, а он зависит от возраста и других причин. А пока у вас романтика —
   сделай милый генератор для поцелуев на прощание; пусть тоже зависит от уровня; целоваться можно по-разному, можно жарко»).
   1. Опыт партнёра (C.partnerExp): неумелый — впервые или почти; немного знает; опытный; искусный.
      Женщина: девица до двадцати — неумелая, девица постарше — немного знает; мужняя, вдова, ушедшая от мужа — опытная;
      зрелая (от тридцати пяти), лесная, из бани и весёлого дома — искусная. Мужчина (героине): отрок до двадцати — неумелый,
      холостой — немного знает, женатый, вдовец, кто постарше — опытный; иной — гуляка, искусный. С героем опыт растёт:
      каждые несколько ночей — ступенью выше.
   2. Ночь по опыту (C.nightGen): неумелому — ночь короче и проще (часть ласк выпадает), и строка о том, как это — неловко, робко,
      впервые; искусному — строка о том, что он (она) ведёт сам и знает, что делает. Опытный — как было.
   3. Прощальный поцелуй (C.kissBye): уходишь от знакомого («Уйти») — строка рассказчика в начале следующего места.
      Ступени — от расположения: кивок и взгляд; в щёку, украдкой; в губы, нежно; жарко, не отпуская. Неумелые целуются неловко,
      искусные — так, что подкашиваются колени. Женатый (мужняя) — украдкой, в сенях, оглядываясь. Холодный (обижен) — без поцелуя.
      Одного пола — дружба: обнять на прощание. Жаркий — во «Взрослом режиме»; без него — не жарче нежного.
   Эротика, не порно; только взрослые. Без чисел. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
C.PEXP = Object.assign({GROW: 3}, C.PEXP || {});
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const first = n => String(n || '').replace(/^(сестра|брат) /, '').split(' ')[0];
const AGEW = {young: 19, single: 23, mid: 35, old: 60};
const adultOn = () => !C.adultOn || C.adultOn();
const ageOfP = (g, x) => { if (!x) return null; try { if (x.camp && x.at && C.kvAge) { const a = C.kvAge(g, x); if (a != null) return a; } } catch (e) {} if (typeof x.age === 'number') return x.age; if (AGEW[x.age] != null) return AGEW[x.age];
  try { if (x.kind === 'merc' && C.ageOf) return C.ageOf(x); } catch (e) {} return null; };
C.PEXP_LBL = ['неумелый', 'немного знает', 'опытный', 'искусный'];
/* x — знакомый (kvLoc), спутник или {n, sex, age, st, forest, ...}; o — из ночи (paid, forest, st) */
C.partnerExp = function (g, x, o) { if (!x) return 2; o = o || {}; const f = x.sex !== 'm', a = ageOfP(g, x), st = o.st || x.st, s = (x.n || x.name || '') + '|pexp';
  let e;
  if (a == null && !st && !(x.forest || x.fwComp || x.fromBansh || o.forest || o.paid)) return Math.min(3, 2 + Math.floor((x.nights || 0) / (C.PEXP.GROW * 2))); // о человеке ничего не знаем — как было
  if (x.forest || x.fwComp || x.fromBansh || o.forest || o.paid) e = 3;
  else if (f) { if (st === 'maid' || st === 'single') e = a != null && a < 20 ? 0 : 1; else if (st === 'wife' || st === 'widow' || st === 'left') e = a != null && a >= 35 ? 3 : 2; else e = a != null && a < 20 ? 0 : a != null && a >= 35 ? 3 : 2; }
  else { if (a != null && a < 20) e = 0; else if (st === 'wife' || st === 'widow' || st === 'left' || (a != null && a >= 30)) e = 2; else e = 1; if (e >= 1 && hsh(s + 'rake') % 100 < 15) e = 3; }
  const n = x.nights || 0; e = Math.min(3, e + Math.floor(n / C.PEXP.GROW));
  return e; };

/* ---------- 2. ночь по опыту ---------- */
const XP_LINE = {
  0: {f: ['Она неумела и робеет: целуется, сжав губы, вздрагивает от каждого касания и не знает, куда деть руки. Всё — будто впервые, а может, и правда впервые.',
        'Видно, что ей это внове: она смущается собственной наготы, прячет лицо у тебя на плече и тихо спрашивает: «Так?.. Я правильно?»',
        'Она старается, но неловко: торопится, где надо медлить, и замирает, где надо податься навстречу. Ты ведёшь её, как по тонкому льду.'],
      m: ['Он неумел: торопится, путается в завязках, целует так, будто боится сломать, — и краснеет, когда ты смеёшься. Всё ему внове.',
        'Видно, что он ещё мало что знает: руки дрожат, дыхание сбивается раньше времени, и ты понимаешь, что вести сегодня придётся тебе.',
        'Он робок и неловок, но смотрит на тебя так, будто ты — первое чудо в его жизни. Может, так оно и есть.']},
  1: {f: ['Она ещё стесняется, но уже знает, чего хочет, — и с каждой минутой смелеет.', 'Она осторожна поначалу, но быстро ловит твой ритм.'],
      m: ['Он не всё ещё знает, но старается и учится быстро — твоё тело для него ещё загадка.', 'Он немного неловок поначалу, но слушает тебя — и это дорогого стоит.']},
  3: {f: ['Она знает, что делает: ведёт сама, не спеша, и каждое её движение — как по нотам. Такую не забывают.', 'С ней не нужно ничего объяснять: она угадывает раньше, чем ты успеваешь захотеть.'],
      m: ['Он знает, что делает: никуда не спешит, и руки у него будто знают твоё тело лучше тебя самой.', 'С ним не нужно ничего говорить: он угадывает, где коснуться, и держит тебя на краю так долго, как сам хочет.']}};
const KEEP = {0: 0.5}; /* немного знающему — ночь та же, только строка о нём */
if (C.nightGen) { const ng0 = C.nightGen; C.nightGen = function (g, h, mode, o) { const t = ng0.apply(this, arguments);
  try { if (!t || !g || !h || mode === 'cold' || !adultOn()) return t; o = o || {}; const p = o.p || {}; if (!p.sex || p.sex === h.sex) return t;
    const x = Object.assign({}, o.ref || {}, {n: p.n, sex: p.sex}); const e = C.partnerExp(g, x, o); if (e === 2) return t;
    /* по предложениям, но реплика в кавычках — одним куском */
    const S = []; t.split(/(?<=[.!?…»])\s+/).filter(Boolean).forEach(x => { const prev = S[S.length - 1], open = v => (v.match(/«/g) || []).length - (v.match(/»/g) || []).length;
      if (prev && open(prev) > 0) S[S.length - 1] = prev + ' ' + x; else S.push(x); }); if (S.length < 5) return t; const salt = (p.n || '') + '|' + day(g) + '|' + (h.id || '') + '|xp';
    let out = S;
    if (KEEP[e] != null) { const head = S.slice(0, 2), tail = S.slice(-3), mid = S.slice(2, -3); const keep = mid.filter((s, i) => (hsh(salt + i) % 100) / 100 < KEEP[e]); out = head.concat(keep, tail); }
    const L = (XP_LINE[e] || {})[p.sex === 'm' ? 'm' : 'f']; if (L) out.splice(Math.min(2, out.length), 0, pk(L, salt));
    return out.join(' '); } catch (e) { return t; } }; }

/* ---------- 3. прощальный поцелуй ---------- */
/* he — он целует героиню; you — ты (герой) целуешь её */
const KISS = {
  1: {you: ['{n} провожает тебя до порога и смотрит вслед — долго, пока ты не скроешься за поворотом.', '{n} кивает на прощание и улыбается одними глазами — так, будто вы уговорились о чём-то тайном.',
        'На прощание {n} касается твоей руки — легко, будто случайно, — и тут же отдёргивает пальцы.'],
      he: ['{n} провожает тебя до порога и не сразу уходит в дом — стоит, смотрит вслед.', 'На прощание {n} задерживает твою руку в своей чуть дольше, чем надо, — и отпускает, покраснев.',
        '{n} снимает шапку и кланяется тебе, как боярыне, — а глаза смеются.']},
  2: {you: ['На прощание {n} быстро, украдкой целует тебя в щёку — и убегает в дом, не оглядываясь.', '{n} привстаёт на цыпочки и целует тебя в щёку, тепло и коротко: «Приходи ещё».',
        'Ты наклоняешься — и {n} подставляет щёку, а потом, осмелев, касается губами уголка твоих губ.'],
      he: ['{n} наклоняется и целует тебя в щёку — осторожно, будто боится спугнуть.', 'На прощание {n} целует тебе руку, а потом, осмелев, — висок, у самых волос.',
        '{n} касается губами твоей щеки и шепчет: «Возвращайся», — так тихо, что слышишь только ты.']},
  3: {you: ['На прощание {n} целует тебя в губы — нежно, медленно, закрыв глаза, — и не сразу отпускает твой ворот.', '{n} обнимает тебя за шею и целует — мягко, тепло, с улыбкой в губах: «Иди уж. А то не отпущу».',
        'Вы целуетесь у порога долго и неторопливо, как люди, которым некуда спешить; {n} гладит тебя по щеке и отпускает.'],
      he: ['На прощание {n} целует тебя в губы — нежно, долго, держа твоё лицо в ладонях, как воду из родника.', '{n} притягивает тебя к себе и целует — мягко, тепло; ты чувствуешь, как он улыбается.',
        'У порога {n} целует тебя неторопливо, будто запоминает, — и только потом отпускает руку.']},
  4: {you: ['{n} не отпускает тебя у порога: целует жадно, жарко, прижавшись всем телом, так что вы оба забываете, что дверь открыта.', 'На прощание {n} целует тебя так, что у тебя кружится голова, — горячо, глубоко, — и шепчет в губы: «Не уходи…»',
        '{n} хватает тебя за ворот, целует жарко, до сбитого дыхания, и отталкивает, смеясь: «Иди! Иди, пока я тебя не затащила обратно».'],
      he: ['{n} не отпускает тебя: целует жарко, жадно, прижав к косяку, так что колени слабеют, а сердце колотится в горле.', 'На прощание {n} целует тебя глубоко и долго, ладонь у тебя на пояснице, и ты чувствуешь, как он не хочет отпускать.',
        '{n} подхватывает тебя, целует так, что перехватывает дух, и ставит на землю, лишь когда ты стучишь ему в грудь: «Пусти, увидят!»']}};
const CLUMSY = {you: ' Целуется она неумело, стукнувшись носом, — и смеётся сама над собой.', he: ' Целуется он неумело, торопливо — и сам смущается.'};
const SKILL = {you: ' Целоваться она умеет — так, что потом весь путь вспоминаешь.', he: ' Целоваться он умеет — так, что у тебя подкашиваются колени.'};
const SECRET = {you: ' Всё — украдкой, в сенях, оглядываясь: дома муж.', he: ' Всё — украдкой, за углом, оглядываясь: дома у него жена.'};
const FRIEND = ['На прощание {n} крепко обнимает тебя, хлопает по плечу: «Не пропадай».', '{n} обнимает тебя на прощание, по-дружески, и машет рукой с порога.'];
/* поцелуй, что заходит дальше (Ник 8.12: «есть описание фигур? кто-то раздевается хотя бы до верху? или вообще до конца? вдруг
   искусный ты устроил будущей невесте марафон — и она получила то, что получают от близости? Во взрослом режиме»).
   Только во «Взрослом режиме», на высшей ступени, пока ночей ещё не было (ухаживание): иногда поцелуй у порога — до пояса;
   изредка, когда она (он) без памяти и не мужняя (не женатый), — до конца, но без близости: ласки. Искусный — ты (герою —
   его опыт с женщинами; героине — его опыт и нрав в постели) доводит её (тебя) до вершины одними губами и руками. */
const UPPER = {bust: 'Рубаха сползает с плеч, и грудь у неё — полная, тяжёлая, тёплая — ложится тебе в ладони.', slim: 'Рубаха сползает с плеч — плечи у неё узкие, острые, грудь маленькая и упругая, и кожа покрывается мурашками от твоего дыхания.',
  any: 'Рубаха сползает с плеч, и ты видишь её такой впервые: плечи, ключицы, грудь, что вздымается всё чаще.'};
const UPPER_HE = 'Он стягивает рубаху через голову — плечи у него широкие, грудь в тёмных волосах, — и ты прижимаешься к нему щекой, слушая, как колотится его сердце.';
const BUSTB = ['polnogr', 'figur', 'statnaya', 'pyshnaya', 'krepkaya', 'ladnaya'], SLIMB = ['hudaya', 'stroynaya', 'izyash', 'podzhar'];
const FAR = {
  waist: {you: '{n} сама тянет тесёмку у ворота. {up} Ты целуешь её шею, плечи, грудь — она запрокидывает голову и держит тебя за волосы, не давая остановиться. «Не здесь… — шепчет она наконец, натягивая рубаху. — Не сейчас. Но скоро».',
    he: '{n} целует тебя и не может оторваться; его пальцы находят завязки у тебя на вороте — и рубаха соскальзывает с плеч до пояса. Он целует твою шею, плечи, грудь — медленно, будто боится спугнуть, — и ты запускаешь пальцы ему в волосы. «Не здесь, — шепчешь ты наконец. — Не сейчас». Он кивает, не отпуская.'},
  full: {you: 'Щеколда стукает сама собой. {n} развязывает пояс, и одежда ложится на пол. {fig} Ты не спешишь: целуешь её всю, от губ до колен, долго, медленно, будто пьёшь, — и она дрожит под твоими ладонями. «До свадьбы — не до конца», — шепчет она, и ты не споришь: есть ведь и губы, и руки.',
    he: 'Щеколда стукает сама собой. {n} раздевает тебя медленно, как развязывают дорогой подарок, и долго смотрит, не дыша. {up} Он целует тебя всю, от губ до колен, никуда не спеша, — и ты дрожишь под его ладонями. «До свадьбы — не до конца», — шепчешь ты, и он только улыбается: «А я и не прошу».'},
  peak: {you: ' И её накрывает — от одних твоих губ и рук: она выгибается, кусает тебя за плечо, чтобы не закричать, и потом долго лежит, не открывая глаз: «Что ты со мной сделал… Я и не знала, что так бывает».',
    he: ' И тебя накрывает — от одних его губ и рук: волна идёт от живота к горлу, ты выгибаешься и кусаешь его плечо, чтобы не закричать. Потом долго лежишь, не открывая глаз, а он гладит тебя по волосам: «Это только начало».'},
  stop: {you: ' Она сбивается дыханием — и в последний миг ловит твою руку: «Хватит… иначе я не удержусь». Вы долго лежите рядом, не одеваясь.',
    he: ' Ты сбиваешься дыханием — и в последний миг ловишь его руку: «Хватит… иначе я не удержусь». Вы долго лежите рядом, не одеваясь.'}};
const kissFar = (g, h, r, side) => { if (!adultOn() || (r.nights || 0) > 0 || (r.rel || 0) < 88) return '';
  const s = r.n + '|' + day(g) + '|' + h.id + '|far', roll = hsh(s) % 100; if (roll >= 30) return '';
  const wed = r.st === 'wife', full = !wed && (r.rel || 0) >= 95 && C.partnerExp(g, r) >= 1 && hsh(s + 'f') % 100 < 45;
  const nm = first(r.n); let t;
  if (!full) { if (side === 'you') { let b = null; try { b = C.buildOf ? C.buildOf(g, r) : null; } catch (e) {} t = FAR.waist.you.replace('{up}', BUSTB.includes(b) ? UPPER.bust : SLIMB.includes(b) ? UPPER.slim : UPPER.any); } else t = FAR.waist.he; }
  else { let fig = ''; try { if (side === 'you') fig = (C.figureOf && C.figureOf(g, r, s)) || ''; } catch (e) {}
    t = FAR.full[side].replace('{fig}', fig || UPPER.any).replace('{up}', 'Его рубаха летит следом: плечи широкие, грудь горячая, руки — большие и тёплые.');
    const skilled = side === 'you' ? (C.heroExp ? C.heroExp(h) >= 2 : false) : (C.partnerExp(g, r) >= 2 && (!C.manLove || ['tender', 'tireless'].includes(C.manLove(g, r))));
    t += skilled ? FAR.peak[side] : FAR.stop[side]; }
  r.kissFar = (r.kissFar || 0) + 1; r.rel = Math.min(100, (r.rel || 0) + (full ? 3 : 1));
  return ' ' + t.replace(/\{n\}/g, nm); };
C.kissFar = kissFar;
/* пока знакомитесь — намёки (Ник 8.12: «на первых этапах, пока знакомитесь, — намёки: как твой герой засматривается или на тебя,
   с осмотром красивой фигуры; мелькнёт улыбка, взгляд иногда куда-то. Это когда до поцелуя ещё далеко, но уже видно — теплеет»).
   Две части: твой взгляд (на её фигуру — по телосложению; героиня — на его стать) и её (его) ответ: улыбка, взгляд украдкой,
   взгляд ниже лица. Ступень 1 — едва заметно; ступень 2 — уже не скрывает. */
const MY_F = {bust: ['Взгляд сам собой задерживается на её груди под туго натянутой рубахой — и ты отводишь его, но не сразу.', 'Ты ловишь себя на том, что смотришь, как поднимается её грудь, когда она смеётся.'],
  hips: ['Когда она оборачивается к печи, ты невольно провожаешь глазами крутой изгиб бедра под подолом.', 'Ты смотришь ей вслед — на покачивание бёдер, на пояс, затянутый на тонкой талии, — и спохватываешься.'],
  slim: ['Ты отмечаешь, какая она тонкая и лёгкая: пояс в два оборота, шея — как у лебеди.', 'Ты засматриваешься на её узкие запястья и на то, как она убирает прядь за ухо.'],
  any: ['Ты ловишь себя на том, что смотришь на неё дольше, чем следует, — на губы, на ямочку у ворота.', 'Взгляд твой скользит по ней — от косы до подола — и возвращается к лицу.']};
const MY_M = {big: ['Ты невольно задерживаешь взгляд на его плечах — широких, тяжёлых, — и на руках, что легко держат косяк.', 'Ты замечаешь, как натягивается рубаха у него на спине, когда он наклоняется, — и отводишь глаза.'],
  any: ['Ты ловишь себя на том, что смотришь на его губы, пока он говорит.', 'Ты замечаешь, как он улыбается одним углом рта, — и почему-то запоминаешь это.']};
const THEIR = {1: {f: ['Она замечает — и чуть заметно улыбается, опустив ресницы.', 'Она будто не видит, но щёки у неё розовеют.', 'Она отворачивается — а в дверях всё-таки оглядывается.'],
      m: ['Он замечает — и улыбается краешком губ, будто поймал тебя на чём-то.', 'Он будто не видит, но расправляет плечи.', 'Он отводит глаза — и тут же снова глядит на тебя, украдкой.']},
  2: {f: ['Она ловит твой взгляд — и не отводит своего; а потом сама скользит глазами по тебе, вниз и обратно, не таясь.', 'Она улыбается тебе открыто и нарочно медлит в дверях, будто ждёт, что ты скажешь что-то ещё.', '«Насмотрелся?» — смеётся она тихо, но ясно, что ей это по сердцу.'],
      m: ['Он ловит твой взгляд и не отводит своего; а потом медленно оглядывает тебя — от косы до подола — и улыбается.', 'Он придерживает тебе дверь и стоит так близко, что ты чувствуешь его тепло.', '«Заглядывай почаще», — говорит он, и взгляд его на миг опускается ниже твоего лица.']}};
C.kissHint = function (g, h, r, st) { if (!g || !h || !r || r.sex === h.sex) return ''; try { if (C.ageOf && C.ageOf(h) < 18) return ''; } catch (e) {} const a = ageOfP(g, r); if (a != null && (a < 18 || a >= 58)) return '';
  const s = r.n + '|' + day(g) + '|' + h.id + '|hint'; let b = null; try { b = C.buildOf ? C.buildOf(g, r) : null; } catch (e) {}
  let mine; if (h.sex === 'm') { const k = ['polnogr', 'statnaya', 'pyshnaya', 'krepkaya'].includes(b) ? 'bust' : ['figur', 'ladnaya'].includes(b) ? pk(['bust', 'hips'], s + 'k') : ['hudaya', 'stroynaya', 'izyash', 'podzhar'].includes(b) ? 'slim' : 'any'; mine = pk(MY_F[k], s + 'm'); }
  else mine = pk(MY_M[['statny', 'krepky', 'dorodny'].includes(b) ? 'big' : 'any'], s + 'm');
  /* с её (его) стороны — иногда первой: она засматривается на тебя */
  const their = pk(THEIR[st][r.sex === 'f' ? 'f' : 'm'], s + 't');
  const FIRST = {f: ['Ты замечаешь, что {n} засматривается на тебя — на плечи, на руки, — и, поймав твой взгляд, прячет улыбку в платок.', 'Пока ты говоришь, {n} нет-нет да и скользнёт по тебе глазами — и тут же отведёт их, порозовев.'],
    m: ['Ты замечаешь, что {n} засматривается на тебя — на косу, на губы, на вырез рубахи, — и, поймав твой взгляд, прячет улыбку в бороду.', 'Пока ты говоришь, {n} нет-нет да и скользнёт по тебе глазами — ниже лица — и тут же отведёт их, кашлянув.']};
  const nm = first(r.n), t = hsh(s + 'o') % 3 === 0 ? pk(FIRST[r.sex === 'f' ? 'f' : 'm'], s + 'f').replace(/\{n\}/g, nm) + (st === 2 ? ' ' + mine : '') : mine + ' ' + their;
  return t; };
C.kissBye = function (g, h, r) { if (!g || !h || !r || !r.n || r.st === 'gone' || r.cold) return '';
  const nm = first(r.n), s = r.n + '|' + day(g) + '|' + h.id + '|kiss';
  if (r.sex === h.sex) return (r.rel || 0) >= 50 ? pk(FRIEND, s).replace(/\{n\}/g, nm) : '';
  try { if (C.ageOf && C.ageOf(h) < 18) return ''; } catch (e) {} const a = ageOfP(g, r); if (a != null && a < 18) return '';
  const rel = r.rel || 0; let lvl = (r.nights || 0) > 0 || rel >= 85 ? 4 : rel >= 60 ? 3 : rel >= 40 ? 2 : rel >= 20 ? 1 : 0;
  if (lvl <= 1) return rel >= 8 && r.khDay !== day(g) ? C.kissHint(g, h, r, rel >= 20 ? 2 : 1) : ''; // в разговоре уже мелькнуло — у порога не повторять
  if (lvl === 4 && !adultOn()) lvl = 3;
  const side = h.sex === 'f' ? 'he' : 'you'; let t = pk(KISS[lvl][side], s + lvl).replace(/\{n\}/g, nm);
  if (lvl >= 2) { const e = C.partnerExp(g, r); if (e === 0) t += CLUMSY[side]; else if (e === 3 && hsh(s + 'sk') % 2) t += SKILL[side]; }
  if (lvl >= 2 && (r.st === 'wife')) t += SECRET[side];
  if (lvl === 4) { try { t += kissFar(g, h, r, side); } catch (e) {} }
  return t; };
if (C.choose && C.sceneOf) {
  const ch0 = C.choose; C.choose = function (g, id, i) {
    let kiss = ''; try { if (id === 'kv_local' && g && g.kvCur && C.kvLocOf) { const sc = C.sceneOf(g, 'kv_local'), c = sc && (sc.choices || []).find(x => x.i === i);
        if (c && /^Уйти/.test(c.label || c.t || '')) { const r = C.kvLocOf(g, g.kvCur), h = r && ((g.heroes || []).find(x => x.id === r.hid) || (C.alive ? C.alive(g)[0] : null)); kiss = C.kissBye(g, h, r); } } } catch (e) {}
    const res = ch0.apply(this, arguments); if (kiss && g) g._kissBye = {t: kiss, d: day(g)}; return res; };
  const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
    /* намёк — строкой рассказчика, раз за разговор (за день), не в первый же миг: после первого слова (Ник 8.12) */
    try { if (id === 'kv_local' && g && g.kvCur && C.kvLocOf && sc && Array.isArray(sc.lines) && !g.net) { const r = C.kvLocOf(g, g.kvCur), h = r && ((g.heroes || []).find(x => x.id === r.hid) || (C.alive ? C.alive(g)[0] : null));
        const rel = (r && r.rel) || 0, lv0 = r && !((r.nights || 0) > 0) && rel >= 8 && rel < 40;
        if (lv0 && h && r.khDay !== day(g) && r.khSeen === day(g) && hsh(r.id + '|' + day(g) + '|kh') % 100 < 65) { const t = C.kissHint(g, h, r, rel >= 20 ? 2 : 1); if (t) { r.khDay = day(g); sc.lines.push(['n', t]); } }
        if (lv0 && r.khSeen !== day(g)) r.khSeen = day(g); } } catch (e) {}
    try { if (g && g._kissBye && sc && id !== 'kv_local' && Array.isArray(sc.lines)) { const k = g._kissBye; if (k.d !== day(g) || (k.sc && k.sc !== id)) delete g._kissBye; else { k.sc = id; sc.lines.unshift(['n', k.t]); } } } catch (e) {}
    return sc; };
}
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* merc_flirt.js */
/* Колдовство — заигрывать с напарником в разговоре по душам (Ник 8.12: «доделай диалоги со спутниками: у разговора нет опций романтики
   и удобной сортировки; возьми логику чата с обычными людьми в домах»).
   • C.mtFlirtOpt(g, m) — кнопка «Заигрывать» (или «Сказать доброе слово», когда уже близки) в окне разговора по душам: напарник иного
     пола, взрослый, не брат Ока и не обетник; герой — взрослый. Раз в день.
   • C.mtFlirt(g, m) — ответ по тому, как далеко зашло (merc_romance: h.mr.st — интерес, флирт, ухаживание; w2_mercwed: близкие, супруги),
     и по нраву напарника; дружба растёт (C.mwAdd — с убылью merc_romance). Герой в браке, а напарник не супруг — напарник отшучивается.
   Только слова. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const VOW = ['chernets', 'obetnik'];
const lead = (g, m) => (C.alive ? C.alive(g) : g.heroes || []).filter(h => h && h.kind !== 'merc' && h.sex && h.sex !== m.sex).sort((a, b) => ((b.stats || {}).cha || 10) - ((a.stats || {}).cha || 10))[0] || null;
const adult = h => { try { return !(C.ageOf && C.ageOf(h) < 18); } catch (e) { return true; } };
const stepOf = m => { const M = m.mw || {}, P = m.mr || {}; if (M.tier === 'wed') return 'wed'; if (M.tier === 'blizk' || P.st === 'decl') return 'blizk'; if (P.st === 'court') return 'court'; if (P.st === 'flirt') return 'flirt'; if (P.st === 'int') return 'int'; return ''; };
const married = (g, h, m) => !!(h && h.spouse && !(m.mw && m.mw.tier === 'wed' && m.mw.who === h.id));
C.mtFlirtOpt = function (g, m) { if (!g || !m || m.kind !== 'merc' || !m.sex || VOW.includes(m.cls) || g.net) return null; const h = lead(g, m); if (!h || !adult(h) || !adult(m)) return null;
  const st = stepOf(m), t = st === 'wed' ? 'Приласкать' : st === 'blizk' ? 'Сказать доброе слово' : 'Заигрывать';
  return {id: 'mf:flirt', t, dis: m.mfDay === day(g) ? 'сегодня уже' : ''}; };
/* ответы: he — напарник-мужчина героине; she — напарница герою */
const A = {
  '': {she: ['«Это ты мне? — она приподнимает бровь и смеётся. — Смотри, {a}, привыкну».', '«Ой, какие речи, — она отмахивается, но щёки розовеют. — У костра наслушался?»', '«Хм. — Она оглядывает тебя с головы до ног. — А ты ничего. Только не зазнавайся».'],
    he: ['«Это ты со мной так? — он чешет затылок и ухмыляется. — Ну, держись, {a}, я ведь отвечу».', '«Ишь, какая, — он смеётся, но взгляда не отводит. — С такими глазами и меча не надо».', '«Скажешь тоже, — он краснеет до ушей. — Я ж простой… а ты — вон какая».']},
  int: {she: ['«Опять ты, — она улыбается, не поднимая глаз. — Я уж думала, мне показалось, что ты смотришь».', 'Она нарочно задевает тебя плечом, проходя мимо: «Ой. Нечаянно».'],
    he: ['«Опять ты, — он улыбается в бороду. — Я уж думал, мне показалось, что ты смотришь».', 'Он подаёт тебе руку на переправе — и не сразу отпускает: «Скользко тут».']},
  flirt: {she: ['«А вот возьму и поверю, — она прищуривается, — и что тогда будешь делать, {a}?»', 'Она поправляет тебе ворот — медленно, глядя в глаза: «Так-то лучше. А то ходишь растрёпой».'],
    he: ['«А вот возьму и поверю, — он щурится, — и что тогда будешь делать?»', 'Он убирает прядь с твоего лица — медленно: «Так лучше. Так тебя видно».']},
  court: {she: ['Она долго молчит, потом тихо: «Ты так не шути, {a}. Я ведь всерьёз могу… уже могу».', 'Она берёт твою руку и не отпускает: «Пойдём завтра на рассвете к реке? Только вдвоём».'],
    he: ['Он долго молчит, потом тихо: «Не шути так. Я ведь всерьёз… уже всерьёз».', 'Он берёт твою руку в свои ладони, грубые, тёплые: «Пойдём завтра к реке? Только вдвоём».']},
  blizk: {she: ['Она прижимается к тебе у костра: «Говори ещё. Мне от твоих слов тепло».', '«Глупый, — шепчет она и целует тебя в висок. — Я и так твоя».'],
    he: ['Он притягивает тебя к себе у костра: «Говори ещё. Век бы слушал».', '«Глупая, — шепчет он тебе в волосы. — Я ж и так весь твой».']},
  wed: {she: ['Она смеётся и толкает тебя локтем: «При людях-то! Вечером, муж, вечером», — но глаза у неё горят.', 'Жена твоя прижимается щекой к твоему плечу: «Хорошо мне с тобой. Даже здесь, в грязи да в походе».'],
    he: ['Он смеётся и шлёпает тебя пониже спины: «При людях-то! Вечером, жена, вечером», — но глаза у него горят.', 'Муж твой обнимает тебя сзади, прямо у костра: «Хорошо мне с тобой. Даже здесь, в походе».']},
  wedOther: {she: ['«У тебя дома жена, {a}, — она улыбается грустно. — Не дразни меня. Мне ж потом одной у костра сидеть».'],
    he: ['«У тебя дома муж, — он отводит глаза. — Не дразни меня. Я ж не каменный».']}};
C.mtFlirt = function (g, m) { const o = C.mtFlirtOpt(g, m); if (!o) return {err: 'не тот случай'}; if (o.dis) return {err: o.dis};
  const h = lead(g, m); m.mfDay = day(g); const side = m.sex === 'f' ? 'she' : 'he'; let st = stepOf(m); if (married(g, h, m)) st = 'wedOther';
  let t = pk(A[st][side], m.id + '|' + day(g) + '|mf'); t = C.compSay ? C.compSay(g, m, t) : t.replace(/\{a\}/g, h.name);
  if (st !== 'wedOther') { try { if (C.mwAdd) C.mwAdd(g, m, 1); } catch (e) {} try { if (C.spiritAdd && (st === 'blizk' || st === 'wed')) C.spiritAdd(g, 1, 'ласковое слово', h); } catch (e) {} }
  return {ok: true, q: o.t, text: t, opts: []}; };
if (C.mtView && C.mtAsk) {
  const mv0 = C.mtView; C.mtView = function (g, m) { const V = mv0.apply(this, arguments); try { const o = V && C.mtFlirtOpt(g, m); if (o) { V.flirt = o; } } catch (e) {} return V; };
  const ma0 = C.mtAsk; C.mtAsk = function (g, m, qid) { if (qid === 'mf:flirt') return C.mtFlirt(g, m); return ma0.apply(this, arguments); };
}
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* quest_people.js */
/* Колдовство — люди из дел остаются в мире (Ник 8.12: «Квесты генерируют случайных жителей? Может ли житель стать знакомым,
   если квест окончен? Мир станет ближе. Все три»).
   • Заказчик с доски — по возможности настоящий человек места:
     – кузнец, знахарка, купец — тот самый мастер, что живёт здесь (folk.js); дело идёт как его дело (j.folk) — после платы
       он помнит отряд (hearts.js: дружба растёт);
     – вдова, пастух, пастушка, рыбак — житель места (town_folk.js); после платы — знакомство с ним теплеет («Мои люди»);
     – староста, тиун, корчмарь, жрица, человек Ока — у места один и тот же (имя держится от дела к делу); после платы —
       в «Моих людях» и сидит в корчме, к нему можно подсесть.
     – прохожий заказчик (пастух у дороги, бортник, лесоруб…) — живёт в ближнем селе: там и встретите.
   • Спасённый в розыске (найти пропавшего), проводимый — после дела знакомый и благодарен; при ином поле у героя — начало
     знакомства (C.kvMakeLoc: отношение невысокое, дальше — намёки, разговоры, как с любым знакомым).
   • Получатель вести или доставки — знакомый в ближнем к месту селе; при ином поле — тоже начало знакомства.
   Только взрослые; однополые — приятели и соседи. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, Q = G.Q || (C && C.Q);
if (!R || !C || !Q || !Q.make || !C.CAMPS) return;
const W = () => G.W;
const SETTLE = ['село', 'город', 'подворье', 'мельница', 'площадь'];
const nodes = g => { try { return (C.CAMPS[g.camp].map.nodes) || {}; } catch (e) { return {}; } };
const isSet = (g, at) => !!(at && nodes(g)[at] && SETTLE.includes(nodes(g)[at].kind));
const fx = (sex, m, f) => (sex === 'f' ? f : m);
const first = n => String(n || '').split(' ')[0];
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const placeP = (g, at) => { const n = nodes(g)[at]; if (!n) return 'селе'; try { const d = C.placeDecl && C.placeDecl(n.name); if (d && d.p) return d.p; } catch (e) {} return n.name; };
const heroes = g => (C.alive ? C.alive(g) : g.heroes || []).filter(h => h && h.kind !== 'merc');
const adult = h => { try { return !(C.ageOf && C.ageOf(h) < 18); } catch (e) { return true; } };
C.QP = Object.assign({REL_GIVER: 15, REL_SAVED: 35, REL_RCP: 20, KV_SAVED: 30, KV_RCP: 22}, C.QP || {});

/* ближнее жилое место к клетке */
const nearSettle = (g, cell) => { try { const w = W() && W().world && W().world(g); if (!w || !cell) return null; let best = null, bd = 1e9;
  Object.values(w.cells).forEach(x => { if (!x.node || !isSet(g, x.node)) return; const d = W().dist(x, cell); if (d < bd) { bd = d; best = x.node; } }); return best; } catch (e) { return null; } };
const herePos = g => { try { return W() && W().pos ? W().pos(g) : null; } catch (e) { return null; } };

/* ---------- заказчик ---------- */
const FOLK_OF = {kuznets: 'forge', znakharka: 'herb', kupets: 'trade'};
const TF_OF = {vdova: p => p.sex === 'f' && p.st === 'widow', pastukh: p => /^пастух/.test(p.t), devka: p => p.t === 'пастушка', rybak: p => /рыбак/.test(p.t)};
/* староста (в городе — тиун) и корчмарь — те же, что в сцене места (town_chains.js) */
const TC_OF = {starosta: 'golova', tiun: 'golova', korchmar: 'korchmar'};
const PIN = ['starosta', 'tiun', 'korchmar', 'zhritsa', 'okovets'];
const mk0 = Q.make;
/* Ник 8.12: «в таверне 2–3 дела — пусть это будут дела тех же мастеров города: оставили у корчмаря, а когда берёшь — он показывает,
   кто дал». Доска корчмы (Q.board → Q.make(g, 'town') без условий): чаще всего — дело одного из здешних мастеров (folk.js), как он
   сам бы его дал; иначе — дело жителя (староста, вдова…). Всё, что с доски, — j.viaKorch: корчмарь называет заказчика. */
C.QP.BOARD_FOLK = C.QP.BOARD_FOLK == null ? 0.7 : C.QP.BOARD_FOLK;
/* женское звание мастерицы, если в списке только мужское */
const FEM = {'зачарователь': 'зачаровательница', 'охотник': 'охотница', 'книжник': 'книжница', 'купец': 'купчиха', 'кузнец': 'кузнечиха', 'ювелир': 'ювелирша', 'старый гусляр': 'старая гуслярша', 'сотник дружинного двора': 'сотница дружинного двора'};
const fem = (t, sex) => sex === 'f' && FEM[t] ? FEM[t] : t;
const BOARD_SKIP = ['temple', 'thief', 'book'];
const boardMake = (g, src, opt) => { if (src !== 'town' || (opt && Object.keys(opt).length) || g._qpIn || !C.folkMakeJob || !C.FOLK) return null;
  const at = g.loc, N = nodes(g)[at]; if (!N || !isSet(g, at)) return null;
  const roles = Object.keys(C.FOLK).filter(r => !BOARD_SKIP.includes(r) && (C.FOLK[r].kinds || []).includes(N.kind)); if (!roles.length || R.rand() >= C.QP.BOARD_FOLK) return null;
  const role = R.pick(roles), fr = g.folkRole, fa = g.folkAt; g._qpIn = 1; g.folkRole = role; g.folkAt = null; let j = null;
  try { j = C.folkMakeJob(g, role); } catch (e) { j = null; } finally { g.folkRole = fr; g.folkAt = fa; delete g._qpIn; }
  if (j) { j.viaKorch = 1; j.korchRole = role; try { const p = C.folkPerson(g, role, at); if (p && p.t && j.v && j.v.giver) j.v.giver.tt = fem(p.t, p.sex); } catch (e) {} } return j; };
Q.make = function (g, src, opt) {
  try { const bj = g && boardMake(g, src, opt); if (bj) return bj; } catch (e) { if (C.BF_DEBUG) console.error(e); }
  const j = mk0.apply(this, arguments);
  try { if (j && src === 'town' && !(opt && Object.keys(opt).length) && g && !g._qpIn && isSet(g, g.loc)) j.viaKorch = 1; } catch (e) {}
  try { if (!j || !j.v || !j.v.giver || !g) return j; const GV = Q.GIVER[j.giverId] || {}; if (GV.omen || j.folk) return j;
    const at = g.loc, N = nodes(g)[at]; let changed = 0;
    /* где живёт прохожий заказчик и куда потом идти к спасённому/получателю */
    if (!isSet(g, at)) j.qpAt = nearSettle(g, herePos(g)); else j.qpAt = at;
    const role = FOLK_OF[j.giverId];
    if (role && N && C.FOLK && C.FOLK[role] && (C.FOLK[role].kinds || []).includes(N.kind) && C.folkPerson) {
      const p = C.folkPerson(g, role, at); if (p && p.n) { j.v.giver = Object.assign(Q.decl(first(p.n), p.sex), {n: p.n, sex: p.sex, ppl: p.ppl}); j.folk = role; j.folkAt = at; changed = 1; } }
    else if (TF_OF[j.giverId] && isSet(g, at) && C.tfPeople) {
      const L = C.tfPeople(g, at).filter(p => p.age !== 'kid' && p.sex === (GV.sex || p.sex) && TF_OF[j.giverId](p));
      if (L.length) { const p = pk(L, j.id + '|' + g.day); j.v.giver = Object.assign(Q.decl(first(p.n), p.sex), {n: p.n, sex: p.sex, ppl: p.ppl, tfId: p.id, at}); changed = 1; } }
    else if (TC_OF[j.giverId] && isSet(g, at) && C.tcPerson && (() => { try { const p = C.tcPerson(g, TC_OF[j.giverId], at); if (!p || !p.n) return false; j.v.giver = Object.assign(Q.decl(first(p.n), p.sex), {n: p.n, sex: p.sex, ppl: p.ppl, tt: p.t}); changed = 1; return true; } catch (e) { return false; } })()) {}
    else if (PIN.includes(j.giverId) && isSet(g, at)) {
      g.qpPin = g.qpPin || {}; const k = g.camp + '|' + at + '|' + j.giverId, P = g.qpPin[k];
      if (P) { j.v.giver = Object.assign(Q.decl(first(P.n), P.sex), {n: P.n, sex: P.sex, ppl: P.ppl}); changed = 1; }
      else g.qpPin[k] = {n: j.v.giver.n, sex: j.v.giver.sex, ppl: j.v.giver.ppl}; }
    if (changed) j.txt = Q.offerText(g, j);
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return j; };

/* ---------- знакомство ---------- */
const SX = g => { g.sosed = g.sosed || {at: {}, p: {}}; return g.sosed; };
/* сосед-знакомый: в «Моих людях» и в корчме (neighbors.js) */
C.qpFriend = function (g, at, o) { if (!g || !isSet(g, at) || !o || !o.n) return null;
  try { if (C.sosedAt) C.sosedAt(g, at); } catch (e) {}
  const S = SX(g); const id = 'qp:' + at + ':' + first(o.n) + ':' + (o.sex || 'm');
  let p = S.p[id]; const fresh = !p;
  if (!p) { let face = o.face; if (!face) { const L = o.sex === 'f' ? (C.PORTRAITS_F || []) : (C.PORTRAITS_M || []); face = L.length ? L[hsh(id) % L.length] : (o.sex === 'f' ? 'p36' : 'p32'); }
    p = S.p[id] = {id, at, n: o.n, sex: o.sex || 'm', ppl: o.ppl || 'nolgrim', face, kind: 'worker', job: o.job, house: 'изба', met: 0, rel: 0, talks: 1, qp: o.why || 1}; }
  p.met = p.met || 1; p.rel = Math.min(100, (p.rel || 0) + (o.rel || 10)); p.qpThx = 1; if (o.why) p.qp = o.why;
  S.at = S.at || {}; S.at[at] = S.at[at] || []; if (!S.at[at].includes(id)) S.at[at].push(id);
  return {p, fresh}; };
/* знакомство с сердцем: иной пол, оба взрослые */
const heartHero = (g, sex) => heroes(g).filter(h => h.sex && h.sex !== sex && adult(h)).sort((a, b) => ((b.stats || {}).cha || 10) - ((a.stats || {}).cha || 10))[0] || null;
const kvKnown = (g, at, n, hid) => Object.values(g.kvLoc || {}).some(r => r && r.at === at && first(r.n) === first(n) && (!hid || r.hid === hid));
C.qpHeart = function (g, at, o, rel) { if (!C.kvMakeLoc || !isSet(g, at) || !o || !o.sex) return null; const h = heartHero(g, o.sex); if (!h) return null;
  if (kvKnown(g, at, o.n, h.id)) return null;
  let r = null; try { r = C.kvMakeLoc(g, {at, hid: h.id, n: o.n, sex: o.sex, face: o.face, ppl: o.ppl || 'nolgrim', st: 'maid', t: o.t}, rel); } catch (e) { r = null; }
  if (r) { r.qp = o.why || 1; } return r ? {r, h} : null; };

/* строки */
const T = {
  giver: ['{N} теперь узнаёт вас издали и первым снимает шапку: в {P} у вас стало на одного знакомого больше.', 'Расплатившись, {N} задерживает вас у порога: «Будете в {P} — заходите. Не по делу — так просто». Теперь вы знакомы.'],
  giverF: ['{N} теперь узнаёт вас издали и первой кивает: в {P} у вас стало на одну знакомую больше.', 'Расплатившись, {N} задерживает вас у порога: «Будете в {P} — заходите. Не по делу — так просто». Теперь вы знакомы.'],
  saved: {m: ['{N} жмёт вам руки и не отпускает: «Я вам жизнью обязан. В {P} спросите меня — любой покажет избу»'], f: ['{N} обнимает вас всех по очереди, смеясь и плача разом: «Век не забуду. В {P} меня всякий знает — приходите»']},
  savedHeart: {m: ['{N} долго смотрит на {h_a} — так, будто хочет запомнить лицо: «Ты меня из беды вытащила. Придёшь в {P}? Я буду ждать»'], f: ['{N} краснеет, когда {h} подаёт ей руку, и не сразу её отпускает: «Ты меня спас. Заглянешь в {P}? Я… буду рада»']},
  rcp: {m: ['{N} принимает {I} и кивает: «Добрые вы люди. Будете в {P} — спросите меня, накормлю»'], f: ['{N} принимает {I} и улыбается: «Будете в {P} — спросите меня, накормлю досыта»']},
  rcpHeart: {m: ['{N} принимает {I} из рук {h_g} — и чуть дольше, чем нужно, держит её пальцы: «Будешь в {P} — загляни. Я не шучу»'], f: ['{N} принимает {I} у {h_g} и опускает глаза: «Будешь в {P} — заходи. Я позову на пироги»']}};
const fill = (t, o) => t.replace(/\{N\}/g, o.N || '').replace(/\{P\}/g, o.P || '').replace(/\{I\}/g, o.I || '').replace(/\{h\}/g, o.h || '').replace(/\{h_a\}/g, o.ha || o.h || '').replace(/\{h_g\}/g, o.hg || o.h || '');
const say = (g, j, line) => { if (!line) return; try { C.note(g, line); } catch (e) {} try { (j.notes = j.notes || []).push(line); } catch (e) {} };
const D = (n, sex) => { try { return Q.decl(first(n), sex); } catch (e) { const x = first(n); return {n: x, a: x, g: x}; } };

/* заказчик помнит: на плате */
function giverMet(g, j) { if (!j || j.qpGiv || j.status !== 'paid' || j.how === 'other' || j.folk) return; const GV = Q.GIVER[j.giverId] || {}; if (GV.omen) return; const gv = j.v && j.v.giver; if (!gv || !gv.n) return;
  j.qpGiv = 1; const at = gv.tfId ? gv.at : (isSet(g, j.node) ? j.node : j.qpAt); if (!isSet(g, at)) return;
  if (gv.tfId) { try { g.tf = g.tf || {}; const A = g.tf[g.camp + '|' + at] = g.tf[g.camp + '|' + at] || {}; const r = A[gv.tfId] = A[gv.tfId] || {rel: 0, met: 0}; r.met = r.met || g.day || 1; r.rel = Math.min(100, (r.rel || 0) + C.QP.REL_GIVER); } catch (e) {}
    try { if (C.sosedAt) C.sosedAt(g, at); const p = SX(g).p['tf:' + gv.tfId]; if (p) { p.met = 1; p.rel = Math.min(100, (p.rel || 0) + C.QP.REL_GIVER); p.qpThx = 1; p.qp = 'давал' + fx(gv.sex, '', 'а') + ' вам дело'; } } catch (e) {} }
  else C.qpFriend(g, at, {n: gv.n, sex: gv.sex, ppl: gv.ppl, job: GV.t || 'житель', rel: C.QP.REL_GIVER, why: 'давал' + fx(gv.sex, '', 'а') + ' вам дело'});
  say(g, j, fill(pk(gv.sex === 'f' ? T.giverF : T.giver, j.id + 'g'), {N: first(gv.n), P: placeP(g, at)})); }

/* спасённый и получатель: на исходе дела */
function afterDeed(g, j, ex) { if (!j || j.qpDone || !j.v) return; j.qpDone = 1; ex = ex || {};
  const v = j.v;
  if ((j.kind === 'missing' || j.kind === 'escort') && v.vic && v.vic.n && j.twist !== 'cursed' && !ex.vicDead) {
    const at = j.kind === 'escort' ? (nearSettle(g, j.site) || j.qpAt) : (isSet(g, j.node) ? j.node : j.qpAt); if (!isSet(g, at)) return;
    const o = {n: v.vic.n, sex: v.vic.sex || 'm', ppl: v.vic.ppl, face: v.vic.face, t: fx(v.vic.sex, 'спасённый вами', 'спасённая вами'), why: j.kind === 'escort' ? fx(v.vic.sex, 'вы его проводили', 'вы её проводили') : fx(v.vic.sex, 'вы его спасли', 'вы её спасли')};
    C.qpFriend(g, at, Object.assign({}, o, {job: j.kind === 'escort' ? 'живёт тут' : fx(o.sex, 'сын здешний', 'дочь здешняя'), rel: C.QP.REL_SAVED}));
    const H = C.qpHeart(g, at, o, C.QP.KV_SAVED);
    if (H) { const d = H.h.name; say(g, j, fill(pk(T.savedHeart[o.sex === 'f' ? 'f' : 'm'], j.id), {N: first(o.n), P: placeP(g, at), h: d, ha: D(d, H.h.sex).a, hg: D(d, H.h.sex).g})); }
    else say(g, j, fill(pk(T.saved[o.sex === 'f' ? 'f' : 'm'], j.id), {N: first(o.n), P: placeP(g, at)}));
    return; }
  if ((j.kind === 'deliver' || j.kind === 'message') && v.rcp && v.rcp.n && ex.how !== 'other') {
    const at = nearSettle(g, j.site) || j.qpAt; if (!isSet(g, at)) return;
    const o = {n: v.rcp.n, sex: v.rcp.sex || 'm', ppl: v.rcp.ppl, face: v.rcp.face, t: j.kind === 'message' ? fx(v.rcp.sex, 'тот, кому вы несли весть', 'та, кому вы несли весть') : fx(v.rcp.sex, 'тот, кому вы несли поклажу', 'та, кому вы несли поклажу'), why: j.kind === 'message' ? 'получил' + fx(v.rcp.sex, '', 'а') + ' от вас весть' : 'вы донесли ' + fx(v.rcp.sex, 'ему', 'ей') + ' поклажу'};
    C.qpFriend(g, at, Object.assign({}, o, {job: 'живёт тут', rel: C.QP.REL_RCP}));
    const I = j.kind === 'message' ? 'весть' : ((v.item && v.item.a) || 'поклажу');
    const H = C.qpHeart(g, at, o, C.QP.KV_RCP);
    if (H) { const d = H.h.name; say(g, j, fill(pk(T.rcpHeart[o.sex === 'f' ? 'f' : 'm'], j.id), {N: first(o.n), P: placeP(g, at), I, h: d, ha: D(d, H.h.sex).a, hg: D(d, H.h.sex).g})); }
    else say(g, j, fill(pk(T.rcp[o.sex === 'f' ? 'f' : 'm'], j.id), {N: first(o.n), P: placeP(g, at), I})); } }

const fin0 = Q.finish;
Q.finish = function (g, j, text, mul, ex) { const r = fin0.apply(this, arguments); try { afterDeed(g, j, ex); giverMet(g, j); } catch (e) { if (C.BF_DEBUG) console.error(e); } return r; };
const rep0 = Q.report;
if (rep0) Q.report = function (g, j) { const r = rep0.apply(this, arguments); try { giverMet(g, j); } catch (e) { if (C.BF_DEBUG) console.error(e); } return r; };

/* «Мои люди»: за что знакомы; первая встреча после дела — слово благодарности */
if (C.sosedTalk) { const st0 = C.sosedTalk; C.sosedTalk = function (g, h, p) { const thx = p && p.qpThx && p.qp && typeof p.qp === 'string'; const t = st0.apply(this, arguments);
  try { if (thx) { p.qpThx = 0; const pre = /спасл|проводил/.test(p.qp) ? `«Это ж вы! — ${first(p.n)} вскакивает навстречу. — Садитесь, садитесь, я угощаю: должник ваш».` : /весть|поклаж/.test(p.qp) ? `«А, знакомые лица! — ${first(p.n)} машет рукой. — Дошло ваше, всё в целости. Садитесь».` : `«Здравствуйте, здравствуйте, — ${first(p.n)} сдвигается на лавке. — Добро вы тогда сделали. Садитесь».`;
      return typeof t === 'string' ? pre + ' ' + t : t; } } catch (e) {}
  return t; }; }
if (C.myPeople) { const mp0 = C.myPeople; C.myPeople = function (g) { const out = mp0.apply(this, arguments);
  try { if (!out || !Array.isArray(out.places) || !g.sosed) return out; out.places.forEach(pl => (pl.rows || []).forEach(row => {
      const p = Object.values(g.sosed.p).find(x => x && x.qp && typeof x.qp === 'string' && x.at === pl.at && x.n === row.n && x.met); if (p && !row.w.includes(p.qp)) row.w = row.w.replace(/(, (приятел|сосед)\S*)$/, ` (${p.qp})$1`); })); } catch (e) {}
  return out; }; }

/* у мастера с доски — его собственное звание (швея, а не «зачарователь» от общего списка) */
if (Q.giverName) { const gn0 = Q.giverName; Q.giverName = function (j) { try { if (j && j.v && j.v.giver && j.v.giver.tt && !(Q.GIVER[j.giverId] || {}).omen) { const t = j.v.giver.tt || ''; if (t) return `${j.v.giver.n}, ${t}`; } } catch (e) {} return gn0.apply(this, arguments); }; }
/* хозяин корчмы — тот самый, что за стойкой (town_chains.js: C.tcPerson 'korchmar') */
const korch = g => { try { const p = C.tcPerson && C.tcPerson(g, 'korchmar'); if (p && p.n) return p; } catch (e) {} return {n: '', sex: 'm', t: 'корчмарь'}; };
const femK = t => String(t).replace(/Корчмарь (кладёт|разводит|кивает|качает|ставит|наливает|протирает|подаёт|смеётся|хмурится|вздыхает|пожимает)/g, 'Корчмарка $1').replace(/корчмарь (кладёт|разводит|кивает|качает|ставит|наливает|протирает|подаёт|смеётся|хмурится|вздыхает|пожимает)/g, 'корчмарка $1').replace(/за спиной корчмаря/g, 'за спиной корчмарки').replace(/у корчмаря/g, 'у корчмарки').replace(/корчмарю/g, 'корчмарке');
C.qpFemK = (g, t) => korch(g).sex === 'f' ? femK(t) : t;
const KW = g => { const p = korch(g); return (p.sex === 'f' ? 'Корчмарка' : 'Корчмарь') + (p.n ? ' ' + first(p.n) : ''); };

/* ---------- чёрная работа без платы (Ник 8.12: «если молва совсем плохая — пусть предложит какое-то мусорное задание без награды,
   чтобы немного репутацию в глазах исправить») ---------- */
C.QP.CHORE_GAP = C.QP.CHORE_GAP || 3;
/* за что молва: последние худые слова места (чтобы игрок знал, чем испортил) */
if (C.repAdd) { const ra0 = C.repAdd; C.repAdd = function (g, node, d, why) { const r = ra0.apply(this, arguments);
  try { if (g && node && d < 0 && why) { g.repWhy = g.repWhy || {}; const L = g.repWhy[node] = (g.repWhy[node] || []).filter(x => x !== why); L.push(why); if (L.length > 4) L.shift(); } } catch (e) {} return r; }; }
C.qpRepWhy = (g, at) => ((g.repWhy || {})[at || g.loc] || []).slice(-3);
const CHORES = [
  {t: 'Вычистить хлев у корчмы', say: 'Полдня вилами и лопатой: навоз, гнилая солома, крысиные гнёзда. К вечеру хлев чист, а от вас несёт так, что собаки чихают.'},
  {t: 'Натаскать воды и дров на всю корчму', say: 'Колодец, вёдра, колода, топор — и снова колодец. Спина ноет, руки в мозолях. Люди смотрят из окон и молчат, но уже без прежней злобы.'},
  {t: 'Вычерпать выгребную яму', say: 'Работа, за которую никто не берётся, — и вы берётесь. Вонь такая, что слезятся глаза. Зато на вас впервые смотрят без презрения: так не делают те, кто задирает нос.'},
  {t: 'Разобрать завал у моста', say: 'Брёвна, камни, тина — до темноты. Мужики сперва смотрят издали, потом один молча берётся за другой конец бревна. Потом второй.'},
  {t: 'Поправить ограду у вдовьей избы', say: 'Колья, лыко, топор. Вдова выносит квасу, ничего не говорит, только смотрит долго. К вечеру об этом знает всё село.'},
  {t: 'Помочь похоронить старика-бобыля', say: 'Некому было рыть. Вы роете — в мёрзлой, каменистой земле, до кровавых мозолей. Над могилой стоят только вы да собака старика.'}];
C.qpChoreOk = (g, at) => { at = at || g.loc; if (!C.repOf || C.repOf(g, at) > -2) return ''; const L = (g.qpChore || {})[g.camp + '|' + at]; if (L != null && (g.day || 1) - L < C.QP.CHORE_GAP) return 'на сегодня работы нет'; return 'ok'; };
C.qpChore = function (g) { const at = g.loc; if (C.qpChoreOk(g, at) !== 'ok') return null; const c = pk(CHORES, `${at}|${g.day}`);
  g.qpChore = g.qpChore || {}; g.qpChore[g.camp + '|' + at] = g.day || 1;
  try { if (C.passH) C.passH(g, 6); else if (C.pass) C.pass(g, 1); } catch (e) {}
  try { (C.alive ? C.alive(g) : g.heroes || []).forEach(h => { if (C.grimeAdd) C.grimeAdd(h, 2); }); } catch (e) {}
  try { C.repAdd(g, at, 1, 'взялись за чёрную работу задаром'); } catch (e) {}
  const t = `${c.t} — без платы. ${c.say}`; try { C.note(g, t); } catch (e) {} g._qpChoreSay = {t, d: g.day}; return t; };
/* ---------- корчмарь: кто оставил дело, где его искать ---------- */
const WHERE = {starosta: 'изба старосты — против колодца', tiun: 'тиунов двор — с резными воротами', zhritsa: 'у капища, за околицей', okovets: 'у дома Ока — знак на воротах не спутаешь',
  vdova: 'вдовья изба на краю', korchmar: ''};
const whereOf = (g, j) => { const gv = j.v.giver || {}; if (j.korchRole || j.folk) { const F = C.FOLK[j.korchRole || j.folk] || {}; return F.place ? `${F.place} — там ${fx(gv.sex, 'его', 'её')} и ищите` : ''; }
  if (gv.tfId) return `${fx(gv.sex, 'его', 'её')} изба — спросите любого, покажут`; if (gv.tt === 'тиун') return 'тиунов двор — с резными воротами'; if (/^старост/.test(gv.tt || '')) return 'съезжая изба — против колодца'; return WHERE[j.giverId] || `${fx(gv.sex, 'его', 'её')} тут всякий знает`; };
C.qpKorchLine = function (g, j) { if (!j || !j.viaKorch || !j.v || !j.v.giver) return ''; const gv = j.v.giver, GV = Q.GIVER[j.giverId] || {}; if (j.giverId === 'korchmar') return '';
  const t = gv.tt || ((j.folk || j.korchRole) && C.folkPerson ? ((C.folkPerson(g, j.folk || j.korchRole, j.folkAt || g.loc) || {}).t || GV.t) : GV.t);
  return pk([`${KW(g)} достаёт из-под стойки бирку с зарубками: «Это дело ${fx(gv.sex, 'оставил', 'оставила')} ${gv.n}, ${t}. Сам${fx(gv.sex, '', 'а')} ждать не стал${fx(gv.sex, '', 'а')} — дела. Велел${fx(gv.sex, '', 'а')} передать слово в слово:»`,
    `${KW(g)} наклоняется через стойку: «Тут у меня ${fx(gv.sex, 'один человек', 'одна женщина')} дело оставил${fx(gv.sex, '', 'а')} — ${gv.n}, ${t}. Просил${fx(gv.sex, '', 'а')} найти людей с оружием. Так и сказал${fx(gv.sex, '', 'а')}:»`], j.id); };
C.qpKorchTake = function (g, j) { if (!j || !j.viaKorch || !j.v || !j.v.giver || j.giverId === 'korchmar') return ''; const gv = j.v.giver, w = whereOf(g, j);
  return `${KW(g)} кивает: «Значит, к ${D(gv.n, gv.sex).d || first(gv.n)}. ${w ? w[0].toUpperCase() + w.slice(1) : 'Тут недалеко'}. С вестями и за платой — к ${fx(gv.sex, 'нему', 'ней')}, а можно и через меня: передам». И чертит на стойке пальцем, как пройти.`; };
if (Q.offerLines) { const ol0 = Q.offerLines; Q.offerLines = function (g, j) { const L = ol0.apply(this, arguments);
  try { const k = j && j.status === 'offer' && g.jobFrom === 'town' ? C.qpKorchLine(g, j) : ''; if (k && Array.isArray(L) && L.length) L[0] = ['n', k]; } catch (e) {} return L; }; }
if (Q.accept) { const ac0 = Q.accept; Q.accept = function (g, j) { const was = j && j.status; const r = ac0.apply(this, arguments);
  try { if (j && j.status === 'open' && j.viaKorch && !j.qpTold) { j.qpTold = 1; const t = C.qpKorchTake(g, j); if (t) { C.note(g, t); g._qpSay = {t, d: g.day}; } } } catch (e) {} return r; }; }

/* сразу после «Взяться» — корчмарь отвечает, где искать заказчика (своя короткая сцена: следующую сцену место может подменить) */
const QP_SC = {qp_korch: g => { const k = g._qpSay || {}; return {title: korch(g).t ? (korch(g).sex === 'f' ? 'Корчмарка' : 'Корчмарь') : 'Корчмарь', bg: 'tavern', lines: [['n', k.t || 'Корчмарь кивает: «Добро. С вестями — ко мне или к нему самому»']],
  choices: [{t: 'Дальше', do: g2 => { const b = (g2._qpSay && g2._qpSay.back) || 'map'; delete g2._qpSay; return b; }}]}; }};
const regQP = camp => { if (camp && camp.scenes) Object.keys(QP_SC).forEach(k => { camp.scenes[k] = QP_SC[k]; }); };
Object.values(C.CAMPS).forEach(regQP);
if (C.register) { const rg0 = C.register; C.register = function (camp) { const r = rg0.apply(this, arguments); regQP(camp); return r; }; }
if (C.sceneOf) { const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (id === 'q_board' && sc && sc.lines && sc.lines.length) { const offers = Q.board(g) || []; if (g._qpChoreSay && g._qpChoreSay.d === g.day) sc.lines.splice(1, 0, ['n', g._qpChoreSay.t]); if (C.repOf && C.repOf(g) <= -2) { const ok = C.qpChoreOk(g); if (!offers.length) sc.lines[0] = ['n', KW(g) + ' протирает кружку и не поднимает глаз: «Нет для вас дел. После того, что было, люди вам своего не доверят.' + (ok === 'ok' ? ' Хотите, чтоб смотрели иначе, — есть чёрная работа. Задаром. Такую тут никто не берёт»' : ' Приходите через день-другой — может, найдётся чёрная работа»')];
      if (ok === 'ok' && offers.length) sc.lines.push(['n', KW(g) + ' добавляет вполголоса: «А хотите, чтоб смотрели иначе, — есть чёрная работа. Задаром»']);
      { const W = C.qpRepWhy(g); if (W.length) sc.lines.push(['n', `Люди помнят: ${W.join('; ')}.`]); }
      if (ok === 'ok' && Array.isArray(sc.choices)) sc.choices.unshift({i: 990301, t: 'Взяться за чёрную работу — задаром', label: 'Взяться за чёрную работу — задаром', do: g2 => { C.qpChore(g2); return 'q_board'; }}); } const kk = offers.filter(j => j.viaKorch).length; if (kk) sc.lines[0] = ['n', (kk === 1 ? KW(g) + ' кивает на стойку: «Есть одно дело — человек оставил, сам ушёл. Глянете?»' : `${KW(g)} выкладывает на стойку бирки с зарубками: «Люди дела оставили — сами по своим заботам разошлись. ${kk === 2 ? 'Два' : kk === 3 ? 'Три' : 'Несколько'} нынче. Глядите, кому что»`) + (kk < offers.length ? ' А кое-кто ждёт вас и сам — вон, за дальним столом.' : '')]; } } catch (e) {}
  /* корчмарка — так и пишем: «за спиной корчмарки», «Корчмарка разводит руками» */
  try { if (sc && sc.bg === 'tavern' && Array.isArray(sc.lines) && korch(g).sex === 'f') sc.lines = sc.lines.map(l => Array.isArray(l) && typeof l[1] === 'string' ? [l[0], femK(l[1])] : l); } catch (e) {}
  try { if (id === 'q_offer' && sc && Array.isArray(sc.choices)) sc.choices = sc.choices.map(c => (c && /^Взяться$/.test(c.label || c.t || '') && typeof c.do === 'function') ? Object.assign({}, c, {do: function (g2) { const back = c.do.apply(this, arguments); if (g2 && g2._qpSay && !g2._qpSay.back) { g2._qpSay.back = back; return 'qp_korch'; } return back; }}) : c); } catch (e) {}
  return sc; }; }
G.Q = Q; G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* inn_love.js */
/* Колдовство — ночь в корчме вдвоём (Ник 8.12: «можно ли в корчме заночевать с женой или любовницей? Это же логично.
   Рассказчика текста не видел»).
   • Ночь супругов под крышей (inn_spouse.js) и лесной жены (forest_companion.js) была только в записях — теперь она видна
     рассказом в начале следующей сцены (наутро).
   • Спутник-любовник (близкие, ухаживание — те же, с кем можно уединиться на привале: C.campPairs, intimacy.js): ночлег один —
     «Снять», а потом спросят: лечь одной (одному) или позвать его (её) с собой. Согласие — как на привале (нрав, вера); ночь — в горнице, а не у костра.
   • Знакомая (знакомый) из места (kvLoc): кроме «Остаться на ночь» у неё — «Остаться на ночь — позвать в корчму»: горница на
     двоих за плату отряда. Мужней жене так спокойнее (муж не застанет), но корчма глазаста: изредка — пересуды и худая молва.
   Правила те же, что у ночи дома: однополых — нет, под чарами — нет (charms.js режет «Остаться на ночь…»), по времени —
   как «Остаться на ночь» (day_rhythm.js). Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.lodge || !C.sceneOf) return;
C.INNLOVE = Object.assign({GOSSIP: 0.3}, C.INNLOVE || {});
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const fx = (sex, m, f) => (sex === 'f' ? f : m);
const first = n => String(n || '').split(' ')[0];
const nodes = g => { try { return C.CAMPS[g.camp].map.nodes || {}; } catch (e) { return {}; } };
const SETTLE = ['село', 'город', 'подворье', 'мельница', 'площадь', 'стан', 'застава'];
const party = g => (C.alive ? C.alive(g) : g.heroes || []).concat((g.mercs || []).filter(m => m && !m.dead));

/* ---------- рассказ наутро ---------- */
const keep = (g, t) => { if (!g || !t) return; g._innNight = g._innNight || {d: day(g), L: []}; if (g._innNight.d !== day(g)) g._innNight = {d: day(g), L: []}; if (!g._innNight.L.includes(t)) g._innNight.L.push(t); };
if (C.innSpouseNight) { const isn0 = C.innSpouseNight; C.innSpouseNight = function (g) { const out = isn0.apply(this, arguments); try { (out || []).forEach(t => keep(g, t)); } catch (e) {} return out; }; }
if (C.fcNightAll) { const fc0 = C.fcNightAll; C.fcNightAll = function (g, where) { const out = fc0.apply(this, arguments); try { if (where === 'inn') (out || []).forEach(t => keep(g, t)); } catch (e) {} return out; }; }

/* ---------- спутник-любовник: горница на двоих ---------- */
const FADE = ['В горнице гаснет лучина. {n} задвигает засов и оборачивается к {h_d}… Ночь проходит.', 'Внизу ещё гудит корчма, кто-то тянет песню. Здесь, наверху, — только двое. Ночь проходит…',
  'Корчмарь, ни о чём не спрашивая, подаёт один ключ на двоих. Ночь проходит…'];
const MORN = ['Потом {n} спускается к общему столу, напевая под нос, и корчмарь прячет улыбку в бороду.', '{n} и {h} выходят из горницы порознь — и всё равно весь отряд всё понимает.'];
const lo0 = C.lodge;
C.lodge = function (g) { const want = g && g._innWith; if (g) delete g._innWith; const r = lo0.apply(this, arguments);
  /* позвала сама — ночного стука в дверь (close_life: cl_slip) уже не будет */
  try { if (want && g.clSlip && g.clSlip.place === 'inn' && !g.clSlip.shown) delete g.clSlip; } catch (e) {}
  try { if (want && C.kvCampNight) { const m = (g.mercs || []).find(x => x && x.id === want && !x.dead); if (m) { const K = C.KVT || {}, a = K.campFade, b = K.campMorning; K.campFade = FADE; K.campMorning = MORN; let res = null;
        g._innPlace = 1; try { res = C.kvCampNight(g, m); } finally { K.campFade = a; K.campMorning = b; delete g._innPlace; }
        if (res && res.text) keep(g, res.text); else keep(g, `${m.name} качает головой: «Не сегодня». Ночует ${m.sex === 'f' ? 'она' : 'он'} отдельно.`); } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; };

/* ---------- знакомая из места: позвать в корчму ---------- */
const INN_T = {f: ['В горнице над корчмой тесно и жарко натоплено. {n} входит последней, оглядывается на лестницу и задвигает засов. Ночь проходит…', 'За стеной гуляют чужие люди, внизу стучат кружки. {n} смеётся шёпотом: «Как воры, право слово». Ночь проходит…'],
  m: ['В горнице над корчмой тесно и жарко натоплено. {n} поднимается следом, оглядывается на лестницу и задвигает засов. Ночь проходит…', 'За стеной гуляют чужие люди, внизу стучат кружки. {n} смеётся шёпотом: «Как воры, право слово». Ночь проходит…']};
/* утро в горнице: кто с кем проснулся; {n} — знакомец, {h} — героиня/герой */
C.INN_SAY = {
  f: ['Утро. Внизу уже гремят посудой. {n} одевается торопливо, путается в рукаве и смеётся: «Корчмарь глаза отведёт, а его жена — нет. Иди первым»',
    'Утро серое, в оконце бьётся муха. {n} лежит, натянув одеяло до носа: «Ещё чуть-чуть. Внизу всё равно никто не встал». Внизу уже все встали.',
    'Утро. {n} сидит на краю лавки уже одетая, косу заплетает на ощупь: «Чужая горница, чужое одеяло — а хорошо. Странно, да?»',
    'Под утро за стеной кто-то ругается из-за счёта. {n} прячет лицо у {h_g} на плече и тихо смеётся: «Вот и колыбельная»'],
  m: ['Утро. Внизу уже гремят посудой. {n} натягивает рубаху и косится на дверь: «Я первым спущусь, будто за квасом. А ты — погодя»',
    'Утро серое, в оконце бьётся муха. {n} лежит, заложив руки за голову: «Горница, конечно, не изба. Да и ладно. Хорошо же было»',
    'Утро. {n} уже одет, сидит на краю лавки и смотрит, как ты просыпаешься: «Не торопись. За горницу уплачено до обеда»',
    'Под утро за стеной кто-то храпит, как кузнечный мех. {n} хмыкает: «Вот и вся тайна. Весь этаж слышал, а утром никто не признается»']};
const HOME_RX = /^(Огонь в печи прогорает, лучина гаснет\.|За окном шумит ветер, в избе тепло\.) Ночь проходит…/;
const priceOf = g => { const t = (C.INN_BY && C.INN_BY.peasant) || {price: 20}; return t.price * (party(g).length + 1); };
C.innLoveWhy = function (g, r) { if (!g || !r) return 'нельзя'; const N = nodes(g)[g.loc]; if (!N || !SETTLE.includes(N.kind) || r.at !== g.loc) return 'корчмы тут нет';
  let w = ''; try { w = C.kvLocalWhy ? C.kvLocalWhy(g, r, 'night') : ''; } catch (e) { w = 'нельзя'; } if (w) return w;
  if ((g.purse || 0) < priceOf(g)) return 'на горницу не хватает'; return ''; };
C.innLoveNight = function (g, rid) { const r = C.kvLocOf && C.kvLocOf(g, rid); if (!r || C.innLoveWhy(g, r) || !C.kvLocalNight) return 'kv_local';
  const cost = priceOf(g); g.purse -= cost; const hb = r.hb; let nx;
  r.hb = null; g._innPlace = 1; try { nx = C.kvLocalNight(g, rid); } finally { r.hb = hb; delete g._innPlace; }
  const t = pk(INN_T[r.sex === 'f' ? 'f' : 'm'], r.id + day(g)).replace(/\{n\}/g, first(r.n));
  /* «Ночь проходит…» — отдельным абзацем, утро — своим (Ник 9.12: «тут типа прошла ночь?») */
  if (g.kvBed && g.kvBed.id === r.id) { g.kvLast = t.replace(/\s*Ночь проходит…\s*$/, '') + (g.kvLast ? '\n' + g.kvLast : ''); g.kvBed.morn = 'Ночь проходит…\n' + String(g.kvBed.morn || '').replace(HOME_RX, '').trim(); }
  else if (typeof g.kvLast === 'string') g.kvLast = HOME_RX.test(g.kvLast) ? g.kvLast.replace(HOME_RX, t + '\n') : t + '\n' + g.kvLast;
  g.innMorn = day(g); /* наутро в горнице — без «встречи у порога» (kv_bed.js) */
  g.kvArt = 'morning_after';
  if (r.st === 'wife' && hb && !hb.dead && R.rand() < C.INNLOVE.GOSSIP) { r.husbHint = (r.husbHint || 0) + 1;
    try { if (C.repAdd) C.repAdd(g, g.loc, -1, `чужая жена в вашей горнице`); } catch (e) {}
    const s = `Наутро корчмарь отводит глаза, а у колодца уже шепчутся: видели, как ${first(r.n)} поднималась к вам по лестнице. До мужа, может, и не дойдёт — а может, и дойдёт.`;
    if (g.kvBed && g.kvBed.id === r.id) g.kvBed.morn += '\n' + s; else g.kvLast += '\n' + s; try { C.note(g, s); } catch (e) {} }
  try { C.note(g, `Горница на двоих — ${R.priceText ? R.priceText(cost) : cost} за всех.`); } catch (e) {}
  return nx === 'kv_husb' ? 'kv_local' : nx || 'kv_local'; };

/* ночь в корчме — и генератор ночи о корчме, а не об избе или костре */
if (C.kvAfter) { const ka0 = C.kvAfter; C.kvAfter = function (g, h, o) { try { if (g && g._innPlace && o && !o.place) o = Object.assign({}, o, {place: 'korchma'}); } catch (e) {} return ka0.call(this, g, h, o); }; }
/* ---------- сцена: ночь вдвоём ---------- */
const nameI = m => (C.Q && C.Q.decl ? C.Q.decl(first(m.name), m.sex).a : first(m.name));
/* Ник 8.12: «не дубли комнат, а просто СНЯТЬ — и диалог: самому или предложить вместе; партнёр может отказаться или согласиться» */
let PEND = null;
const runPend = (g2, withId) => { const P = g2._innPend; delete g2._innPend; if (!P) return 'map'; let c = PEND && PEND.k === P.k ? PEND.c : null; PEND = null;
  if (!c) { let sc = null; try { sc = C.sceneOf(g2, P.sc); } catch (e) { sc = null; } c = sc && sc.choices.find(x => x && x.inn && x.i === P.i); } if (!c) return P.sc || 'map'; g2._innAsk = 1; if (withId) g2._innWith = withId; let back; try { back = c.do(g2); } finally { delete g2._innAsk; }
  const N0 = g2._innNight; if (back !== 'inn_night' && N0 && N0.L && N0.L.length) { N0.back = back; return 'inn_night'; } return back; };
const IN_SC = {inn_ask: g => { const P = g._innPend || {}; let L = []; try { L = (C.campPairs(g) || []).filter(x => x && x.kv && x.m && x.hero); } catch (e) { L = []; }
    const one = L.length === 1 ? L[0] : null;
    return {title: 'Горница', bg: 'tavern', lines: [['n', one ? `Корчмарь кладёт на стойку ключ. ${one.hero.name} оглядывается: ${one.m.name} стоит рядом и делает вид, что смотрит на огонь.` : 'Корчмарь кладёт на стойку ключи. Кто с кем ночует — решайте сами.']],
      choices: L.map((x, k) => ({i: 10 + k, t: `${x.hero.name}: позвать ${nameI(x.m)} с собой`, do: g2 => runPend(g2, x.m.id)}))
        .concat([{i: 1, t: L.length > 1 ? 'Лечь каждому порознь' : `${one ? one.hero.name + ': лечь ' + (one.hero.sex === 'f' ? 'одной' : 'одному') : 'Лечь порознь'}`, do: g2 => runPend(g2, null)},
          {i: 2, t: 'Передумать', do: g2 => { const b = (g2._innPend && g2._innPend.sc) || 'map'; delete g2._innPend; return b; }}])}; },
  inn_night: g => { const N0 = g._innNight || {L: []}; return {title: 'Ночь под крышей', bg: 'tavern', lines: N0.L.map(t => ['n', t]),
  choices: [{t: 'Проснуться', do: g2 => { const b = (g2._innNight && g2._innNight.back) || 'map'; delete g2._innNight; return b; }}]}; }};
const regIN = camp => { if (camp && camp.scenes) Object.keys(IN_SC).forEach(k => { camp.scenes[k] = IN_SC[k]; }); };
Object.values(C.CAMPS || {}).forEach(regIN);
if (C.register) { const rg0 = C.register; C.register = function (camp) { const r = rg0.apply(this, arguments); regIN(camp); return r; }; }
/* ---------- в сценах ---------- */
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!g || !sc || !Array.isArray(sc.choices)) return sc;
    /* ночлег: после «Снять» — своя короткая сцена с рассказом о ночи (следующую сцену место может подменить) */
    if (sc.choices.some(c => c && c.inn)) sc.choices = sc.choices.map(c => (c && c.inn && typeof c.do === 'function' && !c._innWrap) ? Object.assign({}, c, {_innWrap: 1, do: function (g2) {
      try { if (g2 && !g2._innAsk && !g2.net && !c.dis && C.campPairs && (C.campPairs(g2) || []).some(x => x && x.kv && x.m && x.hero)) { const k = Date.now() + '' + Math.random(); PEND = {k, c}; g2._innPend = {sc: id, i: c.i, k}; return 'inn_ask'; } } catch (e) {}
      const back = c.do.apply(this, arguments);
      try { const N0 = g2 && g2._innNight; if (N0 && N0.L && N0.L.length) { N0.back = back; return 'inn_night'; } } catch (e) {} return back; }}) : c);
    /* знакомая из места: позвать в корчму */
    if (id === 'kv_local') { const r = C.kvLocOf && C.kvLocOf(g, g.kvCur); const ni = sc.choices.findIndex(c => c && /^Остаться на ночь$/.test(c.label || c.t || ''));
      if (r && ni >= 0) { const why = C.innLoveWhy(g, r); if (why !== 'корчмы тут нет') { const b = sc.choices[ni];
          sc.choices.splice(ni + 1, 0, {i: (b.i || 0) * 10 + 3, own: b.own, label: 'Остаться на ночь — позвать в корчму', t: 'Остаться на ночь — позвать в корчму', dis: why || undefined, off: why || undefined,
            do: g2 => C.innLoveNight(g2, r.id)}); } } }
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* drunk_events.js */
/* Колдовство — что бывает с перепившим (Ник 8.12: «генератор событий пьяного: напилась, ходила голой в таверне, блевала, вышел
   мочиться и уснул в моче, упал и ушиб голову. Все события текстом, но какие-то с эффектом (помыться надо, с кем-то хуже стала
   репутация). Это когда выпил очень много и проверка телосложения провалена»).
   • Когда: чарка у стойки (C.drink) довела героя до «пьян» и дальше (хмель ≥ 1,3 предела) — проверка Телосложения; провал — событие.
     Чем больше перебрал сверх предела, тем трудней проверка. Не чаще раза в день на героя (второй раз — только «мертвецки пьян»).
   • Что: из генератора — тошнота на стол, уснул у плетня в луже, разбил голову о стол, раздевался посреди корчмы, плясал на столе
     и сломал лавку, полез в драку, проиграл в кости, полез целоваться не к тому, пел до утра, клялся…; при супруге в отряде — своё.
   • Эффекты: грязь (C.grimeAdd — пора в баню), раны, простуда (спал на холоде), молва места (C.repAdd), плата за побитое, кошель.
   Строки — в тексте у стойки. Только слова, без чисел. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.drink || !C.drunkLimit) return;
C.DRUNKEV = Object.assign({AT: 1.3, DC: 10, DC_OVER: 2, AGAIN: 1.7}, C.DRUNKEV || {});
const K = () => C.DRUNKEV;
const day = g => (g && g.day) || 1;
const v = (h, m, f) => (h && h.sex === 'f' ? f : m);
const first = n => String(n || '').split(' ')[0];
const nodes = g => { try { return C.CAMPS[g.camp].map.nodes || {}; } catch (e) { return {}; } };
const cold = g => { try { return C.season ? /зим|осен/.test(String(C.season(g))) : false; } catch (e) { return false; } };
const hurt = (h, n) => { h.hp = Math.max(1, (h.hp || 1) - n); };
const rep = (g, d, why) => { try { if (C.repAdd && g.loc) C.repAdd(g, g.loc, d, why); } catch (e) {} };
const dirt = (h, d) => { try { if (C.grimeAdd) C.grimeAdd(h, d); } catch (e) {} };
const spouseOf = (g, h) => (g.mercs || []).find(m => m && !m.dead && m.mw && m.mw.tier === 'wed' && m.mw.who === h.id) || null;
/* события: w — вес; ok(g,h) — когда возможно; run(g,h) — текст (и эффект) */
const EV = [
  {id: 'vomit', w: 4, run: (g, h) => { dirt(h, 2); const s = R.rand() < 0.5; if (s) hurt(h, 1);
    return `${h.name} вдруг зеленеет, зажимает рот — и не успевает. Всё, что было выпито и съедено, — на стол, на хлеб и на сапоги соседу-возчику.${s ? ' Возчик молча встаёт и отвешивает такую затрещину, что в ушах звенит до утра.' : ' Возчик смотрит на сапоги долго, тяжело — и уходит за другой стол.'} Пахнет от ${v(h, 'героя', 'героини')} теперь соответственно: без бани не обойтись.`; }},
  {id: 'puddle', w: 3, run: (g, h) => { dirt(h, 5); let t = `${h.name} выходит до ветру — и не возвращается. Под утро ${v(h, 'его', 'её')} находят у плетня: спит, свернувшись калачом, в той самой луже, которую сам${v(h, '', 'а')} и сделал${v(h, '', 'а')}. Вонь такая, что собаки обходят стороной. В баню — и не раз.`;
    if (cold(g) && C.ailAdd && h.kind !== 'merc') { try { C.ailAdd(g, h, 'kashel', 1, true); t += ` Ночь на холодной земле даром не прошла: ${v(h, 'он', 'она')} кашляет и шмыгает носом.`; } catch (e) {} }
    rep(g, -1, 'уснул' + v(h, '', 'а') + ' в луже у плетня'); return t; }},
  {id: 'head', w: 3, run: (g, h) => { const n = 1 + Math.floor(R.rand() * 6); hurt(h, n);
    return `${h.name} поднимается сказать что-то важное, нога цепляется за лавку — и ${v(h, 'он', 'она')} летит лбом прямо в угол стола. Глухой стук, тишина, потом хохот. Шишка вздувается с кулак, бровь рассечена, кровь на рубахе. Голова будет гудеть ещё долго.`; }},
  {id: 'naked', w: 3, run: (g, h) => { rep(g, -1, v(h, 'разделся', 'разделась') + ' посреди корчмы');
    return h.sex === 'f' ? `${h.name} решает, что в корчме жарко. Сначала летит пояс, потом сапоги, потом рубаха — и вот уже ${h.name} пляшет посреди корчмы в чём мать родила. Мужики ревут и стучат кружками, бабы плюются и тащат мужей за рукав. Корчмарь, отводя глаза, накрывает её скатертью. Об этом в селе будут говорить долго.`
      : `${h.name} решает, что в корчме жарко. Сначала летит пояс, потом рубаха, потом порты — и вот уже ${h.name} ходит меж столов нагишом, гордо, как петух по двору. Бабы визжат, девки прыскают в рукав, мужики ржут. Корчмарь выталкивает его на мороз вместе с одеждой. Об этом в селе будут говорить долго.`; }},
  {id: 'table', w: 3, run: (g, h) => { const pay = Math.min(g.purse || 0, 40 + Math.floor(R.rand() * 60)); g.purse = (g.purse || 0) - pay;
    return `${h.name} лезет на стол — плясать. Стол выдерживает. Лавка, на которую ${v(h, 'он', 'она')} прыгает потом, — нет. Корчмарь подсчитывает убыток с каменным лицом${pay ? `, и за побитое приходится выложить ${R.priceText ? R.priceText(pay) : pay}` : ', но взять с вас уже нечего'}.`; }},
  {id: 'brawl', w: 3, run: (g, h) => { const n = 1 + Math.floor(R.rand() * 4); hurt(h, n); rep(g, -1, 'затеял' + v(h, '', 'а') + ' драку в корчме');
    return `Кто-то не так глянул — или ${h.name} так решил${v(h, '', 'а')}. Слово за слово, кружка об стену — и вот уже катаются по полу, сбивая лавки. Разнимают всей корчмой. Губа разбита, под глазом наливается синяк, а тот, второй, — кузнецов зять. Худо вышло.`; }},
  {id: 'dice', w: 2, ok: g => (g.purse || 0) > 30, run: (g, h) => { const lost = Math.max(10, Math.round((g.purse || 0) * (0.08 + R.rand() * 0.12) / 10) * 10); g.purse -= lost;
    return `${h.name} садится к игрокам «на одну, на последнюю». Кости катятся, чарки звенят, кошель худеет. Наутро ${v(h, 'он', 'она')} клянётся, что кто-то мухлевал. Может, и мухлевал. Ушло ${R.priceText ? R.priceText(lost) : lost}.`; }},
  {id: 'kiss', w: 2, run: (g, h) => { rep(g, -1, 'лез' + v(h, '', 'ла') + ' к чужим');
    return h.sex === 'f' ? `${h.name} обнимает за шею первого попавшегося мужика и лезет целоваться. Мужик, может, и не против — но жена его тут же, рядом, и рука у неё тяжёлая. Звон оплеухи слышно на улице.`
      : `${h.name} подсаживается к чужой жене и лезет целоваться. Ответ приходит сразу с двух сторон: от неё — ладонью по щеке, от мужа — кулаком. Хорошо, хоть не ножом.`; }},
  {id: 'song', w: 3, run: (g, h) => `${h.name} поёт. Долго, громко и мимо всех ладов — про милку, про коня, про то, как всех убьёт. Корчма сперва подпевает, потом терпит, потом швыряет в певца сухими корками. ${v(h, 'Он', 'Она')} поёт до самого рассвета, пока не засыпает на полуслове, лицом в миске.` },
  {id: 'oath', w: 2, run: (g, h) => `${h.name} встаёт на лавку и при всей корчме клянётся страшной клятвой: извести всех водяных в округе, жениться на княжне и вернуть корчмарю долг его деда. Корчма аплодирует. Наутро ${v(h, 'он', 'она')} не помнит ни слова — а корчма помнит всё.` },
  {id: 'confess', w: 2, run: (g, h) => { let k = null; try { k = C.tcPerson && C.tcPerson(g, 'korchmar'); } catch (e) {} const f = k && k.sex === 'f';
    return f ? `${h.name} вцепляется в корчмарку обеими руками и долго, со слезами, объясняет ей, что она — ${v(h, 'лучшая баба на всём белом свете', 'лучшая подруга на всём белом свете')}. Корчмарка терпеливо кивает и наливает квасу. Видала она таких.`
      : `${h.name} вцепляется в корчмаря обеими руками и долго, со слезами, объясняет ему, что он — ${v(h, 'лучший друг на всём белом свете', 'лучший мужик на всём белом свете')}. Корчмарь терпеливо кивает и наливает квасу. Видал он таких.`; }},
  {id: 'boot', w: 2, run: (g, h) => `Под утро ${h.name} просыпается под столом. Один сапог на ноге, второго нет нигде. Нашёлся он к обеду — в бочке с квашеной капустой. Как он туда попал, не знает никто.` },
  {id: 'spouse', w: 4, ok: (g, h) => !!spouseOf(g, h), run: (g, h) => { const m = spouseOf(g, h); try { if (C.mwAdd) C.mwAdd(g, m, -1); } catch (e) {} dirt(h, 1);
    return `${m.name} смотрит, как ${h.name} в третий раз роняет кружку, — и молча, крепко берёт ${v(h, 'мужа', 'жену')} под руку и ведёт наверх, как телёнка. Всю ночь ${v(m, "он", "она")} держит над ${v(h, "ним", "ней")} таз, а наутро не говорит ни слова. Это хуже любой ругани.`; }},
];
C.drunkEvent = function (g, h, id) { if (!g || !h) return ''; const L = EV.filter(e => (!id || e.id === id) && (!e.ok || e.ok(g, h))); if (!L.length) return '';
  const seen = h.drEvSeen || []; let P = L.filter(e => !seen.includes(e.id)); if (!P.length) P = L;
  const tot = P.reduce((a, e) => a + e.w, 0); let x = R.rand() * tot, E = P[0]; for (const e of P) { x -= e.w; if (x < 0) { E = e; break; } }
  h.drEvSeen = seen.concat([E.id]).slice(-6); let t = ''; try { t = E.run(g, h) || ''; } catch (e) { t = ''; } return t; };
/* проверка Телосложения у стойки */
const dr0 = C.drink;
C.drink = function (g, h) { const r = dr0.apply(this, arguments);
  try { if (r && r.ok && h && g && !g.net) { const L = C.drunkLimit(h), d = h.drunk || 0;
      const again = h.drEvDay === day(g); if (d >= L * (again ? K().AGAIN : K().AT) && !(again && h.drEvN >= 2)) {
        const dc = K().DC + Math.round(Math.max(0, d - L) * K().DC_OVER); let ok = false;
        try { const c = R.check(h, 'con', null, dc); ok = !!(c && c.ok); } catch (e) { ok = R.rand() < 0.5; }
        if (!ok) { const t = C.drunkEvent(g, h); if (t) { h.drEvN = again ? (h.drEvN || 1) + 1 : 1; h.drEvDay = day(g); r.text = (r.text || '') + ' ' + t; g.drinkLast = r.text; try { C.note(g, t); } catch (e) {} } } } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  try { if (r && r.text && C.qpFemK) { r.text = C.qpFemK(g, r.text); if (g.drinkLast) g.drinkLast = C.qpFemK(g, g.drinkLast); } } catch (e) {}
  return r; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* weak_bite.js */
/* Колдовство — слабости с зубами (Ник 8.12: «перекрои наши слабости героев. Может, вообще серьёзно. Они сейчас просто текст
   без особого [эффекта]»).
   Было (dnd_b.js): слабость изредка предлагает «Поддаться» — по желанию, за удаль. Остаётся, но теперь слабость ещё и:
   • ДАВИТ ВСЕГДА — постоянная поправка к проверкам там, где она живёт (вспыльчивому хуже договариваться, трусу хуже в склепе,
     доверчивому — распознавать ложь), а кое-где и помогает (вспыльчивого боятся, любопытный замечает, жадный торгуется).
   • БЕРЁТ СВОЁ САМА — в «своих» местах (корчма, торг, дорога, подземелье…) изредка проверка воли (Мудрость). Устоял — строка,
     и всё. Не устоял — слабость делает своё без спроса и без удали: пьёт, проигрывает, дерётся, крадёт (и могут поймать),
     врёт с три короба, цепенеет от страха, лезет куда не просят, сорит деньгами, верит проходимцу, объедает отряд.
   • Хмельной ещё и пьянеет быстрее; а перепив — попадает в пьяные события (drunk_events.js).
   • В окне героя — словами, что слабость делает. Без чисел. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.sceneOf || !C.DNDB_FLAWS) return;
C.WB = Object.assign({P: 18, GAP: 3, DC: 12, PEN: 2, BONUS: 2}, C.WB || {});
const K = () => C.WB;
const day = g => (g && g.day) || 1;
const v = (h, m, f) => (h && h.sex === 'f' ? f : m);
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const heroes = g => (C.alive ? C.alive(g) : g.heroes || []).filter(h => h && h.kind !== 'merc');
const flawOf = h => (h && h.dndb && h.dndb.flaw) || null;
const lvl = g => { try { return Math.max(1, C.partyLevel ? C.partyLevel(g) : 1); } catch (e) { return 1; } };
const coin = (g, n) => { const c = Math.min(g.purse || 0, n * 10 * lvl(g)); g.purse = (g.purse || 0) - c; return c; };
const price = c => (R.priceText ? R.priceText(c) : String(c));
const hurt = h => { const n = 1 + Math.floor(R.rand() * 4); h.hp = Math.max(1, (h.hp || 1) - n); return n; };
const rep = (g, d, why) => { try { if (C.repAdd && g.loc) C.repAdd(g, g.loc, d, why); } catch (e) {} };
const UNDER = ['cellar', 'graveyard', 'kurgan', 'cave', 'dungeon', 'crypt', 'ruins'];

/* ---------- постоянная поправка: где и к чему ---------- */
/* minus/plus — навыки; bg — только в этих местах (нет — везде); stat — ко всем проверкам этой черты */
const PASS = {
  hmel: {}, kosti: {},
  zhadnost: {plus: ['Торговля']},
  gnev: {minus: ['Дипломатия', 'Убеждение', 'Проницательность'], plus: ['Запугивание']},
  hvast: {minus: ['Скрытность', 'Обман'], plus: ['Выступление']},
  strah: {all: true, bg: UNDER},
  lyubop: {plus: ['Поиск', 'Внимательность'], minus: ['Скрытность'], bg: UNDER.concat(['shrine'])},
  shchegol: {cha: true},
  upryam: {minus: ['Убеждение', 'Дипломатия'], plus: ['Атлетика']},
  doverch: {minus: ['Проницательность'], plus: ['Убеждение']},
  obzhor: {minus: ['Акробатика', 'Скрытность']}};
C.wbMod = function (h, stat, skill, bg) { const f = flawOf(h), P = f && PASS[f]; if (!P) return 0; if (P.bg && !P.bg.includes(bg)) return 0; let m = 0;
  if (P.all) m -= K().PEN;
  if (skill && (P.minus || []).includes(skill)) m -= K().PEN;
  if (skill && (P.plus || []).includes(skill)) m += K().BONUS;
  if (P.cha && stat === 'cha') { const gs = C.grimeStage ? C.grimeStage(h) : 0; m += gs >= 1 ? -K().PEN : 1; }
  return m; };
const ck0 = R.check;
R.check = function (h, stat, skill, dc) { const r = ck0.apply(this, arguments);
  try { const m = r && h && h.kind !== 'merc' ? C.wbMod(h, stat, skill, G._wbBg || '') : 0;
    if (m) { r.total += m; r.ok = r.roll === 20 || (r.roll !== 1 && r.total >= dc); r.flaw = m; } } catch (e) {}
  return r; };
/* хмельной пьянеет быстрее */
if (C.drunkLimit) { const dl0 = C.drunkLimit; C.drunkLimit = h => { const L = dl0(h); return flawOf(h) === 'hmel' ? Math.max(2, L - 1) : L; }; }

/* ---------- слабость берёт своё ---------- */
/* resist — устоял; fall(g,h) — не устоял: эффект и текст */
const BITE = {
  hmel: {bg: ['tavern'], resist: h => `${h.name} смотрит на кувшин дольше, чем надо, — и отодвигает его. Не сегодня.`,
    fall: (g, h) => { const c = coin(g, 3); h.drunk = (h.drunk || 0) + 3; let t = `${h.name} «только пригубить» садится к стойке — и пропадает. Чарка, вторая, третья: за отряд, за удачу, за здоровье корчмаря${c ? ` (ушло ${price(c)})` : ''}. Отряд оглянуться не успел — а ${v(h, 'он', 'она')} уже хорош${v(h, '', 'а')}.`;
      try { if (C.drunkEvent && C.drunkLimit && h.drunk >= C.drunkLimit(h) * 1.3) { const e = C.drunkEvent(g, h); if (e) t += ' ' + e; } } catch (e) {} return t; }},
  kosti: {bg: ['tavern'], resist: h => `В углу стучат кости. У ${h.name} чешутся руки, но ${v(h, 'он', 'она')} садится к игрокам спиной.`,
    fall: (g, h) => { const c = coin(g, 6 + Math.floor(R.rand() * 8)); return `${h.name} подсаживается к игрокам «на один кон, по маленькой». Встаёт затемно — с пустыми глазами и лёгким кошелём: ушло ${price(c)}. «Отыграюсь», — говорит ${v(h, 'он', 'она')}. Все знают, чем это кончается.`; }},
  zhadnost: {bg: ['market', 'town'], resist: h => `Кошель у ротозея-купца висит на самом виду. ${h.name} отворачивается — с трудом.`,
    fall: (g, h) => { if (R.rand() < 0.35) { const c = coin(g, 5); rep(g, -1, v(h, 'попался', 'попалась') + ' на воровстве'); return `Рука у ${h.name} сама тянется к чужому лотку — и попадается. Крик, толпа, стража: откупаться пришлось ${c ? price(c) : 'чем было'}, а на торгу теперь на отряд косятся.`; }
      const got = 5 * 10 * lvl(g); g.purse = (g.purse || 0) + got; return `Рука у ${h.name} сама тянется к чужому лотку. Никто не видел. В кошеле прибавилось ${price(got)} — а на душе гадко и весело разом.`; }},
  gnev: {bg: ['tavern', 'road', 'market'], resist: h => `Кто-то задевает ${h.name} плечом и не извиняется. Кулаки сжимаются — и разжимаются. Обошлось.`,
    fall: (g, h) => { hurt(h); rep(g, -1, 'затеял' + v(h, '', 'а') + ' драку'); return `Кто-то задевает ${h.name} плечом — и через миг оба катаются в пыли. Разнимают не сразу: у ${h.name} разбита скула, у того — нос, а люди кругом запоминают, кто начал.`; }},
  hvast: {bg: ['tavern', 'village', 'town'], resist: h => `${h.name} уже открывает рот рассказать, как было дело, — и прикусывает язык.`,
    fall: (g, h) => { if (C.pass) try { C.pass(g, 1); } catch (e) {} if (R.rand() < 0.4) rep(g, -1, 'хвастал' + v(h, '', 'а') + ' не по делу');
      return `${h.name} рассказывает, как было дело, — и с каждой кружкой врагов всё больше, а подвигов всё громче. Полдня долой, и к вечеру всё село знает, куда отряд идёт и сколько при нём серебра. Не всем такое знать полезно.`; }},
  strah: {bg: UNDER, resist: h => `У ${h.name} холодеет в груди, но ${v(h, 'он', 'она')} заставляет себя сделать шаг. Ещё один.`,
    fall: (g, h) => { if (C.pass) try { C.pass(g, 1); } catch (e) {} try { if (C.spiritAdd) C.spiritAdd(g, -1, 'страх', h); } catch (e) {}
      return `${h.name} застывает на месте: руки трясутся, в ушах стучит кровь, ноги не идут. Отряд ждёт, пока ${v(h, 'его', 'её')} отпустит, — долго. Стыдно потом так, что лучше бы ранило.`; }},
  lyubop: {bg: UNDER.concat(['shrine']), resist: h => `Странный знак на стене так и манит потрогать. ${h.name} держит руки при себе.`,
    fall: (g, h) => { hurt(h); return `${h.name} суёт руку туда, куда никто бы не сунул, — и что-то щёлкает. Рука ободрана в кровь, рукав прожжён. Зато теперь ${v(h, 'он', 'она')} точно знает, что там было.`; }},
  shchegol: {bg: ['market', 'town'], resist: h => R.pick([`${h.name} долго гладит узорный пояс на лотке — и кладёт на место. Зачем он в походе?`, `${h.name} примеряет у лотка обнову, глядится в медное блюдо — и с тяжёлым вздохом возвращает. Не сейчас.`]),
    fall: (g, h) => { const c = coin(g, 4 + Math.floor(R.rand() * 4)), P = price(c); return R.pick([`${h.name} уходит с торга в новом поясе, с серебряной застёжкой и с пустым кошелём: ушло ${P}. Красиво — не поспоришь.`,
      h.sex === 'f' ? `Серьги с зернью ловят свет так, что ${h.name} не может пройти мимо. Ушло ${P}. Весь вечер она то и дело трогает мочку уха — проверяет, на месте ли.` : `Нож в резных ножнах, кованая пряжка, перстень с камешком — ${h.name} берёт всё разом. Ушло ${P}. Зачем — объяснить не может, но ходит гордый.`,
      `${h.name} примеряет сафьяновые сапожки — мягкие, красные, с узором по голенищу. Для грязи и болот не годятся совсем. Куплены. Ушло ${P}.`,
      h.sex === 'f' ? `Шёлковый платок — заморский, цвета спелой вишни. ${h.name} повязывает его тут же у лотка и долго ловит своё отражение в медном блюде. Ушло ${P}.` : `Шапка с куньей опушкой сидит как влитая. ${h.name} сдвигает её набекрень и расплачивается не торгуясь. Ушло ${P}.`]); }},
  upryam: {bg: ['road', 'ford'], resist: h => `${h.name} уже было решает идти напрямик — и всё же сворачивает за всеми в обход.`,
    fall: (g, h) => { if (C.pass) try { C.pass(g, 1); } catch (e) {} hurt(h); return `${h.name} упирается: «Напрямик ближе!» — и ведёт отряд через бурелом и овраг. Вышло дольше и больнее, но признать это ${v(h, 'он', 'она')} не согласится никогда.`; }},
  doverch: {bg: ['market', 'village', 'town'], resist: h => `Прохожий с честными глазами просит в долг «до вечера». ${h.name} на этот раз качает головой.`,
    fall: (g, h) => { const c = coin(g, 4 + Math.floor(R.rand() * 5)); return `Прохожий с честными глазами просит в долг «до вечера» — на лекаря для матушки. ${h.name} даёт ${c ? price(c) : 'последнее'}. Ни прохожего, ни матушки больше никто не видел.`; }},
  obzhor: {bg: ['village', 'market', 'tavern'], resist: h => `Пахнет пирогами. ${h.name} сглатывает — и проходит мимо.`,
    fall: (g, h) => { const food = (h.inv || []).findIndex(id => C.FOOD && C.FOOD[id]); let t = `${h.name} ест так, будто завтра голод: пироги, каша, ещё пироги.`; const c = coin(g, 2);
      if (food >= 0) { const id = h.inv.splice(food, 1)[0]; t += ` А ночью тихонько подъедает и ${((R.item && R.item(id)) || {}).name ? R.item(id).name.toLowerCase() : 'припасы'} из своей сумы — то, что было на дорогу.`; }
      return t + (c ? ` На харч ушло ${price(c)}.` : ''); }}};
C.WB_BITE = BITE;
C.wbBite = function (g, h, sc, force) { const f = flawOf(h), B = f && BITE[f]; if (!B || !g || !h) return null;
  if (!force && sc && !B.bg.includes(sc.bg)) return null;
  let ok = false; try { const c = R.check(h, 'wis', null, K().DC); ok = !!(c && c.ok); } catch (e) { ok = R.rand() < 0.5; }
  let t = ''; try { t = ok ? B.resist(h) : B.fall(g, h); } catch (e) { t = ''; }
  return t ? {ok, t} : null; };

/* ---------- в сценах ---------- */
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (sc && sc.bg) G._wbBg = sc.bg; if (!g || g.net || !sc || !Array.isArray(sc.lines) || /^(battle|bf_|q_win|q_lose)/.test(id || '')) return sc;
    g.wb = g.wb || {d: {}}; const W = g.wb;
    if (W.said && W.said.sc === id && W.said.day === day(g)) { if (!sc.lines.some(l => l && l[1] === W.said.t)) sc.lines.push(['n', W.said.t]); return sc; }
    for (const h of heroes(g)) { const f = flawOf(h), B = f && BITE[f]; if (!B || !B.bg.includes(sc.bg)) continue;
      if (W.d[h.id] != null && day(g) - W.d[h.id] < K().GAP) continue;
      if (hsh(`${day(g)}|${id}|${g.loc}|${h.id}|wb`) % 100 >= K().P) continue;
      W.d[h.id] = day(g); const r = C.wbBite(g, h, sc); if (!r) continue;
      W.said = {sc: id, day: day(g), t: r.t}; sc.lines.push(['n', r.t]); try { C.note(g, r.t); } catch (e) {} break; }
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };

/* ---------- в окне героя: что делает слабость ---------- */
const SAY = {hmel: 'пьянеет быстрее других, а в корчме может сорваться и напиться без спросу',
  kosti: 'в корчме может сесть за кости и спустить серебро', zhadnost: 'торгуется цепко, но на торгу может стянуть чужое — а могут и поймать',
  gnev: 'договариваться и распознавать ложь труднее, зато пугать легче; может затеять драку', hvast: 'таиться и врать труднее, зато рассказывать — заслушаешься; может разболтать лишнее',
  strah: 'в подземельях, склепах и курганах всё валится из рук; может оцепенеть от страха', lyubop: 'в руинах и подземельях замечает больше, но тише ходить не умеет; может сунуть руку в ловушку',
  shchegol: 'чистым и нарядным обаятельнее, грязным — заметно хуже; на торгу может спустить деньги на обновы', upryam: 'уговаривать труднее, зато вынослив; в дороге может повести напрямик через бурелом',
  doverch: 'ложь распознаёт плохо, зато сам говорит от сердца — верят; может отдать серебро проходимцу', obzhor: 'тяжёл на подъём — неловок и шумен; может съесть припасы отряда'};
if (C.dndbSheet) { const sh0 = C.dndbSheet; C.dndbSheet = function (g, h) { let s = sh0.apply(this, arguments);
  try { const f = flawOf(h); if (f && SAY[f] && typeof s === 'string') s = s.replace('Иногда она сама зовёт поддаться — дорого, зато удало.', `Что делает: ${SAY[f]}. Иногда сама зовёт поддаться — за удаль; а бывает, берёт своё и без спросу.`); } catch (e) {}
  return s; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* bf_noise.js */
/* Колдовство — шум и перекличка (Ник 8.12: «радиусы шумов должны быть тоже. Враги, если тебя услышали, могут начать
   перекрикиваться. Нежити, например, не нужно вас видеть — она идёт и на шум». «Та всё можно сделать»).
   Было: заметил один — тревога у всех разом (BF.alarm), а после тревоги каждый враг с порога знал, где отряд.
   Стало (большое поле и подземелье одним полем):
   • ТРЕВОГА НЕ ВЕЗДЕСУЩА. Знают о вас только заметившие и те, кто слышал их крик (двенадцать шагов; сквозь камень и стены —
     вдвое хуже) или шум схватки. Прочие (дальняя камора, другой конец поля) остаются в неведении и стоят, как стояли.
   • УСЛЫШАЛ — НЕ ЗНАЧИТ УВИДЕЛ. Шаги, удары, чары — у каждого свой радиус (bf_search: BF.noiseOf); сквозь стены — вдвое хуже.
     Не ведавший враг, услышав, оборачивается и идёт проверить, где шумело. Человек при этом окликает своих («Слышал? Там
     кто-то есть!») — и уже они идут туда же. Дошёл, никого не нашёл — постоит и успокоится.
   • И ДО ТРЕВОГИ (скрытный подход): кто не на посту и не спит — услышав шаг, идёт глянуть (как на камешек); часовой —
     оборачивается.
   • НЕЖИТЬ — НА ЗВУК. Ей не нужен свет и не нужен взгляд: слышит в полтора раза дальше, живое тепло чует в двух шагах
     сквозь любую тьму, идёт на шум сразу, не перекликается (молча). Против неё помогает тишина, а не темнота.
   • ОТРЯД ТОЖЕ СЛЫШИТ. Крик за стеной — строка в рассказе и знак на поле там, откуда кричали; враг, что идёт в темноте, —
     знак «там кто-то есть» (bf_search: BF.heardMarks). Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !B.BF || !B.ai || !BF0()) return;
function BF0() { return B.BF && B.BF.alarm && B.BF.sentry; }
const BF = B.BF;
BF.NZ = Object.assign({shout: 12, wall: 2, undead: 1.5, warm: 2, calm: 3, peek: 3}, BF.NZ || {});
const K = () => BF.NZ;
const big = S => !!(S && S.field && S.field.big);
const tick = S => S.bfTick || 0;
const pick = a => a[Math.floor(R.rand() * a.length)];
const nameOf = u => String((u && u.name) || '').split(',')[0];
const ends = u => (/а$|я$/.test(nameOf(u)) ? 'а' : '');
const dead = u => !!(u && (u.undead || u.group === 'нежить' || (u.ref && u.ref.group === 'нежить')));
const beast = u => !!(u && (u.group === 'звери' || (u.ref && u.ref.group === 'звери')));
const asleep = f => !!((f.conds && f.conds.sleep) || f.bfWatch === 'sleep');
const deaf = f => !!(f.conds && f.conds.deaf);
const foes = S => S.units.filter(u => u.side === 'foe' && B.active(u) && u.c != null && !u.bfRout);
const party = S => S.units.filter(u => u.side === 'party' && B.active(u) && u.c != null);
/* слышимое расстояние: сквозь стену — вдвое дальше */
BF.hearD = function (S, a, b) { const d = B.dist(a, b); let clear = true; try { clear = BF.lineOK ? BF.lineOK(S, a, b) : true; } catch (e) { clear = true; } return clear ? d : d * K().wall; };
const earMul = f => (dead(f) ? K().undead : 1) * (f.cls === 'lovchiy' ? 1.2 : 1);
const hears = (S, f, p, rad) => !deaf(f) && !(asleep(f) && !dead(f) && rad < 6) && BF.hearD(S, f, p) <= rad * earMul(f);
/* видит ли не ведающий (bf_escape: BF.foeSees молчит, пока враг «не знает») */
const seesRaw = (S, f, h) => { try { return BF.foeSees(S, Object.assign({}, f, {bfUnaware: 0}), h); } catch (e) { return false; } };
/* нежить чует живое тепло вплотную, сквозь тьму */
const warm = (S, f, h) => dead(f) && B.dist(f, h) <= K().warm && !(h.fx && h.fx.deathMask);

/* ---------- шум отряда: пишем всегда (и в скрытности) ---------- */
const nz = (S, p, rad, by) => { if (!S || !p || p.c == null || !rad) return; (S.bfNz = S.bfNz || []).push({c: p.c, r: p.r, rad, t: tick(S), round: S.round, by}); if (S.bfNz.length > 40) S.bfNz = S.bfNz.slice(-40); };
const mv0 = B.move;
B.move = function (S, u, c, r) { const from = u && u.c != null ? {c: u.c, r: u.r} : null; const res = mv0.apply(this, arguments);
  try { if (big(S) && !S.walk && u && u.side === 'party' && from && (u.c !== from.c || u.r !== from.r)) nz(S, u, BF.stepRad ? BF.stepRad(S, u) : 2, u.id); } catch (e) {}
  return res; };
const at0 = B.attack;
B.attack = function (S, u, t) { const res = at0.apply(this, arguments); try { if (big(S) && !S.walk && u && u.side === 'party') nz(S, t || u, (BF.SRCH && BF.SRCH.melee) || 6, u.id); } catch (e) {} return res; };
if (B.Spells && B.Spells.cast) { const cs0 = B.Spells.cast; B.Spells.cast = function (S, u, s, target) { const res = cs0.apply(this, arguments);
  try { if (big(S) && !S.walk && u && u.side === 'party') nz(S, target && target.c != null ? target : u, BF.spellNoise ? BF.spellNoise(s) : 8, u.id); } catch (e) {} return res; }; }
const freshNz = (S, f, since) => (S.bfNz || []).filter(n => n.t >= since && hears(S, f, n, n.rad));
const freshShout = (S, f, since) => (S.bfShout || []).filter(n => n.t >= since && n.by !== f.id && !deaf(f) && !dead(f) && BF.hearD(S, f, n) <= K().shout);

/* ---------- крик: свои слышат, отряд — тоже ---------- */
const CALL = {seen: ['«Вон он! Сюда!»', '«Здесь они! Ко мне!»', '«Чужие! Сюда, братцы!»'],
  heard: ['«Слышал? Там кто-то есть!»', '«Тихо!.. Там, у хода, — шорох. Глянем?»', '«Эй! Кто там бродит?»', '«Слыхали? Будто ходит кто…»']};
BF.callOut = function (S, f, p, why, quiet) { if (!f || dead(f) || f.bfCallR === S.round) return false; f.bfCallR = S.round; if (f.bfShoutR === S.round) quiet = true;
  (S.bfShout = S.bfShout || []).push({by: f.id, c: p.c, r: p.r, t: tick(S)}); if (S.bfShout.length > 20) S.bfShout = S.bfShout.slice(-20);
  const sees = party(S).some(h => B.dist(h, f) <= 1 || (BF.foeSees && BF.foeSees(S, Object.assign({}, h, {side: 'foe', bfRout: 0, bfUnaware: 0}), f)));
  const say = beast(f) ? pick(['Протяжный вой — где-то отзываются.', 'Рык — и в темноте отвечают.']) : pick(CALL[why] || CALL.heard);
  if (quiet) {}
  else if (sees) B.log(S, `${nameOf(f)} кричит своим: ${say}`, '', 'крик: свои в двенадцати шагах слышат (сквозь стены — хуже)');
  else if (party(S).some(h => BF.hearD(S, h, f) <= K().shout + 2)) { B.log(S, beast(f) ? say : `Где-то впереди, за стеной, кричат: ${say}`, 'bad', 'вы слышите крик — там враг');
    try { S.bfHeard = (S.bfHeard || []).filter(m => m.id !== f.id).concat({id: f.id, c: f.c, r: f.r, t: tick(S), cry: 1}).slice(-20); } catch (e) {} }
  return true; };

/* ---------- тревога — по слуху, не везде ---------- */
const al0 = BF.alarm;
BF.alarm = function (S, who, first, why) {
  const st = S && S.stealth; const was = st && st.on && !st.alarm;
  const unaware = was ? foes(S).filter(f => f.bfUnaware).map(f => ({f, w: f.bfWatch})) : [];
  const r = al0.apply(this, arguments);
  try { if (!was || !S.field || !big(S)) return r;
    const spot = party(S)[0]; const who0 = (who || []).filter(Boolean);
    /* кто знает: заметившие; слышавшие их крик; слышавшие схватку и вспышку (вокруг отряда) */
    const know = new Set(who0.map(f => f.id));
    who0.forEach(f => { if (!dead(f)) BF.callOut(S, f, spot || f, 'seen', true); });
    const loudR = first ? ((BF.SRCH && BF.SRCH.melee) || 6) : 3;
    unaware.forEach(({f}) => { if (know.has(f.id)) return;
      const byCry = who0.some(w => !dead(w) && !deaf(f) && !dead(f) && BF.hearD(S, f, w) <= K().shout);
      const byFight = party(S).some(h => hears(S, f, h, loudR)) || (S.bfNz || []).filter(n => n.round >= S.round - 1).some(n => hears(S, f, n, n.rad));
      if (byCry || byFight) know.add(f.id); });
    unaware.forEach(({f, w}) => { if (know.has(f.id)) { f.bfSpot = spot ? {c: spot.c, r: spot.r} : f.bfSpot; f.bfSpot0 = 1; return; }
      f.bfUnaware = 1; if (w) f.bfWatch = w; if (f.bfWoke && w === 'sleep') delete f.bfWoke; f.bfQuiet = 1; f.bfSpot0 = 1; });
  } catch (e) { if (C && C.BF_DEBUG) console.error(e); }
  return r; };

/* конец скрытности (bf_stealth: BF.stealthEnd) снимает неведение со всех — кто не слышал, тот так и не знает */
if (BF.stealthEnd) { const se1 = BF.stealthEnd; BF.stealthEnd = function (S) { const q = (S && S.units || []).filter(u => u.bfQuiet && u.bfUnaware).map(u => [u, u.bfWatch]);
  const r = se1.apply(this, arguments); try { q.forEach(([u, w]) => { u.bfUnaware = 1; if (w) u.bfWatch = w; if (u.conds) delete u.conds.surprised; }); } catch (e) {} return r; }; }
/* ---------- скрытный подход: услышал шаг — глянуть ---------- */
const se0 = BF.sentry;
BF.sentry = function (S, f) {
  try { if (f && f.bfUnaware && !asleep(f) && S.stealth && S.stealth.on && !S.stealth.alarm) {
      const since = f.bfHearT != null ? f.bfHearT : tick(S) - 1; f.bfHearT = tick(S);
      const N = freshNz(S, f, since).filter(n => n.round >= S.round - 1).sort((a, b) => B.dist(a, f) - B.dist(b, f))[0];
      if (N && !party(S).some(h => seesRaw(S, f, h))) { if (BF.lookAt) BF.lookAt(f, N);
        if (dead(f) || f.bfWatch !== 'post') { const steps = dead(f) ? (f.steps || 4) : K().peek;
          const reach = B.reach(S, f); let best = null; for (const k in reach) { const x = reach[k]; if (B.unitAt(S, x.c, x.r) || B.dist(x, f) > steps) continue; const d = B.dist(x, N); if (!best || d < best.d) best = {c: x.c, r: x.r, d}; }
          if (best && (best.c !== f.c || best.r !== f.r)) { const keep = S.stealth.on; mv0.call(B, S, f, best.c, best.r); S.stealth.on = keep; }
          if (!f.bfPeekSaid || f.bfPeekSaid < S.round - 2) { f.bfPeekSaid = S.round; if (party(S).some(h => BF.hearD(S, h, f) <= 10))
            B.log(S, dead(f) ? pick([`${nameOf(f)} медленно поворачивает голову на звук — и идёт.`, `Что-то шаркает в темноте — на шум.`]) : pick([`${nameOf(f)} прислушивается и идёт глянуть, что там.`, `${nameOf(f)}: «Кто там?..» — и шаги в вашу сторону.`]), '', 'услышал шаг: идёт проверить, но ещё не знает о вас'); } }
        if (party(S).some(h => seesRaw(S, f, h) || warm(S, f, h))) { const h = party(S).find(x => seesRaw(S, f, x) || warm(S, f, x)); BF.alarm(S, [f], false, dead(f) ? `${nameOf(f)} нащупывает живое тепло — и бросается!` : `${nameOf(f)} подходит — и видит ${nameOf(h)}. Крик!`); }
        return; } } } catch (e) { if (C && C.BF_DEBUG) console.error(e); }
  return se0.apply(this, arguments); };

/* ---------- после тревоги: кто не знает — стоит, слушает; услышал — идёт глянуть и окликает своих ---------- */
const ai0 = B.ai;
B.ai = function (S, u) {
  if (!u || u.side !== 'foe' || !u.bfUnaware || !big(S) || S.walk || (S.stealth && S.stealth.on && !S.stealth.alarm)) return ai0.apply(this, arguments);
  try {
    const since = u.bfHearT != null ? u.bfHearT : tick(S) - 1; u.bfHearT = tick(S);
    const P = party(S), h = P.find(x => seesRaw(S, u, x) || warm(S, u, x));
    if (h) { delete u.bfUnaware; delete u.bfQuiet; u.bfSpot = {c: h.c, r: h.r}; u.bfSpot0 = 1; BF.callOut(S, u, h, 'seen');
      if (!dead(u)) B.log(S, pick([`${nameOf(u)} замечает вас.`, `${nameOf(u)} вскидывается: чужие!`]), 'bad', 'заметил');
      return ai0.apply(this, arguments); }
    if (asleep(u) && !dead(u)) { const loud = freshNz(S, u, since).filter(n => n.rad >= 8); if (!loud.length) { S.acted = true; return; } if (u.conds) delete u.conds.sleep; u.bfWatch = 'idle'; B.log(S, `${nameOf(u)} просыпается от шума.`, '', 'разбудил шум'); }
    const N = freshNz(S, u, since).concat(freshShout(S, u, since)).sort((a, b) => BF.hearD(S, a, u) - BF.hearD(S, b, u))[0];
    if (N) { delete u.bfUnaware; delete u.bfQuiet; u.bfSpot = {c: N.c, r: N.r}; u.bfSpot0 = 1; u.bfCalm = 0; if (BF.lookAt) BF.lookAt(u, N);
      if (!dead(u)) BF.callOut(S, u, N, 'heard');
      else if (P.some(x => BF.hearD(S, x, u) <= 10)) B.log(S, pick([`${nameOf(u)} поворачивается на звук и идёт — медленно, неотвратимо.`, 'В темноте что-то шаркает — на шум.']), 'bad', 'нежить идёт на звук');
      else if (!u.bfHeardSaid) B.log(S, `${nameOf(u)} услышал${ends(u)} — и идёт на звук.`, '', 'услышал: идёт проверить');
      B.goNear(S, u, u.bfSpot); S.acted = true; return; }
    S.acted = true; return;
  } catch (e) { if (C && C.BF_DEBUG) console.error(e); return ai0.apply(this, arguments); }
};
/* после тревоги: нежить идёт на шум (bf_search ведёт на шум тех, кто знает; нежить ещё и слышит дальше и чует тепло) */
const ai1 = B.ai;
B.ai = function (S, u) {
  try { if (u && u.side === 'foe' && dead(u) && !u.bfUnaware && big(S) && !S.walk && !(S.stealth && S.stealth.on && !S.stealth.alarm)) {
      const h = party(S).find(x => warm(S, u, x)); if (h) u.bfSpot = {c: h.c, r: h.r};
      const since = u.bfDeadT != null ? u.bfDeadT : tick(S) - 1; u.bfDeadT = tick(S);
      const N = freshNz(S, u, since).sort((a, b) => BF.hearD(S, a, u) - BF.hearD(S, b, u))[0];
      if (N && !party(S).some(x => BF.foeSees(S, u, x))) { u.bfSpot = {c: N.c, r: N.r}; } } } catch (e) {}
  return ai1.apply(this, arguments); };
/* дошёл, никого — успокоился: через несколько кругов без шума и взгляда снова «не знает» */
const nx0 = B.next;
B.next = function (S) { const r = nx0.apply(this, arguments);
  try { if (big(S) && !S.walk && !(S.stealth && S.stealth.on)) foes(S).forEach(f => { if (f.bfUnaware || !f.bfSpot0) return;
      const seen = party(S).some(h => BF.foeSees(S, f, h) || warm(S, f, h)); const heard = (S.bfNz || []).some(n => n.t >= tick(S) - 2 && hears(S, f, n, n.rad));
      if (seen || heard || B.dist(f, f.bfSpot || f) > 1) { f.bfCalm = 0; return; }
      if (f.bfCalmR === S.round) return; f.bfCalmR = S.round; f.bfCalm = (f.bfCalm || 0) + 1; if (f.bfCalm >= K().calm) { f.bfUnaware = 1; f.bfCalm = 0; f.bfWatch = 'idle'; if (party(S).some(h => BF.hearD(S, h, f) <= 10) && !dead(f)) B.log(S, `${nameOf(f)} ворчит: «Почудилось», — и возвращается.`, '', 'никого не нашёл — успокоился'); } }); } catch (e) {}
  return r; };
G.B = B;
})(typeof window !== 'undefined' ? window : globalThis);

/* field_narr.js */
/* Колдовство — рассказчик на поле подземелья (Ник 8.12: «расширить наш текст в поле, упростить перемещение и сделать понятнее,
   что видит игрок: глазком пометить, при клике — рассказчик: что ты видишь. Подойдя — можно взаимодействовать, и снова рассказчик,
   и кнопки выбора действий»).
   • Глаз — вещь каморы, которую видно (сундук, подношения, лаз, ключ на гвозде, ворот, рычаг, череп, плита, кольцо, натёк…):
     клик — рассказчик говорит, что видно отсюда; «Подойти» — отряд идёт к ней сам.
   • Рука — та же вещь, когда стоишь рядом: рассказчик говорит, что видно вблизи, и кнопки — что сделать (те же выборы, что в
     окне подземелья: с риском и проверками).
   • Ухо — ход в соседнюю камору, откуда слышно: голоса, возня, храп, шарканье. Клик — что слышно; рядом — «Прислушаться».
   • Скрытое не светится: тайный ход, ловушка, тайник — только когда нашли (простучать стену, Поиск). Замыслы («Стравить…»,
     «Искать тайник», «Показать…») — не вещь на полу: кнопки где угодно, без меток.
   Только данные и слова; рисует и показывает ui.js (C.fnSpots, C.fnSay). Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !C || !B.BF) return;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pk = (L, s) => L[hsh(s) % L.length];
const DG = g => g && g.dungeon;
/* указатель клеток поля: ходы, полы камор, колодцы — один раз на поле, а не перебором всех клеток каждый кадр (Ник 9.12: рывки) */
const FIDX = new WeakMap();
C.fieldIdx = S => { const cells = S && S.field && S.field.cells; if (!cells) return {cor: {}, floor: {}, well: []}; let m = FIDX.get(cells); const n = S.bfTerrV || 0;
  if (m && m.n === n) return m; m = {n, cor: {}, floor: {}, well: []};
  for (const k in cells) { const z = cells[k]; if (z.cor != null) (m.cor[z.cor] = m.cor[z.cor] || []).push(z); if (z.room != null && z.t === 'floor') (m.floor[z.room] = m.floor[z.room] || []).push(z); if (z.t === 'well') m.well.push(z); }
  FIDX.set(cells, m); return m; };
C.FN = Object.assign({NEAR: 2, EAR: 9, EAR_SURE: 4, SUBTLE_DC: 12}, C.FN || {});
/* скрытый бросок отряда (Ник 8.12: «некоторые подсказки срабатывают на скрытых бросках проверок команды»): у каждого свой d20
   + черта + навык, лучший решает; бросок один на вещь (не перебрасывается, сколько ни щёлкай). Кто прошёл — того и имя. */
const statM = (h, k) => { try { return R.mod((h.stats || {})[k] || 10); } catch (e) { return 0; } };
const skl = (h, k) => { try { return R.skill ? R.skill(h, k) : 0; } catch (e) { return 0; } };
const party = (S, g) => { const L = (S && S.units ? S.units.filter(u => u.side === 'party' && u.ref && !u.dead && !u.down).map(u => u.ref) : []); return L.length ? L : (C.alive ? C.alive(g) : []); };
C.fnRoll = function (S, g, key, dc, stat, skill, bonus) { const d = DG(g) || g; d.fnR = d.fnR || {}; const K = `${key}|${dc}`; if (d.fnR[K]) return d.fnR[K];
  let best = null; party(S, g).forEach(h => { const r = 1 + (hsh(`${(DG(g) || {}).seed || ''}|${key}|${h.id}`) % 20); const tot = r + statM(h, stat) + skl(h, skill) + (bonus ? bonus(h) : 0) + (h.cls === 'tat' && skill === 'Поиск' ? 2 : 0);
    if (!best || tot > best.tot) best = {tot, h}; });
  const out = best ? {ok: best.tot >= dc, who: best.h.name, sex: best.h.sex, tot: best.tot} : {ok: false}; d.fnR[K] = out; return out; };
const fem = (sex, m, f) => (sex === 'f' ? f : m);
/* тонкие вещи — видны, только если кто-то заметил */
const SUBTLE = /ключ из черепа|конский череп|кольцо без копоти|натёк|смазанный ворот|плиту/;

/* ---------- что видно: издали (far) и вблизи (near) ---------- */
const LOOK = [
  {rx: /сундук|сокровищ/, t: 'Сундуки', far: ['У стены — сундуки, окованные железом. Крышки в пыли: давно не открывали. Или так кажется.', 'В углу — короба и сундук; один придавлен камнем, будто что-то не должно вылезти.'],
    near: ['Замок ржавый, но на петлях свежие царапины — кто-то уже пробовал. Сперва бы глянуть, нет ли самострела.', 'Дерево разбухло от сырости, железо — в рыжих пятнах. Внутри что-то глухо перекатывается.']},
  {rx: /подношени/, t: 'Подношения', far: ['На плоском камне — подношения: бусины, медяки, засохший хлеб. Кому-то здесь ещё носят дары.'],
    near: ['Медяки позеленели, хлеб каменный, бусины — дешёвое стекло. Брать у здешних хозяев можно. Но кто-то же их принёс — и придёт снова.']},
  {rx: /лаз/, t: 'Лаз', far: ['Внизу стены — чёрная дыра лаза. Оттуда тянет холодом и сыростью.', 'У самого пола — нора в камне, взрослому впору ползком. Из неё сквозит.'],
    near: ['Лаз узкий: протиснуться можно, но в броне — с трудом. Что за ним — не видно, только эхо капель.']},
  {rx: /ключ с гвоздя/, t: 'Ключ на гвозде', far: ['На вбитом в стену гвозде что-то поблёскивает.'],
    near: ['Ключ — большой, кованый, на кожаном шнурке. Висит на самом виду. Слишком на виду.']},
  {rx: /ключ из черепа/, t: 'Череп на полке', far: ['На полке — череп. В пустой глазнице что-то блестит.'],
    near: ['В глазнице — ключ, засунутый наспех. Череп скалится. Говорят, такие стерегут то, что в них спрятано.']},
  {rx: /смазанный ворот/, t: 'Ворот', far: ['У стены — ворот. Он блестит от свежего жира.'],
    near: ['Жир на оси свежий — им пользуются. Значит, тот, кто его крутит, ходит где-то рядом.']},
  {rx: /ворот/, t: 'Ворот с цепью', far: ['Деревянный ворот с цепью: цепь уходит в щель в стене.'],
    near: ['Ворот тяжёлый, цепь ржавая, звенья толщиной в палец. Повернуть — что-то сдвинется. Знать бы что.']},
  {rx: /рычаг/, t: 'Рычаг', far: ['В стене — железный рычаг. Рукоять стёрта ладонями до блеска.'],
    near: ['Рычаг ходит туго. Тяга уходит в камень — куда, не видно. Где-то за стеной что-то ждёт этого движения.']},
  {rx: /конский череп/, t: 'Конские черепа', far: ['Над полкой — конские черепа. Все глядят в одну сторону. Кроме одного.'],
    near: ['Один череп повёрнут не так, как прочие, и пыли под ним нет — его двигали. Недавно.']},
  {rx: /плиту|вод/, t: 'Плита', far: ['Вода тонкой струйкой уходит под плиту в полу.'],
    near: ['Под плитой — пустота: вода звенит где-то внизу. Край плиты можно поддеть ножом или ломом.']},
  {rx: /кольцо/, t: 'Кольца для факелов', far: ['В стене — кольца для факелов, все в копоти. Одно — чистое.'],
    near: ['Чистое кольцо сидит в камне некрепко, будто его часто дёргают. За ним — пустота?']},
  {rx: /натёк/, t: 'Натёк', far: ['Каменные натёки на стене, как застывший воск. Один — гладкий, блестящий.'],
    near: ['Натёк отполирован ладонями. Если на него нажать…']},
  {rx: /письмена|алтар|идол|обряд/, t: 'Письмена', far: ['На камне — письмена, вырезанные глубоко. Краска в бороздах давно выцвела.'],
    near: ['Знаки старые, не здешние. Кто умеет читать резы — прочтёт; остальным они только смотрят в спину.']},
  {rx: /павших/, t: 'Павшие', far: ['На полу — те, кто дошёл сюда раньше вас. Не встанут.'],
    near: ['Кости в истлевшем тряпье, рядом — ржавый нож, пустой кошель. У одного что-то зажато в кулаке.']}];
C.fnIsThing = lab => LOOK.some(L => L.rx.test(String(lab)));
const lookOf = lab => LOOK.find(L => L.rx.test(String(lab))) || {t: 'Что-то', far: ['Что-то тут есть — стоит подойти и глянуть.'], near: ['Вблизи видно больше. Что делать?']};

/* ---------- метки на поле ---------- */
const nearHero = (S, x) => S.units.some(u => u.side === 'party' && !u.dead && !u.down && u.c != null && B.dist(u, x) <= C.FN.NEAR);
const grpOf = id => { try { const m = C.beast ? C.beast(id) : null; return String((m && m.group) || ''); } catch (e) { return ''; } };
const EAR = {
  sleep: ['Из хода — ровный храп в несколько глоток. Там спят.', 'Оттуда — сопение и храп, кто-то бормочет во сне.'],
  people: ['Из хода — голоса, смех, стук костей о доску. Там люди, и их немало.', 'Оттуда — бубнёж, звяканье железа, кто-то сплёвывает. Люди, и не спят.'],
  beast: ['Из хода — возня, рык и хруст костей.', 'Оттуда — тяжёлое дыхание и скрежет когтей по камню.'],
  dead: ['Из хода — тишина. Только иногда — шарканье, будто кто-то ходит по кругу.', 'Оттуда тянет холодом и тленом. И ни звука. Слишком тихо.'],
  spider: ['Из хода — сухой шорох, будто сыплется песок. Много-много ног.'],
  rat: ['Оттуда — писк, шуршание, драка за что-то съестное.'],
  other: ['Из хода — шорохи. Кто-то там есть.']};
const earKind = (room) => { const F = room.foes || [], gs = F.map(grpOf).join(' '), ids = F.join(' ');
  if (['kazarma', 'zhiloe'].includes(room.zone)) return 'sleep';
  if (/нежить/.test(gs)) return 'dead'; if (/pauk|chernaya_vdova/.test(ids)) return 'spider'; if (/krys/.test(ids)) return 'rat';
  if (/люди|дикари|племена|горцы|Подземья/.test(gs)) return 'people'; if (/звери|нечисть/.test(gs)) return 'beast'; return 'other'; };
C.fnSpots = function (S, g) { const out = []; if (!S || !S.walk || !S.walk.dg || S.walk.fight || !S.field) return out; const d = DG(g); if (!d) return out;
  (S.wildSpots || []).forEach(q => { const x = B.cell(S, q.c, q.r); if (!x || !x.wf || x.wf.done || x.wf.k !== 'dg' || !(x.wf.labs || []).length) return;
    const L = lookOf(x.wf.labs[0]); let who = null;
    if (SUBTLE.test(x.wf.labs.join(' '))) { const rl = C.fnRoll(S, g, `see|${d.at}|${x.c},${x.r}`, C.FN.SUBTLE_DC + Math.floor((d.lvl || 1) / 3), 'wis', 'Поиск'); if (!rl.ok) return; who = rl.who; x.wf.fnSex = rl.sex;
      if (!x.wf.fnSaid) { x.wf.fnSaid = 1; try { B.log(S, `${rl.who} ${fem(rl.sex, 'замечает', 'замечает')}: ${L.far[0].replace(/^./, c => c.toLowerCase())}`, 'buff', 'скрытая проверка Поиска: заметил' + fem(rl.sex, '', 'а')); } catch (e) {} } }
    out.push({k: nearHero(S, x) ? 'hand' : 'eye', c: x.c, r: x.r, t: L.t, labs: x.wf.labs.slice(), who, sex: x.wf.fnSex}); });
  try { const vis = e => (!e.secret || e.found); d.edges.filter(e => vis(e) && (e.a === d.at || e.b === d.at)).forEach(e => { const o = d.rooms[e.a === d.at ? e.b : e.a]; if (!o || o.cleared || !(o.foes || []).length || o.friendly || o.paid) return;
      const FI = C.fieldIdx(S), cs = (FI.cor[e.id] || []).slice(); if (!cs.length) return; const fl = FI.floor[d.at] || []; if (!fl.length) return;
      const cx = fl.reduce((a, z) => a + z.c, 0) / fl.length, cy = fl.reduce((a, z) => a + z.r, 0) / fl.length; const x = cs.sort((a, b) => Math.hypot(a.c - cx, a.r - cy) - Math.hypot(b.c - cx, b.r - cy))[0];
      const dist = Math.min(...S.units.filter(u => u.side === 'party' && !u.dead && u.c != null).map(u => B.dist(u, x))); if (dist > C.FN.EAR) return;
      const ek = earKind(o), dc = 8 + dist + (ek === 'dead' || ek === 'spider' ? 4 : ek === 'sleep' ? -1 : 0); const rl = C.fnRoll(S, g, `ear|${o.id}|${Math.min(9, dist)}`, dc, 'wis', 'Внимательность');
      if (!rl.ok && dist > C.FN.EAR_SURE) return;
      out.push({k: 'ear', c: x.c, r: x.r, t: 'Слышно из хода', ear: rl.ok ? ek : 'other', room: o.id, n: (o.foes || []).length, who: rl.ok ? rl.who : null, sex: rl.sex}); }); } catch (e) {}
  return out; };
/* ---------- скрытые броски всего отряда: навыки и профессии (Ник 8.12: «задействуй весь наш арсенал проверок и профессий
   и расширь их пул для нарративного рассказчика») ----------
   К каждой вещи и к каждому уху — пул догадок. Каждая — своя проверка: черта + навык (+ ступень профессии: обучен — +2 и т.д.);
   иная требует профессии вовсе (Ювелирное дело, Кузнечное, Некромантия…). Бросает каждый в отряде скрытно, лучший решает,
   бросок один на вещь. Прошёл — рассказчик добавляет строку от его имени: «Влада (Засечь ловушки): …». Не прошёл — молчание. */
const prT = (h, id) => (C.profTier ? C.profTier(h, id) : 0) || 0;
/* tag → [{st, sk, pr, need, dc, txt(h, ctx), if(ctx)}] ; txt получает имя и род */
const A = (h, m, f) => (h.sex === 'f' ? f : m);
const INS = {
  chest: [
    {st: 'wis', sk: 'Поиск', pr: 'lovushki_poisk', dc: 0, if: x => x.trap && x.trap.chest, txt: (h, x) => `у замка — тонкая жила, туго натянутая: ${x.trap.k === 'igla' ? 'в скважине игла с тёмным налётом' : 'внутри взведён самострел'}. Без осмотра не открывать.`},
    {st: 'dex', sk: 'Ловкость рук', pr: 'zamki', dc: 12, txt: () => 'замок старый, с секретом, но поддастся — тут нужна отмычка, а не лом.'},
    {st: 'cha', sk: 'Торговля', pr: 'torgovlya', dc: 12, txt: () => 'по ковке и петлям видно: сундук купеческий, в таких возили серебро.'},
    {st: 'int', pr: 'kuzn', need: 1, dc: 10, txt: () => 'железо кованое на совесть, оковку не сбить — проще срезать петли.'},
    {st: 'wis', pr: 'yuvelir', need: 1, dc: 10, txt: () => 'на крышке — следы позолоты, стёртой ладонями. Внутри, похоже, не пусто.'},
    {st: 'str', sk: 'Атлетика', dc: 12, txt: h => `пробует крышку плечом: тяжёлая, но вдвоём поднять можно.`}],
  offer: [
    {st: 'wis', sk: 'Вера', pr: 'religiya', dc: 12, txt: () => 'это требы навьям: их кладут, чтобы мёртвые не выходили. Взять — значит открыть им дорогу.'},
    {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 13, txt: () => 'монеты старые, чекан не нынешний — так клали ещё при дедах.'},
    {st: 'wis', pr: 'povar', need: 1, dc: 9, txt: () => 'хлеб свежее, чем кажется: носили не больше седмицы назад. Кто-то здесь ходит.'},
    {st: 'wis', pr: 'yuvelir', need: 1, dc: 10, txt: () => 'среди бусин одна — сердолик: стоит дороже всех медяков разом.'}],
  crawl: [
    {st: 'wis', sk: 'Поиск пути', pr: 'poisk_puti', dc: 12, txt: () => 'из лаза тянет воздухом: он выводит наружу или в большую пустоту.'},
    {st: 'dex', sk: 'Атлетика', pr: 'akrob', dc: 12, txt: () => 'протиснуться можно, если снять доспех и сумы.'},
    {st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 12, txt: () => 'на камне — шерсть и помёт: лазом ходит зверь, и немаленький.'},
    {st: 'wis', pr: 'mestnost', need: 1, dc: 10, txt: () => 'по наклону и сырости ясно: дальше — вниз, к воде.'},
    {st: 'str', pr: 'alpinist', need: 1, dc: 10, txt: () => 'за лазом уступ и обрыв — нужна верёвка, и крепить её есть за что.'}],
  key: [
    {st: 'wis', sk: 'Поиск', pr: 'lovushki_poisk', dc: 0, if: x => x.trap && !x.trap.off && !x.trap.chest, txt: () => 'под этим местом в полу — щель, и камень вокруг подогнан слишком ровно. Тронешь — сработает.'},
    {st: 'dex', sk: 'Ловкость рук', pr: 'zamki', dc: 12, txt: () => 'по бородке видно: ключ к хитрому замку — к двери или к сундуку с секретом.'},
    {st: 'wis', sk: 'Поиск', dc: 13, txt: () => 'ржавчина по шнурку, пыль нетронута: ключа не касались годами.'}],
  skull: [
    {st: 'int', pr: 'school_necro', need: 1, dc: 10, txt: () => 'на черепе — заговор: кто вынет ключ голой рукой, тому худо. Обмотать ладонь.'},
    {st: 'int', sk: 'Медицина', pr: 'medicina', dc: 12, txt: () => 'череп мужской, старый, затылок проломлен — не своей смертью умер хозяин.'},
    {st: 'wis', sk: 'Вера', pr: 'religiya', dc: 13, txt: () => 'от черепа тянет холодом — его заговорили стеречь.'}],
  winch: [
    {st: 'int', pr: 'kuzn', need: 1, dc: 10, txt: () => 'цепь толстая и идёт через блок — тянет что-то тяжёлое: решётку или плиту.'},
    {st: 'str', sk: 'Атлетика', dc: 12, txt: h => `налегает плечом: сдвинуть можно, но вдвоём сподручнее.`},
    {st: 'dex', pr: 'rezba', need: 1, dc: 10, txt: () => 'дерево свежее остального — ворот меняли, им пользуются.'},
    {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 13, txt: () => 'зарубки у ворота — счёт оборотов: «три — открыть, пять — закрыть».'}],
  lever: [
    {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 12, txt: () => 'тяга уходит к стене напротив — там кладка новее.'},
    {st: 'int', pr: 'kuzn', need: 1, dc: 10, txt: () => 'шарнир смазан и ходит легко — рычаг рабочий, не обманка.'},
    {st: 'wis', sk: 'Поиск', pr: 'lovushki_poisk', dc: 0, if: x => x.trap && !x.trap.off && !x.trap.chest, txt: () => 'рычаг — приманка: тяга от него уходит в потолок, к грузу над входом.'}],
  horse: [
    {st: 'wis', sk: 'Вера', pr: 'religiya', dc: 12, txt: () => 'конские черепа вешали от нечисти. А повёрнутый — не оберег, а знак: ключ.'},
    {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 12, txt: () => 'так в старину метили схроны: череп глядит туда, где спрятано.'},
    {st: 'wis', pr: 'zhivotn', need: 1, dc: 9, txt: () => 'кони были степные, низкорослые — это не здешний обычай, а пришлый.'}],
  plate: [
    {st: 'con', sk: 'Атлетика', pr: 'plavanie', dc: 12, txt: () => 'вода уходит быстро — внизу ход; кто плавает, тот пройдёт.'},
    {st: 'wis', pr: 'mestnost', need: 1, dc: 10, txt: () => 'под плитой подземный ручей, и он выводит наружу.'},
    {st: 'wis', sk: 'Знахарство', pr: 'travy', dc: 12, txt: () => 'по краю плиты — белая плесень, из неё варят отвар от лихорадки.'}],
  ring: [
    {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 12, txt: () => 'камень вокруг протёрт — по форме ладони. Его дёргали часто.'},
    {st: 'dex', sk: 'Ловкость рук', pr: 'zamki', dc: 12, txt: () => 'за кольцом — защёлка: тянуть надо резко и вниз.'}],
  flow: [
    {st: 'wis', pr: 'mestnost', need: 1, dc: 10, txt: () => 'натёк растёт веками, а этот гладкий — его трут руками не одно поколение.'},
    {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 13, txt: () => 'под натёком — тонкая щель по кругу: это крышка.'}],
  runes: [
    {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 12, txt: () => 'резы читаются: «Здесь лёг… не будите». Старый оберег — не тронь, и тебя не тронут.'},
    {st: 'wis', sk: 'Вера', pr: 'religiya', dc: 12, txt: () => 'знаки Чернобога: тут клали жертвы. Недоброе место.'},
    {st: 'int', pr: 'charodeystvo', need: 1, dc: 10, txt: () => 'резы тянут силу — чары в них ещё живы.'},
    {st: 'int', pr: 'volshebstvo', need: 1, dc: 10, txt: () => 'это не письмо, а печать: снять её можно, но не голыми словами.'},
    {st: 'int', sk: 'Знание языков', pr: 'yazyki', dc: 12, txt: () => 'письмо северное, рунами: про клад и про проклятие тому, кто возьмёт.'}],
  dead: [
    {st: 'int', sk: 'Медицина', pr: 'medicina', dc: 12, txt: () => 'умерли не от ран: от удушья или от яда.'},
    {st: 'int', pr: 'school_necro', need: 1, dc: 10, txt: () => 'эти мертвы по-настоящему — не встанут. Пока.'},
    {st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 12, txt: () => 'кости погрызены: здесь ходят крысы или кто покрупнее.'},
    {st: 'cha', sk: 'Торговля', pr: 'torgovlya', dc: 12, txt: () => 'сапоги на нём добрые, купеческие — а кошель срезан, не потерян.'},
    {st: 'wis', pr: 'tkach', need: 1, dc: 9, txt: () => 'по ткани видно: северная шерсть, лет двадцать ей.'}],
  people: [
    {st: 'int', sk: 'Знание языков', pr: 'yazyki', dc: 11, txt: (h, x) => x.alarm ? 'разбирает речь: говорят о вас — видели огонь в ходу.' : 'разбирает речь: спорят о дележе — кто-то кого-то обсчитал. Им не до сторожбы.'},
    {st: 'cha', pr: 'taktika', need: 1, dc: 10, txt: () => 'по голосам: сидят, оружие отложили. Ударить сейчас — самое время.'},
    {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 12, txt: () => 'один голос в стороне от прочих, у самого хода — там часовой.'}],
  beast: [
    {st: 'wis', pr: 'yaz_zver', need: 1, dc: 9, txt: () => 'рык сытый, ленивый: зверь не голоден — пройти мимо можно.'},
    {st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 12, txt: () => 'по звуку — не один зверь, стая; и они в логове, а не на охоте.'}],
  dead_ear: [
    {st: 'wis', sk: 'Вера', pr: 'religiya', dc: 12, txt: () => 'холод нежити чувствуется сквозь камень.'},
    {st: 'int', pr: 'school_necro', need: 1, dc: 10, txt: () => 'там поднятые мертвецы, а не духи — железо их возьмёт.'}],
  sleep: [
    {st: 'cha', pr: 'taktika', need: 1, dc: 9, txt: () => 'спят крепко, после браги — мимо можно пройти, если не греметь.'},
    {st: 'dex', sk: 'Скрытность', pr: 'ten', dc: 12, txt: () => 'храп ровный: если идти в такт, шагов не услышат.'}],
  spider: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 12, txt: () => 'паутина у хода свежая и толстая — пауки там большие.'}],
  rat: [{st: 'wis', sk: 'Выживание', dc: 11, txt: () => 'крысы дерутся за еду — значит, там есть чем поживиться. Или кем.'}]};
const TAG_OF = labs => { const L = labs.join(' '); return /сундук|сокровищ/.test(L) ? 'chest' : /подношени/.test(L) ? 'offer' : /лаз/.test(L) ? 'crawl' : /ключ из черепа/.test(L) ? 'skull' : /ключ/.test(L) ? 'key' : /ворот/.test(L) ? 'winch' : /рычаг/.test(L) ? 'lever'
  : /конский череп/.test(L) ? 'horse' : /плиту|вод/.test(L) ? 'plate' : /кольцо/.test(L) ? 'ring' : /натёк/.test(L) ? 'flow' : /письмена|алтар|идол|обряд/.test(L) ? 'runes' : /павших/.test(L) ? 'dead' : null; };
const EAR_TAG = {people: 'people', beast: 'beast', dead: 'dead_ear', sleep: 'sleep', spider: 'spider', rat: 'rat'};
C.FN_INS = INS;
C.fnInsights = function (S, g, spot, near) { const d = DG(g); if (!d) return []; const rm = d.rooms[d.at] || {}, lvl = d.lvl || 1;
  const tag = spot.k === 'ear' ? EAR_TAG[spot.ear] : TAG_OF(spot.labs || []); const L = (tag && INS[tag]) || []; if (!L.length || (spot.k !== 'ear' && !near)) return [];
  const ctx = {trap: rm.trap, alarm: d.alarm >= 2}; const out = [];
  L.forEach((q, i) => { if (q.if && !q.if(ctx)) return; const key = `ins|${d.at}|${spot.c},${spot.r}|${tag}|${i}`;
    const dc = q.dc ? q.dc + Math.floor(lvl / 3) : (ctx.trap ? ctx.trap.dc : 13);
    const bonus = h => (q.pr ? 2 * prT(h, q.pr) : 0) + (q.need && !(q.pr && prT(h, q.pr) >= q.need) ? -99 : 0);
    const rl = C.fnRoll(S, g, key, dc, q.st, q.sk || null, bonus); if (!rl.ok) return;
    const who = party(S, g).find(h => h.name === rl.who) || {sex: rl.sex};
    const lab = q.need || (q.pr && prT(who, q.pr)) ? ((C.PROF && C.PROF[q.pr] && C.PROF[q.pr].name) || q.sk) : (q.sk || (C.STAT_RU || {})[q.st]);
    out.push({t: `${rl.who} (${lab}): ${q.txt(who, ctx)}`, m: rl.tot - dc}); });
  return out.sort((a, b) => b.m - a.m).slice(0, 3).map(x => x.t); };

C.fnSpotAt = (S, g, c, r) => C.fnSpots(S, g).find(p => p.c === c && p.r === r) || null;
/* что говорит рассказчик и какие кнопки — {title, text, acts:[{label,p,dis}], go:{c,r}|null} */
C.fnSay = function (S, g, u, spot) { if (!spot) return null; const near = u && u.c != null && B.dist(u, spot) <= C.FN.NEAR;
  if (spot.k === 'ear') { let t = pk(EAR[spot.ear] || EAR.other, `${spot.room}|${g && g.day}`);
    if (spot.who && spot.ear !== 'other') t += ` ${spot.who} прислушивается: ${spot.n <= 1 ? 'там, похоже, один' : spot.n <= 3 ? 'там двое-трое, не больше' : 'там их много — не меньше полудюжины'}.`;
    const acts = near ? (C.walkActs ? C.walkActs(S, u) : []).filter(a => a.v === 'dgAct' && /^Прислушаться/.test(a.label || '')).map(a => ({label: a.label, p: a.p, v: a.v, dis: a.dis})) : [];
    let ins = []; try { ins = spot.ear !== 'other' ? C.fnInsights(S, g, spot, near) : []; } catch (e) { ins = []; }
    return {title: spot.t, text: t + (near ? '' : ' Подойти ближе — услышать больше.'), ins, acts, go: near ? null : {c: spot.c, r: spot.r}}; }
  const L = lookOf(spot.labs[0]); let t = pk(near ? L.near : L.far, `${spot.c},${spot.r}|${near ? 'n' : 'f'}`);
  try {     if (spot.who && !near) t += ` (Заметил${fem(spot.sex, '', 'а')} ${spot.who}.)`; } catch (e) {}
  const acts = near ? (C.walkActs ? C.walkActs(S, u) : []).filter(a => a.v === 'dgAct' && spot.labs.includes(a.p)).map(a => ({label: a.label, p: a.p, v: a.v, dis: a.dis})) : [];
  let ins = []; try { ins = C.fnInsights(S, g, spot, near); } catch (e) { ins = []; }
  return {title: L.t, text: t, ins, acts, go: near ? null : {c: spot.c, r: spot.r}}; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* field_open.js */
/* Колдовство — field_open: рассказчик на открытой местности и в селе (Ник 8.12: «аналогично потом рассказчика надо запилить
   для открытой местности… открытый участок леса должен грузиться под существующую задачу… квест из цепочки действий… ложится
   на карту открытой местности с нужными объектами»; «и потом рассказчика добавить в прогулки по деревням — единый экспириенс»).
   То же, что в подземелье (field_narr.js): на поле — глаз (что видно издали), рука (подошёл — что сделать), ухо (что слышно);
   клик — плашка рассказчика с текстом, кнопками и догадками отряда по скрытым броскам (навыки и ремёсла).
   • Лес и луг («Осмотреться», wild_walk.js): травы, грибы, хворост, следы, находки — теперь вещи с описанием; плюс сама
     округа — приметы с листа 124: муравейник, выворотень, бортное дерево, старый идол, лабаз, брошенный колодец, бобровая
     плотина, перья, кости. У борти — «Добыть мёд», у идола — «Оставить требу», у лабаза и колодца — заглянуть.
   • Дело на месте (job_field.js): от отряда к цели ложится цепочка примет по делу — следы сапог, зарубка, кострище, клок
     шерсти, сломанная ветка, вешка из камней… Первая видна сразу, дальше — по скрытому броску (Поиск, Выживание) или когда
     наткнёшься. «Прочесть приметы» — куда ведёт: круг на поле у следующей; последняя указывает на цель. У цели — её облик:
     стан (палатка, шалаш, кострище), логово (выворотень, кости), землянка, лабаз, идол, заимка.
   • Ухо в лесу: стан за деревьями (голоса), крупный зверь в чаще (треск) — по скрытому броску Внимательности.
   • Село и город (town_walk.js): глаз у дверей кузни, корчмы, храма, лавки, старосты, бани, мельницы; колодец; ухо —
     разговор двоих у плетня (о чём — по молве места). Догадки — по ремеслу и навыкам.
   Без DOM. Числа — C.FO. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C, W = G.W;
if (!R || !B || !C || !B.BF || !C.fnSay || !C.fnSpots) return;
const Q = C.Q;
const K = C.FO = Object.assign({EYE: 11, NEAR: 1, EAR: 12, SIGN_SEE: 6, SIGN_DC: 11, READ_DC: 11, TOWN_N: 7}, C.FO || {});
const hsh = s => { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const key = (c, r) => c + ',' + r;
const at = (S, p) => { if (!p) return null; const [c, r] = String(p).split(',').map(Number); return B.cell(S, c, r); };
const nameOf = u => String((u && u.name) || '').split(',')[0];
const lg = (S, t, cls, tip) => { if (t) try { B.log(S, t, cls || '', tip); } catch (e) {} };
const fem = (sex, m, f) => (sex === 'f' ? f : m);
const heroes = S => S.units.filter(u => u.side === 'party' && !u.pet && B.active(u) && u.c != null);
const party = (S, g) => { const L = heroes(S).map(u => u.ref).filter(Boolean); return L.length ? L : (C.alive ? C.alive(g) : []); };
const dH = (S, x) => { const hs = heroes(S); return hs.length ? Math.min(...hs.map(h => B.dist(h, x))) : 99; };
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
const pk = (a, s) => (a && a.length ? a[hsh(s) % a.length] : '');
const prT = (h, id) => (C.profTier ? C.profTier(h, id) : 0) || 0;
const statM = (h, st) => (R.mod ? R.mod(((h && h.stats) || {})[st] || 10) : 0);
const skl = (h, sk) => { try { return sk && R.skill ? R.skill(h, sk) || 0 : 0; } catch (e) { return 0; } };
const okCell = (S, x) => x && B.passable(S, x.c, x.r) && !B.unitAt(S, x.c, x.r) && !(B.TERRAIN[x.t] || {}).block;
const lvlOf = g => { try { return Q && Q.lvl ? Q.lvl(g) : 1; } catch (e) { return 1; } };
const G_ = () => (C._walkG ? C._walkG() : null);

/* скрытый бросок отряда на поле прогулки — лучший решает, кэш на прогулку (S.walk.foR) */
C.foRoll = function (S, g, k, dc, stat, skill, bonus) { const Wk = S.walk || (S.walk = {}); Wk.foR = Wk.foR || {}; const KK = k + '|' + dc; if (Wk.foR[KK]) return Wk.foR[KK];
  let best = null; party(S, g).forEach(h => { const r = 1 + (hsh(`${(g && g.day) || 0}|${k}|${h.id}`) % 20); const tot = r + statM(h, stat) + skl(h, skill) + (bonus ? bonus(h) : 0) + (h.cls === 'tat' && skill === 'Поиск' ? 2 : 0);
    if (!best || tot > best.tot) best = {tot, h}; });
  const out = best ? {ok: best.tot >= dc, who: best.h.name, sex: best.h.sex, tot: best.tot} : {ok: false}; Wk.foR[KK] = out; return out; };

/* ---------- что видно: вещи открытой местности ---------- */
const LK = {
  herb: {t: 'Травы', far: ['В траве у кустов — знакомые листья: тут растёт что-то целебное.'], near: ['Листья мятые, пахнут горько и свежо. Брать — с корнем или без, знает знахарь.']},
  shroom: {t: 'Грибы, ягоды', far: ['Под деревьями пестреет: шляпки, ягоды в траве.'], near: ['Грибы крепкие, не червивые; ягоды тёмные, спелые. Набрать в подол — дело недолгое.']},
  brush: {t: 'Хворост', far: ['Под деревьями — сушняк, ветки ломкие, серые.'], near: ['Сухо, трещит под ногой. На ночь хватит, если стянуть вязанку.']},
  track: {t: 'Следы', far: ['На земле что-то натоптано — отсюда не разобрать.'], near: ['Трава примята, земля взрыта. Свежо или нет — скажет тот, кто читает следы.']},
  ash: {t: 'Старое кострище', far: ['Чёрный круг камней — тут кто-то ночевал.'], near: ['Зола слежалась, угли холодные. Рядом — колышки, обрывок верёвки.']},
  cache: {t: 'Вешка из камней', far: ['Три камня один на другом — не сами же они так легли.'], near: ['Камни поставлены рукой. Под нижним земля рыхлая — что-то прятали.']},
  cart: {t: 'Брошенная телега', far: ['В стороне — телега без лошади, колесо набок.'], near: ['Рогожа истлела, оглобля сломана. Давно стоит — или бросили в спешке?']},
  grave: {t: 'Могилка', far: ['Холмик, а на нём — знак из веток.'], near: ['Безымянный холмик, травой затянут. Кто-то всё же поправлял знак.']},
  anthill: {t: 'Муравейник', far: ['У пня — муравейник выше пояса.'], near: ['Муравьи текут ручьями; пахнет кислым. Сторона, где муравейник положе, — полдень.']},
  windfall: {t: 'Выворотень', far: ['Великан-дерево лежит, корни выворотило стеной земли.'], near: ['Под корнями — яма, сухо и темно. Хорошее место переждать дождь. Или для лёжки.']},
  beetree: {t: 'Бортное дерево', far: ['Старый дуб с дуплом — и на дупле дверца. Борть.'], near: ['Гудит внутри — пчёлы. Чья-то борть: на коре знак хозяина.']},
  idol: {t: 'Старый идол', far: ['Меж деревьев — серый столб с лицом, плющом обвит.'], near: ['Дерево потрескалось, лицо стёрто дождями. У подножия — давние требы: бусина, ржавый нож.']},
  labaz: {t: 'Лабаз', far: ['На четырёх высоких столбах — избушка-кладовая.'], near: ['Лестница приставлена. Охотники держат тут припас от зверя.']},
  well: {t: 'Брошенный колодец', far: ['Сруб колодца, журавль сломан.'], near: ['Сруб гнилой, вода далеко внизу, черна. Ведра нет.']},
  dam: {t: 'Бобровая плотина', far: ['Поперёк протоки — завал из веток.'], near: ['Ветки обгрызены ровно, конусами. Бобры. Вода выше плотины стоит, ниже — по колено.']},
  feathers: {t: 'Перья', far: ['На траве — серые перья, много.'], near: ['Перья рваные, пух клочьями: тут кого-то взяли — лиса или ястреб.']},
  bones: {t: 'Кости', far: ['Белеют кости — большие.'], near: ['Обглодано дочиста, череп рогатый. Зверь был крупный, а кто его взял — ещё крупнее.']},
  woodpile: {t: 'Поленница', far: ['Под навесом — поленница, дрова колоты.'], near: ['Дрова сухие, сложены ровно — дровосеки близко живут.']},
  cabin: {t: 'Заимка', far: ['Изба под дёрном, дверь низкая.'], near: ['Охотничья заимка: у двери — колода для рубки, на стене — растянутая шкурка.']},
  dugout: {t: 'Землянка', far: ['Холм дёрна с дверью — землянка.'], near: ['Дым тянется из дыры в крыше — кто-то тут живёт. Или жил недавно.']},
  tent: {t: 'Палатка', far: ['Шкуры на жердях — палатка, одна сторона завалилась.'], near: ['Внутри лежанка из лапника, обглоданная кость. Бросили недавно.']},
  leanto: {t: 'Шалаш', far: ['Шалаш из еловых лап.'], near: ['Лапник свежий, ещё пахнет смолой. Тут ночевали — двое, не больше.']},
  fire: {t: 'Кострище', far: ['Кострище с рогатинами для вертела.'], near: ['Угли тёплые под золой. Ушли — сегодня.']}};
/* приметы дела: что за знак и как его читать */
const SIGN = {
  tr_boots: {t: 'Следы сапог', sk: 'Выживание', pr: 'ohotnik', far: ['В грязи — отпечатки сапог, цепочкой.'], near: ['Каблуки подбиты, шаг широкий. Шли не таясь.']},
  tr_bear: {t: 'Медвежьи следы', sk: 'Выживание', pr: 'ohotnik', far: ['В грязи — следы лап, огромные.'], near: ['Когти глубоко, пятка шире ладони. Зверь тяжёлый.']},
  tr_cart: {t: 'Колея', sk: 'Выживание', pr: 'mestnost', far: ['По земле — колея, копыта.'], near: ['Колесо одно вихляет — телега гружёная, лошадь хромает на заднюю.']},
  tr_grass: {t: 'Примятая трава', sk: 'Выживание', pr: 'ohotnik', far: ['Трава примята полосой, стебли сломаны.'], near: ['Стебли сломаны в одну сторону — туда и ушли.']},
  tr_wolf: {t: 'Волчьи следы', sk: 'Выживание', pr: 'ohotnik', far: ['На снегу — лапы, цепочкой.'], near: ['След в след — волки, и не один.']},
  blaze: {t: 'Зарубка', sk: 'Поиск', pr: 'poisk_puti', far: ['На берёзе — свежая зарубка.'], near: ['Затёс топором, сок ещё не высох. Метят дорогу.']},
  arrow: {t: 'Знак на сосне', sk: 'Поиск', pr: 'poisk_puti', far: ['На сосне вырезана стрелка.'], near: ['Стрелка ножом, смола свежая. Кто-то показывает своим дорогу.']},
  branch: {t: 'Сломанная ветка', sk: 'Поиск', pr: 'obnaruzh', far: ['Ветка надломлена, висит на лыке.'], near: ['Сломана на высоте плеча — человеком, на ходу.']},
  cairn: {t: 'Вешка из камней', sk: 'Поиск', pr: 'mestnost', far: ['Три камня столбиком.'], near: ['Камни сложены нарочно — вешка. Кто знает, тот поймёт.']},
  wool: {t: 'Клок шерсти', sk: 'Выживание', pr: 'ohotnik', far: ['На колючем кусте — серый клок.'], near: ['Шерсть грубая, с подшёрстком. Зацепился — и прошёл дальше.']},
  fire: {t: 'Кострище', sk: 'Выживание', pr: 'vyzhiv', far: ['Кострище, рогатины над ним.'], near: ['Зола ещё тёплая. Сидели долго, ели — кости в огне.']},
  bones: {t: 'Кости', sk: 'Выживание', pr: 'ohotnik', far: ['Белеют обглоданные кости.'], near: ['Погрызено свежо. Тот, кто ел, сыт — и где-то рядом спит.']},
  feathers: {t: 'Перья', sk: 'Выживание', pr: 'ohotnik', far: ['Перья, рассыпанные по траве.'], near: ['Чёрные перья, вороньи. Их выщипали — так делают для обряда.']},
  anthill: {t: 'Муравейник', sk: 'Знахарство', pr: 'travy', far: ['Муравейник у пня.'], near: ['Солнечная сторона — там, за ним, светлее и суше.']},
  windfall: {t: 'Выворотень', sk: 'Выживание', pr: 'ohotnik', far: ['Выворотень — корни стеной.'], near: ['Под корнями сухо — тут ночевали или лежал зверь.']},
  idol: {t: 'Старый идол', sk: 'Вера', pr: 'religiya', far: ['Серый столб с лицом.'], near: ['У подножия — свежая кровь на камне? Нет — сок брусники. Всё же кто-то приходил.']},
  well: {t: 'Колодец', sk: 'Поиск', pr: 'obnaruzh', far: ['Старый колодец.'], near: ['Из сруба тянет холодом и гнилью.']}};
/* куда ведут приметы — по делу (последняя строка указывает на цель) */
const READ = {
  hunt: ['След свежий, зверь шёл не спеша — к воде, потом в чащу.', 'Тут он ел и катался — шерсть, помёт. Лёжка недалеко.', 'Всё сходится вон туда: там его логово.'],
  bandits: ['Сапоги, четверо-пятеро, шли гуськом. Не таятся — чувствуют себя хозяевами.', 'Метят дорогу своим: от знака — прямо, не сворачивая.', 'Стан — вон там, за деревьями: оттуда и тянет дымом.'],
  missing: ['Тут шли двое, один упирался — каблуки бороздят землю.', 'Ветка сломана на ходу: кто-то хватался за неё — или оставлял знак.', 'Дальше — вон туда: там и держат.'],
  retrieve: ['Колея гружёной телеги — вещь везли, а не несли.', 'Вешка — так метят схрон, чтобы вернуться.', 'Схрон — вон там: место приметное, если знать.'],
  haunt: ['Перья выщипаны и разбросаны кругом — недоброе место.', 'Кости старые, но разложены, не брошены. Кто-то здесь хозяйничает.', 'Холод тянет оттуда — вон туда и идти.'],
  clear: ['Натоптано: туда ходят, оттуда не возвращаются.', 'Кости — звериные. Пока звериные.', 'Гнездо — вон там.'],
  ritual: ['Знаки резаны недавно — тропа к месту обряда.', 'Вешка: дальше чужим ходу нет.', 'Напев доносится оттуда — вон туда и идти.'],
  herbs: ['Трава примята — к разрыв-траве ходили до вас. Не все вернулись.', 'Солнечная сторона — разрыв-трава любит тень, значит, дальше в низину.', 'Растёт вон там, под корнями.'],
  deliver: ['Колея к заимке, по ней ездят часто.', 'Зарубки — дорога к жилью.', 'Заимка — вон там.'],
  message: ['Колея — по ней сюда и ездят.', 'Знак для своих — тайный, но понятный.', 'Связной ждёт вон там.'],
  escort: ['Дорога натоптана — тут ездят.', 'Вешка у развилки: вам туда.', 'Конец пути — вон там.'],
  cure: ['Перья больной птицы — мор шёл отсюда.', 'Вода тут пахнет гнилью.', 'Начало хвори — вон там.']};
/* цепочка примет и облик цели по делу */
const TRAIL = {hunt: ['tr_grass', 'wool', 'bones'], bandits: ['tr_boots', 'blaze', 'fire'], missing: ['tr_grass', 'branch', 'tr_boots'], retrieve: ['tr_cart', 'cairn', 'arrow'],
  haunt: ['feathers', 'bones', 'idol'], clear: ['tr_grass', 'bones', 'branch'], ritual: ['arrow', 'cairn', 'feathers'], herbs: ['tr_grass', 'anthill', 'windfall'],
  deliver: ['tr_cart', 'blaze'], message: ['tr_cart', 'arrow'], escort: ['tr_cart', 'cairn'], cure: ['feathers', 'well']};
const DECO = {hunt: ['windfall', 'bones'], bandits: ['tent', 'leanto'], missing: ['dugout'], retrieve: ['labaz'], haunt: ['well'], clear: ['dugout'], ritual: ['idol'], herbs: ['windfall'],
  deliver: ['cabin'], message: ['cabin'], cure: ['well']};
/* облик мест из слов дела (Q.PLACE): что стоит на поле у цели — первое из списка подписано именем места */
const PLACE_SET = [[/три(х)? берёз/, ['blaze', 'blaze', 'windfall']], [/горел.. делянк/, ['woodpile', 'fire', 'bones']], [/засек/, ['windfall', 'windfall', 'arrow']], [/Медвеж/, ['windfall', 'tr_bear', 'bones']],
  [/сухим дубом/, ['beetree', 'anthill']], [/смолокурн/, ['dugout', 'woodpile', 'fire']], [/бортн/, ['beetree', 'beetree', 'labaz']], [/сторожк/, ['cabin', 'woodpile']], [/гать/, ['cairn', 'windfall']],
  [/кривой ивой/, ['windfall', 'feathers']], [/бобров/, ['dam', 'windfall']], [/клюквен/, ['cairn', 'feathers']], [/рыбачь/, ['dugout', 'tent']], [/Каменный лоб/, ['cairn', 'cairn']], [/штольн|рудная дыра/, ['dugout', 'woodpile']],
  [/пастуш/, ['leanto', 'fire']], [/Волчий/, ['tr_wolf', 'bones']], [/сторожевой камень|межевой камень/, ['cairn', 'idol']], [/пещера под перевалом/, ['dugout', 'bones']], [/Орлин/, ['feathers', 'bones']],
  [/брошенный хутор/, ['cabin', 'well', 'woodpile']], [/мельниц/, ['cabin', 'well', 'woodpile']], [/сенной сарай|овин/, ['labaz', 'woodpile']], [/пасек/, ['beetree', 'beetree', 'cabin']], [/полевой стан/, ['leanto', 'fire', 'tent']],
  [/пепелищ/, ['fire', 'bones']], [/курганн/, ['cairn', 'cairn', 'idol']], [/высохший колодец/, ['well', 'bones']], [/горелая усадьба/, ['cabin', 'fire', 'bones']]];
/* что там по делу — поверх облика места */
const KIND_SET = {bandits: ['tent', 'fire', 'leanto'], hunt: ['bones', 'windfall'], clear: ['bones', 'dugout'], haunt: ['bones', 'idol'], ritual: ['idol', 'fire', 'feathers'], missing: ['leanto'], retrieve: ['cairn'],
  herbs: ['windfall', 'anthill'], cure: ['well', 'cabin'], deliver: ['cabin'], message: ['cabin'], peace: ['cabin', 'cabin', 'woodpile'], investigate: ['cabin', 'woodpile']};
const HOME_SET = ['cabin', 'well', 'woodpile', 'labaz'];
C.foSetPiece = function (kind, placeN) { if (placeN === '__home') return HOME_SET.slice(); const P = (PLACE_SET.find(([rx]) => rx.test(String(placeN || ''))) || [null, []])[1], K = KIND_SET[kind] || [];
  const out = []; P.concat(K).forEach(f => { if (out.length < 5 && (!out.includes(f) || f === 'blaze' || f === 'beetree' || f === 'cairn' || f === 'cabin')) out.push(f); }); return out; };
/* дом провожаемого: ближнее к месту дела село (а не то, откуда вышли) — его околица на поле */
C.foHomeOf = function (g, j) { try { const nodes = (C.CAMPS[g.camp].map || {}).nodes || {}, w = W.world(g), site = j.site || g.pos; let best = null, bd = 1e9;
    Object.values(w.cells).forEach(x => { const n = x.node && nodes[x.node]; if (!n || !['село', 'город', 'подворье'].includes(n.kind) || x.node === j.node) return; const d = W.dist ? W.dist(x, site) : Math.hypot(x.c - site.c, x.r - site.r); if (d < bd) { bd = d; best = x.node; } });
    const id = best || j.node, n = nodes[id] || {}, nm = n.name || 'село'; let pp = nm; try { const d = C.placeDecl && C.placeDecl(nm); if (d && d.p) pp = d.p; } catch (e) {} return {at: id, name: nm, p: pp}; } catch (e) { return {at: j.node, name: 'село'}; } };
const IMG_OF = f => 'fs_' + ({tr_boots: 'tr_boots', tr_bear: 'tr_bear', tr_cart: 'tr_cart', tr_grass: 'tr_grass', tr_wolf: 'tr_wolf', ash: 'fire', cache: 'cairn'}[f] || f);
C.foImg = IMG_OF;
/* картинка вещи на поле (ui.js): приметы, округа, находки, следы зверя */
C.foImgOf = wf => { if (!wf) return null; if (wf.img) return wf.img; if (wf.k === 'find' && !wf.jf) return {ash: 'fs_fire', cache: 'fs_cairn'}[wf.f] || null;
  if (wf.k === 'track') return wf.beast === 'bear' ? 'fs_tr_bear' : wf.beast === 'wolf' ? 'fs_tr_wolf' : /deer|elk|aurochs|bison|boar/.test(wf.beast || '') ? 'fs_tr_grass' : null; return null; };
const freeNb = (S, u) => B.neigh(u.c, u.r).map(p => B.cell(S, p.c, p.r)).find(x => x && B.passable(S, x.c, x.r) && !B.unitAt(S, x.c, x.r)) || u;

/* ---------- догадки отряда (пул навыков и ремёсел) для открытой местности и села ---------- */
const INS = {
  o_herb: [{st: 'wis', sk: 'Знахарство', pr: 'travy', dc: 11, txt: () => 'это зверобой с подорожником, а у корней — что-то редкое. Брать с корнем.'}, {st: 'int', pr: 'zelya', need: 1, dc: 10, txt: () => 'из этих листьев выйдет отвар от жара — если сушить в тени.'}],
  o_shroom: [{st: 'wis', sk: 'Знахарство', pr: 'travy', dc: 11, txt: () => 'один гриб тут ложный — с белыми пластинками. Его не брать.'}, {st: 'wis', pr: 'povar', need: 1, dc: 9, txt: () => 'грибы на похлёбку — лучше не найти. Ягоды — к утренней каше.'}],
  o_track: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 11, txt: () => 'след утренний, роса в нём не стоит — зверь недалеко.'}, {st: 'wis', pr: 'yaz_zver', need: 1, dc: 9, txt: () => 'зверь шёл спокойно, кормился. Не гонят его.'}],
  o_ash: [{st: 'wis', sk: 'Выживание', pr: 'vyzhiv', dc: 12, txt: () => 'костёр жгли по-воински — ямкой, чтоб не видно издали. Не простые путники.'}, {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 13, txt: () => 'в золе — обгорелый край грамотки. Кто-то жёг письмо.'}],
  o_cache: [{st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 12, txt: () => 'нижний камень сдвигали недавно — мох содран.'}, {st: 'wis', pr: 'mestnost', need: 1, dc: 10, txt: () => 'так метят свои схроны лесные люди — внутри обычно медь да кремень.'}],
  o_cart: [{st: 'int', pr: 'kuzn', need: 1, dc: 9, txt: () => 'шкворень вытащен — телегу не бросили, её разули, чтоб не увели.'}, {st: 'cha', sk: 'Торговля', pr: 'torgovlya', dc: 12, txt: () => 'купеческая, с городским клеймом. Хозяин, верно, в беде.'}],
  o_grave: [{st: 'wis', sk: 'Вера', pr: 'religiya', dc: 12, txt: () => 'знак из веток — навий: хоронили по старому обычаю, без огня.'}, {st: 'int', pr: 'school_necro', need: 1, dc: 10, txt: () => 'лежит спокойно. Не встанет.'}],
  o_anthill: [{st: 'wis', sk: 'Поиск пути', pr: 'poisk_puti', dc: 10, txt: () => 'по муравейнику видно, где полдень: дорогу к жилью легко держать.'}, {st: 'wis', pr: 'travy', need: 1, dc: 9, txt: () => 'муравьиный спирт — от ломоты в костях. Набрать бы горсть мурашей.'}],
  o_windfall: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 12, txt: () => 'под корнями шерсть и вмятина: лёжка. Хозяин придёт к ночи.'}, {st: 'wis', pr: 'mestnost', need: 1, dc: 10, txt: () => 'весной тут прошла буря — дальше будет бурелом, обходить по ручью.'}],
  o_beetree: [{st: 'wis', sk: 'Выживание', pr: 'zhivotn', dc: 12, txt: () => 'пчёлы злые — сперва дымом, иначе зажалят.'}, {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 12, txt: () => 'знак на коре — родовой знамень бортника. Брать чужой мёд — ссора с родом.'}],
  o_idol: [{st: 'wis', sk: 'Вера', pr: 'religiya', dc: 11, txt: () => 'это Велес — скотий бог. Ему кладут хлеб и молоко, не кровь.'}, {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 13, txt: () => 'идол старше всех сёл в округе — его ставили, когда Ока тут не знали.'},
    {st: 'int', pr: 'charodeystvo', need: 1, dc: 10, txt: () => 'в дереве ещё тлеет сила — требу тут примут.'}],
  o_labaz: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 11, txt: () => 'лестница приставлена — хозяин близко, далеко бы не оставил.'}, {st: 'str', sk: 'Атлетика', pr: 'alpinist', dc: 10, txt: () => 'столбы ошкурены, чтоб зверь не залез. Человеку — по лестнице, и тихо.'}],
  o_well: [{st: 'wis', sk: 'Знахарство', pr: 'travy', dc: 11, txt: () => 'вода мёртвая — пить нельзя, только кипятить.'}, {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 13, txt: () => 'на дне что-то блестит — монета или пряжка.'}],
  o_dam: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 11, txt: () => 'бобры тут живут — шкурки дорогие, а хатка вон за плотиной.'}, {st: 'con', sk: 'Атлетика', pr: 'plavanie', dc: 11, txt: () => 'ниже плотины — брод: перейти можно, не замочив пояса.'}],
  o_bones: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 11, txt: () => 'лося задрал медведь — удар по хребту, так берёт только он.'}, {st: 'int', sk: 'Медицина', pr: 'medicina', dc: 12, txt: () => 'кости погрызены после — сперва его задушили.'}],
  o_feathers: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 11, txt: () => 'тетерева взял ястреб — перья срезаны, не выдраны.'}],
  o_woodpile: [{st: 'str', pr: 'kuzn', need: 1, dc: 9, txt: () => 'колото доброй рукой — топор острый, хозяин работящий.'}],
  o_cabin: [{st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 11, txt: () => 'из трубы — ни дымка, но дверь подпёрта изнутри. Кто-то есть.'}, {st: 'wis', pr: 'ohotnik', need: 1, dc: 9, txt: () => 'шкурки на стене свежие — охотник ходил на этой неделе.'}],
  o_dugout: [{st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 11, txt: () => 'у двери натоптано, но следы уходят только внутрь.'}, {st: 'cha', pr: 'taktika', need: 1, dc: 10, txt: () => 'дверь одна, окон нет: выход — только через вас.'}],
  o_tent: [{st: 'wis', sk: 'Выживание', pr: 'vyzhiv', dc: 11, txt: () => 'шкуры не выделаны — степняки или беглые, не охотники.'}, {st: 'cha', pr: 'taktika', need: 1, dc: 10, txt: () => 'стан ставили в спешке, дозора нет — подойти можно с ветра.'}],
  o_leanto: [{st: 'wis', sk: 'Выживание', pr: 'vyzhiv', dc: 11, txt: () => 'лапник уложен с умом: тот, кто ставил, ночевал в лесу не раз.'}],
  o_fire: [{st: 'wis', sk: 'Выживание', pr: 'vyzhiv', dc: 11, txt: () => 'ели мясо, пили брагу — сидели долго и не боялись.'}, {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 12, txt: () => 'на рогатине — зарубки: считали дни. Их шесть.'}],
  sign: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 12, txt: () => 'и ещё: прошли тут сегодня утром, роса сбита.'}, {st: 'wis', pr: 'poisk_puti', need: 1, dc: 10, txt: () => 'они знают лес — идут низом, где не видно с холмов.'}],
  e_camp: [{st: 'int', sk: 'Знание языков', pr: 'yazyki', dc: 11, txt: () => 'разбирает речь: спорят о добыче, не о вас.'}, {st: 'cha', pr: 'taktika', need: 1, dc: 10, txt: () => 'голоса в одном месте, у огня. Дозорный, если есть, — молчит.'}],
  e_beast: [{st: 'wis', pr: 'yaz_zver', need: 1, dc: 9, txt: () => 'зверь не голоден и не зол — не лезть к нему, и он не полезет.'}, {st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 11, txt: () => 'идёт по ветру к вам — скоро учует.'}],
  /* село и город */
  t_kuznya: [{st: 'int', pr: 'kuzn', need: 1, dc: 9, txt: () => 'по звону: куют подковы, работа наспех — у кузнеца заказ большой.'}, {st: 'cha', sk: 'Торговля', pr: 'torgovlya', dc: 12, txt: () => 'железо привозное, дорогое — цены будут кусаться.'}],
  t_korchma: [{st: 'wis', pr: 'povar', need: 1, dc: 9, txt: () => 'пахнет щами и свежим хлебом — кормят тут честно.'}, {st: 'cha', sk: 'Дипломатия', pr: 'diplomat', dc: 12, txt: () => 'у крыльца двое приезжих — в корчме сегодня будут новости.'}],
  t_hram: [{st: 'wis', sk: 'Вера', pr: 'religiya', dc: 11, txt: () => 'на двери свежие знаки Ока — здесь служат строго.'}, {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 12, txt: () => 'камни у основания — старше стен: храм поставили на месте капища.'}],
  t_kupec: [{st: 'cha', sk: 'Торговля', pr: 'torgovlya', dc: 11, txt: () => 'товар на прилавке залежался — купец уступит, если поторговаться.'}, {st: 'wis', pr: 'tkach', need: 1, dc: 9, txt: () => 'сукно на прилавке — заморское, но крашено плохо: полиняет.'}],
  t_starosta: [{st: 'cha', sk: 'Дипломатия', pr: 'diplomat', dc: 11, txt: () => 'у старосты дверь нараспашку — ждёт кого-то; с просьбой сейчас самое время.'}],
  t_banya: [{st: 'wis', pr: 'travy', need: 1, dc: 9, txt: () => 'веники берёзовые с мятой — парят тут с толком.'}],
  t_melnitsa: [{st: 'wis', pr: 'zemled', need: 1, dc: 9, txt: () => 'мука серая — зерно прошлогоднее. Урожай нынче худой.'}],
  t_masterskaya: [{st: 'dex', pr: 'rezba', need: 1, dc: 9, txt: () => 'резьба на ставнях тонкая — мастер толковый.'}],
  t_well: [{st: 'wis', sk: 'Знахарство', pr: 'travy', dc: 11, txt: () => 'вода чистая, студёная — колодец недавно чистили.'}, {st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 12, txt: () => 'у сруба — свежие следы: сюда ходят и ночью.'}],
  t_talk: [{st: 'cha', sk: 'Дипломатия', pr: 'diplomat', dc: 11, txt: (h, x) => x.bad ? 'по голосам — не со зла судачат, а от скуки; молва ещё выправится.' : 'говорят по-свойски — здесь чужих принимают.'}, {st: 'int', pr: 'yazyki', need: 1, dc: 9, txt: () => 'говор не здешний у одного — пришлый, с севера.'}]};
C.FO_INS = INS;
const insOf = function (S, g, spot, tag, ctx) { const L = INS[tag] || []; if (!L.length) return []; const lv = lvlOf(g), out = [];
  L.forEach((q, i) => { if (q.if && !q.if(ctx)) return; const dc = q.dc + Math.floor(lv / 3);
    const bonus = h => (q.pr ? 2 * prT(h, q.pr) : 0) + (q.need && !(q.pr && prT(h, q.pr) >= q.need) ? -99 : 0);
    const rl = C.foRoll(S, g, `ins|${spot.c},${spot.r}|${tag}|${i}`, dc, q.st, q.sk || null, bonus); if (!rl.ok) return;
    const who = party(S, g).find(h => h.name === rl.who) || {sex: rl.sex};
    const lab = q.need || (q.pr && prT(who, q.pr)) ? ((C.PROF && C.PROF[q.pr] && C.PROF[q.pr].name) || q.sk) : q.sk;
    out.push({t: `${rl.who} (${lab}): ${q.txt(who, ctx || {})}`, m: rl.tot - dc}); });
  return out.sort((a, b) => b.m - a.m).slice(0, 3).map(x => x.t); };
C.foInsights = insOf;

/* ---------- округа: приметы и вещи с листа 124 ---------- */
const PROPS = {forest: ['anthill', 'windfall', 'beetree', 'idol', 'labaz', 'feathers', 'bones', 'woodpile'], marsh: ['windfall', 'feathers', 'bones', 'dam'], meadow: ['idol', 'well', 'cairn0', 'anthill'],
  field: ['well', 'woodpile', 'cairn0'], hills: ['cairn0', 'bones', 'idol'], steppe: ['bones', 'cairn0'], sand: ['dam', 'feathers']};
const ACTP = {beetree: 1, idol: 1, labaz: 1, well: 1};
C.foScenery = function (S, g, terr) { const Wk = S.walk; if (!Wk || Wk.foScn) return; Wk.foScn = 1; let q = hsh('fo|' + (g.pos ? g.pos.c + ',' + g.pos.r : '') + '|' + g.day); const rnd = () => { q = Math.imul(q ^ (q >>> 15), 2246822507) >>> 0; return (q % 100000) / 100000; };
  const wet = Object.values(S.field.cells).some(y => y.t === 'water' || y.t === 'ford' || y.river); let L = (PROPS[terr] || PROPS.meadow).slice(); if (wet && !L.includes('dam')) L.push('dam'); if (!wet) L = L.filter(k => k !== 'dam');
  const cells = Object.values(S.field.cells).filter(x => x.hb == null && okCell(S, x) && !x.wf && dH(S, x) >= 5); const n = 1 + Math.floor(rnd() * 2) + (terr === 'forest' ? 1 : 0); S.wildSpots = S.wildSpots || [];
  for (let i = 0; i < n && cells.length && L.length; i++) { const f0 = L.splice(Math.floor(rnd() * L.length), 1)[0], f = f0 === 'cairn0' ? 'cairn' : f0;
    const ok = cells.filter(x => (f !== 'dam' || Object.values(S.field.cells).some(y => (y.t === 'water' || y.t === 'ford') && B.dist(y, x) <= 1)) && (f !== 'beetree' || B.neigh(x.c, x.r).some(p => (B.cell(S, p.c, p.r) || {}).t === 'tree')));
    const x = ok[Math.floor(rnd() * ok.length)]; if (!x) continue; cells.splice(cells.indexOf(x), 1); x.wf = {k: 'fsp', id: 'fsp' + i, f, img: IMG_OF(f), lb: (LK[f] || {t: f}).t.toLowerCase()}; S.wildSpots.push({c: x.c, r: x.r}); } };
/* дело: цепочка примет от отряда к цели и облик цели */
C.foTrail = function (S, g, j) { const Wk = S.walk; if (!Wk || !j || !Wk.jfT || Wk.foTrail) return; const L = TRAIL[j.kind]; if (!L) return; Wk.foTrail = {kind: j.kind, n: L.length};
  let q = hsh('trail|' + j.id + '|' + g.day); const rnd = () => { q = Math.imul(q ^ (q >>> 15), 2246822507) >>> 0; return (q % 100000) / 100000; };
  const hs = heroes(S); if (!hs.length) return; const H = {c: hs.reduce((a, h) => a + h.c, 0) / hs.length, r: hs.reduce((a, h) => a + h.r, 0) / hs.length}, T = Wk.jfT; S.wildSpots = S.wildSpots || [];
  const thr = (Q && Q.THREAT && Q.THREAT[j.thr]) || {}, bear = /медвед/i.test(thr.n || ''), winter = C.seasonOf && C.seasonOf(g) === 'winter';
  const used = new Set(); const free = x => okCell(S, x) && !x.wf && x.hb == null && !used.has(key(x.c, x.r)) && B.neigh(x.c, x.r).filter(p => { const y = B.cell(S, p.c, p.r); return y && B.passable(S, y.c, y.r); }).length >= 3;
  L.forEach((f0, i) => { let f = f0; if (bear && /^tr_/.test(f)) f = 'tr_bear'; if (winter && f === 'tr_grass' && j.kind === 'hunt' && !bear) f = 'tr_wolf';
    const fr = (i + 1) / (L.length + 1), cx = H.c + (T.c - H.c) * fr, cy = H.r + (T.r - H.r) * fr, jit = (rnd() - 0.5) * 4;
    const x = Object.values(S.field.cells).filter(free).sort((a, b) => Math.hypot(a.c - cx - jit, a.r - cy) - Math.hypot(b.c - cx - jit, b.r - cy))[0]; if (!x) return; used.add(key(x.c, x.r));
    x.wf = {k: 'jfs', id: 'jfs' + i, i, f, img: IMG_OF(f), lb: (SIGN[f] || {t: f}).t.toLowerCase(), seen: i === 0 ? 1 : 0, read: 0}; S.wildSpots.push({c: x.c, r: x.r}); });
  /* место дела на поле — по месту из слов дела и по делу (Ник 8.12: «куда я его проводил? … просто кусок у реки»; «касательно всех
     квестов продумай, что должно быть на карте, куда идём»): облик места (хутор, смолокурня, пасека, засека, межевой камень…)
     + что там по делу (стан, логово, обряд, схрон); провожаемого ведём не «к месту», а домой — к околице ближнего села, там ждёт родня */
  const pl = (j.v && j.v.place) || {}, home = j.kind === 'escort' ? C.foHomeOf(g, j) : null; Wk.foPlace = home ? {n: 'околица: ' + home.name, home: home.name, at: home.at} : {n: pl.n || ''};
  const D0 = C.foSetPiece(j.kind, home ? '__home' : pl.n); if (D0.length) { const t0 = B.cell(S, T.c, T.r); const ring = Object.values(S.field.cells).filter(y => B.dist(y, T) >= 1 && B.dist(y, T) <= 3 && free(y)).sort((a, b) => B.dist(a, T) - B.dist(b, T) || rnd() - 0.5);
    D0.forEach((f, i) => { const y = i === 0 && t0 && !t0.wf && !B.unitAt(S, t0.c, t0.r) && okCell(S, t0) ? t0 : ring.shift(); if (!y) return; used.add(key(y.c, y.r)); y.wf = {k: 'fsp', id: 'deco' + i, f, img: IMG_OF(f), lb: i === 0 ? Wk.foPlace.n || (LK[f] || {t: f}).t.toLowerCase() : '', deco: 1, place: i === 0 ? Wk.foPlace.n : null}; S.wildSpots.push({c: y.c, r: y.r}); }); }
  /* дома ждёт родня — встречает у околицы */
  if (home) { try { const v = j.v || {}, vic = v.vic || {n: 'путник', sex: 'm', g: 'путника'}, rs = hsh(j.id) % 3, rel = [{n: 'Мать ' + (vic.g || vic.n), sex: 'f'}, {n: (vic.sex === 'f' ? 'Муж ' : 'Жена ') + (vic.g || vic.n), sex: vic.sex === 'f' ? 'm' : 'f'}, {n: (vic.sex === 'f' ? 'Брат ' : 'Сестра ') + (vic.g || vic.n), sex: vic.sex === 'f' ? 'm' : 'f'}][rs];
      const y = Object.values(S.field.cells).filter(c => free(c) && B.dist(c, T) >= 1 && B.dist(c, T) <= 2)[0]; const m = C.MON[rel.sex === 'f' ? 'civ_baba' : 'civ_muzhik'];
      if (y && m) { const u = B.fromMonster(m, 'civ', {}); u.c = y.c; u.r = y.r; u.ai = true; u.morale = false; u.init = R.d(20); u.name = rel.n; u.civ = {k: rel.sex === 'f' ? 'baba' : 'muzhik', sex: rel.sex, hold: 1, wild: 1, jf: 'kin_home'}; S.units.push(u); Wk.foKin = {id: u.id, n: rel.n, sex: rel.sex}; } } catch (e) {} }
  /* куда идти — как в словах дела: со слов заказчика (Ник 8.12: «не вижу подсказок, какие были бы, если бы квест был текстовым») */
  try { const pl = home ? `${(j.v.vic || {}).a || 'путника'} ждут в ${home.p || home.name}: околица` : j.v && j.v.place ? j.v.place.n : 'место', who = (j.v && j.v.giver && j.v.giver.g) || 'заказчика', at0 = {c: Math.round(H.c), r: Math.round(H.r)};
    lg(S, `По словам ${who}, ${pl} — ${C.foWhereText(S, at0, T, true)}.`, 'round'); } catch (e) {} };
const bs0 = C.battleStart;
C.battleStart = function (g, spec) { const S = bs0.apply(this, arguments);
  try { if (S && S.walk && spec && (spec.wild || spec.jf) && !S.walk.dg && !S.walk._foDone) { S.walk._foDone = 1; const cell = (() => { try { const w = W.world(g); return g.pos ? w.cells[W.key(g.pos.c, g.pos.r)] : null; } catch (e) { return null; } })() || {};
      const j = spec.jf && Q ? Q.byId(g, spec.jf) : null; B.BF.ownRng(g, Object.assign({}, spec, {seedX: 'fo'}), () => { if (j) C.foTrail(S, g, j); C.foScenery(S, g, cell.t || 'meadow'); }); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return S; };

/* ---------- видимость примет дела: первая — сразу, дальше — заметили (скрытый бросок) или наткнулись ---------- */
const signSeen = (S, g, x) => { const wf = x.wf; if (wf.seen) return true; const d = dH(S, x); if (d <= 2) { wf.seen = 1; return true; } if (d > K.SIGN_SEE) return false;
  const sg = SIGN[wf.f] || {}; const rl = C.foRoll(S, g, `sign|${x.c},${x.r}`, K.SIGN_DC + Math.floor(lvlOf(g) / 3), 'wis', sg.sk === 'Выживание' ? 'Выживание' : 'Поиск', h => 2 * prT(h, sg.pr || 'ohotnik'));
  if (!rl.ok) return false; wf.seen = 1; wf.who = rl.who; wf.sex = rl.sex; lg(S, `${rl.who} ${fem(rl.sex, 'замечает', 'замечает')}: ${String((sg.far || [''])[0]).replace(/^./, c => c.toLowerCase())}`, 'buff', 'скрытая проверка: заметил' + fem(rl.sex, '', 'а')); return true; };

/* ---------- метки: лес и поле ---------- */
/* цель дела на поле: что это и что тут делать (Ник 8.12: «я стою на точке — а что делать дальше?») */
const jobOf = (S, g) => { try { return S.walk && S.walk.jf && Q ? Q.byId(g || G_(), S.walk.jf) : null; } catch (e) { return null; } };
const JFL = {
  dest: (S, g) => { const j = jobOf(S, g), v = (j && j.v) || {}, n = v.vic ? v.vic.n : 'путник', a = v.vic ? v.vic.a : 'путника', pl = (S.walk.foPlace && S.walk.foPlace.home) ? 'околица, а за ней — ' + S.walk.foPlace.home : v.place ? v.place.n : 'конец пути';
    const e = S.units.find(u => u.civ && u.civ.jf === 'esc' && B.active(u)), far = e && B.dist(e, S.walk.jfT || e) > 2;
    return {t: S.walk.foPlace && S.walk.foPlace.home ? 'Околица: ' + S.walk.foPlace.home : 'Конец пути', far: [`Там — ${pl}: туда и надо довести ${a}.`], near: [far ? `Пришли — а ${n} отстал. Дождитесь: ему надо встать здесь же, рядом с вами.` : `${n} здесь — дошли. Дело сделано: «Закончить» — и за платой.`]}; },
  take: (S, g) => { const j = jobOf(S, g), it = j && j.v && j.v.item ? j.v.item.a : 'вещь'; return {t: 'Тайник', far: ['Там спрятано то, за чем пришли.'], near: [`Тайник: под камнем — ${it}. Забрать — пока не видят.`]}; },
  herb: () => ({t: 'Разрыв-трава', far: ['Там, в тени, — разрыв-трава.'], near: ['Цветок тусклый, листья с прожилками. Сорвать так, чтоб сила не ушла, — дело знахаря.']}),
  src: () => ({t: 'Источник хвори', far: ['Оттуда идёт хворь.'], near: ['Здесь гниль и дурная вода. Вычистить или отчитать — и мор отступит.']})};
/* стороны света и расстояние — словами */
const PX = p => ({x: p.c + (p.r & 1) * 0.5, y: p.r * 0.866});
const DIR8 = ['на восток', 'на северо-восток', 'на север', 'на северо-запад', 'на запад', 'на юго-запад', 'на юг', 'на юго-восток'];
const DIR4 = ['на восток', 'на север', 'на запад', 'на юг'];
const dirW = (a, b, rough) => { const A = PX(a), Bp = PX(b), ang = Math.atan2(-(Bp.y - A.y), Bp.x - A.x), t = (ang + 2 * Math.PI) % (2 * Math.PI); return rough ? DIR4[Math.round(t / (Math.PI / 2)) % 4] : DIR8[Math.round(t / (Math.PI / 4)) % 8]; };
const farW = d => (d <= 5 ? 'совсем рядом' : d <= 12 ? 'неподалёку' : d <= 22 ? 'подальше' : 'далеко');
const WET = x => x && (x.t === 'water' || x.river);
const crossWater = (S, a, b) => { const n = B.dist(a, b); if (n < 2) return null; let wet = 0; for (let i = 1; i < n; i++) { const k = i / n, c = Math.round(a.c + (b.c - a.c) * k), r = Math.round(a.r + (b.r - a.r) * k), x = B.cell(S, c, r); if (WET(x)) wet++; } if (!wet) return null;
  const ford = Object.values(S.field.cells).filter(x => x.t === 'ford' || x.t === 'shallow' || x.t === 'bridge').sort((p, q) => B.dist(p, a) + B.dist(p, b) - B.dist(q, a) - B.dist(q, b))[0]; return {ford}; };
C.foWhereText = function (S, from, to, rough) { const w = crossWater(S, from, to); let t = `${dirW(from, to, rough)}, ${farW(B.dist(from, to))}`;
  if (w) t += w.ford ? `, за водой — брод ${dirW(from, w.ford, true)}, ${farW(B.dist(from, w.ford))}` : ', за водой — переходить вплавь или искать брод'; return t; };
const nextGoal = S => { const L = (S.wildSpots || []).map(q => B.cell(S, q.c, q.r)).filter(y => y && y.wf && y.wf.k === 'jfs' && !y.wf.read).sort((a, b) => a.wf.i - b.wf.i);
  return L[0] ? {x: L[0], sign: 1} : S.walk.jfT ? {x: B.cell(S, S.walk.jfT.c, S.walk.jfT.r) || S.walk.jfT, sign: 0} : null; };
const TAGW = {herb: 'o_herb', shroom: 'o_shroom', track: 'o_track', brush: null};
const wildSpots = function (S, g) { const out = []; (S.wildSpots || []).forEach(q => { const x = B.cell(S, q.c, q.r); if (!x || !x.wf || x.wf.done && x.wf.k !== 'jfs') return; const wf = x.wf, d = dH(S, x);
    if (d > K.EYE) return; let L, tag, f = wf.f;
    if (wf.k === 'herb') { if (wf.seen !== 1) return; L = LK.herb; tag = 'o_herb'; }
    else if (wf.k === 'shroom' || wf.k === 'brush' || wf.k === 'track') { L = LK[wf.k]; tag = TAGW[wf.k]; }
    else if (wf.k === 'find' && !wf.jf && LK[f]) { L = LK[f]; tag = 'o_' + f; }
    else if (wf.k === 'find' && wf.jf && JFL[wf.jf]) { L = JFL[wf.jf](S, g); tag = null; }
    else if (wf.k === 'fsp') { L = LK[f]; tag = 'o_' + f; if (wf.place && L) { const P0 = cap(wf.place); L = {t: P0, far: [`Там — ${wf.place}.`], near: L.near}; } }
    else if (wf.k === 'jfs') { if (!signSeen(S, g, x)) return; L = SIGN[f]; tag = 'sign'; }
    else return; if (!L) return;
    out.push({open: 1, k: d <= K.NEAR ? 'hand' : 'eye', c: x.c, r: x.r, t: L.t, L, tag, f, p: key(x.c, x.r), sign: wf.k === 'jfs' ? wf.i : null, who: wf.who || null, sex: wf.sex}); });
  /* ухо: стан за деревьями, крупный зверь в чаще */
  const hs = heroes(S); if (hs.length) {
    const camp = S.units.filter(u => u.civ && u.civ.k === 'jfoe' && u.civ.grp === 'camp' && B.active(u) && u.c != null && u.side !== 'foe');
    if (camp.length) { const cx = Math.round(camp.reduce((a, u) => a + u.c, 0) / camp.length), cy = Math.round(camp.reduce((a, u) => a + u.r, 0) / camp.length), x = B.cell(S, cx, cy) || camp[0], d = dH(S, x);
      if (d >= 4 && d <= K.EAR) { const beast = camp.some(u => u.civ.beast || (u.mon && /zver|beast/.test(u.mon.type || ''))) || !camp.some(u => /разбой|тать|лихо|люд|воин/i.test(u.name || '')); const rl = C.foRoll(S, g, `ear|camp|${Math.min(12, d)}`, 7 + d, 'wis', 'Внимательность');
        if (rl.ok) out.push({open: 1, k: 'ear', c: x.c, r: x.r, t: 'Слышно впереди', ear: beast ? 'den' : 'camp', n: camp.length, who: rl.who, sex: rl.sex, tag: beast ? 'e_beast' : 'e_camp'}); } }
    S.units.filter(u => u.civ && u.civ.k === 'beast' && u.civ.wild && B.active(u) && u.c != null && (C.WILD_GAME && (C.WILD_GAME[u.civ.game] || {}).charge || u.civ.game === 'boar' || u.civ.game === 'wolf')).forEach(u => { const d = dH(S, u); if (d < 4 || d > 10) return;
      const rl = C.foRoll(S, g, `ear|b|${u.id}|${Math.min(10, d)}`, 6 + d, 'wis', 'Внимательность'); if (rl.ok) { const y = freeNb(S, u); out.push({open: 1, k: 'ear', c: y.c, r: y.r, t: 'Треск в чаще', ear: 'big', game: u.civ.game, who: rl.who, sex: rl.sex, tag: 'e_beast'}); } }); }
  return out; };

/* ---------- метки: село и город ---------- */
const TOWN = {
  kuznya: {t: 'Кузня', day: ['Из кузни — звон молота, искры летят в дверь.', 'Кузнец гремит у горна; пахнет углём и окалиной.'], night: ['Кузня тёмная, горн присыпан — только угли рдеют в щели.'], near: ['Жар бьёт в лицо. У двери — подковы связками, сломанный серп ждёт починки.']},
  korchma: {t: 'Корчма', day: ['Корчма: на крыльце сидят, из двери тянет щами.', 'У корчмы — привязаны кони, слышен смех.'], night: ['В корчме ещё горит свет, гудят голоса.'], near: ['За дверью — стук кружек, кто-то тянет песню. Корчмарь кричит на мальчишку.']},
  hram: {t: 'Храм Ока', day: ['Храм — белёный, над дверью звезда о восьми лучах.'], night: ['Храм тёмен, у двери — лампада.'], near: ['Тихо, пахнет воском. На пороге — следы многих ног: ходят часто.']},
  kupec: {t: 'Лавка', day: ['Лавка: на прилавке — сукно, горшки, связки лука. Купец зазывает.'], night: ['Лавка закрыта, ставни на засове.'], near: ['Товар разложен напоказ; купец косится — на кошель больше, чем на лицо.']},
  starosta: {t: 'Двор старосты', day: ['Двор старосты — самый крепкий в селе, ворота резные.'], night: ['У старосты темно, только пёс бренчит цепью.'], near: ['На крыльце — лавка для просителей. Сейчас пусто.']},
  boyar: {t: 'Хоромы', day: ['Хоромы — с гульбищем, у ворот гридни.'], night: ['В хоромах свет в верхних окнах, у ворот — факел.'], near: ['Гридни у ворот смотрят мимо вас — пока не подойдёте.']},
  banya: {t: 'Баня', day: ['Баня у воды; из оконца — пар.'], night: ['Баня остыла.'], near: ['Пахнет вениками и дымом. Банщик носит воду.']},
  melnitsa: {t: 'Мельница', day: ['Мельница машет крыльями, скрипит.'], night: ['Мельница стоит, крылья неподвижны.'], near: ['Мучная пыль везде; мельник в белом, как привидение.']},
  masterskaya: {t: 'Мастерская', day: ['Мастерская: стружка у порога, стук долота.'], night: ['Мастерская заперта.'], near: ['Внутри — колодки, недоделанная прялка, запах клея.']}};
const TAGT = {kuznya: 't_kuznya', korchma: 't_korchma', korchma_big: 't_korchma', hram: 't_hram', kupec: 't_kupec', starosta: 't_starosta', boyar: 't_starosta', terem: 't_starosta', banya: 't_banya', melnitsa: 't_melnitsa', masterskaya: 't_masterskaya'};
const TALK = {good: ['Две бабы у плетня: у кого корова отелилась, кто к кому сватается.', 'Мужики спорят, когда сеять: старики говорят — по черёмухе.', 'Судачат о ярмарке: соль подорожала, а холсты подешевели.'],
  bad: ['Шепчутся и косятся в вашу сторону: «…это тот, про кого говорили…»', 'Два мужика у плетня: «…таких гнать бы со двора…» — и замолкают, увидев вас.'],
  oko: ['Говорят вполголоса о служителях Ока: кого-то увели вчера, и не вернули.'], night: ['Кто-то шепчется за углом — слов не разобрать.']};
const townSpots = function (S, g) { const out = [], Wk = S.walk, hs = heroes(S); if (!hs.length || !S.field) return out; const night = !!Wk.night;
  const nh = (S.field.houses || []).filter(h => TOWN[h.k === 'korchma_big' ? 'korchma' : h.k === 'terem' ? 'boyar' : h.k] && (h.doors || []).some(d => !d.inner)).map(h => { const d = h.doors.find(z => !z.inner); return {h, d, dist: dH(S, d)}; })
    .filter(o => o.dist <= K.EYE && (!night || o.h.lit || /korchma/.test(o.h.k))).sort((a, b) => a.dist - b.dist).slice(0, K.TOWN_N);
  nh.forEach(({h, d, dist}) => { const T0 = TOWN[h.k === 'korchma_big' ? 'korchma' : h.k === 'terem' ? 'boyar' : h.k]; out.push({open: 1, town: 1, k: dist <= 2 ? 'hand' : 'eye', c: d.c, r: d.r, t: T0.t, T: T0, house: h.id, tag: TAGT[h.k], night}); });
  (C.fieldIdx ? C.fieldIdx(S).well : Object.values(S.field.cells).filter(x => x.t === 'well')).forEach(x => { const dist = dH(S, x); if (dist > K.EYE || out.length > K.TOWN_N + 2) return;
    out.push({open: 1, town: 1, k: dist <= 1 ? 'hand' : 'eye', c: x.c, r: x.r, t: 'Колодец', T: {day: ['Колодец с журавлём; у сруба — бабы с вёдрами.'], night: ['Колодец, журавль чернеет на небе.'], near: ['Вода студёная, ведро на цепи. У колодца узнают все новости первыми.']}, well: 1, tag: 't_well', night}); });
  /* ухо: двое беседуют поодаль */
  const pairs = [], PPL = ['muzhik', 'baba', 'starik', 'trader', 'worker'], pp = u => u.side === 'civ' && u.civ && PPL.includes(u.civ.k) && B.active(u) && u.c != null && !u.civ.sleep && !u.gone;
  const L = S.units.filter(pp), took = new Set(); L.forEach(u => { if (took.has(u.id)) return; const P = u.civ.dpost || u.civ.plan, m0 = P && P.n === 'chat' && P.mate != null && B.U ? B.U(S, P.mate) : null;
    const m = m0 && pp(m0) && B.dist(u, m0) <= 1 ? m0 : L.find(v => v !== u && !took.has(v.id) && B.dist(u, v) <= 1); if (m) { took.add(u.id); took.add(m.id); pairs.push(u.id < m.id ? [u, m] : [m, u]); } });
  pairs.forEach(([a, b]) => { const d = dH(S, a); if (d < 3 || d > K.EAR - 2) return; const rl = C.foRoll(S, g, `talk|${a.id}|${Math.min(10, d)}`, 6 + d + (night ? 3 : 0), 'wis', 'Внимательность');
    if (rl.ok) { const y = freeNb(S, a); out.push({open: 1, town: 1, k: 'ear', c: y.c, r: y.r, t: 'Разговор', ear: 'talk', a: a.id, b: b.id, who: rl.who, sex: rl.sex, tag: 't_talk', night}); } });
  return out; };

/* ---------- общий вход: в подземелье — как было, на прогулке — эти метки ---------- */
const fs0 = C.fnSpots;
C.fnSpots = function (S, g) { if (!S || !S.walk || S.walk.fight || !S.field) return []; if (S.walk.dg) return fs0.apply(this, arguments);
  try { return S.walk.wild || S.walk.jf ? wildSpots(S, g) : townSpots(S, g); } catch (e) { if (C.BF_DEBUG) console.error(e); return []; } };
const say0 = C.fnSay;
C.fnSay = function (S, g, u, spot) { if (!spot || !spot.open) return say0.apply(this, arguments); g = g || G_();
  const acts0 = () => { try { return C.walkActs ? C.walkActs(S, u) : []; } catch (e) { return []; } };
  const near = u && u.c != null && B.dist(u, spot) <= (spot.town ? 2 : K.NEAR);
  let text = '', title = spot.t, acts = [], ctx = {};
  if (spot.k === 'ear') {
    if (spot.ear === 'talk') { const bad = C.repOf ? C.repOf(g) <= -2 : false; ctx.bad = bad; const why = bad && C.qpRepWhy ? C.qpRepWhy(g) : [];
      text = spot.night ? pk(TALK.night, spot.a) : bad ? pk(TALK.bad, spot.a) + (why.length ? ` Слышно: «…${why[why.length - 1]}…»` : '') : (g && g.okoZeal && hsh(spot.a) % 3 === 0 ? pk(TALK.oko, spot.a) : pk(TALK.good, spot.a));
      text += ` (Прислушал${fem(spot.sex, 'ся', 'ась')} ${spot.who}.)`; }
    else if (spot.ear === 'camp') text = `Голоса за деревьями, стук котелка, смех. ${spot.n <= 2 ? 'Двое, не больше.' : spot.n <= 4 ? 'Человек пять.' : 'Много — целый стан.'} (Прислушал${fem(spot.sex, 'ся', 'ась')} ${spot.who}.)`;
    else if (spot.ear === 'den') text = `Из чащи — ворчание и хруст костей. Логово рядом. (Прислушал${fem(spot.sex, 'ся', 'ась')} ${spot.who}.)`;
    else text = `${{bear: 'Тяжёлый треск, сопение — по чаще идёт кто-то большой.', aurochs: 'Земля вздрагивает: тяжёлые копыта, фырканье.', bison: 'Хруст сучьев, низкое мычание — кто-то огромный пасётся.', boar_sow: 'Хрюканье и визг поросят — кабаниха с выводком, к ней лучше не соваться.', wolf: 'Подвывание, перекличка — волки.', boar: 'Чавканье и хрюканье — кабан роет.'}[spot.game] || 'Треск в чаще.'} (Прислушал${fem(spot.sex, 'ся', 'ась')} ${spot.who}.)`;
    const ins = insOf(S, g, spot, spot.tag, ctx); return {title, text, ins, acts: [], go: B.dist(u, spot) <= 3 ? null : {c: spot.c, r: spot.r}}; }
  if (spot.town) { const T0 = spot.T; text = pk(near ? T0.near : spot.night ? T0.night : T0.day, `${spot.c},${spot.r}|${g && g.day}|${near ? 'n' : 'f'}`);
    if (near) acts = acts0().filter(a => (a.v === 'enter' && a.p === spot.house) || (a.v === 'menu' && a.grp === 'Здесь')).slice(0, 5).map(a => ({label: a.label, p: a.p, v: a.v, dis: a.dis}));
    const ins = insOf(S, g, spot, spot.tag, ctx); return {title, text, ins, acts, go: near ? null : {c: spot.c, r: spot.r}}; }
  const L = spot.L || {}; text = pk(near ? L.near : L.far, `${spot.c},${spot.r}|${near ? 'n' : 'f'}`);
  if (spot.sign != null) { const x = B.cell(S, spot.c, spot.r); if (x && x.wf && x.wf.read) text += ' ' + ((READ[(S.walk.foTrail || {}).kind] || [])[spot.sign] || ''); if (spot.who && !near) text += ` (Заметил${fem(spot.sex, '', 'а')} ${spot.who}.)`; }
  if (near) acts = acts0().filter(a => a.p === spot.p || String(a.p || '').startsWith(spot.p + '|')).map(a => ({label: a.label, p: a.p, v: a.v, dis: a.dis}));
  const ins = near ? insOf(S, g, spot, spot.tag, ctx) : []; return {title, text, ins, acts, go: near ? null : {c: spot.c, r: spot.r}}; };

/* ---------- действия: прочесть приметы, борть, идол, лабаз, колодец ---------- */
C.walkActsX = C.walkActsX || []; C.walkDoX = C.walkDoX || {};
C.walkActsX.push((S, u, out, g) => { const Wk = S.walk; if (!Wk || Wk.fight || Wk.dg || !(Wk.wild || Wk.jf) || u.lying) return; const used = S.acted ? 'Основное действие уже потрачено.' : '';
  const cs = [B.cell(S, u.c, u.r)].concat(B.neigh(u.c, u.r).map(p => B.cell(S, p.c, p.r))).filter(x => x && x.wf);
  if (Wk.jf && Wk.jfT && !Wk.jfDone) out.push({v: 'foWhere', label: 'Куда идти?', title: 'Поиск пути: оглядеться, свериться с солнцем и приметами — где цель или следующая примета.', grp: 'Дело', dis: used});
  cs.filter(x => x.wf.k === 'jfs' && !x.wf.read && x.wf.seen).slice(0, 2).forEach(x => { const tried = (x.wf.tried || {})[u.id]; out.push({v: 'foRead', p: key(x.c, x.r), label: 'Прочесть приметы', title: `${(SIGN[x.wf.f] || {}).sk || 'Выживание'}: куда ведут.`, grp: 'Дело', dis: used || (tried ? 'Уже пробовал' + fem((u.ref || {}).sex, '', 'а') + ' — пусть посмотрит другой.' : '')}); });
  cs.filter(x => x.wf.k === 'fsp' && ACTP[x.wf.f] && !x.wf.done).slice(0, 1).forEach(x => { const f = x.wf.f, p = key(x.c, x.r);
    if (f === 'beetree') out.push({v: 'foHoney', p, label: 'Добыть мёд из борти', title: 'Выживание: дымом выкурить пчёл. Чужая борть — если хозяин узнает, обида.', grp: 'Округа', dis: used});
    if (f === 'idol') out.push({v: 'foTreba', p, label: 'Оставить требу', title: 'Кусок хлеба, горсть ягод — старому богу. Дух бодрее.', grp: 'Округа', dis: used});
    if (f === 'labaz') out.push({v: 'foLabaz', p, label: 'Заглянуть в лабаз', title: 'Припас охотника. Взять — значит украсть.', grp: 'Округа', dis: used});
    if (f === 'well') out.push({v: 'foWell', p, label: 'Заглянуть в колодец', title: 'Поиск: что там на дне.', grp: 'Округа', dis: used}); }); });
const ck = (u, stat, skill, dc, bonus) => { const h = u.ref || u, r = R.d(20), tot = r + statM(h, stat) + skl(h, skill) + (bonus || 0); return {ok: r === 20 || (r !== 1 && tot >= dc), r, tot}; };
const give = (u, id, n) => { if (!u.ref || !R.item(id)) return 0; u.ref.inv = u.ref.inv || []; for (let i = 0; i < (n || 1); i++) u.ref.inv.push(id); return n || 1; };
C.walkDoX.foRead = (S, u, a, t, g) => { g = g || G_(); const x = at(S, a.p); if (!x || !x.wf || x.wf.k !== 'jfs') return 'Тут ничего.'; S.acted = true; const sg = SIGN[x.wf.f] || {}, h = u.ref || {};
  (x.wf.tried = x.wf.tried || {})[u.id] = 1; let dc0 = K.READ_DC + Math.floor(lvlOf(g) / 3); try { if (Q && Q.dc) { const j = Q.byId(g, S.walk.jf); if (j) dc0 = Q.dc(g, j, -1); } } catch (e) {}
  const c = ck(u, sg.sk === 'Вера' ? 'wis' : 'wis', sg.sk || 'Выживание', dc0, 2 * prT(h, sg.pr || 'ohotnik'));
  if (!c.ok) { lg(S, `${nameOf(u)} ${fem(h.sex, 'разглядывает', 'разглядывает')} ${String(sg.t || 'приметы').toLowerCase()} — не разобрать, куда дальше.`, ''); return ''; }
  x.wf.read = 1; const tr = S.walk.foTrail || {}, line = (READ[tr.kind] || [])[x.wf.i] || 'Дальше — туда.'; lg(S, `${nameOf(u)} читает приметы: ${line}`, 'buff');
  const next = (S.wildSpots || []).map(q => B.cell(S, q.c, q.r)).find(y => y && y.wf && y.wf.k === 'jfs' && y.wf.i === x.wf.i + 1);
  const tgt = next || (S.walk.jfT ? B.cell(S, S.walk.jfT.c, S.walk.jfT.r) : null);
  if (tgt) { if (next) next.wf.seen = 1; S.walk.hints = (S.walk.hints || []).filter(H => H.label !== 'примета' && H.label !== 'цель').concat([{c: tgt.c, r: tgt.r, rad: next ? 2 : 3, col: next ? '#e7c983' : '#ffd36a', label: next ? 'примета' : 'цель'}]); }
  return ''; };
C.walkDoX.foWhere = (S, u, a, t, g) => { g = g || G_(); const G0 = nextGoal(S); if (!G0) return 'Идти некуда.'; S.acted = true; const h = u.ref || {};
  const c = ck(u, 'wis', 'Поиск пути', 11 + Math.floor(lvlOf(g) / 3), 2 * Math.max(prT(h, 'poisk_puti'), prT(h, 'mestnost')));
  const x = G0.x, what = G0.sign ? 'следующая примета' : ((jobOf(S, g) || {}).v || {}).place ? jobOf(S, g).v.place.n : 'цель';
  if (c.ok) { lg(S, `${nameOf(u)} сверяется с солнцем и приметами: ${what} — ${C.foWhereText(S, u, x, false)}.`, 'round'); S.walk.hints = (S.walk.hints || []).filter(H => H.label !== 'туда').concat([{c: x.c, r: x.r, rad: 3, col: '#ffd36a', label: 'туда'}]); }
  else { lg(S, `${nameOf(u)} оглядывается: кажется, ${what} — ${dirW(u, x, true)}. Но наверняка не сказать.`, ''); const o = {c: x.c + Math.round((R.rand() - 0.5) * 6), r: x.r + Math.round((R.rand() - 0.5) * 6)}; S.walk.hints = (S.walk.hints || []).filter(H => H.label !== 'туда').concat([{c: o.c, r: o.r, rad: 7, col: '#d8b070', label: 'туда'}]); }
  return ''; };
C.walkDoX.foHoney = (S, u, a, t, g) => { const x = at(S, a.p); if (!x || !x.wf) return ''; S.acted = true; x.wf.done = 1; S.walk.min = (S.walk.min || 0) + 20; const h = u.ref || {};
  const c = ck(u, 'wis', 'Выживание', 13, 2 * prT(h, 'zhivotn') + (h.inv || []).some(id => /fakel|kremen/.test(id)) * 2);
  if (c.ok) { const n = give(u, 'med', 1 + (c.tot >= 18 ? 1 : 0)); lg(S, `${nameOf(u)} выкуривает пчёл дымом и вынимает соты — ${n ? 'мёд в суме' : 'да сот почти пусты'}.`, 'buff'); }
  else { const dd = Math.max(1, Math.min(R.d(4), (u.hp || 2) - 1)); try { B.damage(S, u, dd, 'пчёлы'); } catch (e) { u.hp = Math.max(1, (u.hp || 2) - dd); } lg(S, `Пчёлы поднимаются тучей — ${nameOf(u)} отскакивает, искусан${fem(h.sex, '', 'а')}, без мёда.`, 'bad'); }
  return ''; };
C.walkDoX.foTreba = (S, u, a, t, g) => { g = g || G_(); const x = at(S, a.p); if (!x || !x.wf) return ''; S.acted = true; x.wf.done = 1; const h = u.ref || {};
  lg(S, `${nameOf(u)} кладёт у подножия идола кусок хлеба. Ветер шевелит плющ — будто кивнули.`, 'buff'); try { if (C.spiritAdd && g) C.spiritAdd(g, 1, 'треба старому богу'); } catch (e) {} return ''; };
C.walkDoX.foLabaz = (S, u, a, t, g) => { const x = at(S, a.p); if (!x || !x.wf) return ''; S.acted = true; x.wf.done = 1; const id = ['vyalenoe_myaso', 'myaso_1_funt', 'ryba_svezhaya_1_funt', 'griby_1_funt', 'orehi_1_funt'].find(i => R.item(i));
  if (id && R.rand() < 0.75) { give(u, id, 2); lg(S, `В лабазе — связки припаса. ${nameOf(u)} берёт немного: охотник не досчитается.`, ''); } else lg(S, 'Лабаз пуст — хозяин подъел припас.', ''); return ''; };
C.walkDoX.foWell = (S, u, a, t, g) => { g = g || G_(); const x = at(S, a.p); if (!x || !x.wf) return ''; S.acted = true; x.wf.done = 1; const c = ck(u, 'wis', 'Поиск', 13);
  if (c.ok) { const m = 5 + Math.floor(R.rand() * 25); if (g) g.purse = (g.purse || 0) + m; lg(S, `${nameOf(u)} достаёт со дна, зацепив крюком, позеленевший кошель: ${R.priceText ? R.priceText(m) : m}.`, 'buff'); }
  else lg(S, 'Внизу — чёрная вода и холод. Больше ничего.', ''); return ''; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
/* провожаемый и спасённый идут за героем на каждом такте свободной ходьбы, а не раз в круг (Ник 8.12: «так он тупо не идёт»):
   шаг за шагом по пути к ведущему; пока отстаёт — мир тикает дальше, даже если отряд стоит */
(function (G) { const B = G.B, C = G.C; if (!B || !C || !C.fwBeat || !C.fwPath) return;
  const fol = S => (S.units || []).filter(u => u.civ && u.civ.jfFollow && B.active(u) && u.c != null && !u.jfTied);
  const lead = (S, u) => S.units.find(x => x.id === u.civ.jfFollow && B.active(x) && x.c != null) || S.units.find(x => x.side === 'party' && x.ref && B.active(x) && x.c != null);
  const atDest = (S, u) => u.civ.jf === 'esc' && S.walk && S.walk.jfT && B.dist(u, S.walk.jfT) <= 1;
  const b0 = C.fwBeat; C.fwBeat = function (S) { const out = b0.apply(this, arguments);
    try { if (!S || !S.walk || S.walk.fight || S.over) return out; fol(S).forEach(u => { const h = lead(S, u); if (!h || B.dist(u, h) <= 1 || atDest(S, u)) return;
        u._fm = (u._fm || 0) + 0.8; if (u._fm < 1) return; u._fm -= 1;
        const p = C.fwPath(S, u, {c: h.c, r: h.r}, {near: 1}); if (!p || p.length < 2) return; const nx = p[1]; if (B.unitAt(S, nx.c, nx.r)) return; u.c = nx.c; u.r = nx.r; if (u.civ) u.civ.lag = 0; }); 
      /* дошли — засчитать сразу, не дожидаясь круга */
      const W0 = S.walk, e = S.units.find(x => x.civ && x.civ.jf === 'esc' && B.active(x) && x.c != null), hs = S.units.filter(x => x.side === 'party' && x.ref && B.active(x) && x.c != null);
      if (W0.jf && !W0.jfDone && e && W0.jfT && (B.dist(e, W0.jfT) <= 2 || (hs.some(x => B.dist(x, W0.jfT) <= 1) && B.dist(e, W0.jfT) <= 4))) { W0.jfDone = 'escort'; B.log(S, `${String(e.name || '').split(',')[0]} на месте — цел${e.civ.sex === 'f' ? 'а' : ''} и невредим${e.civ.sex === 'f' ? 'а' : ''}. Дело сделано: «Закончить» — и за платой.`, 'round'); }
    } catch (e) {}
    return out; };
  const bz0 = C.fwBusy; C.fwBusy = function (S) { if (bz0.apply(this, arguments)) return true; try { return !!(S && S.walk && !S.walk.fight && !S.over && fol(S).some(u => { const h = lead(S, u); return h && B.dist(u, h) > 2 && !atDest(S, u); })); } catch (e) { return false; } };
})(typeof window !== 'undefined' ? window : globalThis);

/* dg_tell.js */
/* Колдовство — dg_tell: рассказчик описывает каждую камору подробно (Ник 8.12: «многие подземелья именные с историей своей…
   рассказчик по каждой комнате рассказывал, что видит игрок, детализировано — так и лор глубже узнает»).
   • Вошли на поле каморы в первый раз — в блок рассказчика ложится описание в несколько фраз:
       облик каморы (теснота, свод, свет: с огнём видно дальше, без огня — ощупью);
       что это за место (по зоне каморы и роду подземелья — склеп, ломка, погреб, пещера, руины);
       примета этого подземелья: в заповедном (C.FDG) — мотивы из его же истории (рассказ, вид снаружи, вход, узлы, хозяин):
         в Жерновой ломке — недорубленные жернова и тёплый камень, в Купальской яме — спёкшийся стеклом камень и запах мёда;
         мотивы идут от входа вглубь, в каждой каморе — свой, не повторяясь;
       воздух и звук — по глубине; ближе к хозяину — его предвестье (камень, змей, мертвец, вода, зверь, ведьма…);
       что в каморе есть (вещи с меток рассказчика — сундук, рычаг, подношения, павшие).
   • Камора с узлом заповедного подземелья — ещё и строка «здесь то самое место» по названию узла.
   • Догадка отряда по скрытому броску: грамотный, жрец, рудознатец, следопыт, лекарь — по зоне каморы.
   • Вернулись в описанную — коротко: «снова …». Описание помнится на каморе (r.told).
   Без DOM. Тексты — здесь же. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !C || !B.BF || !C.dgWalkBegin) return;
const DG = g => g && g.dungeon;
const hsh = s => { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const pk = (a, k) => (a && a.length ? a[k % a.length] : '');
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
const gOf = g => g || (C._walkG && C._walkG()) || null;
const lg = (S, t, cls) => { if (t) try { B.log(S, t, cls || ''); } catch (e) {} };

/* ---------- облик: размер и свет ---------- */
const SIZE = r => { const a = (r.w || 3) * (r.h || 3), long = Math.max(r.w || 3, r.h || 3) >= 2.2 * Math.min(r.w || 3, r.h || 3);
  return long ? 'long' : a <= 6 ? 'tight' : a <= 14 ? 'mid' : 'big'; };
const SHAPE = {
  kurgan: {tight: ['Тесная камора, свод давит на плечи, брёвна наката просели.', 'Камора — едва повернуться; земля сыплется из щелей между плахами.', 'Низкая нора под курганом: двоим тут не разойтись.'], mid: ['Камора в рост человека, стены обшиты потемневшими плахами.', 'Невеликая камора под накатом, пол утоптан, как ток.', 'Камора квадратная, ровная — копали её с толком, по мерке.'],
    big: ['Камора просторная, свод держат толстые столбы, почерневшие от времени.', 'Большая палата под курганом — дальний угол тонет в темноте.', 'Просторно: свод высокий, накат на резных подпорах.'], long: ['Длинный ход-камора, по стенам — ряды ниш.', 'Камора вытянута вдоль, как могильная яма для многих.', 'Ход-камора тянется вглубь кургана, стены в бересте.']},
  peshchera: {tight: ['Тесный грот — пролезать боком, камень мокрый.', 'Камень сходится низко, приходится пригибаться.', 'Щель в скале, расширенная кем-то давно, — тут едва развернуться.'], mid: ['Грот в два роста, свод бугристый, в натёках.', 'Пещера невелика, но высока: голос уходит вверх и не возвращается.', 'Грот круглый, как котёл; стены в каменных складках.'],
    big: ['Огромный грот: свет до свода не достаёт, только слышно, как капает с высоты.', 'Пещера раскрывается залом, пол уступами уходит вниз.', 'Подземный зал: сталагмиты стоят, как лес.'], long: ['Пещера тянется извилистой трещиной, стены близко.', 'Длинная расселина, дно — галька, по которой когда-то бежала вода.', 'Ход петляет в толще скалы, то сужаясь, то раздаваясь.']},
  podval: {tight: ['Тесный погреб, свод кирпичный, низкий.', 'Чулан под полом — пыль, паутина, спёртый воздух.', 'Тесная подклеть — головой задеваешь свод.'], mid: ['Подклеть с кирпичным сводом, стены в известковых потёках.', 'Погреб среднего размера, полки вдоль стен.', 'Подвал под избой: столбы, земляной пол, лаз наверх заколочен.'],
    big: ['Просторный подвал на столбах, свод арками.', 'Большая подклеть: арки уходят в темноту одна за другой.', 'Широкий подвал, своды на кирпичных столбах, пол в лужах.'], long: ['Длинный проход под домом, арка за аркой.', 'Подвал вытянут коридором, под ногами — плиты.', 'Длинный погреб, бочки вдоль стен рядами.']},
  ruiny: {tight: ['Тесная камора старой кладки, обрушенный угол засыпан щебнем.', 'Каменный мешок — стены сошлись трещиной.', 'Тесная камора, дверной проём наполовину завален.'], mid: ['Палата старой кладки, свод цел, но в трещинах.', 'Камора под тёсаным сводом; камень подогнан без раствора.', 'Палата с нишами по стенам, пол из плит, местами вздыбленных корнями.'],
    big: ['Большая палата: колонны, половина — лежит обломками.', 'Зал под высоким сводом, эхо от каждого шага.', 'Просторная палата, крыша местами рухнула — сверху сыплется земля.'], long: ['Длинная галерея, по сторонам — проёмы, заваленные камнем.', 'Ход-галерея, своды на столбах, столбы в трещинах.', 'Длинный коридор старой кладки, ниши по обе стороны пусты.']},
  shakhta: {tight: ['Узкий забой, крепь трещит под рукой.', 'Тесная выработка — плечом задеваешь стойки крепи.', 'Лаз-выработка, ползком, порода над самой головой.'], mid: ['Выработка в рост, крепь из лиственницы, кое-где подломлена.', 'Камора в горе, по стенам — следы кайла.', 'Выработка расширена под склад: колья, обрывки мешков.'],
    big: ['Широкая выработка, кровлю держат клети из брёвен.', 'Большой забой: жилу брали отсюда долго.', 'Широкая палата в горе, у стены — брошенные короба с породой.'], long: ['Штольня тянется прямо, рельс из жердей под ногами.', 'Длинный штрек, крепь через каждые два шага.', 'Штольня уходит вдаль, по жёлобу течёт рыжая вода.']}};
const LIGHT = {lit: ['Факел выхватывает стены, тени пляшут по углам.', 'В свете огня видно всё до дальней стены.', 'Огонь трещит, свет ложится рыжими пятнами.'],
  dark: ['Без огня — только ощупью: под пальцами камень и сырость.', 'Темно, хоть глаз коли: идёте, держась за стену, на слух.', 'Тьма; глаза понемногу различают серое — и только.']};

/* ---------- что за место: зона каморы ---------- */
const ZONE = {
  vhod: ['Здесь кончается дневной свет — дальше только ваш огонь.', 'У входа намело сухих листьев и мусора — сюда заходило зверьё.', 'Свет снаружи сюда ещё добирается — серый, неверный.'],
  hod: ['Обычный проход: ни вещей, ни следов жилья, только сквозняк.', 'Переход между каморами, пол стёрт ногами тех, кто ходил тут давно.', 'Пустой проход — эхо шагов бежит впереди вас.'],
  zhiloe: ['Тут жили: лежанка из тряпья, черепки, обгорелая лучина в щели.', 'Жилой угол — ложе из лапника, ведро без дна, рваная рубаха.', 'Здесь ночевали: на стене — сушёные коренья, в углу — гнилая солома.'],
  voda: ['Под ногами вода — по щиколотку, холодная, прозрачная.', 'В углу — родник или лужа: вода чёрная, неподвижная, на поверхности плёнка.', 'Капель звенит в лужицах, вода собирается в чашу в камне.'],
  usyp: ['Здесь клали мёртвых: ниши, кости, обрывки погребальных пелен.', 'Усыпальница: в нишах — костяки, руки сложены на груди, рядом истлевшие поминки.', 'Погребальная камора: истлевшие покровы, черепки поминальной посуды.'],
  tainik: ['Тайник — камора, о которой знали немногие; пыль тут не тронута.', 'Укрытое место: стены ровные, вход был спрятан нарочно.', 'Схрон: вход заложен изнутри, кто-то не хотел, чтобы нашли.'],
  stok: ['Сток: по жёлобу в полу сочится вода, пахнет гнилью.', 'Здесь стекает всё, что сверху: ил, листья, кости мелкого зверья.', 'Жёлоб в полу, решётка над стоком, вонь стоячей воды.'],
  sokr: ['Сокровищница: окованные лари, ниши с замками.', 'Тут хранили добро — стены обиты железом, дверь тяжёлая.', 'Казна: лари в ряд, на каждом — замок покрупнее кулака.'],
  sklad: ['Кладовая: короба, бочки, рассохшиеся мешки.', 'Склад: на полках — горшки с давно истлевшим припасом.', 'Склад: мешки сгнили, зерно проросло бледными нитями.'],
  karaul: ['Караульня: лавка у стены, на стене — крюки для оружия.', 'Место для стражи — отсюда видно оба хода.', 'Сторожевая: у стены — щит без ремня, на полу — кости от еды.'],
  boss: ['Логово хозяина этого места: тут всё по его порядку.', 'Самая глубина: тяжело дышать, будто воздух здесь чужой.', 'Логово: всё здесь пахнет хозяином.'],
  svyat: ['Святилище: камень-жертвенник, на нём бурые пятна, вокруг — знаки.', 'Место обрядов: круг из камней, в середине — зола.', 'Тут молились — не Оку: знаки старые, кругом.'],
  produh: ['Продух: тянет воздухом сверху — где-то есть щель наружу.', 'Узкая камора, через неё дышит всё подземелье: сквозняк гасит слабый огонь.', 'Сквозняк тянет в одну сторону — туда, где воздух.'],
  kukhnya: ['Тут готовили: очаг из камней, закопчённый свод, котёл на цепи.', 'Кухня: черепки, кости от похлёбок, жирная сажа на стенах.', 'Очаг холодный, но котёл ещё жирный — готовили не так давно.'],
  kazarma: ['Казарма: нары вдоль стен, на них — тряпьё и рваные кожухи.', 'Тут спали многие: лежанки в ряд, у каждой — свой узелок.', 'Казарма: лежанки, тряпьё, у каждой — колышек для оружия.'],
  khran: ['Хранилище: всё сложено в порядке, будто хозяин вот-вот вернётся.', 'Ниши, полки, лари — каждая вещь на своём месте.', 'Хранилище: полки, бирки, всё по описи.'],
  kapishche: ['Капище: столбы с вырезанными лицами смотрят в середину.', 'Старое капище под землёй: идолы в копоти, у ног — требы.', 'Подземное капище: копоть на идолах, требы истлели.'],
  zaboy: ['Забой: тут брали жилу, кайла брошены, будто бежали.', 'Здесь рубили камень — порода в бороздах от кайла.', 'Забой брошен в спешке — кайло так и торчит в породе.']};
const AIR = [['Воздух свежий — выход недалеко.', 'Сквозит: где-то рядом дневной свет.'], ['Воздух тяжелеет, пахнет землёй.', 'Тихо; только капает где-то за стеной.'], ['Дышится трудно, пахнет затхлостью и старым тленом.', 'Глухо: тут даже эхо будто вязнет в стенах.']];

/* ---------- мотивы истории: по словам из текста заповедного подземелья ---------- */
const MOT = [
  [/жернов/, ['У стены — недорубленный жернов: разметка углём ещё видна.', 'Под ногами — каменная крошка и обломки жерновов.', 'В нише — резец, вбитый в камень, и так и брошенный.']],
  [/тёпл|тепл|жар|горяч/, ['Камень тут тёплый, как печь к утру.', 'От стены идёт тепло — непонятно откуда.', 'Здесь душно и тепло, будто под полом топят.']],
  [/холод|лёд|ледян|иней|мороз/, ['На стенах — иней, хотя снаружи и не зима.', 'Холодно до дрожи; изо рта идёт пар.', 'По полу ледяная корка — ступать с оглядкой.']],
  [/факел|пламя|огонь|огн/, ['Пламя здесь клонится набок, будто его тянет.', 'Свет тускнеет без причины, потом снова разгорается.', 'На стене — копоть полосами: тут жгли огонь, и много.']],
  [/кост(?!ёр|р)|череп/, ['Кости в углу сложены по порядку, черепами к стене.', 'Под ногами хрустит — мелкие кости, не разобрать чьи.', 'Череп на выступе смотрит прямо на вход.']],
  [/вод[аыуое]|реч[кн]|река|родник/, ['По стене бежит тонкая струйка и уходит в щель.', 'Слышно воду — где-то совсем близко, за камнем.', 'Пол влажный, в выбоинах стоит вода.']],
  [/болот|ряск|топ[ья]/, ['Пахнет болотом: прелью и стоячей водой.', 'На камнях — тина, будто сюда доходила вода из топи.', 'Под ногами чавкает торф.']],
  [/корн|корен/, ['Сквозь свод проросли корни, свисают до пола.', 'Корни оплели стену, раздвинули кладку.', 'Корень толщиной в руку перегородил проход — придётся под ним.']],
  [/сереб/, ['Что-то блеснуло в щели — серебряная чешуйка, оторванная пряжка.', 'На полу — потемневшая серебряная монета, втоптанная в грязь.', 'Стена в одном месте натёрта до блеска, как серебро.']],
  [/мед[ьн]|бронз/, ['Медная бляха, позеленевшая, валяется у стены.', 'На выступе — бронзовая застёжка с птичьей головой.', 'Зелёные потёки на камне — тут лежала медь.']],
  [/звезд|ок[ао](?![а-яё])/, ['На стене процарапана звезда о восьми лучах — и перечёркнута.', 'Знак Ока на камне закопчён, будто его жгли.', 'Кто-то выбил на плите звезду Ока, а потом пытался сбить.']],
  [/импер/, ['Кладка имперская — плиты без раствора, подогнаны волосок к волоску.', 'На плите — стёртые имперские буквы в рамке.', 'Обломок имперской колонны лежит поперёк.']],
  [/воск|свеч/, ['На выступах — оплывший воск, много, наплывами.', 'Огарки свечей в нишах — давние, серые.', 'Пахнет воском, будто свечи гасили недавно.']],
  [/кольц/, ['В стену вбито железное кольцо, ржавое, натёртое.', 'На полу — кольцо от цепи, разогнутое силой.', 'Кольца вдоль стены — к ним что-то привязывали.']],
  [/колод/, ['Посреди каморы — сруб, как у колодца, но воды в нём нет — темнота.', 'Ступени уходят вниз, как в колодец.', 'Из круглой ямы тянет сыростью.']],
  [/заруб|счёт|счет|берест/, ['На столбе — зарубки рядами: кто-то считал дни.', 'Под камнем — берестяной лоскут, письмена выцвели.', 'Зарубки на стене — сначала ровные, потом всё торопливее.']],
  [/соль|солян|солью/, ['По углам — соль, насыпанная полосами, как от нечисти.', 'Стены белые от соли, на губах — солоно.', 'Соль хрустит под ногами — её сыпали нарочно.']],
  [/медвед|велес|лап/, ['На стене — вырезанная медвежья лапа, знак Велеса.', 'Клочья бурой шерсти на камне — медвежьей.', 'Следы когтей на дереве — глубокие, старые.']],
  [/ворон/, ['Чёрное перо на полу — воронье, свежее.', 'Слышно, как где-то наверху каркает — гулко, через щель.', 'Перья у входа сложены кругом.']],
  [/детск|ребён|ребен|дит/, ['В углу — детская игрушка, деревянная лошадка без ноги.', 'Маленький башмачок лежит у стены.', 'На стене — рисунки углём, детской рукой.']],
  [/печат/, ['На двери — сорванная печать, воск раскрошился.', 'Плита с оттиском печати, трещина прямо через знак.', 'Печать на ларе цела — к нему не прикасались.']],
  [/лестн|ступен/, ['Ступени вырублены в камне, стёрты посередине.', 'Лестница уходит вниз, к ещё большей темноте.', 'Ступенька обломана — кто-то упал здесь.']],
  [/решёт|решет/, ['Решётка в проёме поднята наполовину и застряла.', 'Ржавая решётка лежит на полу — её выломали.', 'За решёткой — ниша, в ней что-то белеет.']],
  [/письм|строк|грамот|книжн|имена/, ['Стены исписаны — строки, строки, имена.', 'Резы на плите: чьи-то имена, одно под другим.', 'Обрывок свитка в нише, буквы расплылись от сырости.']],
  [/конск|кон[ья](?![а-яё])|лошад/, ['Конский череп на шесте у прохода.', 'Обломок удил, ржавая подкова.', 'Конская упряжь сгнила на крюке.']],
  [/угл[еяи]|углём|уголь|зол[аыуое](?![а-яё])|золой/, ['Угли на полу — давние, но очаг сложен с толком.', 'Зола кучей, в ней — обгорелые косточки.', 'Стена закопчена углём — по ней что-то писали.']],
  [/снег|зим/, ['С потолка намело снегу — где-то есть дыра наружу.', 'Иней на пороге, как от зимы, что тут не кончается.', 'Холод сквозит, пахнет снегом.']],
  [/паут|паук/, ['Паутина в углах — толстая, как пряжа.', 'Паутина рвётся с хрустом, в ней — сухие шкурки чего-то покрупнее мух.', 'Белые коконы под сводом.']],
  [/кров[ьи]|кровью|бур[ыо]е пятн/, ['Бурые пятна на камне — старые.', 'На полу — тёмный след, будто тащили что-то тяжёлое.', 'Пятна на стене брызгами.']],
  [/мёд|мед(?![а-яё])|пчёл|пчел|борт/, ['Пахнет мёдом — странно, сладко, не к месту.', 'На стене восковые соты, пустые.', 'Мёртвые пчёлы на полу, много.']],
  [/руны|рун(?![а-яё])|резы|вырез/, ['На столбе — резы, обходящие его кругом.', 'Знаки вырезаны глубоко, края ещё острые.', 'Резы на пороге — кто-то запирал путь словом.']],
  [/плит/, ['Плиты пола подогнаны ровно — одна шатается.', 'Тяжёлая плита прислонена к стене — что-то ею закрывали.', 'Под плитой пустота — шаг отдаётся гулко.']],
  [/кладк|кирпич/, ['Кладка здесь новее — кто-то заложил проход.', 'Кирпичи выпали, за ними чернеет щель.', 'Кладка в трещинах, раствор сыплется песком.']],
  [/дуб|дубов/, ['Дубовая колода у стены, чёрная от времени.', 'Дубовые плахи — твёрдые, как железо.', 'Дубовая дверь, окованная, разбухла и не ходит.']],
  [/трещ|щел/, ['Трещина в стене дышит — из неё тянет.', 'Через щель видно другую камору — темно.', 'Трещина прошла по своду — сверху сыплется пыль.']],
  [/звон|гудит|скрип|голос/, ['Где-то гудит — низко, на пределе слуха.', 'Скрип — далёкий, мерный, как от ворота.', 'Чудится голос — нет, просто ветер в щели.']],
  [/гроб|колод[аы]/, ['Колода-гроб стоит поперёк, крышка сдвинута.', 'Гроб из долблёного дерева, пустой.', 'Крышка гроба лежит рядом, на ней — следы пальцев изнутри.']],
  [/жил[ауы]|руд/, ['По стене идёт жила — светлая полоса в тёмном камне.', 'Рудная крошка блестит под ногами.', 'Жилу тут выбирали — борозды, обломки породы.']]];
const KMOT = {kurgan: ['Под накатом — истлевшие поминки: горшок, ложка, сгнивший хлеб.', 'Земляная стена держится на корнях.', 'Брёвна наката — в резьбе, полустёртой.'],
  peshchera: ['Натёки на своде — как застывшие свечи.', 'Летучие мыши шуршат под сводом.', 'Под ногами — галька, вода тут когда-то текла.'],
  podval: ['На полке — горшки, один с пробкой.', 'Бочка рассохлась, обручи лежат рядом.', 'Крюки под сводом — тут вешали окорока.'],
  ruiny: ['Обломок резного карниза лежит у стены.', 'В трещинах — мох, бледный, без света.', 'Плита с полустёртым узором.'],
  shakhta: ['Брошенная тачка, колесо треснуло.', 'Кайло без черенка торчит из стены.', 'Лампа рудокопа висит на крюке, без масла.']};
/* предвестье хозяина: по его слову (F.boss.say) или по роду подземелья */
const BOSSK = [[/камен|страж|голем/, 'stone'], [/змей|змея|змеё|полоз/, 'snake'], [/мертв|костя|упыр|умер|нав[ьи]/, 'dead'], [/ведьм|колдун|колдовк/, 'witch'], [/паук/, 'spider'], [/медвед|волк|зверь|вепр/, 'beast'], [/вод|утоп|русал|водян/, 'water']];
const OMEN = {stone: ['Камень тут шуршит сам собой, будто ворочается.', 'По стенам — свежие сколы, как от удара.'], snake: ['На полу — сброшенная чешуя, широкая, как ладонь.', 'Шипение — или показалось?'],
  dead: ['Холод тянет из глубины — мёртвый холод.', 'Где-то впереди шаркают — медленно, по кругу.'], witch: ['Пахнет травами и жжёным волосом.', 'На стене — знак углём, недобрый, свежий.'],
  spider: ['Паутина гуще, нити толщиной в палец.', 'Сухие оболочки чего-то крупного в углу.'], beast: ['Пахнет зверем — тяжело, мускусом.', 'Следы когтей на камне, свежие.'],
  water: ['Сырость гуще, капает со свода.', 'Плеск впереди — кто-то в воде.'], dread: ['Тишина впереди тяжёлая, как перед бурей.', 'Огонь сам собой опадает — дальше кто-то есть.']};
/* что в каморе: вещи с меток рассказчика (field_narr) */
const THING = [[/сундук|сокровищ/, 'сундук'], [/подношени/, 'подношения на камне'], [/лаз/, 'лаз у пола'], [/ключ/, 'ключ на виду'], [/ворот/, 'ворот с цепью'], [/рычаг/, 'рычаг в стене'], [/конский череп/, 'конские черепа'], [/плиту|вод/, 'плита над водой'], [/кольцо/, 'кольцо в стене'], [/натёк/, 'гладкий натёк'], [/письмена|алтар|идол|обряд/, 'письмена на камне'], [/павших/, 'тела павших']];
/* догадка отряда по зоне — скрытый бросок */
const INS = {
  usyp: [{st: 'wis', sk: 'Вера', pr: 'religiya', dc: 11, t: 'хоронили по старому обычаю: руки на груди, лицом к восходу. Не тревожить — не встанут.'}, {st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 13, t: 'поминки богатые — это род, а не простые люди.'}],
  svyat: [{st: 'wis', sk: 'Вера', pr: 'religiya', dc: 11, t: 'знаки — старых богов; пятна на камне — от жертв, давних.'}, {st: 'int', pr: 'charodeystvo', need: 1, dc: 10, t: 'место ещё держит силу — колдовать тут легче, и опаснее.'}],
  kapishche: [{st: 'wis', sk: 'Вера', pr: 'religiya', dc: 11, t: 'идолы повёрнуты лицом к входу — стерегут, а не принимают.'}],
  zaboy: [{st: 'int', pr: 'kuzn', need: 1, dc: 10, t: 'руду брали хорошую — жила ушла вниз, её не выбрали.'}, {st: 'wis', pr: 'mestnost', need: 1, dc: 10, t: 'крепь подгнила — тут лучше не шуметь.'}],
  zhiloe: [{st: 'wis', sk: 'Выживание', pr: 'vyzhiv', dc: 11, t: 'жили недавно — тряпьё не истлело, зола свежая.'}, {st: 'int', sk: 'Медицина', pr: 'medicina', dc: 12, t: 'жилец кашлял кровью — на тряпках бурые пятна.'}],
  kukhnya: [{st: 'wis', pr: 'povar', need: 1, dc: 9, t: 'варили на многих — котёл большой, а ели скудно.'}],
  sklad: [{st: 'cha', sk: 'Торговля', pr: 'torgovlya', dc: 11, t: 'бочки из-под вина, привозного — тут жил не бедный хозяин.'}],
  sokr: [{st: 'dex', sk: 'Ловкость рук', pr: 'zamki', dc: 12, t: 'замки на ларях хитрые — с секретом, но знакомым.'}, {st: 'wis', sk: 'Поиск', pr: 'lovushki_poisk', dc: 13, t: 'пол у ларей подозрительно чист — смотреть под ноги.'}],
  karaul: [{st: 'cha', pr: 'taktika', need: 1, dc: 9, t: 'отсюда сторожили оба хода — удобное место держать оборону.'}],
  kazarma: [{st: 'cha', pr: 'taktika', need: 1, dc: 9, t: 'лежанок много — не меньше десятка жило, оружие уносили с собой.'}],
  voda: [{st: 'wis', sk: 'Знахарство', pr: 'travy', dc: 11, t: 'вода живая, проточная — пить можно.'}, {st: 'con', sk: 'Атлетика', pr: 'plavanie', dc: 12, t: 'вода уходит под стену — по ней можно пронырнуть дальше.'}],
  stok: [{st: 'wis', sk: 'Поиск пути', pr: 'poisk_puti', dc: 11, t: 'сток ведёт вниз и наружу — запасной выход, если прижмут.'}],
  produh: [{st: 'wis', sk: 'Поиск пути', pr: 'poisk_puti', dc: 10, t: 'тяга сверху — щель к дневному свету, туда не пролезть, но дышать будет чем.'}],
  tainik: [{st: 'wis', sk: 'Поиск', pr: 'obnaruzh', dc: 12, t: 'тайник прятали от своих же — ищите второе дно.'}],
  boss: [{st: 'cha', pr: 'taktika', need: 1, dc: 10, t: 'хозяин держит середину — бить с двух сторон.'}],
  hod: [{st: 'wis', sk: 'Выживание', pr: 'ohotnik', dc: 12, t: 'следы ведут в обе стороны — ходят тут часто.'}], vhod: [{st: 'wis', sk: 'Поиск пути', pr: 'poisk_puti', dc: 10, t: 'запомнить вход: ход петляет, назад бы не заплутать.'}],
  khran: [{st: 'int', sk: 'Грамота', pr: 'istoriya', dc: 12, t: 'на ларях бирки — опись, по ней видно, чего не хватает.'}]};

/* ---------- сборка ---------- */
const depthOf = d => { if (d._tD) return d._tD; const D = {0: 0}, q = [0]; while (q.length) { const c = q.shift(); d.edges.forEach(e => { if (e.a !== c && e.b !== c) return; const o = e.a === c ? e.b : e.a; if (D[o] == null) { D[o] = D[c] + 1; q.push(o); } }); }
  Object.defineProperty(d, '_tD', {value: D, enumerable: false, configurable: true}); return D; };
const distTo = (d, from, to) => { const D = {[from]: 0}, q = [from]; while (q.length) { const c = q.shift(); if (c === to) return D[c]; d.edges.forEach(e => { if (e.a !== c && e.b !== c) return; const o = e.a === c ? e.b : e.a; if (D[o] == null) { D[o] = D[c] + 1; q.push(o); } }); } return 99; };
const textOf = F => [F.story, F.find, F.hint, F.enter, (F.boss || {}).say, (F.boss || {}).after].concat((F.nodes || []).map(n => (n.title || '') + ' ' + (n.text || ''))).join(' ').toLowerCase();
/* мотивы подземелья: по частоте в его тексте; кэш на подземелье (не в сохранении) */
C.dgMotifs = function (d) { if (!d) return []; if (d._tM) return d._tM; const F = d.fx && C.FDG ? C.FDG[d.fx] : null; let L = [];
  if (F) { const T = textOf(F); L = MOT.map(([rx, lines], i) => ({i, lines, n: (T.match(new RegExp('(?:^|[^а-яё])(?:' + rx.source + ')', 'g')) || []).length})).filter(m => m.n > 0).sort((a, b) => b.n - a.n || a.i - b.i); }
  const out = L.map(m => m.lines); Object.defineProperty(d, '_tM', {value: out, enumerable: false, configurable: true}); return out; };
const bossKind = d => { const F = d.fx && C.FDG ? C.FDG[d.fx] : null; const t = F ? String((F.boss || {}).say || '') + ' ' + String(F.name || '') : ''; const k = BOSSK.find(([rx]) => rx.test(t.toLowerCase())); return k ? k[1] : 'dread'; };
const lit = g => { try { if (C.dgLit) return !!C.dgLit(g); } catch (e) {} const hs = C.alive ? C.alive(g) : []; return hs.some(h => (h.inv || []).some(id => /fakel|fonar|luchina/.test(id))); };
C.dgTellText = function (g, d, r, S) { if (!d || !r) return ''; const k = hsh(d.seed + ':tell:' + r.id), kind = SHAPE[d.kind] ? d.kind : 'ruiny', out = [];
  out.push(pk(SHAPE[kind][SIZE(r)], k));
  out.push(pk(LIGHT[(S ? (S.units || []).some(u => u && u.side === 'party' && u.torch) : lit(g)) ? 'lit' : 'dark'], k >>> 3));
  const z = r.hidden ? 'tainik' : (r.zone || 'hod'); if (ZONE[z]) out.push(pk(ZONE[z], k >>> 5));
  /* мотив: в заповедном — из его истории, по порядку глубины, без повторов; в прочих — по роду */
  const M = C.dgMotifs(d), D = depthOf(d); if (M.length) { const order = d.rooms.filter(x => x.id !== 0).sort((a, b) => (D[a.id] || 0) - (D[b.id] || 0) || a.id - b.id).map(x => x.id);
    const pos = r.id === 0 ? 0 : order.indexOf(r.id) + 1; const m = M[pos % M.length]; out.push(pk(m, Math.floor(pos / M.length) + (k >>> 7))); if (pos % 3 === 2 && M.length > 1) out.push(pk(M[(pos + 1) % M.length], k >>> 9)); }
  else out.push(pk(KMOT[kind] || KMOT.ruiny, k >>> 7));
  /* воздух и предвестье хозяина */
  const boss = d.rooms.find(x => x.type === 'boss'), maxD = Math.max(1, ...Object.values(D)), dep = (D[r.id] || 0) / maxD;
  const nearBoss = boss && r.type !== 'boss' && !(boss.cleared) && distTo(d, r.id, boss.id) <= 2;
  out.push(nearBoss ? pk(OMEN[bossKind(d)], k >>> 11) : pk(AIR[dep < 0.34 ? 0 : dep < 0.67 ? 1 : 2], k >>> 11));
  /* узел заповедного: то самое место */
  const F = d.fx && C.FDG ? C.FDG[d.fx] : null, N = F && r.fx ? (F.nodes || []).find(n => n.key === r.fx) : null; if (N && N.title) out.push(`Здесь — ${N.title.charAt(0).toLowerCase() + N.title.slice(1)}${/[.!?…»]$/.test(N.title) ? '' : '.'}`);
  /* что в каморе: вещи с меток рассказчика */
  try { if (S && C.fnSpots) { const T = []; C.fnSpots(S, g).forEach(q => { if (q.k === 'ear') return; const x = B.cell(S, q.c, q.r); if (x && x.room != null && x.room !== r.id) return; const t0 = THING.find(([rx]) => rx.test((q.labs || []).join(' '))); if (t0 && !T.includes(t0[1])) T.push(t0[1]); });
      if (T.length) out.push('Что видно: ' + T.slice(0, 3).join(', ') + '.'); } } catch (e) {}
  return out.filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).map(cap).join(' '); };
const prT = (h, id) => (C.profTier ? C.profTier(h, id) : 0) || 0;
C.dgTellInsight = function (S, g, d, r) { const z = r.hidden ? 'tainik' : (r.zone || 'hod'), L = INS[z] || []; if (!L.length || !C.fnRoll) return '';
  let best = null; L.forEach((q, i) => { const bonus = h => (q.pr ? 2 * prT(h, q.pr) : 0) + (q.need && !(q.pr && prT(h, q.pr) >= q.need) ? -99 : 0);
    const rl = C.fnRoll(S, g, `tell|${r.id}|${i}`, q.dc + Math.floor((d.lvl || 1) / 3), q.st, q.sk || null, bonus); if (rl.ok && (!best || rl.tot - q.dc > best.m)) best = {rl, q, m: rl.tot - q.dc}; });
  if (!best) return ''; const hs = C.alive ? C.alive(g) : [], who = hs.find(h => h.name === best.rl.who) || {}; const q = best.q;
  const lab = q.need || (q.pr && prT(who, q.pr)) ? ((C.PROF && C.PROF[q.pr] && C.PROF[q.pr].name) || q.sk) : q.sk; return `${best.rl.who} (${lab}): ${q.t}`; };
const AGAIN = ['Снова {n}: всё как было.', 'Опять {n} — знакомые стены.', 'Вы уже были здесь: {n}.'];
C.dgTell = function (S, g) { g = gOf(g); const d = DG(g); if (!S || !S.walk || !S.walk.dg || S.walk.fight || !d) return; const r = d.rooms[d.at]; if (!r) return;
  if (S.walk._told === r.id) return; S.walk._told = r.id;
  if (r.told) { if (S.walk._toldAny) lg(S, pk(AGAIN, hsh(d.seed + r.id + g.day)).replace('{n}', String(r.name || 'камора').toLowerCase()), 'round'); S.walk._toldAny = 1; return; }
  r.told = 1; S.walk._toldAny = 1; const t = C.dgTellText(g, d, r, S); lg(S, t, 'round'); const ins = C.dgTellInsight(S, g, d, r); if (ins) lg(S, ins, 'buff'); };
/* на поле каморы — при выходе на поле и при входе ногами в другую камору */
const bs0 = C.battleStart;
C.battleStart = function (g, spec) { const S = bs0.apply(this, arguments); try { if (S && S.walk && S.walk.dg && spec && spec.dg) C.dgTell(S, g); } catch (e) { if (C.BF_DEBUG) console.error(e); } return S; };
C.walkSenseX = C.walkSenseX || [];
C.walkSenseX.push((S, u) => { try { const W = S.walk; if (!W || !W.dg || W.fight || S.over) return; const g = gOf(), d = DG(g); if (!d || W._told === d.at) return; C.dgTell(S, g); } catch (e) {} });
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* jf_voices.js */
/* Колдовство — jf_voices: голоса в деле на месте (Ник 8.12: «а реплик никаких не будет у рассказчика от имени НПС или чего-либо?»
   — «конечно все 5, не делаем кусками»).
   1. Окно развязки: реплика того, ради кого было дело (провожаемый, спасённая, получатель, глава двора, сознавшийся, свидетель,
      больной), с его лицом; по исходу; женщине и мужчине — по-разному; во «Взрослом режиме» и при другом поле — взгляд.
   2. Слово спутника (наёмника, жены) — одной строкой, по исходу.
   3. В дороге провожаемый или спасённый говорит: у примет, у воды, когда рядом враг, когда далеко или уже близко, после драки.
      Не болтливо: каждая строка — раз, между словами — пауза.
   4. У цели — голоса с другой стороны: перекличка в стане, рык из логова, напев обряда, шёпот нежити, крик пленника, оклик
      получателя, брань двух дворов, кашель больных; у тайника — «Эй, это не твоё!», если стан рядом.
   5. Заказчик при плате говорит по исходу и по молве; довольный при доброй молве добавляет сверху, недовольный ворчит.
   Лица: C.npcFaceFor по полу, народу и имени, запоминается в деле (j.v.vic.face …) — то же лицо потом у знакомого.
   Без DOM: окно — ui.js (jfEndDialog) берёт C.jfEndVoices. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !C || !C.Q || !C.jfFinish) return;
const Q = C.Q;
const hsh = s => { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const pk = (a, k) => (a && a.length ? a[hsh(k) % a.length] : '');
const first = n => String(n || '').split(/[ ,(]/)[0];
const fx = (sex, m, f) => (sex === 'f' ? f : m);
const D = (n, sex) => { try { return Q.decl(first(n), sex || 'm') || {n, a: n, g: n, d: n, i: n}; } catch (e) { return {n, a: n, g: n, d: n, i: n}; } };
const G_ = () => (C._walkG ? C._walkG() : null);
const lead = g => { try { return (C.alive ? C.alive(g) : g.heroes || [])[0] || null; } catch (e) { return null; } };
C.jfFace = (p, key) => { if (!p) return null; if (!p.face) { try { p.face = C.npcFaceFor ? C.npcFaceFor({sex: p.sex || 'm', ppl: p.ppl, n: p.n}, key || p.n) : null; } catch (e) {} } return p.face || null; };
/* подстановки: {h} — имя героя, {h_d} — дательный, {ла} — окончание глагола по полу героя ({ла|л}), {N} — имя говорящего */
const fill = (t, o) => String(t).replace(/\{h\}/g, o.h || '').replace(/\{h_d\}/g, o.hd || o.h || '').replace(/\{h_a\}/g, o.ha || o.h || '').replace(/\{h_g\}/g, o.hg || o.h || '')
  .replace(/\{N\}/g, o.N || '').replace(/\{P\}/g, o.P || '').replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (m, a, b) => (o.hs === 'f' ? b : a)).replace(/\{([^{}|]*)\/([^{}|]*)\}/g, (m, a, b) => (o.ns === 'f' ? b : a));

/* ---------- 1. развязка: кто говорит и что ---------- */
/* {а|б} — по полу героя (а — мужчина, б — женщина); {а/б} — по полу говорящего */
const END = {
  escort: {ok: ['Дошли… Я уж и не чаял{/а}, что доведётся. Спасибо тебе, {h}. Век не забуду.', 'Вот она, родная сторона. Без тебя, {h}, лежать бы мне в той канаве. Спасибо.', 'Жив{ой/ая}… Да что я — спасибо тебе! Ноги до сих пор трясутся.'],
    lost: []},
  rescue: {ok: ['Я думал{/а}, никто не придёт… А ты приш{ёл|ла}. Не знаю, как и благодарить.', 'Руки… руки затекли — не чувствую. Спасибо, {h}. Думал{/а}, там и помру.', 'Ты кто? Неважно. Ты приш{ёл|ла} — этого хватит. Уведи меня отсюда.']},
  deliver: {ok: ['Дошло, значит. Не чаял{/а} уже. Спасибо, что не бросили по дороге.', 'Цело, всё цело. Честные вы люди — нынче такое редкость.']},
  message: {ok: ['Весть принесли? Тише — не при чужих. …Спасибо. Это многое меняет.', 'Наконец-то. Я уж думал{/а}, гонца перехватили. Передайте: всё понял{/а}.']},
  peace: {ok: ['Ладно. Мир так мир. Но межу я запомню — и сосед пусть помнит.', 'Чего уж… Соседи мы. Дед мой с его дедом в одной ладье ходил.'], half: ['Помирились, говоришь? Ну-ну. При тебе — помирились.', 'Мир под топором — это не мир, это перемирие. Но пусть.'],
    fail: ['Нечего было лезть! Теперь не то что межу — дом не поделим.']},
  accuse: {ok: ['Ну я это… я. Что уж теперь. Бес попутал.', 'Ладно. Признаю — при людях. Только не бейте.']},
  wrong: {ok: ['Не я это! Люди, не я! За что?..', 'Да как же… Я ж всю жизнь тут. Ошиблись вы, ох ошиблись.']},
  kill: {ok: ['Неужто всё? Ну, теперь хоть в лес ходить можно, не оглядываясь.', 'Сам{/а} видел{/а}, как вы их… Ох и страшно было. Спасибо.']},
  cure: {ok: ['Жар спал… Вижу тебя, а то всё как в тумане было. Спасибо, {h}.', 'Дышится. Впервые за неделю дышится.']},
  take: {ok: []}, herb: {ok: []}, herbHalf: {ok: []}};
const WHO = (j, done, S) => { const v = j.v || {};
  if (j.kind === 'escort' && done === 'escort') return v.vic; if (j.kind === 'missing' && done === 'rescue') return v.vic;
  if ((j.kind === 'deliver' || j.kind === 'message') && done === 'deliver') return v.rcp;
  if (j.kind === 'peace') return v.vic || {n: 'Глава двора', sex: 'm'};
  if (done === 'accuse' || done === 'wrong') { const s = (j.suspects || [])[S && S.walk && S.walk.jfAcc != null ? S.walk.jfAcc : done === 'accuse' ? j.culprit : ((j.culprit || 0) + 1) % 3]; return s ? {n: s.n, sex: s.sex, ppl: s.ppl} : null; }
  if (done === 'kill' && v.wit) return v.wit; if (done === 'cure') return {n: fx(hsh(j.id) % 2 ? 'm' : 'f', 'Больной мужик', 'Больная баба'), sex: hsh(j.id) % 2 ? 'm' : 'f', anon: 1};
  return null; };
const KEY = done => ({escort: 'escort', rescue: 'rescue', deliver: null, accuse: 'accuse', wrong: 'wrong', kill: 'kill', cure: 'cure', peace: 'peace', peaceHalf: 'peace', peaceFail: 'peace'}[done]);
const MATE = {good: ['Чисто сделали. Можно и за платой.', 'Ну вот. А ты боял{ся|ась}.', 'Хорошо прошло. Так бы всегда.', 'Не впервой. Но и не в последний раз, чую.'],
  hard: ['Могли и не успеть. Ещё бы чуть — и всё.', 'Ноги гудят. Но сделали.'],
  bad: ['Ничего. Бывает. Всех не спасёшь.', 'Плохо вышло. Молчи — сам{|а} знаешь.', 'Не казни себя. Мы сделали что могли.']};
const KIN = {mother: ['{N}! Дома… Дай обниму. Люди добрые, век помнить буду — заходите, накормлю, чем богаты.', 'Кровиночка моя… Я уж и платок чёрный достала. Спасибо вам, спасибо!'],
  spouse: ['{N}! Ты дома… Я каждую ночь на дорогу смотрел{/а}. Спасибо, что довели.', 'Дома… Ну вот и дома. Спасибо вам. Будьте гостями.'],
  sib: ['{N}, ну куда ж тебя понесло в одиночку! …Спасибо, что довели. Должник ваш.', 'Довели! Ох, мать обрадуется. Спасибо вам, правда.']};
const ADULT = {m: ['{N} задерживает на {h_g} взгляд — дольше, чем надо, и вдруг смущается.', '{N} провожает {h_a} глазами, будто запоминает.'], f: ['{N} опускает глаза, а потом всё же поднимает — и смотрит на {h_a} прямо, тепло.', '{N} поправляет волосы и улыбается {h_d} — уже не как спасителю.']};
C.jfEndVoices = function (g, j, done, S) { const out = []; if (!g || !j) return out; const h = lead(g) || {name: 'путник', sex: 'm'}, hd = D(h.name, h.sex);
  const o0 = {h: first(h.name), hd: hd.d, ha: hd.a, hg: hd.g, hs: h.sex};
  const p = WHO(j, done, S), k = KEY(done), E = k ? END[k] : (done === 'deliver' ? END[j.kind === 'message' ? 'message' : 'deliver'] : null);
  let L = E ? (done === 'peaceHalf' ? E.half : done === 'peaceFail' ? E.fail : E.ok) : null; if (done === 'deliver') L = END[j.kind === 'message' ? 'message' : 'deliver'].ok;
  if (p && L && L.length) { const face = p.anon ? null : C.jfFace(p, j.id + '|' + (p.n || '')); out.push({n: first(p.n) || p.n, face, sex: p.sex, text: fill(pk(L, j.id + done), Object.assign({}, o0, {ns: p.sex}))});
    try { if (C.adultOn && C.adultOn() && p.sex && h.sex && p.sex !== h.sex && !p.anon && ['escort', 'rescue', 'deliver', 'cure'].includes(done)) out.push({n: null, text: fill(pk(ADULT[p.sex], j.id + 'ad'), Object.assign({}, o0, {N: first(p.n)}))}); } catch (e) {} }
  /* дома встречает родня (field_open.js: околица) */
  try { const K = S && S.walk && S.walk.foKin; if (K && done === 'escort') { const L2 = /^Мать/.test(K.n) ? KIN.mother : /^(Жена|Муж)/.test(K.n) ? KIN.spouse : KIN.sib;
      out.splice(1, 0, {n: K.n, face: C.jfFace(K, j.id + '|kin'), sex: K.sex, text: fill(pk(L2, j.id + 'kin'), Object.assign({}, o0, {ns: K.sex, N: first((j.v.vic || {}).n)}))}); } } catch (e) {}
  /* спутник */
  try { const pool = (S && S.units ? S.units.filter(u => u.side === 'party' && u.ref && !u.pet && !u.dead).map(u => u.ref) : []).concat(C.alive ? C.alive(g) : [], g.mercs || []); const mates = pool.filter((x, i, a) => x && x !== h && x.name && x.name !== h.name && a.indexOf(x) === i); if (mates.length) { const m = mates[hsh(j.id + 'm') % mates.length], bad = ['escLost', 'wrong', 'peaceFail'].includes(done), hard = !bad && (done === 'herbHalf' || done === 'peaceHalf' || hsh(j.id) % 4 === 0);
      out.push({n: first(m.name), face: m.portrait || null, sex: m.sex, mate: 1, text: fill(pk(bad ? MATE.bad : hard ? MATE.hard : MATE.good, j.id + 'mate'), Object.assign({}, o0, {ns: m.sex}))}); } } catch (e) {}
  return out; };
/* лицо — в деле: знакомый потом с тем же лицом (quest_people берёт o.face) */
const fin0 = C.jfFinish; C.jfFinish = function (g, j, done) { try { j.jfRes = done; const v = j.v || {}; [v.vic, v.rcp].forEach(p => { if (p) C.jfFace(p, j.id + '|' + p.n); }); } catch (e) {} return fin0.apply(this, arguments); };

/* ---------- 3. в дороге: провожаемый и спасённый говорят ---------- */
const ROAD = {
  sign: {human: ['Это они… Я помню эти сапоги. Шли тут, я слышал{/а} ночью.', 'Тут они и ходят. Тише, прошу.', 'Видишь зарубку? Это их знак. Значит, близко.'], beast: ['Тут зверь ходил. Я его ночью слышал{/а} — сопит, как кузнечный мех.', 'Шерсть… Это его. Пойдём скорее.'],
    other: ['Не нравится мне это место. Пошли дальше.', 'Тут кто-то был. Недавно.']},
  water: ['Не бросайте меня у воды — я плавать не умею.', 'Тут глубоко? Держи меня за руку, а?', 'Брод бы найти… Течение злое.'],
  foe: ['Тише… Там кто-то есть.', 'Стой! Слышишь? Голоса.', 'Пригнись. Там, за деревьями.'],
  far: ['Далеко ещё?', 'Ноги не идут… Но я иду, иду.', 'А если они нас ждут на дороге?'],
  mid: ['Я уже узнаю эти места. Вон та сосна — у нас её «вдовой» зовут.', 'Скоро. Чую — скоро.'],
  near: ['Вон там! Почти пришли!', 'Дошли почти… Не верится.'],
  afterFight: ['Вы… вы их всех?.. Я глаза зажмурил{/а}.', 'Живы? Живы. Ох, как же я испугал{ся/ась}.', 'Спасибо. Если б не вы — меня бы первым{/ой}.']};
const ttype = j => ((j.v || {}).ttype) || ((Q.THREAT[j.thr] || {}).human ? 'human' : (Q.THREAT[j.thr] || {}).beast ? 'beast' : 'other');
const say = (S, u, text) => { const Wk = S.walk; u.say = {t: text, r: Wk.rnd}; try { B.log(S, `${first(u.name)}: «${text}»`, 'round'); } catch (e) {} };
const roadTalk = (S, g, j) => { const Wk = S.walk; const u = S.units.find(x => x.civ && x.civ.jfFollow && B.active(x) && x.c != null && !x.jfTied); if (!u) return;
  const V = Wk.jfV = Wk.jfV || {said: {}, last: -9, fight: 0}; const ns = u.civ.sex || 'm', o = {ns};
  // после драки — сразу
  if (V.fight && !Wk.fight) { V.fight = 0; if (!V.said.af) { V.said.af = 1; V.last = Wk.rnd; say(S, u, fill(pk(ROAD.afterFight, j.id + 'af'), o)); return; } }
  if (Wk.fight) { V.fight = 1; return; } if (Wk.rnd - V.last < 3) return;
  const once = (k, L) => { if (V.said[k]) return false; V.said[k] = 1; V.last = Wk.rnd; say(S, u, fill(pk(L, j.id + k), o)); return true; };
  const foe = S.units.some(f => f.civ && f.civ.k === 'jfoe' && B.active(f) && f.c != null && f.side !== 'foe' && B.dist(f, u) <= 6); if (foe && once('foe', ROAD.foe)) return;
  const sg = (S.wildSpots || []).map(q => B.cell(S, q.c, q.r)).find(x => x && x.wf && x.wf.k === 'jfs' && x.wf.seen && B.dist(x, u) <= 2); if (sg && once('sign' + sg.wf.i, ROAD.sign[ttype(j)] || ROAD.sign.other)) return;
  const wet = B.neigh(u.c, u.r).some(p => { const x = B.cell(S, p.c, p.r); return x && (x.t === 'water' || x.river || x.t === 'ford'); }); if (wet && once('water', ROAD.water)) return;
  if (!Wk.jfT || j.kind !== 'escort') return; const d = B.dist(u, Wk.jfT);
  if (d <= 6) { once('near', ROAD.near); return; } if (d <= 14) { once('mid', ROAD.mid); return; } if (Wk.rnd % 9 === 4) once('far' + Math.floor(Wk.rnd / 18), ROAD.far); };

/* ---------- 4. у цели: голоса с той стороны ---------- */
const TGT = {
  human: ['Из-за деревьев: «Эй, Жила! Твоя очередь в дозор!» — «Сам иди, я только сел…»', 'Голоса у костра: «…и делить будем поровну, а кто против — пусть скажет». Смех.', 'Кто-то насвистывает, бряцает котелок: «Каша скоро?» — «Погоди ты!»'],
  beast: ['Из чащи — низкий рык, и сразу тишина.', 'Хруст костей впереди, тяжёлое сопение.'],
  haunt: ['Шёпот — будто кто-то зовёт по имени. Ваше имя.', 'Холодом тянет оттуда, и где-то тихо плачут.'],
  ritual: ['Напев — всё громче, всё ниже: «…возьми, возьми, возьми…»', 'Бубен — глухо, мерно, как сердце.'],
  missing: ['Слабый голос: «Помогите… Кто там? Помогите!»', 'Стон — и тут же грубое: «Цыц, а то хуже будет!»'],
  deliver: ['Кто-то машет из-за плетня: «Сюда! Я здесь! Это вы — от кого надо?»'], message: ['Шёпот из тени: «Сюда. Тихо. Вы — с вестью?»'],
  cure: ['Кашель за плетнём — надрывный, долгий. Кто-то стонет.', 'Детский плач, и мать вполголоса: «Потерпи, потерпи, родной…»'],
  peace: ['Брань: «Межа моя!» — «Твоя?! Мой дед её копал!» — «Да я тебе…»'],
  herbs: ['Шорох у корней — будто кто-то стережёт разрыв-траву. И замер.'],
  escort: []};
const tgtTalk = (S, g, j) => { const Wk = S.walk; if (!Wk.jfT || Wk.fight) return; const V = Wk.jfV = Wk.jfV || {said: {}, last: -9, fight: 0}; if (V.said.tgt) return;
  const hs = S.units.filter(x => x.side === 'party' && x.ref && B.active(x) && x.c != null); if (!hs.length) return; const d = Math.min(...hs.map(x => B.dist(x, Wk.jfT))); if (d > 8 || d < 2) return;
  const kk = ['hunt', 'clear'].includes(j.kind) ? (ttype(j) === 'human' ? 'human' : 'beast') : j.kind === 'bandits' ? 'human' : j.kind; const L = TGT[kk]; if (!L || !L.length) return;
  V.said.tgt = 1; try { B.log(S, pk(L, j.id + 'tgt'), 'round'); } catch (e) {} };
C.jfVoiceTick = function (S) { try { const Wk = S && S.walk; if (!Wk || !Wk.jf || S.over) return; const g = G_(); const j = g && Q.byId(g, Wk.jf); if (!j) return; roadTalk(S, g, j); tgtTalk(S, g, j); } catch (e) { if (C.BF_DEBUG) console.error(e); } };
const wt0 = C.walkTick; C.walkTick = function (S) { const r = wt0.apply(this, arguments); C.jfVoiceTick(S); return r; };
/* у тайника: стан рядом — крик */
if (C.walkDoX && C.walkDoX.jfTake) { const tk0 = C.walkDoX.jfTake; C.walkDoX.jfTake = function (S, u) { const r = tk0.apply(this, arguments);
    try { const w = S.units.find(f => f.civ && f.civ.k === 'jfoe' && B.active(f) && f.c != null && f.side !== 'foe' && B.dist(f, u) <= 6); if (w) B.log(S, `${first(w.name) || 'Кто-то'}: «Эй! Это не твоё! А ну положи!»`, 'bad'); } catch (e) {} return r; }; }

/* ---------- 5. заказчик при плате ---------- */
const GIV = {good: ['«Слыхал{/а} уже, слыхал{/а}. Вот — как уговаривались. Заходите — для таких людей дело всегда найдётся».', '«Чисто сделано. Держите. И не пропадайте».'],
  goodRep: ['«Про вас и раньше добрые слова шли — теперь вижу, не врут. Сверху вот — за честность».', '«Молва про вас хорошая, и дело под стать. Держите — и ещё немного, от меня».'],
  half: ['«Сделали — и ладно. Не так бы, конечно… но сделали».', '«Ну, хоть так. Платы полной не ждите — сами понимаете».'],
  bad: ['«Не уберегли… Плачу, что положено, — но больше ко мне с этим не ходите».', '«Ошиблись, говорите? За такие ошибки у нас головы теряют. Берите — и идите».', '«Не того, значит, обвинили. Люди теперь на меня косятся. Вот ваше — и прощайте».'],
  badRep: ['«И молва про вас худая, и дело худое. Берите своё — и с глаз долой».']};
const rp0 = Q.report; Q.report = function (g, j) { const p0 = g ? g.purse : 0; const r = rp0.apply(this, arguments);
  try { const out = j && j.jfRes; if (!out || j.jfSaid || j.status !== 'paid') return r; j.jfSaid = 1; const gv = (j.v || {}).giver || {}, rep = C.repOf ? C.repOf(g, j.node) : 0;
    const bad = ['escLost', 'wrong', 'peaceFail'].includes(out), half = ['herbHalf', 'peaceHalf'].includes(out); let L = bad ? (rep <= -2 ? GIV.badRep : GIV.bad) : half ? GIV.half : rep >= 2 ? GIV.goodRep : GIV.good;
    let line = `${first(gv.n) || 'Заказчик'}: ${fill(pk(L, j.id + 'giv'), {ns: gv.sex})}`;
    if (!bad && !half && rep >= 2 && (j.paid || 0) > 0) { const add = Math.max(10, Math.round(j.paid * 0.1 / 10) * 10); g.purse = (g.purse || 0) + add; j.paid += add; line += ` (сверху — ${R.priceText ? R.priceText(add) : add})`; }
    C.note(g, line); (j.notes = j.notes || []).push(line); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* quests_chain.js */
/* Колдовство — quests_chain: дело на поле — цепочка звеньев, как в текстовом деле (Ник 8.12: «подойти к одному поговорить — потом дают
   маркер дальше — потом дальше? как было в текстовых версиях?» — «для всех абсолютно; может, даже догенерируешь такие квесты внутри
   городов и сёл»; «есть ли возможность украсть ключ у НПС вором вместо убийства или убеждения? встрой в ряд цепочек для вариативности —
   городских, подземелий, открытой местности»; «ключи от главного сундука, скрытой двери, амбара с сундуками с чьими-то ценными вещами»).
   • Открытая местность (job_field.js): этапы дела (j.stages — те же, что в тексте: заплутали, переправа, дозорный, свидетель, зверь на
     тропе, ловушки, порча…) ложатся на карту звеньями между отрядом и целью. Видно только текущее звено: круг «звено» и метка
     рассказчика; подошёл — на плашке способы, те же, что в тексте (проверка навыка, чары, ремесло, плата, сила, обход); прошёл —
     метка у следующего. Звено с человеком — человек на поле (свидетель, дозорный, ключник). Последнее — цель.
     Если этапов мало — первым звеном «расспросить» местного (пастух, бортник, рыбак, вдова с хутора).
   • Ключи: звено «ключник» (хозяин заимки, сторож, атаман) перед запертым — ключ стащить (Ловкость рук; тать, ремесло «Обокрасть»),
     выпросить, купить, отнять; с ключом запертое открывается без шума. Запертое — сундук атамана, потайная дверь землянки, амбар.
   • Дела в сёлах и городах (новые): «Найти пропажу», «Кто ворует», «Кто пустил худую молву», «Обойти дворы» — звенья на поле
     прогулки по селу: соседи (настоящие жители), двор со следами, злой пёс, дети у колодца, пьяный в корчме, ключ от амбара у хозяина,
     амбар с чужими сундуками; в конце — пропажа, вор или сплетник.
   • Подземелья (dungeon.js): ключ от запертой двери иногда не на гвозде, а у одного из сторожей каморы — стащить с пояса тихо
     (тот не в драке и не ведает о вас), или взять с убитого.
   Без DOM. Строка звена — ui.js (рассказчик). */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C, W = G.W;
if (!R || !B || !C || !C.Q || !B.BF) return;
const Q = C.Q;
const hsh = s => { let h = 2166136261; s = String(s || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
const key = (c, r) => c + ',' + r;
const first = n => String(n || '').split(/[ ,(]/)[0];
const lg = (S, t, cls) => { if (t) try { B.log(S, t, cls || ''); } catch (e) {} };
const G_ = () => (C._walkG ? C._walkG() : null);
const prT = (h, id) => (C.profTier ? C.profTier(h, id) : 0) || 0;
const ORD = ['первое', 'второе', 'третье', 'четвёртое', 'пятое', 'шестое', 'седьмое'];
const ORDG = ['', 'одного', 'двух', 'трёх', 'четырёх', 'пяти', 'шести', 'семи'];

/* ---------- новые этапы: ключник и запертое; этапы в селе ---------- */
const OB = Q.OB;
OB.keyholder = {t: v => `${(v.kh || v.wit || {n: 'Сторож'}).n} — у ${((v.kh || v.wit || {}).sex === 'f') ? 'неё' : 'него'} на поясе ключ, тяжёлый, кованый. От чего — догадаться нетрудно.`,
  ways: [{k: 'check', stat: 'dex', skill: 'Ловкость рук', t: 'Стащить ключ с пояса, пока не видит', ok: 'Пальцы лёгкие, шнурок тонкий — ключ уже в рукаве, а хозяин и не заметил.', bad: 'Ключ звякнул. «Ты чего это?!» — хватает за руку.', cost: 'alarm', key: 1},
    {k: 'need', cls: ['tat', 'dushegub'], stat: 'dex', skill: 'Ловкость рук', bonus: 6, t: 'Срезать ключ воровским ножичком', ok: 'Чик — и ключ в ладони. Ремесло есть ремесло.', bad: 'Нож соскользнул — хозяин ключа оборачивается.', cost: 'alarm', key: 1},
    {k: 'check', stat: 'cha', skill: 'Дипломатия', t: 'Выпросить ключ — по-доброму', ok: '«Ну, раз для дела…» — и ключ ложится в руку.', bad: '«Ключ? Ишь чего захотели». Не даст.', cost: 'time', key: 1},
    {k: 'pay', t: 'Купить ключ', mul: 0.12, ok: 'Монета — и ключ ваш. «Я вас не видел».', key: 1},
    {k: 'check', stat: 'str', skill: 'Запугивание', t: 'Отнять силой', ok: 'Под тяжёлым взглядом ключ отдают сами.', bad: 'Крик, ругань — сбегаются на шум.', cost: 'alarm', key: 1},
    {k: 'skip', t: 'Обойтись без ключа', ok: 'Ладно, без ключа так без ключа.'}]};
const LOCKT = ['сундук атамана', 'потайная дверь в землянку', 'амбар на замке', 'окованный ларь', 'дверь сторожки'];
if (OB.locked && !OB.locked.ways.some(w => w.needKey)) OB.locked.ways.unshift({k: 'skip', needKey: 1, t: 'Отпереть ключом', ok: 'Ключ входит туго, проворачивается — и замок сдаётся без звука.'});
/* село */
OB.t_ask = {t: v => `${(v.ta || {n: 'Соседка'}).n} у плетня — всё видит, всё знает, но так просто не скажет.`,
  ways: [{k: 'check', stat: 'cha', skill: 'Дипломатия', t: 'Расспросить по-соседски', ok: [v => ((v.ta || {}).sex === 'm' ? '«Видал, как же не видать…»' : '«Видала, как же не видать…»') + ' — и рассказывает, куда смотреть.'], bad: '«Ничего не знаю, некогда мне».', cost: 'time'},
    {k: 'check', stat: 'cha', skill: 'Обман', t: 'Сказаться роднёй хозяина', ok: '«Так бы сразу и сказали!» — и выкладывает всё.', bad: '«Какая ты ему родня? Врёшь ведь».', cost: 'fame'},
    {k: 'pay', t: 'Сунуть монетку', mul: 0.05, ok: [v => ((v.ta || {}).sex === 'm' ? 'Монетка исчезает за пазухой.' : 'Монетка исчезает в переднике.') + ' «Ну, раз такое дело…»']},
    {k: 'need', cls: ['guslyar', 'chernets'], stat: 'cha', skill: 'Дипломатия', bonus: 5, t: 'Поговорить по душам', ok: 'Слово за слово — и выкладывает больше, чем спрашивали.'}]};
OB.t_yard = {t: v => 'Двор: у плетня натоптано, щеколда на калитке сбита. Тут что-то было.',
  ways: [{k: 'check', stat: 'wis', skill: 'Поиск', t: 'Осмотреть двор', ok: [v => (v.kind === 'tw_lost' ? 'Под плетнём — клок шерсти и след, ведёт за огороды.' : v.kind === 'tw_thief' ? 'Под плетнём — оброненная впопыхах мелочь из унесённого и след: ведёт за огороды.' : 'Под плетнём — свежий след, ведёт за огороды.')], bad: 'Натоптано так, что ничего не разобрать.', cost: 'time'},
    {k: 'check', stat: 'wis', skill: 'Выживание', t: 'Прочесть следы', ok: 'Следы свежие — ушли к задворкам.', bad: 'Куры всё затоптали.', cost: 'time'},
    {k: 'need', cls: ['lovchiy'], stat: 'wis', skill: 'Выживание', bonus: 6, t: 'Пройти по следу, как на охоте', ok: 'След — как на снегу. Туда.'}]};
OB.t_dog = {t: v => 'У ворот — злой цепной пёс, рвётся, захлёбывается лаем. Хозяин не выходит.',
  ways: [{k: 'check', stat: 'wis', skill: 'Знахарство', t: 'Успокоить пса', ok: 'Тихое слово, медленная рука — пёс ложится и виляет хвостом.', bad: 'Пёс рвёт цепь — отскочили.', cost: 'hurt'},
    {k: 'item', id: 'myaso_1_funt', t: 'Кинуть псу мяса', ok: 'Пёс занят мясом. Проходим.'},
    {k: 'check', stat: 'str', skill: 'Запугивание', t: 'Рявкнуть на пса', ok: 'Пёс поджимает хвост и лезет в будку.', bad: 'Лай на всё село — ставни хлопают.', cost: 'fame'}]};
OB.t_kids = {t: v => 'У колодца — ребятня. Дети видят всё, а говорят только за пряник.',
  ways: [{k: 'pay', t: 'Дать на пряники', mul: 0.03, ok: 'Наперебой: «Мы видели! Туда! А он ещё оглядывался!»'},
    {k: 'check', stat: 'cha', skill: 'Дипломатия', t: 'Поиграть с ними и расспросить', ok: 'После «горелок» дети выкладывают всё.', bad: 'Дети разбегаются с хохотом.', cost: 'time'}]};
OB.t_drunk = {t: v => 'В корчме — мужик навеселе, всё про всех знает. Язык развяжется от кружки.',
  ways: [{k: 'pay', t: 'Поставить кружку', mul: 0.05, ok: 'После второй кружки он шепчет: «А я тебе скажу, кто…»'},
    {k: 'check', stat: 'con', skill: 'Атлетика', t: 'Перепить и выспросить', ok: 'Он под столом, а вы — со словом.', bad: 'Голова кругом, а он молчит.', cost: 'time'},
    {k: 'check', stat: 'cha', skill: 'Обман', t: 'Подпоить и поймать на слове', ok: '«Так это ж…» — и осекается. Поздно.', bad: 'Пьяный, а не дурак: «Чего выпытываешь?»', cost: 'fame'}]};
OB.t_lie = {t: v => `${(v.tl || {n: 'Сосед'}).n} божится, что ничего не знает. Слишком уж божится.`,
  ways: [{k: 'check', stat: 'wis', skill: 'Проницательность', t: 'Поймать на вранье', ok: 'Глаза бегают, руки теребят пояс — врёт. И, припёртый, сознаётся, где правда.', bad: 'Кажется, не врёт. Или врёт лучше, чем видно.', cost: 'time'},
    {k: 'check', stat: 'str', skill: 'Запугивание', t: 'Надавить', ok: 'Бледнеет и говорит как есть.', bad: 'Кричит на всю улицу — люди косятся.', cost: 'fame'},
    {k: 'spell', re: /Поиск Лжи|Убеждение|Очарование|Гипноз/, t: 'Чары', ok: 'Чары развязывают язык.'}]};
OB.t_key = {t: v => `${(v.kh || {n: 'Хозяин'}).n} носит ключ от амбара на поясе — не расстаётся ни днём, ни ночью.`, ways: OB.keyholder.ways.map(w => Object.assign({}, w))};
OB.t_shed = {t: v => 'Амбар на замке. В щель видно сундуки и мешки — чужое добро. Где-то там и то, что ищете.',
  ways: [{k: 'skip', needKey: 1, t: 'Отпереть ключом', ok: 'Ключ проворачивается — дверь подаётся тихо.'}, {k: 'need', cls: ['tat'], stat: 'dex', skill: 'Ловкость рук', bonus: 6, t: 'Вскрыть замок', ok: 'Щелчок — открыто.', bad: 'Отмычка сломалась в скважине.', cost: 'time'},
    {k: 'check', stat: 'str', skill: 'Атлетика', t: 'Сорвать замок', ok: 'Пробой вылетает из бревна.', bad: 'Грохот на всю улицу.', cost: 'fame'}]};
OB.t_confront = {t: v => `${(v.tc || {n: 'Он'}).n} — вот кто. Улики при вас. Осталось сказать это вслух.`,
  ways: [{k: 'check', stat: 'cha', skill: 'Дипломатия', t: 'Пристыдить при людях', ok: 'Люди стоят кругом — и деваться некуда: признаётся.', bad: 'Отпирается, а люди не верят чужакам.', cost: 'fame'},
    {k: 'check', stat: 'str', skill: 'Запугивание', t: 'Прижать к стене', ok: '«Ладно, ладно, я!»', bad: 'Вывернулся и орёт «грабят!»', cost: 'fame'},
    {k: 'check', stat: 'wis', skill: 'Проницательность', t: 'Выложить улики по одной', ok: 'С каждой уликой — бледнее. На третьей — сознаётся.', bad: 'Улики слабоваты — смеётся в лицо.', cost: 'time'}]};
OB.t_find = {t: v => `${cap(lostOf(v).n)} — вон, в чужом дворе. Забрать бы, пока не увели дальше.`,
  ways: [{k: 'check', stat: 'wis', skill: 'Знахарство', t: 'Подманить и увести', ok: 'Тихо, ласково — и пропажа идёт за вами.', bad: 'Шарахается и мечется по двору.', cost: 'time'},
    {k: 'check', stat: 'dex', skill: 'Атлетика', t: 'Перелезть и забрать', ok: 'Через плетень — и обратно.', bad: 'Плетень рухнул — хозяин двора выскакивает.', cost: 'fame'},
    {k: 'skip', t: 'Постучать к хозяину двора и забрать по-людски', time: 1, ok: '«Ваша? А я думал — приблудная». Отдаёт.'}]};
OB.t_hand = {t: v => `${(v.rcp || {n: 'Хозяин'}).n} — последний двор. Отдать — и дело сделано.`, ways: [{k: 'skip', t: 'Отдать в руки', time: 0, ok: 'Принято. «Спасибо — и тому, кто послал».'}]};
['t_ask', 't_yard', 't_dog', 't_kids', 't_drunk', 't_lie', 't_key', 't_shed', 't_confront', 't_find', 't_hand', 'keyholder'].forEach(k => { if (OB[k] && typeof OB[k].t === 'function') OB[k].t = [OB[k].t]; });
['t_ask', 't_yard', 't_dog', 't_kids', 't_drunk', 't_lie', 't_key', 't_shed', 't_confront', 't_find', 't_hand', 'keyholder'].forEach(k => { if (Q.obOk) { const o0 = Q.obOk; Q.obOk = function (kk, terr) { if (kk === k) return true; return o0.apply(this, arguments); }; } });

/* ---------- дела в сёлах ---------- */
const LOST = [{n: 'коза Белянка', a: 'козу Белянку', g: 'козы Белянки', art: 'goat'}, {n: 'бурёнка', a: 'бурёнку', g: 'бурёнки', art: 'cow'}, {n: 'гуси', a: 'гусей', g: 'гусей', art: 'geese'}, {n: 'серебряное кольцо', a: 'серебряное кольцо', g: 'серебряного кольца'}, {n: 'кошель с выручкой', a: 'кошель с выручкой', g: 'кошеля с выручкой'}];
const lostOf = v => LOST[hsh((v.vic || {}).n || 'x') % LOST.length];
C.tqLost = lostOf;
const TQ_KIND = {
  tw_lost: {title: v => `Найти ${lostOf(v).a}`, threats: ['bandits'], mid: ['t_ask', 't_yard', 't_kids', 't_dog'], fin: 'tq', tq: 1,
    hook: [v => `Пропал${/гуси/.test(lostOf(v).n) ? 'и' : /кольцо|кошель/.test(lostOf(v).n) ? '' : 'а'} ${lostOf(v).n}. Не иначе как увели — своя бы не ушла. Найдите по дворам, а?`, v => `${cap(lostOf(v).n)} — как сквозь землю. Соседи молчат, а я знаю: кто-то из своих. Поищите.`]},
  tw_thief: {title: v => 'Узнать, кто ворует', threats: ['bandits'], mid: ['t_ask', 't_yard', 't_drunk', 't_lie', 't_key', 't_shed'], fin: 'tq', tq: 1,
    hook: [v => 'Третью ночь кто-то шарит по клетям: то мешок муки, то сало. Кто-то свой — чужого пёс бы облаял. Найдите вора.', v => 'Из амбаров добро пропадает. Не лихие люди — свой, здешний. Укажите на него — заплачу.']},
  tw_slander: {title: v => 'Кто пустил худую молву', threats: ['bandits'], mid: ['t_ask', 't_kids', 't_drunk', 't_lie'], fin: 'tq', tq: 1,
    hook: [v => `Про ${(v.vic || {}).a || 'дочку мою'} пустили худую молву — будто гуляет. Девке жизни нет. Найдите, кто болтает.`, v => 'Кто-то наговаривает, будто я порчу навожу. Соседи сторонятся. Найдите языкатого.']},
  tw_errand: {title: v => 'Обойти дворы', threats: ['bandits'], mid: ['t_ask', 't_dog', 't_ask'], fin: 'tq', tq: 1,
    hook: [v => 'Надо обойти дворы: кому долг вернуть, у кого забрать обещанное. Сам слёг — ноги не держат. Сходите за меня.']}};
Object.keys(TQ_KIND).forEach(k => { Q.KIND[k] = TQ_KIND[k]; Q.KIND_W = Q.KIND_W || {}; Q.KIND_W[k] = 0; });
const isSettle = g => { try { const n = ((C.CAMPS[g.camp] || {}).map || {}).nodes[g.loc]; return n && ['село', 'город', 'подворье'].includes(n.kind); } catch (e) { return false; } };
const mk0 = Q.make; Q.make = function (g, src, opt) { opt = opt || {}; let tq = null;
  try { if (opt.kind && TQ_KIND[opt.kind]) tq = opt.kind; } catch (e) {}
  let j = mk0.call(this, g, src, opt); if (!j) return j;
  /* дело мастера места и с доски (quest_people) не трогаем; из прочих городских — часть становится делом в селе */
  try { if (!tq && !opt.kind && src === 'town' && !j.folk && isSettle(g) && R.rand() < (C.TQ_P != null ? C.TQ_P : 0.4)) { tq = R.pick(Object.keys(TQ_KIND)); const j2 = mk0.call(this, g, src, Object.assign({}, opt, {kind: tq})); if (j2) { ['viaKorch', 'korchRole'].forEach(k => { if (j[k] != null) j2[k] = j[k]; }); j = j2; } else tq = null; } } catch (e) { tq = null; }
  try { if (tq) { j.tq = 1; const here = W && W.pos ? W.pos(g) : null; if (here) j.site = {c: here.c, r: here.r};
      const st = ['t_ask']; const K = TQ_KIND[tq]; const pool = K.mid.filter(k => k !== 't_ask'); const n = j.diff === 'hard' ? 3 : 2; for (let i = 0; i < n && pool.length; i++) { const k = pool.splice(R.rand() * pool.length | 0, 1)[0]; if (k === 't_shed' && !st.includes('t_key')) st.push('t_key'); st.push(k); }
      if (st.includes('t_key') && !st.includes('t_shed')) st.push('t_shed');
      st.push(tq === 'tw_lost' ? 't_find' : tq === 'tw_errand' ? 't_hand' : 't_confront'); j.stages = st; j.stage = 0;
      j.v.ta = Q.person(g); j.v.tl = Q.person(g); j.v.kh = Q.person(g, 'm'); j.v.tc = Q.person(g); j.twist = null; j.txt = Q.offerText(g, j); }
    else C.chPrep(g, j); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return j; };
/* звенья для дела на открытой местности: не меньше трёх; ключник перед запертым */
/* Ник 11.12: на поле дела ночной дозор не к месту («Луна взойдёт поздно… Лезть в темноте наобум (раны)» — а на дворе утро):
   звено «ночлег» в открытом поле — это стоянка, где ночевали те, за кем идёте: прочесть её и понять, куда ушли */
if (!OB.camp) OB.camp = {t: v => R.pick(['Здесь ночевали: кострище присыпано землёй, лапник примят, у пня — обглоданные кости. Куда ушли поутру?',
    'Под елью — стоянка: зола, обугленные головни, примятая хвоя. Ночевали тут, и недавно. Осталось понять, куда двинулись.']),
  ways: [{k: 'check', stat: 'wis', skill: 'Выживание', t: 'Разворошить кострище и прочесть стоянку', ok: 'Зола под верхом ещё тёплая: ушли на рассвете. Примятая трава ложится в одну сторону — туда и пошли.', bad: 'Стоянку затоптали зверьё и дождь. Пришлось обойти кругом, пока не нашёлся след.', cost: 'time'},
    {k: 'check', stat: 'int', skill: 'Поиск', t: 'Обшарить стоянку', ok: 'Под лапником — оброненная пуговица и обрывок верёвки. Свежие: шли тут, и недавно. А от пня тропка — туда.', bad: 'Ничего, кроме золы и шишек. Тропу нашли не сразу.', cost: 'time'},
    {k: 'need', cls: ['lovchiy', 'vedmak'], stat: 'wis', skill: 'Выживание', bonus: 6, t: 'Прочесть стоянку по-ловчему', ok: 'Одного взгляда хватило: «Четверо. Один хромает. Ушли к воде».', bad: 'Даже знающий разводит руками: натоптано.', cost: 'time'},
    {k: 'spell', re: /Засечь|Чувствовать|Дальнее зрение|Голоса духов|Ориентирование|Поиск пути/, t: 'Чары', ok: 'Чары тянут нитку от кострища — туда, куда ушли.'}],
  force: 'Не тратить время — идти наугад дальше'};
const fieldStages = st => { if (Array.isArray(st)) st.forEach((k, i) => { if (k === 'night') st[i] = 'camp'; }); };
C.chPrep = function (g, j) { if (j && !j.tq) fieldStages(j.stages); if (!j || j.tq || j.chPrep || !Array.isArray(j.stages)) return; j.chPrep = 1; const st = j.stages, v = j.v || {};
  if (!v.wit) v.wit = Q.person(g); if (!v.kh) v.kh = Q.person(g, 'm');
  if (st.includes('locked') && !st.includes('keyholder') && hsh(j.id) % 10 < 7) st.splice(st.indexOf('locked'), 0, 'keyholder');
  if (!st.includes('locked') && ['retrieve', 'missing', 'bandits'].includes(j.kind) && hsh(j.id + 'k') % 10 < 3) { st.push('keyholder'); st.push('locked'); }
  const PK = ['witness', 'deadwit', 'contact', 'keyholder', 'guard', 'sick', 'crowd'], s0 = j.stage || 0; if (!PK.includes(st[s0])) { const wi = st.indexOf('witness'); if (wi > s0) st.splice(wi, 1); st.splice(s0, 0, 'witness'); }
  let guard = 0; while (st.slice(j.stage || 0).length < 3 && guard++ < 3) { const extra = ['tracks', 'search', 'lost', 'trap'].find(k => OB[k] && !st.includes(k)); if (!extra) break; st.splice(Math.min(st.length, (j.stage || 0) + 1), 0, extra); } };
/* дело в селе не зовёт на место дела по карте — оно тут же */
const sa0 = Q.siteAt; Q.siteAt = function (g, cell) { const j = sa0.apply(this, arguments); return j && j.tq ? null : j; };

/* ---------- звенья на поле ---------- */
const PERSON = {witness: 'wit', deadwit: 'wit', contact: 'rcp', keyholder: 'kh', guard: null, sick: 'vic', crowd: null, t_ask: 'ta', t_lie: 'tl', t_key: 'kh', t_confront: 'tc', t_hand: 'rcp', t_drunk: null, t_kids: null};
const PROP = {lost: 'cairn', river: 'dam', trap: 'branch', locked: 'labaz', search: 'tr_grass', tracks: 'tr_boots', night: 'leanto', beast: 'bones', curse: 'feathers', blight: 'bones', lore: 'idol', marshgo: 'cairn', climb: 'windfall', chase: 'tr_boots',
  t_yard: 'tr_grass', t_dog: null, t_shed: 'labaz', t_find: null, t_kids: null, t_drunk: null};
const TITLE = {lost: 'Развилка', river: 'Переправа', trap: 'Подозрительная тропа', guard: 'Дозорный', locked: 'Запертое', search: 'Следы', tracks: 'Следы', night: 'Ночлег', camp: 'Стоянка', beast: 'Зверь на тропе', curse: 'Порченое место', blight: 'Мёртвая земля',
  lore: 'Старый знак', marshgo: 'Гать', climb: 'Круча', chase: 'Свежий след', sick: 'Больной', crowd: 'Сход', contact: 'Связной', deadwit: 'Умирающий', witness: 'Свидетель', keyholder: 'Ключник',
  t_ask: 'Соседка', t_yard: 'Двор', t_dog: 'Злой пёс', t_kids: 'Ребятня у колодца', t_drunk: 'Пьяный в корчме', t_lie: 'Сосед', t_key: 'Хозяин амбара', t_shed: 'Амбар', t_confront: 'Виноватый', t_find: 'Пропажа', t_hand: 'Последний двор'};
const ROLES = {forest: ['Бортник', 'Дровосек', 'Охотник', 'Углежог'], marsh: ['Рыбак', 'Бобровник'], meadow: ['Пастух', 'Косарь'], field: ['Пахарь', 'Пастух', 'Сторож овина'], hills: ['Пастух', 'Каменотёс'], mountains: ['Рудокоп', 'Пастух'], wasteland: ['Странник', 'Погорелец']};
/* Ник 10.12: «Вдова с хутора Петроний» — роль по полу того, кто говорит */
const ROLES_F = {forest: ['Травница', 'Грибница', 'Ягодница'], marsh: ['Клюквенница', 'Травница'], meadow: ['Вдова с хутора', 'Пастушка', 'Жница'], field: ['Жница', 'Птичница'], hills: ['Пастушка'], mountains: ['Пастушка'], wasteland: ['Странница', 'Погорелица']};
const mkCiv = (S, sex, x, name, ex) => { const m = C.MON[sex === 'f' ? 'civ_baba' : 'civ_muzhik'] || C.MON.civ_muzhik; if (!m || !x) return null; const u = B.fromMonster(m, 'civ', {}); u.c = x.c; u.r = x.r; u.ai = true; u.morale = false; u.init = R.d(20); u.name = name;
  u.civ = Object.assign({k: sex === 'f' ? 'baba' : 'muzhik', sex, hold: 1, wild: 1, home: null}, ex || {}); S.units.push(u); return u; };
const free = (S, used) => x => x && B.passable(S, x.c, x.r) && !B.unitAt(S, x.c, x.r) && !(B.TERRAIN[x.t] || {}).block && !x.wf && x.hb == null && !used.has(key(x.c, x.r));
const nearFree = (S, used, p, filt) => Object.values(S.field.cells).filter(x => free(S, used)(x) && (!filt || filt(x))).sort((a, b) => Math.hypot(a.c - p.c, a.r - p.r) - Math.hypot(b.c - p.c, b.r - p.r))[0];
const IMG = f => (C.foImg ? C.foImg(f) : 'fs_' + f);
const personOf = (j, k) => { const v = j.v || {}, p = PERSON[k]; return p ? v[p] : null; };
const titleOf = (j, k) => { const p = personOf(j, k); if (p && p.n && !['crowd'].includes(k)) return `${TITLE[k]}: ${first(p.n)}`; if (k === 'locked') return cap(LOCKT[hsh(j.id) % LOCKT.length]); return TITLE[k] || 'Звено'; };
/* разложить звенья: в лесу — по линии от отряда к цели; в селе — по жителям и дворам */
C.chBuild = function (S, g, j) { const Wk = S.walk; if (!Wk || Wk.ch || !j || !Array.isArray(j.stages)) return; const town = !!Wk.tq; const hs = S.units.filter(u => u.side === 'party' && u.ref && u.c != null); if (!hs.length) return;
  const H = {c: hs.reduce((a, u) => a + u.c, 0) / hs.length, r: hs.reduce((a, u) => a + u.r, 0) / hs.length}, T = town ? null : Wk.jfT; if (!town && !T) return;
  let q = hsh('ch|' + j.id); const rnd = () => { q = Math.imul(q ^ (q >>> 15), 2246822507) >>> 0; return (q % 100000) / 100000; };
  const used = new Set(), links = [], n = j.stages.length; S.wildSpots = S.wildSpots || [];
  /* в селе: жители по удалённости, дома с дверьми */
  const civs = town ? S.units.filter(u => u.side === 'civ' && u.civ && ['muzhik', 'baba', 'starik', 'trader', 'worker'].includes(u.civ.k) && B.active(u) && u.c != null && !u.civ.jfLink).sort((a, b) => B.dist(a, H) - B.dist(b, H)) : [];
  const houses = town ? (S.field.houses || []).filter(h => (h.doors || []).some(d => !d.inner)) : [];
  j.stages.forEach((k, i) => { const L = {k, i, title: titleOf(j, k)}; let p;
    if (!town) { const fr = (i + 1) / (n + 1), jit = (rnd() - 0.5) * 4; p = (Wk.jfLinkAt && Wk.jfLinkAt[i]) ? {c: Wk.jfLinkAt[i].c, r: Wk.jfLinkAt[i].r} : {c: Math.round(H.c + (T.c - H.c) * fr + jit), r: Math.round(H.r + (T.r - H.r) * fr)}; }
    else { const step = Math.max(1, Math.floor(civs.length / (n + 1))); p = civs[Math.min(civs.length - 1, (i + 1) * step)] || houses[i % Math.max(1, houses.length)] && houses[i % houses.length].doors.find(d => !d.inner) || H; }
    const pers = personOf(j, k), crowd = k === 'crowd', guard = k === 'guard', kids = k === 't_kids', drunk = k === 't_drunk', dog = k === 't_dog', find = k === 't_find';
    if (k === 'river' && !town) { const w = nearFree(S, used, p, x => B.neigh(x.c, x.r).some(o => { const y = B.cell(S, o.c, o.r); return y && (y.t === 'water' || y.river); })); if (w && Math.hypot(w.c - p.c, w.r - p.r) < 9) p = w; }
    if (town && (pers || drunk) && !find) { const u0 = civs.filter(u => !u.civ.jfLink).sort((a, b) => Math.abs(B.dist(a, H) - (3 + i * 5)) - Math.abs(B.dist(b, H) - (3 + i * 5)))[0];
      if (u0 && (!drunk)) { u0.civ.jfLink = 1; u0.civ.hold = 1; if (u0.civ.plan) delete u0.civ.plan; L.uid = u0.id; L.c = u0.c; L.r = u0.r; if (pers && pers.n) { pers.n = first(u0.name) || pers.n; pers.sex = u0.civ.sex || pers.sex; } L.title = titleOf(j, k); links.push(L); return; } }
    if (town && drunk) { const kh = houses.find(h => /korchma/.test(h.k)); const d0 = kh && kh.doors.find(z => !z.inner); if (d0) p = d0; }
    const x = nearFree(S, used, p); if (!x) { links.push(Object.assign(L, {c: p.c, r: p.r})); return; } used.add(key(x.c, x.r)); L.c = x.c; L.r = x.r;
    if (pers || guard || crowd || kids || drunk) { const pp = pers || {n: guard ? 'Дозорный' : kids ? 'Ребятня' : drunk ? 'Пьяный мужик' : 'Мужики со схода', sex: 'm'};
      const u = mkCiv(S, pp.sex || 'm', x, kids ? 'Ребятня' : pp.n || TITLE[k], {jfLink: 1, chK: k}); if (u) { L.uid = u.id; if (kids && C.MON.civ_ditya) { const m = C.MON.civ_ditya; Object.assign(u, {hp: m.hp, hpMax: m.hp}); u.civ.k = 'child'; } if (guard) u.name = 'Дозорный'; }
      if (!town && u && (k === 'witness' || k === 'keyholder')) { const role = (pp.sex === 'f' ? ROLES_F : ROLES)[j.terr] || (pp.sex === 'f' ? ROLES_F : ROLES).meadow; u.name = `${role[hsh(j.id + i) % role.length]} ${first(pp.n)}`; L.title = `${TITLE[k]}: ${u.name}`; } try { if (u && u.civ && u.civ.k !== 'child' && C.civDress) C.civDress(u); } catch (e) {} }
    else if (dog) { const m = C.MON.civ_pyos; if (m) { const u = B.fromMonster(m, 'civ', {}); u.c = x.c; u.r = x.r; u.ai = true; u.morale = false; u.name = 'Цепной пёс'; u.civ = {k: 'dog', hold: 1, chained: 1, jfLink: 1}; S.units.push(u); L.uid = u.id; } }
    else if (find) { const lo = lostOf(j.v); if (lo.art) { const m = C.MON.civ_svinya || C.MON.civ_pyos; const u = B.fromMonster(m, 'civ', {}); u.c = x.c; u.r = x.r; u.ai = true; u.morale = false; u.name = cap(lo.n); u.art = lo.art; u.civ = {k: 'beast', hold: 1, jfLink: 1, calm: 1}; S.units.push(u); L.uid = u.id; }
      else { x.wf = {k: 'chp', f: 'cairn', img: null, lb: lo.n}; S.wildSpots.push({c: x.c, r: x.r}); } }
    else { const f = PROP[k]; if (f) L.f = f; }
    links.push(L); });
  /* первое звено «расспросить»: местный по ремеслу места — если первым стоит не человек */
  Wk.ch = {links, n, town}; C.chRefresh(S, g, j, true); };
const linkPos = (S, L) => { const u = L.uid != null && B.U ? B.U(S, L.uid) : null; return u && u.c != null ? {c: u.c, r: u.r, u} : {c: L.c, r: L.r}; };
/* круг у текущего звена (или цели) и строка рассказчика */
C.chRefresh = function (S, g, j, first0) { const Wk = S.walk, CH = Wk.ch; if (!CH) return; const i = j.stage || 0; Wk.hints = (Wk.hints || []).filter(h => h.label !== 'звено' && h.label !== 'цель' && h.label !== 'туда');
  if (i < CH.n) { const L = CH.links[i]; if (!L) return; const p = linkPos(S, L); if (L.f) { const x = B.cell(S, L.c, L.r); if (x && !x.wf) { x.wf = {k: 'chp', f: L.f, img: IMG(L.f), lb: '', ch: i}; S.wildSpots = S.wildSpots || []; S.wildSpots.push({c: x.c, r: x.r}); } } Wk.hints.push({c: p.c, r: p.r, rad: 2, col: '#ffd36a', label: 'звено'});
    if (!first0) { const hs = S.units.filter(u => u.side === 'party' && u.ref && u.c != null); const h = hs[0]; const dir = h && C.foWhereText ? C.foWhereText(S, h, p, false) : ''; lg(S, `${stepOf(j, L)}.${dir ? ' Идти ' + dir + '.' : ''}`, 'round'); } }
  else if (!CH.town && Wk.jfT) { Wk.hints.push({c: Wk.jfT.c, r: Wk.jfT.r, rad: 3, col: '#ffd36a', label: 'цель'}); if (!first0) lg(S, `Теперь ясно, где искать: ${((j.v || {}).place || {}).n || 'то место'}. Туда.`, 'round'); }
  else if (CH.town && !Wk.tqDone) { Wk.tqDone = 'ok'; lg(S, 'Всё, что нужно, узнали. Пора к заказчику — за платой.', 'round'); } };
/* Ник 10.12: «наведи порядок — убери игровые механики и оставь лор, чтобы я понял, что я делаю тут»: вместо «Звено третье из трёх: Следы» —
   что сейчас надо сделать, словами дела */
const fem = p => p && p.sex === 'f';
const STEP = {lost: () => 'Тропа расходится — понять, куда свернули', river: () => 'Впереди вода — искать брод', trap: () => 'Тропа нехорошая — смотреть под ноги',
  guard: () => 'У тропы дозорный — пройти мимо или разговорить', locked: (L, j) => `Заперто — ${LOCKT[hsh(j.id) % LOCKT.length]}: отпереть`, search: () => 'Искать следы', tracks: () => 'Идти по следу',
  night: () => 'Найти, где ночевали', camp: () => 'Прочесть стоянку: куда ушли', beast: () => 'На тропе зверь — пройти или прогнать', curse: () => 'Порченое место — пройти и не взять порчи на себя', blight: () => 'Мёртвая земля — понять, откуда гниль',
  lore: () => 'Старый знак у дороги — прочесть', marshgo: () => 'Гать через топь — перейти', climb: () => 'Круча — подняться', chase: () => 'След свежий — догнать',
  sick: (L, j, p) => `${p ? first(p.n) : 'Больной'} ${fem(p) ? 'хворает' : 'хворает'} — помочь и расспросить`, crowd: () => 'Мужики сошлись на сход — расспросить', contact: (L, j, p) => `${p ? first(p.n) : 'Связной'} ждёт — встретиться`,
  deadwit: (L, j, p) => `${p ? first(p.n) : 'Раненый'} при смерти — успеть расспросить`, witness: (L, j, p) => `${p ? first(p.n) : 'Кто-то'} что-то ${fem(p) ? 'видела' : 'видел'} — расспросить`,
  keyholder: (L, j, p) => `Ключ у ${p ? first(p.n) : 'ключника'} — добыть`, t_ask: (L, j, p) => `${p ? 'Соседка ' + first(p.n) : 'Соседка'} — расспросить`, t_yard: () => 'Осмотреть двор', t_dog: () => 'Злой пёс — пройти мимо',
  t_kids: () => 'Ребятня у колодца — порасспросить', t_drunk: () => 'Пьяный в корчме — разговорить', t_lie: (L, j, p) => `${p ? first(p.n) : 'Сосед'} врёт — вывести на чистую воду`, t_key: () => 'Ключ у хозяина амбара — добыть',
  t_shed: () => 'Осмотреть амбар', t_confront: (L, j, p) => `${p ? first(p.n) : 'Виноватый'} — спросить прямо`, t_find: () => 'Найти пропажу', t_hand: () => 'Последний двор — отдать'};
const stepOf = (j, L) => { try { const f = STEP[L && L.k]; if (f) return f(L, j, personOf(j, L.k)); } catch (e) {} return (L && L.title) || 'Дальше'; };
C.chStep = (j, L) => stepOf(j, L);
C.chLine = function (S, g) { const Wk = S && S.walk, CH = Wk && Wk.ch; if (!CH) return ''; g = g || G_(); const j = g && Q.byId(g, Wk.jf || Wk.tq); if (!j) return ''; const i = j.stage || 0;
  if (i >= CH.n) return CH.town ? 'Дело сделано — к заказчику за платой' : `${cap(((j.v || {}).place || {}).n || 'Место')} — теперь ясно, где искать`; return stepOf(j, CH.links[i]); };

/* ---------- метки рассказчика у звена ---------- */
const fs0 = C.fnSpots; C.fnSpots = function (S, g) { const out = fs0 ? fs0.apply(this, arguments) : []; try { const Wk = S && S.walk, CH = Wk && Wk.ch; if (!CH || Wk.fight || Wk.dg) return out; g = g || G_(); const j = g && Q.byId(g, Wk.jf || Wk.tq); if (!j) return out;
    const i = j.stage || 0; if (i >= CH.n) return out; const L = CH.links[i]; const p = linkPos(S, L); const hs = S.units.filter(u => u.side === 'party' && u.ref && u.c != null); const d = hs.length ? Math.min(...hs.map(u => B.dist(u, p))) : 99;
    const ob = OB[L.k]; let near = L.txt || ''; if (!near) try { near = L.txt = ob && ob.t ? Q.say(g, 'ob_' + L.k, ob.t, j.v || {}) : ''; } catch (e) {}
    const res = out.filter(q => !(q.c === p.c && q.r === p.r)); res.push({open: 1, ch: i, k: d <= 1 ? 'hand' : 'eye', c: p.c, r: p.r, t: L.title, L: {t: L.title, far: [`${C.chLine(S, g)}.`], near: [near || L.title]}, p: key(p.c, p.r), tag: null, chUnit: p.u ? p.u.id : null});
    return res; } catch (e) { return out; } };
/* способы — кнопками у звена */
C.walkActsX = C.walkActsX || []; C.walkDoX = C.walkDoX || {};
C.walkActsX.push((S, u, out, g) => { const Wk = S.walk, CH = Wk && Wk.ch; if (!CH || Wk.fight || Wk.dg || u.lying) return; g = g || G_(); const j = g && Q.byId(g, Wk.jf || Wk.tq); if (!j) return; const i = j.stage || 0; if (i >= CH.n) return;
  const L = CH.links[i], p = linkPos(S, L); if (B.dist(u, p) > 1) return; if (L.fight) return; const used = S.acted ? 'Основное действие уже потрачено.' : '';
  let W0 = []; try { W0 = Q.ways(g, j) || []; } catch (e) { W0 = []; }
  W0.filter(o => !(o.w && o.w.needKey && !j.chKey)).forEach(o => out.push({v: 'chWay', p: key(p.c, p.r) + '|' + o.wi, label: o.t, title: L.title, grp: 'Дело', dis: used || (o.off ? 'Не хватает серебра.' : '')})); });
C.walkDoX.chWay = (S, u, a, t, g) => { g = g || G_(); const Wk = S.walk; const j = g && Q.byId(g, Wk.jf || Wk.tq); if (!j || !Wk.ch) return 'Тут ничего.'; const wi = Number(String(a.p || '').split('|')[1]); let o = null;
  try { o = (Q.ways(g, j) || []).find(x => x.wi === wi); } catch (e) {} if (!o) return 'Этот способ уже пробовали.'; S.acted = true; const i0 = j.stage || 0, L = Wk.ch.links[i0], n0 = (j.notes || []).length;
  let res = null; try { res = Q.resolve(g, j, o); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  (j.notes || []).slice(n0).forEach(x => lg(S, x, 'round'));
  if ((j.stage || 0) > i0 && o.w && o.w.key) { j.chKey = 1; lg(S, 'Ключ — у вас.', 'buff'); }
  if (res && res.battle && !Wk.fight) { const p = linkPos(S, L), ids = (res.battle.foes || []).slice(0, 5), fs = []; const used = new Set();
    ids.forEach(id => { const m = C.beast ? C.beast(id) : null; if (!m) return; const x = nearFree(S, used, p); if (!x) return; used.add(key(x.c, x.r)); const f = B.fromMonster(m, 'foe', {}); f.c = x.c; f.r = x.r; f.ai = true; f.morale = true; f.init = R.d(20); S.units.push(f); if (!S.order.includes(f.id)) S.order.push(f.id); fs.push(f.id); });
    if (p.u && p.u.civ) { p.u.side = 'foe'; p.u.ai = true; p.u.morale = true; p.u.civ.hostile = 1; if (!S.order.includes(p.u.id)) S.order.push(p.u.id); fs.push(p.u.id); }
    L.fight = fs; Wk.alarm = Wk.alarm || Wk.rnd + 1; Wk.hot = 1; Wk.fight = Wk.rnd + 1; lg(S, 'Дошло до драки!', 'bad'); S.units.filter(f => f.side === 'party' && f.gait === 'run').forEach(f => { f.gait = 'walk'; }); }
  if ((j.stage || 0) > i0) C.chRefresh(S, g, j, false);
  return ''; };
/* драка у звена кончилась — звено пройдено */
const wt0 = C.walkTick; C.walkTick = function (S) { const r = wt0.apply(this, arguments); try { const Wk = S && S.walk, CH = Wk && Wk.ch; if (!CH || Wk.dg) return r; const g = G_(); const j = g && Q.byId(g, Wk.jf || Wk.tq); if (!j) return r; const i = j.stage || 0, L = CH.links[i];
    if (L && L.fight && L.fight.every(id => { const f = B.U(S, id); return !f || !B.active(f); })) { delete L.fight; j.stage = i + 1; lg(S, `${L.title} — позади.`, 'round'); if (['keyholder', 't_key'].includes(L.k)) { j.chKey = 1; lg(S, 'Ключ — с пояса поверженного. Теперь он ваш.', 'buff'); } C.chRefresh(S, g, j, false); } } catch (e) {} return r; };
/* поле дела: звенья вместо отдельных примет; свидетель с «целью где-то здесь» — первым звеном */
const bs0 = C.battleStart; C.battleStart = function (g, spec) { const S = bs0.apply(this, arguments);
  try { if (S && S.walk && spec && (spec.jf || spec.tq) && !S.walk.dg && !S.walk.ch) { const j = Q.byId(g, spec.jf || spec.tq); if (j) { if (spec.tq) S.walk.tq = j.id; C.chPrep(g, j);
        if (!spec.tq) { (S.wildSpots || []).forEach(q => { const x = B.cell(S, q.c, q.r); if (x && x.wf && x.wf.k === 'jfs') delete x.wf; }); S.wildSpots = (S.wildSpots || []).filter(q => { const x = B.cell(S, q.c, q.r); return x && x.wf; });
          S.units.filter(u => u.civ && u.civ.jf === 'wit').forEach(u => { u.c = null; u.gone = true; }); }
        B.BF.ownRng(g, Object.assign({}, spec, {seedX: 'ch'}), () => C.chBuild(S, g, j));
        const CH = S.walk.ch; if (CH && CH.n && (j.stage || 0) < CH.n) { const L = CH.links[j.stage || 0], hs = S.units.filter(u => u.side === 'party' && u.ref && u.c != null); const p = linkPos(S, L);
          lg(S, `${C.chLine(S, g)}. Идти ${hs[0] && C.foWhereText ? C.foWhereText(S, hs[0], p, true) : 'недалеко'}.`, 'round'); } } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return S; };
/* «Расспросить» свидетеля (job_field) — не нужен: свидетель теперь звено */
const wa0 = C.walkActs; if (wa0) C.walkActs = function (S, u) { const L = wa0.apply(this, arguments); try { if (S && S.walk && S.walk.ch) return L.filter(a => a.v !== 'jfAsk' && a.v !== 'jfPay' && a.v !== 'foRead'); } catch (e) {} return L; };

/* ---------- дело в селе: начать с прогулки, закончить у рассказчика ---------- */
C.tqBegin = function (g, j) { const spec = C.walkSpec(g); if (!spec) return null; spec.tq = j.id; spec.title = Q.title(j); g.curJob = j.id; return {battle: spec}; };
const sc0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = sc0.apply(this, arguments);
  try { if (sc && g && id === 'free_place' && Array.isArray(sc.choices) && isSettle(g)) { const L = (g.jobs || []).filter(j => j.tq && j.status === 'open' && j.node === g.loc);
      L.forEach((j, k) => sc.choices.unshift({i: 990300 + k, label: `Дело в селе: ${Q.title(j)}`, free: 1, do: g2 => { const jj = Q.byId(g2, j.id); return jj ? C.tqBegin(g2, jj) : 'free_place'; }})); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
C.walkActsX.push((S, u, out) => { const Wk = S.walk; if (Wk && Wk.tq && Wk.tqDone && !Wk.fight) out.push({v: 'tqEnd', label: 'Дело сделано — закончить', title: 'Дальше — к заказчику за платой.', grp: 'Дело'}); });
C.walkDoX.tqEnd = (S, u, a, t, g) => { g = g || G_(); const Wk = S.walk, j = g && Q.byId(g, Wk.tq); if (!j || !Wk.tqDone) return 'Ещё не сделано.';
  const T = {tw_lost: `${cap(lostOf(j.v).n)} нашлась — у чужого двора, где её прятали.`, tw_thief: `Вор найден: ${first((j.v.tc || {}).n)}. Добро вернут.`, tw_slander: `Языкатый найден: ${first((j.v.tc || {}).n)}. При людях взял${(j.v.tc || {}).sex === 'f' ? 'а' : ''} слова назад.`, tw_errand: 'Дворы обойдены, всё отдано и забрано.'}[j.kind] || 'Дело сделано.';
  Q.finish(g, j, T, 1); j.jfRes = 'tq'; delete Wk.tq; delete Wk.ch; Wk.tqDone = 0; Wk.hints = (Wk.hints || []).filter(h => h.label !== 'звено'); lg(S, `${Q.title(j)}: ${T} Осталось сказать заказчику — за платой.`, 'buff'); return ''; };
C.tqDoneInfo = (g, j) => ({title: Q.title(j), text: {tw_lost: `${cap(lostOf(j.v).n)} нашлась.`, tw_thief: `Вор — ${first((j.v.tc || {}).n)}.`, tw_slander: `Языкатый — ${first((j.v.tc || {}).n)}.`, tw_errand: 'Дворы обойдены.'}[j.kind] || 'Дело сделано.', who: (j.v.giver || {}).n, whoD: (j.v.giver || {}).d, pay: j.pay || 0});

/* ---------- подземелья: ключ от запертой двери — у сторожа каморы ---------- */
C.dgKeyCarry = function (g) { const d = g && g.dungeon; if (d && C.dgKeys) C.dgKeys(d); };
const dgDesc = e => (e && e.keyCarry ? 'ключ — на поясе у сторожа каморы' : null);
C.dgKeyCarryDesc = dgDesc;
/* на поле каморы: сторож с ключом; стащить, пока не ведает о вас; убили — ключ ваш */
const bs1 = C.battleStart; C.battleStart = function (g, spec) { const S = bs1.apply(this, arguments);
  try { const d = g && g.dungeon; if (S && S.walk && S.walk.dg && d) { C.dgKeyCarry(g); d.edges.forEach(e => { if (!e.keyCarry || e.keyGot || e.open || e.keyRoom !== d.at) return; const f = S.units.filter(u => u.side === 'foe' || (u.civ && u.civ.k === 'jfoe')).filter(u => B.active(u) && u.c != null).sort((a, b) => (a.level || 1) - (b.level || 1))[0];
        if (f) { f.keyE = e.id; lg(S, `У ${first(f.name)} на поясе — тяжёлый ключ. От той самой двери.`, 'round'); } }); } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return S; };
C.walkActsX.push((S, u, out, g) => { const Wk = S.walk; if (!Wk || !Wk.dg || u.lying) return; g = g || G_(); const d = g && g.dungeon; if (!d) return;
  S.units.filter(f => f.keyE != null && B.active(f) && f.c != null && B.dist(f, u) <= 1).slice(0, 1).forEach(f => { const e = d.edges[f.keyE]; if (!e || e.keyGot) return;
    const aware = Wk.fight || (f.bfAware) || f.side === 'foe' && !f.bfQuiet && Wk.alarm; out.push({v: 'dgSteal', p: String(f.id), label: `Стащить ключ у ${first(f.name)}`, title: 'Ловкость рук: снять ключ с пояса так, чтобы не почуял. Тать и «Обокрасть» — в помощь.', grp: 'Тёмное дело', dis: S.acted ? 'Основное действие уже потрачено.' : aware ? 'Он настороже — не подобраться.' : ''}); }); });
C.walkDoX.dgSteal = (S, u, a, t, g) => { g = g || G_(); const d = g && g.dungeon, f = B.U(S, Number(a.p)); if (!d || !f || f.keyE == null) return 'Не выйдет.'; const e = d.edges[f.keyE]; if (!e) return ''; S.acted = true; const h = u.ref || u;
  const dc = 11 + Math.floor((d.lvl || 1) / 2) + (f.level || 1) / 2 | 0, r = R.d(20), tot = r + (R.mod ? R.mod((h.stats || {}).dex || 10) : 0) + (R.skill ? R.skill(h, 'Ловкость рук') || 0 : 0) + (h.cls === 'tat' ? 3 : 0) + 2 * prT(h, 'obokrast');
  if (r !== 1 && (r === 20 || tot >= dc)) { e.keyGot = 1; delete f.keyE; lg(S, `${first(h.name)} снимает с пояса ${first(f.name)} ключ — тот и не почуял.`, 'buff'); return ''; }
  lg(S, `Ключ звякает — ${first(f.name)} оборачивается!`, 'bad'); try { if (B.BF.alarm) B.BF.alarm(S, f, u); else { Wk.fight = Wk.rnd + 1; } } catch (e2) {} return ''; };
const wt1 = C.walkTick; C.walkTick = function (S) { const r = wt1.apply(this, arguments); try { const g = G_(), d = g && g.dungeon; if (S && S.walk && S.walk.dg && d) S.units.filter(f => f.keyE != null && !B.active(f)).forEach(f => { const e = d.edges[f.keyE]; if (e && !e.keyGot) { e.keyGot = 1; lg(S, `У ${first(f.name)} на поясе — ключ. Теперь он ваш.`, 'buff'); } delete f.keyE; }); } catch (e) {} return r; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* field_talk.js */
/* Колдовство — разговоры на поле вне села (Ник 10.12: «кнопка диалога справа и по клику по нпс выдают разные тексты,
   причём первая может телепортировать в деревню»; «зачаровать зло предлагало на обычных людях, а не очарования»;
   «количество опциональных диалогов в открытом мире продумай тщательнее»).
   • Со зверем и с теми, кто засел в засаде или в стане, не разговаривают и кошель у них не срезают.
   • У человека с делом (свидетель, подозреваемый, глава двора, получатель, больной, пленник) — только его кнопки дела.
   • Прочим на поле (косарь, пастух, бортник) «Заговорить» отвечает на месте, окном с лицом. Прогулка не обрывается.
     Отвечают один раз: приветствие и одно полезное — куда идти (если знает), что слышно на дорогах или что-то о жизни.
   • Очарование, Очаровать персону: «Очаровать: имя» у человека рядом. Очарованный скажет всё, что знает о деле, а из засады —
     опустит самострел. «Очаровать животное» — у зверя рядом: зверь уходит с миром.
   Без DOM. */
(function (G) {
'use strict';
const B = G.B, C = G.C, R = G.R;
if (!B || !C || !C.walkActs || !C.walkDo) return;
const Q = C.Q, gOf = () => C.__g || (C._walkG && C._walkG()) || null;
const SP = id => (G.DATA && DATA.spellById && DATA.spellById[id]) || null;
const nm = u => String((u && (u.name || (u.ref && u.ref.name))) || '').split(',')[0].trim();
const hsh = s => { let h = 7; String(s).split('').forEach(ch => { h = (h * 31 + ch.charCodeAt(0)) >>> 0; }); return h; };
const pk = (a, s) => a[hsh(s) % a.length];
const fem = (sx, m, f) => (sx === 'f' ? f : m);
const sexOf = t => (t && ((t.civ && t.civ.sex) || t.sex || (t.ref && t.ref.sex))) || 'm';
const lg = (S, t, k) => { try { B.log(S, t, k || ''); } catch (e) {} };
const D = (n, sx) => { try { return Q.decl(n, sx); } catch (e) { return {a: n, d: n, g: n}; } };
const isBeast = t => !!(t && t.civ && (t.civ.k === 'beast' || ['dog', 'pig', 'horse'].includes(t.civ.k)));
const isFoe = t => !!(t && t.civ && (t.civ.k === 'jfoe' || t.civ.hostile));
const JOBROLE = ['wit', 'sus', 'head', 'rcp', 'sick', 'vic'];
const field = S => !!(S && S.walk && (S.walk.jf || S.walk.wild) && !S.walk.dg);
const C_PERS = ['black_ocharovanie', 'astro_ocharovat_personu'], C_BEAST = 'druid_ocharovat_zhivotnoe';
const cost = (h, s) => { try { return R.spellCost(h, s); } catch (e) { return s.cost || 1; } };
const powOf = (u, h) => (u.power != null ? u.power : h.power || 0);

/* куда идти — словами (без чисел) */
const dirWord = (u, x) => { const dc = x.c - u.c, dr = x.r - u.r; const ax = Math.abs(dc) * 1.7, ay = Math.abs(dr) * 1.5;
  const ns = dr < 0 ? 'полночь' : 'полдень', ew = dc > 0 ? 'восход' : 'закат';
  const dir = ay > ax * 2 ? `на ${ns}` : ax > ay * 2 ? `на ${ew}` : `меж ${ns === 'полночь' ? 'полночью' : 'полднем'} и ${ew === 'восход' ? 'восходом' : 'закатом'}`;
  const d = B.dist(u, x), far = d <= 8 ? 'недалеко' : d <= 18 ? 'порядочно идти' : 'далеко'; return {dir, far}; };

/* что знает о деле: цель у дела на поле — S.walk.jfT (job_field.js) */
const jobHint = (S, u, t, g, sure) => { const W = S.walk, T = W.jfT; if (!T || W.jfDone) return null; const j = g && Q && Q.byId(g, W.jf); if (!j) return null;
  if (!sure && hsh(t.id + '|' + j.id) % 3 === 0) return null; // не всякий видал
  const {dir, far} = dirWord(u, T), f = sxOf(t) === 'f', saw = pk(f ? ['Видала', 'Встречала', 'Примечала'] : ['Видал', 'Встречал', 'Примечал'], t.id);
  const WHAT = {bandits: `${saw} чужих людей с оружием`, hunt: `${saw} там зверя — здоровый, следы с ладонь`, missing: `${saw} чужих — и вели кого-то`, cure: 'Там вода худая — скотина пить не идёт',
    escort: `${saw} ваших`, deliver: `${saw} того, кто ждёт`, haunt: 'Там нечисто: по ночам огоньки, и собаки воют', herbs: 'Есть место, куда наши не ходят — там и ищите',
    retrieve: `${saw} тех, кто с ношей шёл`, investigate: `${saw} кое-что`, peace: 'Там они, обе родни'}; const what = WHAT[j.kind] || `${saw} чужих`;
  W.hints = (W.hints || []).filter(h => h.label !== 'где-то там').concat([{c: T.c, r: T.r, rad: sure ? 2 : 4, col: '#d8b070', label: sure ? 'цель' : 'где-то там'}]);
  let s = `«${what} — ${dir}, ${far}».`;
  if (sure && W.jfAmb && !W.jfAmb.sprung) { W.jfAmb.known = 1; W.hints.push({c: W.jfAmb.c, r: W.jfAmb.r, rad: 1, col: '#d8b070', label: 'засада'}); s += ` И тише: «На тропе ждут. Обойдите».`; }
  return s + ` ${nameOf2(u)} запоминает, куда идти.`; };

const HELLO = {
  day: ['Здорово, путники. Не часто тут чужие ходят.', 'А, чужие. Чего ищете?', 'Ну, здравствуйте. Только недолго — работа стоит.', 'Добрый день. Откуда сами будете?'],
  night: ['Кто тут шастает впотьмах? А… люди. Напугали.', 'Ночью добрые по полю не ходят. Ну, говорите, коли пришли.'],
  bye: ['Всё, что [знал|знала], сказал[|а]. Ступайте своей дорогой.', 'Ну, будет. Мне работать надо.', 'Больше ничего не скажу — не [знаю|знаю].']
};
const LIFE = ['«Сено нынче худое — дожди. Скотину чем кормить зимой, не знаю».', '«Волки к самым дворам подходят. Собак держим злых».', '«Мельник опять за помол цену поднял. Совести нет».',
  '«Сын в город подался. Пишет — хорошо. А кто его знает».', '«Пчёлы роятся рано — к тёплой осени, старики говорят».', '«Лес тут смирный, а за оврагом — не ходите в сумерки».'];

const sxOf = t => ((t && (t.sex || (t.civ && t.civ.sex))) === 'f' || (t && t.civ && t.civ.k === 'baba') ? 'f' : 'm');
const fx = (s, f) => String(s).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => (f ? b : a));
const nameOf2 = u => (u && (u.ref && u.ref.name || u.name)) || 'Вы';
const talkPop = (S, t, lines) => { S.walk.talkPop = {name: nm(t), face: t.portrait || (t.civ && t.civ.face) || '', lines: lines.map(l => (typeof l === 'string' ? l : l.who === 'h' ? '— ' + l.text : l.text))}; }; /* окно ждёт строки (ui.js walkTalkPop) */

/* ---------- кнопки: убрать лишнее, поставить своё ---------- */
const wa0 = C.walkActs;
C.walkActs = function (S, u) { let L = wa0.apply(this, arguments); try { if (!S || !S.walk || !u) return L; const U = id => (S.units || []).find(x => x.id === id);
  L = L.filter(a => { if (!['talk', 'pick', 'kill', 'ask'].includes(a.v) || a.t == null) return true; const t = U(a.t); if (!t) return true;
    if (isBeast(t)) return false; if (isFoe(t) && a.v !== 'kill') return false;
    if (field(S) && a.v === 'talk' && t.civ && JOBROLE.includes(t.civ.jf)) return false;
    if (a.v === 'pick' && t.civ && ['vic', 'sick', 'wit'].includes(t.civ.jf)) return false; // у пленника и больного кошель не режут // у человека с делом — его кнопки
    return true; });
  if (field(S)) L.forEach(a => { if (a.v === 'talk') a.v = 'ftalk'; });
  /* чары на людях и зверях рядом */
  const h = u.ref; if (h && !u.ai && !S.walk.fight && !S.walk.armed && !h.bare) { const sp = h.spells || [];
    const ps = C_PERS.find(id => sp.includes(id) && SP(id)), bs = sp.includes(C_BEAST) && SP(C_BEAST) ? C_BEAST : null;
    (S.units || []).filter(t => t !== u && t.side !== 'party' && t.civ && B.active(t) && t.c != null && B.dist(t, u) <= 2 && !(t.civ.fCharm) && !['vic', 'sick', 'rcp'].includes(t.civ.jf)).forEach(t => {
      const sid = isBeast(t) ? bs : ps; if (!sid) return; const s = SP(sid), c = cost(h, s);
      L.push({v: 'fcharm', t: t.id, p: sid, label: `${isBeast(t) ? 'Очаровать зверя' : 'Очаровать'}: ${nm(t)}`, title: `«${s.name}»: ${isBeast(t) ? 'зверь уходит с миром' : 'станет говорить как с другом — скажет, что знает'}. Воля — спасбросок.`, grp: 'Чары', dis: powOf(u, h) < c ? `нужно ${c} Силы` : S.acted ? 'Основное действие уже потрачено.' : ''}); }); }
  } catch (e) { if (C.BF_DEBUG) console.error(e); } return L; };

/* ---------- «Заговорить» на поле — ответ на месте ---------- */
C.walkDoX = C.walkDoX || {};
C.walkDoX.ftalk = (S, u, a, t, g0) => { const g = g0 || gOf(); if (!t || !t.civ) return ''; const said = t.civ.fTalk || 0, night = !!S.walk.night, lines = [];
  B.faceTo && B.faceTo(u, t); lines.push({who: 'h', text: said >= 1 ? pk(['Ещё словечко…', 'А вот ещё что спросить хотел[|а]…'].map(x => fx(x, (u.ref || {}).sex === 'f')), u.id + '|' + said) : pk(night ? ['Не пугайся — свои.', 'Тише, тише. Мы с миром.'] : sxOf(t) === 'f' ? ['Бог в помощь, хозяюшка.', 'Доброго дня, добрая женщина.', 'Здравствуй. Дозволь спросить?'] : ['Бог в помощь, добрый человек.', 'Доброго дня. Не помешаем?', 'Здравствуй. Дозволь спросить?'], u.id + '|' + t.id)});
  if (said >= 1 && !t.civ.fCharm) { lines.push({who: 'n', text: fx(pk(HELLO.bye, t.id + '|' + said), sxOf(t) === 'f')}); talkPop(S, t, lines); t.civ.fTalk = said + 1; return ''; }
  if (t.civ.wasFoe) { const W = S.walk, T = W.jfT; const dw = T ? dirWord(u, T) : null;
    lines.push({who: 'n', text: pk(['«Да что там… Свои вы, вижу. Не трону».', '«Эх, и чего я за ними увязался… Слушай сюда».'], t.id)});
    if (dw && !W.jfDone) { W.hints = (W.hints || []).filter(h => h.label !== 'где-то там').concat([{c: T.c, r: T.r, rad: 2, col: '#d8b070', label: 'цель'}]); lines.push({who: 'n', text: `«Наши — ${dw.dir}, ${dw.far}.${W.jfAmb && !W.jfAmb.sprung ? ' На тропе ещё сидят — обойдите стороной.' : ''}» Отметка на миникарте.`}); if (W.jfAmb && !W.jfAmb.sprung) W.jfAmb.known = 1; }
    t.civ.fTalk = said + 1; talkPop(S, t, lines); return ''; }
  if (t.civ.jf === 'sus' && t.civ.fCharm) { const j = g && Q.byId(g, S.walk.jf), guilty = j && t.civ.si === j.culprit;
    lines.push({who: 'n', text: guilty ? pk(['«Ну… я это. Бес попутал. Только не сразу к старосте, а?»', '«Чего уж теперь таить — моих рук дело».'], t.id) : pk(['«Не я это, вот те слово. Сам бы того вора за шиворот взял».', '«Я? Да я в тот день и близко не был».'], t.id)});
    (t.civ.asked = t.civ.asked || {})[u.id] = 1; t.civ.fTalk = said + 1; talkPop(S, t, lines); return ''; }
  if (t.civ.jf === 'kin') lines.push({who: 'n', text: pk(['«Наши с ихними третий год не говорят. Из-за межи всё. Старшего уговорите — тогда и мы уймёмся».', '«Не лезли бы вы. Сами разберёмся… хотя кто разберётся-то».'], t.id)});
  else { lines.push({who: 'n', text: pk(night ? HELLO.night : HELLO.day, t.id + '|' + (g && g.day))});
    const jh = jobHint(S, u, t, g, !!t.civ.fCharm); if (jh) lines.push({who: 'n', text: jh});
    else { let rn = ''; try { rn = C.roadNews ? C.roadNews(g, 'ft|' + t.id) : ''; } catch (e) {} lines.push({who: 'n', text: rn ? `«${fx(String(rn).replace(/^«|»$/g, ''), (u.ref || {}).sex === 'f')}»` : pk(LIFE, t.id)}); } }
  if (t.civ.jf === 'wit' && t.civ.fCharm) t.civ.told = 1;
  t.civ.fTalk = said + 1; talkPop(S, t, lines); return ''; };

/* ---------- очарование ---------- */
C.walkDoX.fcharm = (S, u, a, t) => { const h = u.ref, s = SP(a.p); if (!t || !h || !s) return ''; const c = cost(h, s); if (powOf(u, h) < c) return `Не хватает Силы: нужно ${c}.`;
  h.power = Math.max(0, powOf(u, h) - c); if (u.power != null) u.power = h.power; S.acted = true; S.walk.min = (S.walk.min || 0) + 2;
  let dc = 13; try { dc = B.Spells.dc ? B.Spells.dc(s, u) : 10 + Math.floor((h.level || 1) / 2) + Math.floor(((h.stats && h.stats.cha) || 10) / 2) - 5; } catch (e) {}
  const save = B.saveRoll ? B.saveRoll(t, 'Воля', dc) : R.d(20) >= dc;
  if (save) { lg(S, `${nm(u)} творит «${s.name}» — ${nm(t)} ${isBeast(t) ? 'встряхивается и рычит' : 'хмурится и отступает: чары не легли'}.`, 'bad'); if (!isBeast(t)) t.civ.fTalk = 9; return ''; }
  t.civ.fCharm = 1;
  if (isBeast(t)) { t.civ.hostile = 0; t.civ.calm = 1; lg(S, `${nm(u)} творит «${s.name}». ${nm(t)} опускает голову, нюхает воздух — и уходит в чащу с миром.`, 'buff'); try { t.gone = true; t.c = null; } catch (e) {} return ''; }
  if (isFoe(t)) { t.civ.hostile = 0; t.civ.waiting = 0; t.civ.wasFoe = 1; t.civ.k = 'muzhik'; if (t.civ.grp) t.civ.grp0 = t.civ.grp, t.civ.grp = null; lg(S, `${nm(u)} творит «${s.name}». ${nm(t)} опускает оружие и улыбается, как старому знакомому.`, 'buff'); }
  else lg(S, `${nm(u)} творит «${s.name}». ${nm(t)} теплеет лицом: ${fem(sexOf(t), 'рад', 'рада')} поговорить.`, 'buff');
  t.civ.fTalk = 0; return C.walkDoX.ftalk(S, u, {v: 'ftalk', t: t.id}, t); };

/* ---------- «talk» на поле — никогда не обрывает прогулку (раньше уводило в село) ---------- */
const wd0 = C.walkDo;
C.walkDo = function (S, u, a) { try { if (a && a.v === 'talk' && field(S)) a = Object.assign({}, a, {v: 'ftalk'}); } catch (e) {} return wd0.call(this, S, u, a); };

C.FTALK = {JOBROLE, dirWord};
})(typeof window !== 'undefined' ? window : globalThis);

/* storm.js */
/* Колдовство — «Гроза» как в описании (Ник 8.12: «если лупануть грозой втихаря по засаде — убьёт всех. Оно вешает грозу и она
   случайно бьёт цель молнией раз в ход, а не всех сносит в хлам… если они не поняли, кто кастер, должны бегать в панике,
   и если вас заметят — могут напасть»).
   • Сотворить — тучи встают над кругом (радиус как в описании) до конца боя. Сразу никого не бьёт.
   • Каждый новый круг — d6: на 5–6 молния бьёт одного случайного живого в круге, кроме заклинателя (своих тоже!),
     Ловкость — половина. В лесу у деревьев молния через раз уходит в дерево. Один заклинатель — одна гроза: новая сносит старую.
   • Втихую (скрытный подход): чары творятся шёпотом — тревоги нет. Кто из врагов в этот миг видит заклинателя — поднимает крик.
     Прочие не знают, откуда беда: мечутся, бегут из-под туч, сбиваются в кучу поодаль. Скрытность идёт дальше —
     заметят отряд, как обычно, — тревога и бой.
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !B.Spells) return;
const S_ = B.Spells, BF = B.BF || {};
const ID = 'black_groza';
const nm = u => String((u && u.name) || '').split(',')[0];
const pick = a => a[Math.floor(R.rand() * a.length)];
const live = x => x && !x.dead && !x.gone && x.c != null && x.hp > 0;
const stOn = S => !!(S && S.stealth && S.stealth.on && !S.stealth.alarm);
const isTree = x => !!(x && (x.t === 'tree' || x.t === 'brush'));
const byTrees = (S, u) => { try { const x = B.cell(S, u.c, u.r); if (isTree(x)) return true; return B.neigh(u.c, u.r).map(p => B.cell(S, p.c, p.r)).filter(isTree).length >= 2; } catch (e) { return false; } };
const woods = S => { try { const cs = Object.values(S.field.cells); return cs.filter(isTree).length >= cs.length * 0.12; } catch (e) { return false; } };
const radOf = s => Math.max(1, Math.min(15, Math.round((s && s.area && s.area.size) || 10)));
C.stormsOf = S => (S && S.bfStorms || []).filter(z => z.n > 0);

/* пока творится — площадь пуста (гроза не бьёт сразу), тревоги и шума у заклинателя нет */
const at0 = S_.areaTargets;
S_.areaTargets = function (S, u, s) { if (S && S._grozaCast && s && s.id === ID) { S._grozaAT = 1; return []; } return at0.apply(this, arguments); };
if (BF.alarm) { const al0 = BF.alarm; BF.alarm = function (S) { if (S && S._grozaCast) return; return al0.apply(this, arguments); }; }
if (BF.noise) { const nz0 = BF.noise; BF.noise = function (S) { if (S && S._grozaCast) return; return nz0.apply(this, arguments); }; }
/* ИИ: у кого гроза уже висит — второй раз не зовёт */
if (S_.usableNow) { const un0 = S_.usableNow; S_.usableNow = function (S, u) { const L = un0.apply(this, arguments);
  try { if (u && C.stormsOf(S).some(z => z.by === u.id)) return L.filter(s => s.id !== ID); } catch (e) {} return L; }; }

const panic = (S, f, z) => { if (!f || f.side === 'party' || !f.bfUnaware || f.bfPanic) return false; f.bfPanic = {c: z.c, r: z.r, rad: z.rad};
  if (f.bfWatch === 'sleep') { f.bfWatch = 'idle'; f.bfWoke = 1; if (f.conds) delete f.conds.sleep; } return true; };
const PANIC = ['{n} озирается: «Откуда?! Кто?!» — и не видит никого.', '{n} пятится из-под туч, прикрывая голову руками.', '{n} кричит своим: «Уходим! Небо гневается!»',
  '{n} мечется — молния бьёт рядом, а кто её наслал, не видно.', '{n} шарахается в сторону, не разбирая дороги.'];

const cast0 = S_.cast;
S_.cast = function (S, u, s, target) {
  if (!s || s.id !== ID || !S || !S.units || !S.field) return cast0.apply(this, arguments);
  const sneak = stOn(S), cen = target && target.c != null ? {c: target.c, r: target.r} : {c: u.c, r: u.r};
  const nz = (S.bfNz || []).length, sn = (S.bfSnd || []).length, pw = u.power;
  S._grozaCast = 1; delete S._grozaAT; let res;
  try { res = cast0.apply(this, arguments); } finally { delete S._grozaCast; }
  if (!S._grozaAT) return res; // не сотворилось: под землёй, сорвалось от раны
  delete S._grozaAT;
  /* то, что прозвучало при чарах, слышно из-под туч, а не от заклинателя */
  try { (S.bfNz || []).slice(nz).forEach(n => { n.c = cen.c; n.r = cen.r; }); (S.bfSnd || []).slice(sn).forEach(n => { n.c = cen.c; n.r = cen.r; }); } catch (e) {}
  const rad = radOf(s);
  S.bfStorms = (S.bfStorms || []).filter(z => z.by !== u.id && z.n > 0);
  const z = {c: cen.c, r: cen.r, rad, by: u.id, side: u.side, n: 600, sid: s.id};
  S.bfStorms.push(z);
  B.log(S, pick(['Небо над полем темнеет: тучи сходятся в тяжёлый круг, в них ворчит гром.', 'Ветер стихает, и над полем встаёт чёрная туча — низкая, тяжёлая, с синими прожилками.', 'Тучи наползают ниоткуда и встают над полем кругом; пахнет грозой.']), 'spell',
    'гроза: каждый круг одна молния — в кого попало под тучей, кроме заклинателя; Ловкость — половина');
  try { B.fx(S, {kind: 'cast', el: 'storm', from: {c: cen.c, r: cen.r}, to: {c: cen.c, r: cen.r}, shape: 'radius', size: rad}); } catch (e) {}
  if (sneak && u.side === 'party') {
    /* кто видит заклинателя — тот поднимает крик */
    const cell = B.cell(S, u.c, u.r) || u, seen = [];
    S.units.filter(f => f.side === 'foe' && f.bfUnaware && live(f) && f.bfWatch !== 'sleep').forEach(f => { let m = null; try { m = BF.notice ? BF.notice(S, f, cell) : null; } catch (e) {} if (m == null) return;
      if (B.dist(f, u) <= 3) { seen.push(f); return; } // в трёх шагах шёпот и руки к небу не спрячешь
      const ro = BF.sneakRoll ? BF.sneakRoll(S, u) : {r: R.d(20), tot: R.d(20)}; const v = ro.tot + (BF.cellHide ? BF.cellHide(S, u, cell) : 0);
      if (ro.r === 1 || (ro.r !== 20 && v < (BF.passive ? BF.passive(S, f) : 10) + m + 2)) seen.push(f); });
    if (seen.length && BF.alarm) { BF.alarm(S, seen, false, `${nm(seen[0])} видит, как ${nm(u)} поднимает руки к небу, — и кричит: «Вон он! Колдун!»`); return res; }
    let k = 0; S.units.filter(f => live(f) && B.dist(f, z) <= rad + 3).forEach(f => { if (panic(S, f, z)) k++; });
    if (k) B.log(S, 'Внизу переполох: гром над головой, а кто его позвал — не видно. Люди мечутся, глядят в небо.', '', 'не видели заклинателя — паника, отряд не ищут; заметят — нападут');
  }
  return res;
};

/* удар молнии: в начале каждого круга */
const strike = (S, z) => {
  if (R.d(6) < 5) return;
  const by = S.units.find(x => x.id === z.by), sp = (G.DATA && DATA.spellById && DATA.spellById[z.sid]) || {name: 'Гроза', circle: 2, save: {kind: 'Ловкость', result: 'половина'}};
  const xs = S.units.filter(x => live(x) && x.id !== z.by && B.dist(x, z) <= z.rad);
  if (!xs.length) { B.log(S, pick(['Молния бьёт в пустую землю под тучей — дым и запах горелого.', 'Гром катится по полю; молния уходит в землю, никого не задев.']), 'miss'); return; }
  const t = xs[Math.floor(R.rand() * xs.length)];
  try { B.fx(S, {kind: 'cast', el: 'storm', from: {c: t.c, r: Math.max(0, t.r - 6)}, to: {c: t.c, r: t.r}}); } catch (e) {}
  if (woods(S) && byTrees(S, t) && R.rand() < 0.5) { B.log(S, `Молния бьёт в дерево рядом с ${nm(t)}: щепа, дым, ветки сыплются — ${nm(t)} цел${t.sex === 'f' ? 'а' : ''}.`, 'miss', 'в лесу молния уходит в деревья');
    if (t.side !== 'party') panic(S, t, z); return; }
  let d = R.dice('2d6');
  const dc = by && S_.dc ? S_.dc(sp, by) : 10 + 2 * (sp.circle || 2) + ((by && by.spellMod) || 0);
  const sv = B.saveRoll ? B.saveRoll(t, 'Ловкость', dc) : false; if (sv) d = Math.max(1, Math.floor(d / 2));
  B.log(S, sv ? pick([`Молния бьёт в ${nm(t)}, но ${nm(t)} успевает отпрянуть — задело краем.`, `Удар грома — ${nm(t)} падает наземь, и молния лишь опаляет.`])
    : pick([`Молния с треском бьёт прямо в ${nm(t)}!`, `Из тучи падает огненная плеть — прямо в ${nm(t)}.`, `Вспышка, грохот — молния находит ${nm(t)}.`]), 'hit', `гроза: ${d} урона${sv ? ' (половина: увернулся)' : ''}`);
  const quiet = stOn(S) && t.side !== 'party';
  if (quiet) { const was = t.bfUnaware; S._grozaCast = 1; try { B.damage(S, t, d, sp.name, by && by.side !== t.side ? by : null); } finally { delete S._grozaCast; } if (was && live(t)) t.bfUnaware = 1; }
  else B.damage(S, t, d, sp.name, by && by.side !== t.side ? by : null);
  if (stOn(S)) { let k = 0; S.units.filter(f => live(f) && B.dist(f, z) <= z.rad + 2).forEach(f => { if (panic(S, f, z)) k++; });
    const p = S.units.filter(f => f.bfPanic && live(f) && f.side !== 'party'); if (p.length && R.rand() < 0.6) B.log(S, pick(PANIC).replace('{n}', nm(pick(p))), '', ''); }
  try { if (B.checkEnd) B.checkEnd(S); } catch (e) {}
};
const next0 = B.next;
B.next = function (S) {
  const r0 = S && S.round, st0 = S && S.stealth && S.stealth.on;
  const res = next0.apply(this, arguments);
  try { if (S && !S.over && (S.round !== r0 || (S.stealth && S.stealth.on) !== st0) && (S.bfStorms || []).length) {
      S.bfStorms.forEach(z => { if (z.n > 0 && !S.over) { z.n--; strike(S, z); } }); S.bfStorms = S.bfStorms.filter(z => z.n > 0); } } catch (e) { if (C && C.BF_DEBUG) console.error(e); }
  return res;
};

/* паника: не знают, кто наслал, — бегут из-под туч, потом жмутся поодаль; отряд замечают, как обычно */
const ai0 = B.ai;
B.ai = function (S, u) {
  if (!u || !u.bfPanic || !stOn(S) || !u.bfUnaware || u.side === 'party' || !B.active(u)) return ai0.apply(this, arguments);
  try { const P = u.bfPanic, d0 = B.dist(u, P);
    if (d0 <= P.rad + 1) { const reach = B.reach(S, u); let best = null;
      for (const k in reach) { const x = reach[k]; if (B.unitAt(S, x.c, x.r)) continue; const v = B.dist(x, P) * 3 - (x.cost || 0) * 0.2 + R.rand(); if (!best || v > best.v) best = {c: x.c, r: x.r, v}; }
      if (best && B.dist(best, P) > d0) B.move(S, u, best.c, best.r); }
    u.bfLook = Math.floor(R.rand() * 6) * 60 - 180; // озирается
    if (BF.sentry && B.active(u) && u.bfUnaware) BF.sentry(S, u);
  } catch (e) { if (C && C.BF_DEBUG) console.error(e); }
  S.acted = true; };
/* тревога — паника кончилась, теперь знают, кого бить */
if (BF.alarm) { const al1 = BF.alarm; BF.alarm = function (S) { const r = al1.apply(this, arguments); try { if (S && !S._grozaCast) S.units.forEach(f => { if (f.bfPanic && !f.bfUnaware) delete f.bfPanic; }); } catch (e) {} return r; }; }

/* описание */
try { const s = G.DATA && DATA.spellById && DATA.spellById[ID]; if (s && !/втихую/.test(s.effect || ''))
  s.effect = String(s.effect || '') + ' Сразу не бьёт никого: тучи стоят до конца боя. Сотворённая втихую — враги не знают, кто её наслал, и мечутся в панике; заметят отряд — нападут.'; } catch (e) {}
G.B = B;
})(typeof window !== 'undefined' ? window : globalThis);

/* cover.js */
/* Колдовство — укрытость (Ник 10.12: «чтобы от процента повреждения одежды непогода на тебя влияла, и по герою было ясно,
   что одежды почти не остаётся»).
   • C.coverOf(h): 3 — одет, 2 — потрёпан, 1 — полуголый (лохмотья), 0 — гол (рваньё). Доспех на теле держит не ниже «потрёпан»;
     плащ прикрывает дыры (+1). Нет наряда вовсе — считаем одетым (простая одежда без учёта).
   • В пути в непогоду: дождь и ливень — у полуголого падает дух, может простыть; снег и метель — холод: раны от мороза,
     дух вниз, простуда почти наверняка. Потрёпанным достаётся только в ливень и метель.
   • Город: на полуголого косятся (как на лесную в рванине — хуже речь и торг), стража присматривается. В селе жалеют.
   • Наёмники ворчат, если в отряде кто-то в рванье. Слово на листе — C.coverWord (hero_prose.js). Числа — C.COVER. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.pass) return;
C.COVER = Object.assign({WET_COLD: 0.15, DOWNPOUR2: 0.1, SNOW_COLD: 0.35, BLIZ2: 0.15, GRUMBLE: 0.2}, C.COVER || {});
const K = () => C.COVER;
const F = (h, m, f) => (h && h.sex === 'f' ? f : m);
const first = n => String(n || '').split(' ')[0];
const WET = {rain: 1, downpour: 2}, COLD = {snow: 1, blizzard: 2};
C.coverOf = function (h) { if (!h || !h.eq) return 3; let c = 3;
  if (h.eq.dress && C.dressCond) { const d = C.dressCond(h); c = d >= 50 ? 3 : d >= 20 ? 2 : d >= 6 ? 1 : 0; }
  if (h.eq.body) c = Math.max(c, 2);
  if (c < 3 && h.eq.cloak) { const cc = C.gearCond ? C.gearCond(h, 'cloak') : 100; if (cc >= 30) c += 1; }
  return Math.min(3, c); };
const wxOf = g => { try { return C.weather ? C.weather(g) : 'clear'; } catch (e) { return 'clear'; } };
C.coverWord = function (g, h) { const c = C.coverOf(h), wx = wxOf(g), bad = WET[wx] || COLD[wx];
  if (c <= 1 && COLD[wx]) return `На холоде в этом рванье ${F(h, 'он', 'она')} синеет — продувает насквозь, зуб на зуб не попадает.`;
  if (c <= 1 && WET[wx]) return `Промок${F(h, '', 'ла')} до нитки: лохмотья липнут к телу, от дождя не спрячешься.`;
  if (c <= 1) return 'Случись ненастье — в таком не согреться.';
  if (c === 2 && bad === 2) return 'Зябко: потрёпанная одежда плохо держит непогоду.';
  if (c === 3 && bad) return `Одет${F(h, '', 'а')} по погоде.`;
  return ''; };
const party = g => (C.alive(g) || []).concat((g.mercs || []).filter(m => m && !m.dead));
const onRoadOf = g => !!g.pos && !(g.posNode && g.posNode === g.loc) || g.travelDay === g.day;
/* непогода в пути */
{ const ps0 = C.pass; C.pass = function (g) { const d0 = g && g.day; const wx = g ? wxOf(g) : 'clear'; const r = ps0.apply(this, arguments);
  try { if (g && !g.net && g.heroes && g.day > d0 && onRoadOf(g)) { const nd = Math.min(3, g.day - d0); party(g).forEach(h => { const c = C.coverOf(h); if (c >= 3) return;
      const wet = WET[wx] || 0, cold = COLD[wx] || 0; if (!wet && !cold) return; if (c === 2 && wet < 2 && cold < 2) return;
      const L = []; let sick = 0;
      if (cold && c <= 1) { const dmg = Math.min(Math.max(0, (h.hp || 1) - 1), nd * (cold === 2 ? R.d(4) + R.d(4) : R.d(4))); if (dmg > 0) { h.hp -= dmg; L.push('мороз жжёт голую кожу'); } sick = K().SNOW_COLD; }
      else if (cold) sick = K().BLIZ2; else if (c <= 1) sick = K().WET_COLD * wet; else sick = K().DOWNPOUR2;
      if (c <= 1 && h.kind !== 'merc' && C.spiritAdd) { try { C.spiritAdd(g, -1, '', h); L.push(cold ? 'зуб на зуб не попадает' : 'промок до нитки'); } catch (e) {} }
      if (C.ailAdd && R.rand() < Math.min(0.9, sick * nd) && !(C.ailsOf && C.ailsOf(h).some(a => a.id === 'kashel'))) { try { C.ailAdd(g, h, 'kashel', 1); } catch (e) {} }
      if (L.length) C.note(g, `${h.name} в ${c === 0 ? 'рванье' : 'лохмотьях'} ${cold ? 'на холоде' : 'под дождём'}: ${L.join(', ')}.`); });
    /* наёмники ворчат */
    const rag = party(g).filter(h => C.coverOf(h) <= 1), M = (g.mercs || []).filter(m => m && !m.dead && C.coverOf(m) >= 2);
    if (rag.length && M.length && R.rand() < K().GRUMBLE) { const m = M[0], o = rag.find(x => x !== m) || rag[0];
      C.note(g, `${first(m.name)} ворчит: «${o === m ? 'Платите, а одеться не на что' : `Глянь на ${first(o.name)}: идём, как погорельцы`}. Люди смеются, и в корчму таких не пускают»`); } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; }; }
/* в городе косятся — как на лесную в рванине (dress_charm.js: R.skill → C.forestRags) */
const inTown = g => { try { const n = C.CAMPS[g.camp].map.nodes[g.loc]; return !!(n && /город|крепость|острог|торг/.test(n.kind || '')); } catch (e) { return false; } };
if (C.forestRags) { const fr0 = C.forestRags; C.forestRags = (g, h) => fr0(g, h) || (!!g && inTown(g) && C.coverOf(h) <= 1); }
{ const so = C.sceneOf; C.sceneOf = function (g, id) { const sc = so.apply(this, arguments);
  try { if (!sc || !g || g.net) return sc; const n = C.CAMPS[g.camp].map.nodes[g.loc]; if (!n || n.scene !== id) return sc;
    const rag = party(g).filter(h => C.coverOf(h) <= 1); if (!rag.length) return sc; const k = g.loc + '|' + g.day; g.cvSeen = g.cvSeen || {}; if (g.cvSeen[k]) return sc; g.cvSeen[k] = 1;
    const acc = h => { try { return (C.Q && C.Q.decl ? C.Q.decl(first(h.name), h.sex).a : '') || first(h.name); } catch (e) { return first(h.name); } }; const nm = rag.map(acc).join(' и '), many = rag.length > 1;
    sc.lines = (sc.lines || []).concat([['n', inTown(g) ? `На ${nm} косятся: в таком рванье по городу ходят нищие да беглые. Стражник у ворот провожает ${many ? 'их' : F(rag[0], 'его', 'её')} долгим взглядом. Швея нашла бы что предложить.`
      : `В селе на ${nm} глядят с жалостью. Какая-то баба качает головой: «Ох, горемык${many ? 'и' : 'а'}… И где ж ${many ? 'вас' : F(rag[0], 'тебя', 'тебя')} так обобрали?»`]]); } catch (e) {}
  return sc; }; }
})(typeof window !== 'undefined' ? window : globalThis);
/* ---------- переодевание (Ник 10.12: «защиту от дождя и холода учти — в открытой местности пусть герой переодевается»):
   в пути в дождь, снег, метель — из сумы надевают наряд, что лучше греет (и плащ, если не надет); в селе и городе в погожий день —
   обратно в прежний (наряд плясуньи, шелка, листья). Наёмники — так же. Без DOM. */
(function (G) { const R = G.R, C = G.C; if (!R || !C || !C.pass || !C.coverOf) return;
  const BAD = {rain: 1, downpour: 1, snow: 1, blizzard: 1};
  const covWith = (h, id) => { const o = h.eq.dress; h.eq.dress = id; let c = 0; try { c = C.coverOf(h); } finally { h.eq.dress = o; } return c; };
  const dressesIn = h => [...new Set((h.inv || []).filter(id => { try { return C.wearSlotOf && C.wearSlotOf(R.item(R.baseId ? R.baseId(id) : id)) === 'dress' && (!C.dressSex || !C.dressSex(id) || C.dressSex(id) === h.sex); } catch (e) { return false; } }))];
  const wxOf = g => { try { return C.weather ? C.weather(g) : 'clear'; } catch (e) { return 'clear'; } };
  const town = g => { try { const n = C.CAMPS[g.camp].map.nodes[g.loc]; return !!n && /город|село|подворье|стан|крепость/.test(n.kind || '') && !(g.pos && g.posNode !== g.loc); } catch (e) { return false; } };
  C.coverSwap = function (g) { if (!g || g.net) return []; const out = [], wx = wxOf(g), team = (C.alive(g) || []).concat((g.mercs || []).filter(m => m && !m.dead));
    team.forEach(h => { if (!h.eq || h.bare) return; const cur = C.coverOf(h);
      if (BAD[wx] && !town(g) && cur < 3) { let best = null, bc = cur; dressesIn(h).forEach(id => { if (id === h.eq.dress) return; const c = covWith(h, id); if (c > bc) { bc = c; best = id; } });
        if (best) { if (!h.dressFair) h.dressFair = h.eq.dress || ''; h.eq.dress = best; out.push(`${h.name} ${h.sex === 'f' ? 'переоделась' : 'переоделся'}: ${(R.item(best) || {}).name || 'тёплое'} — в такую погоду иначе не дойти.`); }
        if (!h.eq.cloak) { const ck = (h.inv || []).find(id => { try { return C.wearSlotOf && C.wearSlotOf(R.item(R.baseId ? R.baseId(id) : id)) === 'cloak'; } catch (e) { return false; } }); if (ck) { h.eq.cloak = ck; out.push(`${h.name} накидывает плащ.`); } }
        return; }
      if (h.dressFair != null && !BAD[wx] && town(g)) { const back = h.dressFair; delete h.dressFair; if (back && (h.inv || []).includes(back) && back !== h.eq.dress) { h.eq.dress = back; out.push(`${h.name} ${h.sex === 'f' ? 'снова надела' : 'снова надел'} ${((R.item(back) || {}).name || 'своё').toLowerCase()}.`); } } });
    out.forEach(t => C.note(g, t)); return out; };
  const ps0 = C.pass; C.pass = function (g) { try { C.coverSwap(g); } catch (e) {} const r = ps0.apply(this, arguments); try { C.coverSwap(g); } catch (e) {} return r; };
})(typeof window !== 'undefined' ? window : globalThis);

/* hero_prose.js */
/* Колдовство — каким героя видно (Ник 10.12: «телосложение не пиши как есть, а красиво и литературно; там же пиши литературно
   про запахи, грязь, рваную одежду, проклятие — текстом, а не иконкой; там же про усталость, голод, болезни — литературно, а не статусами»).
   C.heroProse(g, h) → абзац. C.heroProseCovers(g, h, x) — эту метку «Состояния» абзац уже рассказал (чип не нужен).
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
const F = (h, m, f) => (h && h.sex === 'f' ? f : m);
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
const hsh = s => { let x = 7; for (const ch of String(s)) x = (x * 31 + ch.charCodeAt(0)) >>> 0; return x; };
const pk = (a, s) => a[hsh(s) % a.length];

const BUILD = {
  hudaya: ['Худа, тонка в кости — кажется, ветер унесёт.', 'Худенькая, остроплечая; рубаха на ней висит, как на колу.'],
  stroynaya: ['Стройна и легка на ногу — идёт, будто травы не мнёт.', 'Стройна, как молодая берёзка.'],
  izyash: ['Изящна: тонкие запястья, точёная шея, и пальцы — хоть на гуслях играть.'],
  podzhar: ['Поджара и суха, как гончая перед охотой.'],
  krepkaya: ['Крепко сбита: плечи — хоть коромысло на них, руки привычны к работе.'],
  ladnaya: ['Ладная — всё в ней к месту, всё как надо.'],
  polnogr: ['Полногруда, и рубаха на груди ей всегда тесновата.'],
  statnaya: ['Статна — ростом и осанкой хоть в княжеский терем.'],
  pyshnaya: ['Пышна телом, мягка и округла, как сдобный каравай.'],
  figur: ['Фигуриста: высокая полная грудь, тонкий стан, крутые бёдра — мужики на торгу шеи сворачивают.', 'Фигуриста — грудь налитая, в поясе тонка, крута в бёдрах; и знает это.'],
  zhil: ['Жилист и сух — одни жилы да мослы, а силы на троих.'],
  statny: ['Статен, широк в плечах, держится прямо, как на смотру.'],
  dorodny: ['Дороден и тяжёл — лавка под ним скрипит, а в драке его не сдвинешь.'],
  krepky: ['Крепок, как дубовый кряж: шея бычья, ладони — лопатами.']
};
const DRESS = h => { const id = h.eq && h.eq.dress; if (!id || !C.dressCond) return ''; const c = C.dressCond(h), nm = ((R.item(id) || {}).name || 'наряд').replace(/\s*\(.*\)/, '').toLowerCase();
  if (C.coverOf && C.coverOf(h) === 0) return F(h, 'От наряда остались клочья — считай, гол.', 'От наряда остались клочья — считай, нагая, прикрыться нечем.');
  if (c < 6) return `${cap(nm)} — одно рваньё: клочья на плечах да лоскут на бёдрах, сквозь прорехи видно тело.`;
  if (c < 20) return `${cap(nm)} — в лохмотьях: подол клочьями, рукава нет, в прорехах светится тело.`;
  if (c < 50) return `${cap(nm)} потрёпан${/ая$|а$/.test(nm.split(' ')[0]) ? 'а' : ''}: дыры на локтях, рукав держится на честном слове.`;
  if (c < 80) return `${cap(nm)} поношен${/ая$|а$/.test(nm.split(' ')[0]) ? 'а' : ''} — потёртые локти, обтрёпанный подол.`;
  return ''; };
const GRIME = [null,
  h => F(h, 'На лице дорожная пыль, волосы сбились.', 'На лице дорожная пыль, коса растрепалась.'),
  h => F(h, 'Давно не видал бани: от него тянет потом и дымом костров.', 'Давно не видала бани: от неё тянет потом и дымом костров.'),
  h => F(h, 'Грязь въелась в кожу; запах конского пота и немытого тела слышен за три шага — собаки и те косятся.', 'Грязь въелась в кожу, волосы свалялись; запах пота и дыма слышен за три шага.')];
const HEX_K = {suhota: h => `На ${F(h, 'нём', 'ней')} порча — сухота: будто кто-то по ночам пьёт из ${F(h, 'него', 'неё')} силы, руки и ноги ватные.`,
  neud: h => `На ${F(h, 'нём', 'ней')} порча — неудача: всё валится из рук, ремни лопаются, монеты катятся в щели.`,
  koshmar: h => `На ${F(h, 'нём', 'ней')} порча — кошмары: каждую ночь одно и то же чужое лицо в дыму.`,
  hvor: h => `На ${F(h, 'нём', 'ней')} порча — дурная хворь: ломит тело, бросает в жар, и отвары не берут.`};
const HEX_U = {suhota: h => `С утра руки и ноги ватные, и ${F(h, 'сам он', 'сама она')} не поймёт, отчего.`, neud: h => 'Последние дни всё валится из рук — не к добру это.',
  koshmar: h => `Плохо ${F(h, 'спит', 'спит')}: снится чужое лицо в дыму.`, hvor: h => 'Ломит тело и бросает в жар, а знахарские отвары не помогают.'};
const SPIRIT = {'-3': h => `Сломлен${F(h, '', 'а')}: смотрит в одну точку и не слышит, когда зовут.`, '-2': h => `Пал${F(h, '', 'а')} духом — ходит понурив голову.`,
  '-1': h => `${F(h, 'Хмур', 'Хмура')}, слова не вытянешь.`, 2: h => `Бодр${F(h, '', 'а')} и весел${F(h, '', 'а')}, глаза блестят.`, 3: h => `Воодушевлён${F(h, '', 'а')} — кажется, горы свернёт.`};
const FATIGUE = [null, h => `Глаза слипаются — ${F(h, 'он', 'она')} давно не спал${F(h, '', 'а')} толком.`, h => `Измотан${F(h, '', 'а')}: под глазами тени, руки тяжёлые.`, h => 'Валится с ног — того и гляди уснёт на ходу.'];

C.heroProse = function (g, h) { const L = []; if (!h) return ''; try {
  const b = C.buildOf ? C.buildOf(g, h) : null; if (b && BUILD[b]) L.push(pk(BUILD[b], h.id || h.name));
  const d = DRESS(h); if (d) L.push(d);
  const gs = C.grimeStage ? C.grimeStage(h) : 0; if (gs && GRIME[gs]) L.push(GRIME[gs](h));
  if (C.coverOf && C.coverWord && g) { const cw = C.coverWord(g, h); if (cw) L.push(cw); }
  const hp = h.hp != null && h.hpMax ? h.hp / h.hpMax : 1; if (hp < 0.35) L.push(`Изранен${F(h, '', 'а')} — повязки набухли кровью, каждый шаг даётся с трудом.`); else if (hp < 0.7) L.push('Свежие раны ноют под повязками.');
  const at = C.ailText ? C.ailText(h) : ''; if (at) L.push(cap(at) + '.');
  if (h.hunger) L.push(h.hunger >= 2 ? `Голодает который день — скулы заострились, руки дрожат.` : 'Живот подвело от голода.');
  const f = g && C.fatigue ? C.fatigue(g) : 0; if (f && FATIGUE[f]) L.push(FATIGUE[f](h));
  if (h.drunk > 0.2 && C.drunkWord) L.push(C.isDrunk && C.isDrunk(h) ? `Пьян${F(h, '', 'а')} — язык заплетается, ноги идут не туда.` : `Навеселе — щёки горят, ${F(h, 'он', 'она')} улыбается без причины.`);
  if (C.curseList && g) C.curseList(g, h).forEach(x => { if (x.kind === 'priv') { if (x.known) L.push('На ' + F(h, 'нём', 'ней') + ' приворот: тянет не сердце, а чужая ворожба.'); return; }
    L.push(x.known ? (HEX_K[x.kind] || HEX_K.suhota)(h) : (HEX_U[x.kind] || HEX_U.suhota)(h)); });
  if (C.heroCurses && C.heroCurses(h).length) L.push('На надетой вещи лежит проклятие — не снять без обряда.');
  const sp = C.spiritOf ? C.spiritOf(h) : 0; if (SPIRIT[sp]) L.push(SPIRIT[sp](h));
} catch (e) { if (C.BF_DEBUG) console.error(e); } return L.join(' '); };

/* что абзац уже сказал — чипы не нужны */
C.heroProseCovers = function (g, h, x) { const t = String((x && x.t) || ''); if (!t) return false;
  if (/^(голод|хворь|увечье|хворь, увечье|проклят|приворот|не по руке)/.test(t) || /^порча/.test(t)) return true;
  if ((C.FATIGUE_RU || []).includes(t)) return true; try { if (C.drunkWord && h.drunk > 0.2 && t === C.drunkWord(h)) return true; if (C.grimeWord && t === C.grimeWord(h)) return true; } catch (e) {}
  return false; };
})(typeof window !== 'undefined' ? window : globalThis);

/* cook_teach.js */
/* Колдовство — корчмарь учит поварскому делу (Ник 10.12: «нигде за шесть глав не натыкался на кулинаров разного уровня.
   Расставь корчмарям кнопочку поучиться кулинарии — от одной до четырёх ступеней в зависимости от уровня города»).
   • В корчме, у стола с едой («Поучиться у кухарки») — «Учиться поварскому делу у корчмаря».
   • Выше какой ступени здесь не научат: село, подворье, стан — «обучен»; малый город (ставка) — «профессионал»;
     город с кварталами — «мастер»; большой город у воды или стольный — «эксперт».
   • Учёба по общим правилам наук (очки, серебро, дни — profs.js). Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.sceneOf || !C.profNext || !C.learnProf) return;
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
C.cookTeachCap = g => { const n = nodes(g)[g.loc]; if (!n) return 0; if (n.kind !== 'город') return 1;
  let city = false; try { city = C.isCity ? C.isCity(g) : true; } catch (e) {} if (!city) return 2;
  let big = /стольн|княж|верхний город|двор владычицы/i.test(n.name || ''); try { if (!big && C.cityQuarters) big = C.cityQuarters(g).includes('pristan'); } catch (e) {}
  return big ? 4 : 3; };
const WHO = ['', 'корчмарь в селе', 'корчмарь в малом городе', 'корчмарь в городе', 'корчмарь в большом городе'];
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || id !== 'tavern_food' || !g || !Array.isArray(sc.choices)) return sc; const cap = C.cookTeachCap(g); if (!cap) return sc;
    const hs = C.alive(g), i0 = Math.max(900000, ...sc.choices.map(c => c.i || 0)) + 1; let i = i0;
    sc.lines = (sc.lines || []).concat([['n', cap >= 3 ? 'Корчмарь кивает на кухню: «Поварскому делу у меня учатся всерьёз — котлы большие, гостей много. Плати — покажу».' : 'Корчмарь пожимает плечами: «Щи сварить да хлеб испечь — научу. А дальше — в город, там повара почище».']]);
    hs.forEach(h => { const n = C.profNext(h, 'povar'), nm = hs.length > 1 ? h.name + ': ' : '', tn = C.TIER_NAME || [];
      if (n.err && !n.t) return;
      const lbl = `${nm}учиться поварскому делу у корчмаря → ${tn[n.t] || ''}`;
      if (n.t > cap) { sc.choices.push({i: i++, label: lbl, own: h.id, if: () => false, off: `Здесь выше «${tn[cap]}» не научат — ищи повара в городе побольше`}); return; }
      if (n.err) { sc.choices.push({i: i++, label: lbl, own: h.id, if: () => false, off: n.err}); return; }
      sc.choices.push({i: i++, label: `${lbl} — ${R.priceText(n.fee)}`, own: h.id, if: g2 => g2.purse >= n.fee, off: () => 'не хватает серебра',
        do: g2 => { const hh = C.alive(g2).find(x => x.id === h.id); if (!hh) return 'tavern_food'; const r = C.learnProf(g2, hh, 'povar', {mentor: true}); g2.tavLast = r.err ? r.err : r.text; return 'tavern_food'; }}); });
  } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
/* подсказка «где учат» — теперь в корчме */
if (C.profWhere) { const pw0 = C.profWhere; C.profWhere = id => (id === 'povar' ? 'корчмарь (в городе — выше ступень)' : pw0(id)); }
C.COOK_TEACH_WHO = WHO;
})(typeof window !== 'undefined' ? window : globalThis);

/* gear_noise.js */
/* Колдовство — вещи шумят (Ник 10.12: «учтены ли штрафы шума от предметов?»).
   Было: шаг громче только от тяжёлого доспеха, обуви и коня (bf_search.js: BF.stepNoise); пояс, колокольчик, «бесшумность»
   на доспехе влияли лишь на проверку Скрытности, а то, на сколько шагов тебя слышат враги, не меняли.
   Стало — в шаге (на сколько шагов слышно):
   • пояс: ратный с кольцами звякает, ремень поскрипывает (belt_slot.js: noise);
   • железо на руках и ногах (кольчужные рукавицы, поножи), большой или окованный щит — бряцают;
   • колокольчик в суме — звенит; гусли за спиной — гудят струнами;
   • «Бесшумность» на доспехе или обуви — глушит шаг; мягкие сапоги — уже учтены.
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C;
if (!R || !B || !B.BF || !B.BF.stepNoise) return;
const BF = B.BF, base = id => { try { return R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
const it = id => { try { return id ? R.item(base(id)) : null; } catch (e) { return null; } };
const METAL = /kolchuzh|plast|zhelez|kovan|stal|cheshu|bron|naruch/;
C.gearNoise = function (h) { if (!h || !h.eq) return 0; let n = 0; const eq = h.eq;
  try { if (C.beltNoise) n += C.beltNoise(h) * 0.5; } catch (e) {}
  ['hands', 'legs'].forEach(k => { if (eq[k] && METAL.test(String(base(eq[k])))) n += 0.5; });
  const sh = it(eq.shield); if (sh && ((sh.weight_kg || 0) >= 6 || METAL.test(String(sh.id)))) n += 0.5;
  const inv = h.inv || []; if (inv.some(x => base(x) === 'bz_kolokolchik')) n += 1.5; if (inv.some(x => /^gusli/.test(String(base(x))))) n += 0.5;
  try { if (C.sumProp) n -= C.sumProp(h, 'besshumnost', ['body', 'feet', 'legs']); } catch (e) {}
  return n; };
const sn0 = BF.stepNoise;
BF.stepNoise = function (u) { const n = sn0.apply(this, arguments); try { return Math.max(1, n + C.gearNoise(u && u.ref)); } catch (e) { return n; } };
/* круг шума на прогулке — из того же счёта */
if (C.walkNoiseR) { const wn0 = C.walkNoiseR; C.walkNoiseR = function (S, u) { const r = wn0.apply(this, arguments); try { return Math.max(0, Math.round(r + C.gearNoise(u && u.ref))); } catch (e) { return r; } }; }
/* и Скрытность: колокольчик и железо на руках-ногах мешают таиться (пояс и бесшумность — уже в belt_slot.js, magic.js) */
{ const sk0 = R.skill; R.skill = function (h, skill) { let v = sk0.apply(this, arguments);
  try { if ((skill === 'Скрытность' || skill === 'Бесшумность') && h && h.eq && h.kind !== 'merc') { const inv = h.inv || []; if (inv.some(x => base(x) === 'bz_kolokolchik')) v -= 1;
    ['hands', 'legs'].forEach(k => { if (h.eq[k] && METAL.test(String(base(h.eq[k])))) v -= 1; }); } } catch (e) {}
  return v; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* east_dress.js */
/* Колдовство — восточные наряды (Ник 10.12, листы 125–127: «добавь новые наряды портным в продаже; раздай в публичные дома
   женщинам, которые сбегают с тобой; по лору ты знаешь, кому такие наряды раздать — у нас есть народы восточного типа»).
   • Восемь женских нарядов по лестнице богатства (f_east_1…8) — у швеи «Сшить наряд…», заморский крой: в селе до доброго,
     в городе — до богатого и боярского (как и свои). Ступени — как у своих нарядов (dress_gifts.js: C.DRESS_T).
   • Носят их южнобережки и степнячки: жительницы на прогулке (их народ — по жителю; в Поморье, Степи и Империи — чаще),
     наёмницы этих народов без своего наряда.
   • Четыре запашных наряда плясуний (f_dancer_1…4) — у девиц весёлого дома: на прогулке и у той, что ушла с отрядом.
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C, I = G.DATA && G.DATA.items;
if (!R || !C || !I || !C.DRESS_T || !C.WEAR) return;
const ZM = 100;
const hsh = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; };
const EAST = [
  ['nar_east1', 'f_east_1', 1, 'Запашное платье с шароварами', 'Простое запашное платье южных сёл, тканый кушак, тёмные шаровары. Так ходят в Южнобережье и на степных кочевьях.'],
  ['nar_east2', 'f_east_2', 2, 'Запашной лиф и шаровары с монистами', 'Ржавый запашной лиф, бирюзовые шаровары, пояс с медными монетками — так одеваются певуньи караванов.'],
  ['nar_east3', 'f_east_3', 3, 'Вышитый елек и полосатые шаровары', 'Бирюзовый вышитый елек с застёжками, полосатые шаровары, тканый кушак, серьги-кольца. Наряд горожанки с юга.'],
  ['nar_east4', 'f_east_4', 4, 'Суконный антерий с серебряным поясом', 'Вишнёвое сукно, золотая тесьма, серебряный пояс, расшитая шапочка. Так ходят жёны степных и поморских купцов.'],
  ['nar_east5', 'f_east_5', 4, 'Шёлковый антерий изумрудный', 'Изумрудный шёлк с золотыми цветами по подолу, расшитый кушак, бархатная шапочка с кистью.'],
  ['nar_east6', 'f_east_6', 5, 'Бархатный биндаллы с золотым шитьём', 'Сапфировый бархат, тяжёлое золотое шитьё, высокая шапочка под шёлковой накидкой — наряд знатной горянки.'],
  ['nar_east7', 'f_east_7', 5, 'Придворный шёлк с поясом из монет', 'Шафрановый и лиловый шёлк, жемчуг по лифу, золотой пояс из монет и тонкая цепочка на лбу.'],
  ['nar_east8', 'f_east_8', 5, 'Парчовый трёхполый антерий с соболем', 'Червонная парча, шуба на соболях, пояс с яхонтами, высокий убор с жемчугом и долгой накидкой. Наряд ханши.'],
];
const DANCE = [
  ['nar_tanc1', 'f_dancer_1', 'Запашной наряд плясуньи, ржавый'], ['nar_tanc2', 'f_dancer_2', 'Запашной наряд плясуньи, бирюзовый'],
  ['nar_tanc3', 'f_dancer_3', 'Запашной наряд плясуньи, червлёный'], ['nar_tanc4', 'f_dancer_4', 'Запашной наряд плясуньи, лиловый']];
const FX = {1: 'простой наряд', 2: 'добрый наряд', 3: 'нарядно — по-праздничному у простых людей', 4: 'богатый наряд — купцы и знать смотрят приветливее', 5: 'знатный наряд — знать признаёт за свою'};
const PRICE = {1: 1, 2: 5, 3: 20, 4: 80, 5: 400};
const BODY = {};
EAST.forEach(([id, body, t, n, notes], i) => { if (!I[id]) I[id] = {_t: 'g', id, category: 'одежда', name: n, price: Math.round(PRICE[t] * (i === 7 ? 1.6 : i === 4 ? 1.3 : 1) * 1.1) * ZM, weight_kg: t >= 5 ? 3 : 1, notes, dressSex: 'f'};
  C.DRESS_T[id] = t; C.WEAR[id] = {slot: 'dress', fx: FX[t] + '; заморский крой'}; BODY[id] = body; });
DANCE.forEach(([id, body, n]) => { if (!I[id]) I[id] = {_t: 'g', id, category: 'одежда', name: n, price: 6 * ZM, weight_kg: 1, notes: 'Запашной лиф, шаровары или юбка в разрезах, медные мониста на поясе. В таком пляшут в весёлом доме — и в таком же уходят оттуда.', dressSex: 'f'};
  C.DRESS_T[id] = 2; C.WEAR[id] = {slot: 'dress', fx: 'наряд плясуньи: на пиру и в корчме глядят во все глаза, знать косится'}; BODY[id] = body; });
C.EAST_DRESS = EAST.map(x => x[0]); C.DANCE_DRESS = DANCE.map(x => x[0]); C.EAST_BODY = BODY;
const has = b => { try { const A = (typeof window !== 'undefined' && window.ATLAS) || G.ATLAS; if (!A || !A.heroes) return C.DOLL_TEST !== false; return !!A.heroes[b + '_stand']; } catch (e) { return false; } };
const base = id => { try { return R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
const EASTP = ['yuzhnober', 'stepnyak'];
/* ---------- кукла: наряд → тело ---------- */
if (B && B.lookFor) { const lf0 = B.lookFor; B.lookFor = function (h, D) { const L = lf0.apply(this, arguments);
  try { if (!L || !h || h.bare || (D && D.body) || h.sex !== 'f') return L; const eq = h.eq || {};
    const b = eq.dress && BODY[base(eq.dress)]; if (b && has(b)) return Object.assign({}, L, {base: b, tint: null, wear: L.wear && /^f_dancer_/.test(b) ? Object.assign({}, L.wear, {soft: 1}) : L.wear});
    /* наёмница восточного народа без своего наряда — в своём */
    if (!eq.dress && h.kind === 'merc' && EASTP.includes(h.people) && /^f_(under_|dress)/.test(L.base || '')) { const t = Math.min(7, Math.floor(((h.level || 1) - 1) / 2)), eb = 'f_east_' + (1 + (hsh(h.id || h.name) % 2 ? Math.min(7, t) : Math.max(0, t - 1))); if (has(eb)) return Object.assign({}, L, {base: eb, tint: null}); }
  } catch (e) {} return L; }; }
/* ---------- жительницы на прогулке ---------- */
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
const RANKT = {nobl: 6, boyar: 7, kupec: 4, master: 3, rich: 5};
if (C.walkSetup) { const ws0 = C.walkSetup; C.walkSetup = function (S, g) { const r = ws0.apply(this, arguments);
  try { if (!g || !S || !S.units) return r; const n = nodes(g)[g.loc] || {}, south = ['ber', 'step'].includes(n.reg || ''), ppl = C.tfPeople ? C.tfPeople(g, g.loc) : [];
    S.units.forEach(u => { if (!u.civ || !u.look || u.side === 'foe' || u.civ.hostile) return; const fb = u.look.base; if (!/^f_(dress|maiden)/.test(fb || '')) return; const k = hsh(u.name || u.id);
      if (u.civ.svc === 'vesely' || /девиц[аы] весёлого|из весёлого дома/.test(u.name || '')) { const b = 'f_dancer_' + (1 + k % 4); if (has(b)) u.look = Object.assign({}, u.look, {base: b, tint: null}); return; }
      const p = u.civ.tf ? ppl.find(x => x.id === u.civ.tf) : null, east = (p && EASTP.includes(p.ppl)) || (south && k % 10 < 7); if (!east || u.civ.maiden && !south) return;
      const t = p && RANKT[p.rank] != null ? RANKT[p.rank] : n.kind === 'город' ? 2 + k % 3 : k % 3; const b = 'f_east_' + (1 + Math.min(7, t)); if (has(b)) u.look = Object.assign({}, u.look, {base: b, tint: null}); });
  } catch (e) {} return r; }; }
/* ---------- швея: заморский крой ---------- */
{ const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || id !== 'dress_order' || !g || !Array.isArray(sc.choices)) return sc; const n = nodes(g)[g.loc] || {}, town = n.kind === 'город';
    const mx = sc.choices.some(c => /летник парчовый/i.test(c.t || c.label || '')) ? 5 : town ? 4 : 3, DG = C.DG || {}, DAYS = DG.DAYS || {1: 1, 2: 2, 3: 3, 4: 5, 5: 8};
    const hs = (g.heroes ? C.alive(g) : []).filter(h => h.kind !== 'merc' && h.sex === 'f'); const add = [];
    hs.forEach(h => { const cur = C.dressTier ? C.dressTier(h) : 0; EAST.forEach(([eid, , t]) => { if (t > mx || t < cur - 1 || (!town && t > 2)) return; const pr = Math.max(100, Math.round(I[eid].price * (town ? 1.2 : 1) / 100) * 100);
      add.push({own: h.id, oid: eid, opr: pr, odays: DAYS[t], ocat: 'east', t: `${h.name}: ${I[eid].name.toLowerCase()} (заморский крой) — ${R.priceText(pr)}`, dis: (g.purse || 0) < pr ? 'в кошеле не хватает' : null,
        do: g2 => { if ((g2.purse || 0) < pr) return 'dress_order'; g2.purse -= pr; (g2.dressOrd = g2.dressOrd || []).push({camp: g2.camp, at: g2.loc, id: eid, hid: h.id, ready: (g2.day || 1) + (DAYS[t] || 3) + 1});
          g2.folkLast = 'Швея разглядывает узор, водит пальцем по шитью: «Южный крой… Шёлк дадут купцы с Поморья. Сошью, только не торопите»'; return 'folk'; }}); }); });
    if (add.length) { const back = sc.choices.length && /^Назад/.test(sc.choices[sc.choices.length - 1].t || '') ? sc.choices.pop() : null; sc.choices.push(...add); if (back) sc.choices.push(back); }
  } catch (e) { if (C.BF_DEBUG) console.error(e); } return sc; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* bansh_join.js */
/* Колдовство — сбежала с тобой — идёт с отрядом; выкупил — живёт вольно (Ник 10.12: «если ты сбегаешь с ней, банщицей или
   публичной, — она к тебе присоединяется в отряд. Если выкупаешь — уходит жить свободно»).
   • Увезти банщицу, вывести «служанку» ночью, увести из весёлого дома через заднюю калитку (bansh_love.js: C.banshRun) —
     она в отряде: первая ступень, без платы, как ушедшая из весёлого дома (ves_run.js). Места в отряде нет — ждёт в соседнем
     селе, как прежде.
   • Выкуп у хозяйки и «дать на дом и огород» — она вольная: селится сама, ни к кому не привязана, навещать можно.
   • Девица из весёлого дома приходит в наряде плясуньи (east_dress.js); банщица — в своём простом (южанка — в южном).
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C, Q = C && C.Q;
if (!R || !C || !Q || !C.banshRun) return;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; };
const v = (p, m, f) => (p && p.sex === 'f' ? f : m);
const CLS = {ves: ['tat', 'guslyar', 'tat'], bansh: ['lovchiy', 'tat', 'lovchiy']};
const STATS = {tat: {dex: 15, cha: 13, wis: 11, int: 11, str: 10, con: 12}, lovchiy: {dex: 15, wis: 13, con: 12, str: 11, int: 10, cha: 12}, guslyar: {cha: 15, dex: 13, int: 12, wis: 11, str: 10, con: 11}};
const dressFor = b => { if (b.sex !== 'f') return 'nar_m1'; if (b.ves && C.DANCE_DRESS) return C.DANCE_DRESS[hsh(b.key + b.n) % C.DANCE_DRESS.length];
  if (['yuzhnober', 'stepnyak'].includes(b.ppl) && C.EAST_DRESS) return C.EAST_DRESS[0]; return 'nar_f1'; };
C.banshJoin = function (g, h, b, r) { if (C.MERC_ROOM && C.MERC_ROOM(g) <= 0) return null;
  const kind = b.ves ? 'ves' : 'bansh', cls = CLS[kind][hsh(b.key + 'cls') % 3];
  const face = b.face || (C.youngFace ? C.youngFace(b.sex || 'f', b.key + b.n) : '');
  const m = R.newHero({id: 'merc_bj_' + (hsh(b.key + day(g)) % 1e9).toString(36), name: b.n, portrait: face, level: 1, cls, people: b.ppl || 'nolgrim', sex: b.sex || 'f', stats: STATS[cls]});
  Object.assign(m, {kind: 'merc', loyal: true, askDone: true, bond: 2, bondAcc: 0, wageDay: day(g), mercId: 'bj_' + b.key, dead: false, vesRun: 1, banshJoin: kind, hid: h.id});
  m.hp = m.hpMax; try { m.power = R.powerMax(m); } catch (e) {}
  const d = dressFor(b); if (d && R.item(d)) { m.eq = m.eq || {}; m.eq.dress = d; m.inv = m.inv || []; if (!m.inv.includes(d)) m.inv.push(d); }
  g.mercs = g.mercs || []; g.mercs.push(m);
  if (r) { r.st = 'gone'; r.inParty = m.id; }
  C.note(g, `${b.n} идёт с отрядом: ${v(b, 'он', 'она')} теперь ${v(b, 'свой', 'своя')}, без платы.`);
  return m; };
const run0 = C.banshRun;
C.banshRun = function (g, h, b) { const x = run0.apply(this, arguments);
  try { if (!g || g._banshBuy || !x || x.junior) { if (x && x.r && g && g._banshBuy) x.r.free = 1; return x; } const m = C.banshJoin(g, h, b, x.r); if (m) { x.joined = m.id; g._banshJoined = {n: b.n, sex: b.sex, ves: b.ves, d: day(g)}; } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return x; };
/* выкуп — вольная; бегство — в отряд: помечаем кнопки */
const BUY = /выкупить .* у хозяйки|на дом и огород/;
const RUN = /(увезти|вывести|с собой|вернуться за)/;
const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || !(id === 'kv_banya' || id === 'kv_vesely') || !Array.isArray(sc.choices)) return sc;
    sc.choices = sc.choices.map(c => { const L = c.label || c.t || ''; if (!c.do || c._bj) return c;
      if (BUY.test(L)) { const d0 = c.do; return Object.assign({}, c, {_bj: 1, title: (c.title ? c.title + ' ' : '') + 'Выкупленная — вольная: поселится сама, в отряд не пойдёт.', do: function (g2) { g2._banshBuy = 1; try { return d0.apply(this, arguments); } finally { delete g2._banshBuy; } }}); }
      if (RUN.test(L) && !/позвать .* с собой/.test(L)) { const d0 = c.do; return Object.assign({}, c, {_bj: 1, title: (c.title ? c.title + ' ' : '') + 'Сбежит с вами — пойдёт с отрядом.', do: function (g2) { delete g2._banshJoined; const r = d0.apply(this, arguments);
        try { const J = g2._banshJoined; if (J) { delete g2._banshJoined; const t = `${J.n} не спрашивает, куда вы её поселите. «Я с вами. Ни в какое село — там меня найдут. Дорогу знаю, работы не боюсь${J.ves ? ', плясать умею' : ''}». К утру ${v(J, 'он', 'она')} уже идёт рядом с конём.`;
          g2.kvLast = String(g2.kvLast || '').replace(/«Куда\?[\s\S]*$/, '').trim(); g2.kvLast = (g2.kvLast ? g2.kvLast + ' ' : '') + t; } } catch (e) {} return r; }}); }
      return c; });
  } catch (e) { if (C.BF_DEBUG) console.error(e); } return sc; };
/* лесной брак с той, что в отряде (bansh_love.js: C.forestWed): у капища — венчание, и она уходит хозяйкой в своё село */
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
{ const so1 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so1.apply(this, arguments);
  try { if (!sc || !g || !Array.isArray(sc.choices) || !C.forestWed) return sc; const n = nodes(g)[g.loc]; if (g.bjSay && g.bjSay.id === id) { sc.lines = (sc.lines || []).concat([['n', g.bjSay.t]]); delete g.bjSay; } if (!n || n.scene !== id || n.kind !== 'капище') return sc;
    (g.mercs || []).filter(m => m && !m.dead && m.banshJoin).forEach(m => { const r = Object.values(g.kvLoc || {}).find(x => x && x.inParty === m.id); const h = r && (g.heroes || []).find(x => x.id === r.hid);
      if (!r || !h || !r.forest || r.sex === h.sex) return; const i = Math.max(900000, ...sc.choices.map(c => c.i || 0)) + 1;
      sc.choices.push({i, own: h.id, label: `${h.name}: повенчаться с ${Q.decl(m.name, m.sex).i} по лесному закону${h.spouse ? ' (прежний брак тут не в счёт)' : ''}`, t: '', title: 'Брак у капища, без Ока. После венчания она уйдёт из отряда хозяйкой в своё село.',
        do: g2 => { const r2 = Object.values(g2.kvLoc || {}).find(x => x && x.inParty === m.id); if (!r2) return id; r2.st = 'maid'; const t = C.forestWed(g2, r2.id); if (!t) { r2.st = 'gone'; return id; }
          delete r2.inParty; g2.mercs = (g2.mercs || []).filter(x => x.id !== m.id); const at = (nodes(g2)[r2.at] || {}).name || 'своё село';
          const tx = t + ` ${m.name} уходит из отряда — ждать вас хозяйкой ${C.placeAt ? C.placeAt('в', at) : 'в ' + at}.`; g2.bjSay = {id, d: g2.day, t: tx}; return id; }}); });
  } catch (e) { if (C.BF_DEBUG) console.error(e); } return sc; }; }
/* и та, что ушла сама (ves_run.js), — в наряде плясуньи */
if (C.vesRunGo) { const vr0 = C.vesRunGo; C.vesRunGo = function (g, h, r) { const t = vr0.apply(this, arguments);
  try { const m = (g.mercs || []).find(x => x && x.mercId === 'vr_' + r.key); if (m && m.sex === 'f' && !(m.eq && m.eq.dress) && C.DANCE_DRESS) { const d = C.DANCE_DRESS[hsh(r.key + r.n) % C.DANCE_DRESS.length]; m.eq = m.eq || {}; m.eq.dress = d; m.inv = m.inv || []; m.inv.push(d); } } catch (e) {}
  return t; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* night_dress.js */
/* Колдовство — наряды куртизанок, ночных бабочек и лесных ведьм (Ник 10.12, листы 128–131).
   Это откровенные наряды, поэтому — только во «Взрослом режиме» (C.adultOn). Выключен — те же люди в прежнем:
   девицы весёлого дома — в запашных нарядах плясуний (east_dress.js), лесные ведьмы — в своей рванине (wear_look.js).
   • Девицы весёлого дома и дома приятных бесед на прогулке: в городе — куртизанки в шелках (f_court_5…8), в прочих местах —
     ночные бабочки (f_court_1…4) и открытые плясуньи (f_dancer_5…8).
   • Та, что ушла с отрядом из весёлого дома: с ней — «наряд куртизанки» (вещь); на кукле — по режиму.
   • Лесная рванина (rvanina_lesnaya) во взрослом режиме — наряд из листьев и мха (f_leaf_1…4).
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C, I = G.DATA && G.DATA.items;
if (!R || !C || !I || !C.DRESS_T || !C.WEAR) return;
const hsh = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; };
/* Ник 10.12: «чего ты решил, что они взрослые? Это часть мира» — видно всегда, без взрослого режима */
const adult = () => true;
const has = b => { try { const A = (typeof window !== 'undefined' && window.ATLAS) || G.ATLAS; if (!A || !A.heroes) return C.DOLL_TEST !== false; return !!A.heroes[b + '_stand']; } catch (e) { return false; } };
const base = id => { try { return R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
const COURT = [['nar_court1', 'f_court_1', 'Наряд ночной бабочки, чёрный'], ['nar_court2', 'f_court_2', 'Наряд ночной бабочки, червлёный'], ['nar_court3', 'f_court_3', 'Наряд ночной бабочки, сливовый'],
  ['nar_court4', 'f_court_4', 'Наряд ночной бабочки, болотный'], ['nar_court5', 'f_court_5', 'Шелка куртизанки, лиловые'], ['nar_court6', 'f_court_6', 'Шелка куртизанки, червонные'],
  ['nar_court7', 'f_court_7', 'Шелка куртизанки, изумрудные'], ['nar_court8', 'f_court_8', 'Шелка куртизанки, фиалковые']];
const SAFE = {}; // что видно без взрослого режима
COURT.forEach(([id, body, n], i) => { if (!I[id]) I[id] = {_t: 'g', id, category: 'одежда', name: n, price: (i >= 4 ? 40 : 8) * 100, weight_kg: 0.5, dressSex: 'f',
    notes: i >= 4 ? 'Тонкий шёлк, жемчуг, золотые цепочки — так одевают лучших в городском доме приятных бесед. На люди в таком не ходят.' : 'Лоскуты, шнуровка, полупрозрачная ткань — наряд для ночи, не для дороги.'};
  C.DRESS_T[id] = i >= 4 ? 3 : 2; C.WEAR[id] = {slot: 'dress', fx: 'наряд для ночи: в весёлом доме — своя, на людях — стыд'}; SAFE[id] = 'f_dancer_' + (1 + i % 4); });
C.COURT_DRESS = COURT.map(x => x[0]);
const BODY = Object.fromEntries(COURT.map(x => [x[0], x[1]]));
const LEAF = n => 'f_leaf_' + (1 + n % 4);
/* ---------- кукла ---------- */
if (B && B.lookFor) { const lf0 = B.lookFor; B.lookFor = function (h, D) { const L = lf0.apply(this, arguments);
  try { if (!L || !h || h.bare || (D && D.body) || h.sex !== 'f') return L; const id = h.eq && h.eq.dress && base(h.eq.dress); if (!id) return L;
    const soft = (L.wear ? Object.assign({}, L.wear, {soft: 1}) : null);
    if (BODY[id]) { const b = adult() ? BODY[id] : SAFE[id]; if (has(b)) return Object.assign({}, L, {base: b, tint: null, wear: soft}); }
    if (id === 'rvanina_lesnaya' && adult()) { const b = LEAF(hsh(h.id || h.name)); if (!has(b)) return L; const c = C.dressCond ? C.dressCond(h) : 100, t = c >= 80 ? 0 : c >= 50 ? 1 : c >= 20 ? 2 : c >= 6 ? 3 : 5, gs = C.grimeStage ? C.grimeStage(h) : 0;
      /* листья жухнут: износ — бурые, сухие листья и оборванные плети (soft 2) */
      return Object.assign({}, L, {base: b, tint: null, wear: t || gs ? {t, s: gs, k: hsh((h.id || h.name) + ':leaf'), u: '', soft: 2} : null}); }
  } catch (e) {} return L; }; }
/* ---------- укрытость (cover.js): открытый наряд греет мало ---------- */
if (C.coverOf) { const co0 = C.coverOf; C.coverOf = function (h) { let c = co0.apply(this, arguments); try { const id = h && h.eq && h.eq.dress && base(h.eq.dress); if (!id) return c;
  const cap = BODY[id] || id === 'rvanina_lesnaya' ? 1 : (C.DANCE_DRESS || []).includes(id) ? 2 : 3; let v = Math.min(c, cap); if (v < 3 && h.eq.cloak && c >= cap) { const cc = C.gearCond ? C.gearCond(h, 'cloak') : 100; if (cc >= 30) v = Math.min(3, v + 1); } return v; } catch (e) { return c; } }; }
/* ---------- на прогулке: девицы весёлого дома ---------- */
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
if (C.walkSetup) { const ws0 = C.walkSetup; C.walkSetup = function (S, g) { const r = ws0.apply(this, arguments);
  try { if (!adult() || !g || !S || !S.units) return r; const town = (nodes(g)[g.loc] || {}).kind === 'город';
    S.units.forEach(u => { if (!u.civ || !u.look || u.side === 'foe' || u.civ.hostile) return; if (!/^f_dancer_[1-4]$/.test(u.look.base || '')) return; const k = hsh(u.name || u.id);
      const b = town && k % 3 ? (k % 2 ? 'f_court_' + (5 + k % 4) : 'f_dancer_' + (9 + k % 12)) : k % 2 ? 'f_court_' + (1 + k % 4) : 'f_dancer_' + (5 + k % 16); if (has(b)) u.look = Object.assign({}, u.look, {base: b, tint: null}); });
  } catch (e) {} return r; }; }
/* ---------- ушла с отрядом из весёлого дома — с ней и наряд для ночи ---------- */
const give = (m, key) => { if (!m || m.sex !== 'f') return; const id = COURT[hsh(key) % COURT.length][0]; m.inv = m.inv || []; if (!m.inv.includes(id)) m.inv.push(id); };
if (C.banshJoin) { const bj0 = C.banshJoin; C.banshJoin = function (g, h, b) { const m = bj0.apply(this, arguments); try { if (m && b && b.ves) give(m, b.key + b.n); } catch (e) {} return m; }; }
if (C.vesRunGo) { const vr0 = C.vesRunGo; C.vesRunGo = function (g, h, r) { const t = vr0.apply(this, arguments); try { const m = (g.mercs || []).find(x => x && x.mercId === 'vr_' + r.key); give(m, r.key + r.n); } catch (e) {} return t; }; }
})(typeof window !== 'undefined' ? window : globalThis);
/* ---------- износ: шёлк для ночи тонок — в дороге рвётся быстрее; листья жухнут и в городе, а в лесу их сплетают заново ---------- */
(function (G) { const R = G.R, C = G.C; if (!R || !C || !C.pass || !C.dressCond) return;
  const base = id => { try { return R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
  const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
  const ps0 = C.pass; C.pass = function (g) { const d0 = g && g.day; const c0 = {}; const team = g && g.heroes ? (C.alive(g) || []).concat((g.mercs || []).filter(m => m && !m.dead)) : [];
    team.forEach(h => { const id = h.eq && h.eq.dress; if (id) c0[h.id] = C.dressCond(h); }); const r = ps0.apply(this, arguments);
    try { if (!g || g.day <= d0) return r; const nd = Math.min(30, g.day - d0), kind = (nodes(g)[g.loc] || {}).kind || '';
      team.forEach(h => { const id = h.eq && h.eq.dress; if (!id || c0[h.id] == null) return; const b = base(id); h.dressCond = h.dressCond || {};
        if (b === 'rvanina_lesnaya') { if (/лес|капище|болото|пуща/.test(kind)) { if (C.dressCond(h) < 100) { h.dressCond[id] = 100; } return; } h.dressCond[id] = Math.max(0, C.dressCond(h) - 2 * nd); return; }
        if ((C.COURT_DRESS || []).includes(b) || (C.DANCE_DRESS || []).includes(b)) { const lost = c0[h.id] - C.dressCond(h); if (lost > 0) h.dressCond[id] = Math.max(0, C.dressCond(h) - Math.round(lost * 0.5)); } });
    } catch (e) {} return r; }; })(typeof window !== 'undefined' ? window : globalThis);

/* dress_shops.js */
/* Колдовство — швеи шьют разное; наряды дают своё (Ник 10.12: «наряды все делает швея; разные швеи — разные; листья не покупаются.
   Восточные дают бонусы к исполнению; плясуньи — к очарованию в хороводах и при общей ночи; куртизанки при общей ночи — выше подъём.
   Значок — вырезать»).
   • Готовыми в лавке их нет — только на заказ («Сшить наряд…»). У каждой швеи своё: одна шьёт заморское (в Поморье и Степи —
     всякая), другая — плясуньям, третья (в городе) — шелка для дома приятных бесед; что именно — по швее, свой набор.
   • Лесная рванина и листья — не продаются и не шьются.
   • Восточный наряд: Выступление +1 (богатый и знатный — +2).
   • Наряд плясуньи или куртизанки: в хороводе — к Убеждению (обаянию) +3; при общей ночи — дух выше: плясунья +1, куртизанка +2
     (у всех, на ком такой наряд, и у того, с кем ночь).
   • Значок у всех новых нарядов — вырезка из фигурки («doll:тело», ui.js paintIcons).
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, B = G.B, C = G.C, I = G.DATA && G.DATA.items;
if (!R || !C || !I || !C.DRESS_T || !C.WEAR) return;
const hsh = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); x ^= x >>> 15; return x >>> 0; };
const base = id => { try { return R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
const has = b => { try { const A = (typeof window !== 'undefined' && window.ATLAS) || G.ATLAS; if (!A || !A.heroes) return C.DOLL_TEST !== false; return !!A.heroes[b + '_stand']; } catch (e) { return false; } };
const day = g => (g && g.day) || 1;
/* ---------- ещё шестнадцать нарядов плясуний (листы 131–134) ---------- */
const TN = {5: 'распашной, зелёный', 6: 'распашной, червлёный', 7: 'распашной, синий', 8: 'распашной, чёрный с золотом', 9: 'с лифом, зелёный', 10: 'с лифом, червлёный', 11: 'с лифом, синий', 12: 'с лифом, чёрный с золотом',
  13: 'с монистами, изумрудный', 14: 'с монистами, травяной', 15: 'с монистами, червлёный', 16: 'с монистами, малиновый', 17: 'с покрывалом, медовый', 18: 'с покрывалом, розовый', 19: 'с покрывалом, чёрный', 20: 'с покрывалом, червлёный'};
const BODY = {};
Object.keys(TN).forEach(n => { const id = 'nar_tanc' + n; if (!I[id]) I[id] = {_t: 'g', id, category: 'одежда', name: 'Наряд плясуньи ' + TN[n], price: (n >= 13 ? 12 : 8) * 100, weight_kg: 1, dressSex: 'f',
    notes: 'Лиф, пояс в бусинах и монетках, лёгкая юбка в разрезах. В таком пляшут на пирах, в весёлых домах и у костров караванщиков.'};
  C.DRESS_T[id] = 2; C.WEAR[id] = {slot: 'dress', fx: 'наряд плясуньи: в хороводе глядят во все глаза'}; BODY[id] = 'f_dancer_' + n; });
C.DANCE_DRESS = (C.DANCE_DRESS || []).concat(Object.keys(BODY).filter(id => !(C.DANCE_DRESS || []).includes(id)));
if (B && B.lookFor) { const lf0 = B.lookFor; B.lookFor = function (h, D) { const L = lf0.apply(this, arguments);
  try { if (!L || !h || h.bare || (D && D.body) || h.sex !== 'f') return L; const b = h.eq && h.eq.dress && BODY[base(h.eq.dress)]; if (b && has(b)) return Object.assign({}, L, {base: b, tint: null, wear: L.wear ? Object.assign({}, L.wear, {soft: 1}) : null}); } catch (e) {}
  return L; }; }
/* ---------- значки ---------- */
const BODY_ALL = Object.assign({}, C.EAST_BODY || {}, BODY);
(C.DANCE_DRESS || []).forEach((id, i) => { if (!BODY_ALL[id] && /^nar_tanc[1-4]$/.test(id)) BODY_ALL[id] = 'f_dancer_' + id.slice(8); });
(C.COURT_DRESS || []).forEach(id => { BODY_ALL[id] = 'f_court_' + id.slice(9); });
Object.keys(BODY_ALL).forEach(id => { if (I[id] && !I[id].ico) I[id].ico = 'doll:' + BODY_ALL[id]; });
if (I.rvanina_lesnaya && !I.rvanina_lesnaya.ico) I.rvanina_lesnaya.ico = 'doll:f_leaf_1';
/* ---------- лавка: готовыми не торгуют ---------- */
const ORDER_ONLY = id => !!BODY_ALL[id] || id === 'rvanina_lesnaya';
if (C.trdRolesOf) { const tr0 = C.trdRolesOf; C.trdRolesOf = function (x) { const r = tr0.apply(this, arguments); try { if (x && ORDER_ONLY(x.id)) return (r || []).filter(k => k !== 'shvea'); } catch (e) {} return r; }; }
/* ---------- швея: у каждой своё ---------- */
const nodes = g => ((C.CAMPS[g.camp] || {}).map || {}).nodes || {};
C.shveaKind = function (g, at) { const n = nodes(g)[at] || {}, k = hsh((g.camp || '') + '|' + at + '|shvea'), town = n.kind === 'город', south = ['ber', 'step'].includes(n.reg || '');
  const east = south || k % 2 === 0, dance = k % 5 < (town ? 3 : 2), court = town && (k >> 3) % 3 === 0;
  const pick = (L, n2, salt) => L.slice().sort((a, b) => hsh(salt + a) - hsh(salt + b)).slice(0, n2);
  return {east, eastSet: south ? null : pick(C.EAST_DRESS || [], 4, at + 'e'), dance, danceSet: dance ? pick(C.DANCE_DRESS || [], town ? 6 : 3, at + 'd') : [], court, courtSet: court ? pick(C.COURT_DRESS || [], 3, at + 'c') : []}; };
{ const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (!sc || id !== 'dress_order' || !g || !Array.isArray(sc.choices)) return sc; const K = C.shveaKind(g, g.loc), DG = C.DG || {}, DAYS = DG.DAYS || {1: 1, 2: 2, 3: 3, 4: 5, 5: 8};
    const n = nodes(g)[g.loc] || {}, town = n.kind === 'город';
    /* заморское: только у той, что шьёт, и только её узоры */
    sc.choices = sc.choices.filter(c => { const t = c.t || c.label || ''; if (!/заморский крой/.test(t)) return true; if (!K.east) return false; if (!K.eastSet) return true; return K.eastSet.some(eid => t.indexOf(I[eid].name.toLowerCase()) >= 0); });
    const hs = (g.heroes ? C.alive(g) : []).filter(h => h.kind !== 'merc' && h.sex === 'f'); const add = [];
    const offer = (h, eid, what) => { const pr = Math.max(100, Math.round(I[eid].price * (town ? 1.2 : 1) / 100) * 100), t = C.DRESS_T[eid] || 2;
      add.push({own: h.id, oid: eid, opr: pr, odays: DAYS[t] || 2, ocat: what === 'для пляски' ? 'dance' : 'court', t: `${h.name}: ${I[eid].name.toLowerCase()} (${what}) — ${R.priceText(pr)}`, dis: (g.purse || 0) < pr ? 'в кошеле не хватает' : null,
        do: g2 => { if ((g2.purse || 0) < pr) return 'dress_order'; g2.purse -= pr; (g2.dressOrd = g2.dressOrd || []).push({camp: g2.camp, at: g2.loc, id: eid, hid: h.id, ready: day(g2) + (DAYS[t] || 2) + 1});
          g2.folkLast = what === 'для дома приятных бесед' ? 'Швея понимающе кивает и прикрывает дверь: «Шёлк тонкий, шить долго. Мерку сниму сама — не стесняйся»' : 'Швея звенит монетками на нитке: «Пояс пришью, чтобы звенел в пляске. Будешь плясать — все глаза твои»'; return 'folk'; }}); };
    hs.forEach(h => { K.danceSet.forEach(eid => offer(h, eid, 'для пляски')); K.courtSet.forEach(eid => offer(h, eid, 'для дома приятных бесед')); });
    if (add.length) { const back = sc.choices.length && /^Назад/.test(sc.choices[sc.choices.length - 1].t || '') ? sc.choices.pop() : null; sc.choices.push(...add); if (back) sc.choices.push(back); }
    const say = [K.east ? 'шьёт и заморское — южный крой, шаровары, антерии' : '', K.dance ? 'шьёт плясуньям' : '', K.court ? 'шьёт тонкий шёлк для дома приятных бесед' : ''].filter(Boolean);
    if (say.length) sc.lines = (sc.lines || []).concat([['n', 'Эта швея ' + say.join('; ') + '.']]);
  } catch (e) { if (C.BF_DEBUG) console.error(e); } return sc; }; }
/* ---------- бонусы ---------- */
const kindOf = h => { const id = h && h.eq && h.eq.dress && base(h.eq.dress); if (!id) return ''; if ((C.EAST_DRESS || []).includes(id)) return 'east'; if ((C.COURT_DRESS || []).includes(id)) return 'court'; if ((C.DANCE_DRESS || []).includes(id)) return 'dance'; return ''; };
C.dressKind = kindOf;
let DANCE_ON = null;
{ const sk0 = R.skill; R.skill = function (h, skill) { let v = sk0.apply(this, arguments);
  try { if (h && h.eq) { const k = kindOf(h);
      if (skill === 'Выступление' && k === 'east') v += (C.DRESS_T[base(h.eq.dress)] || 1) >= 4 ? 2 : 1;
      if (DANCE_ON === h && skill === 'Убеждение' && (k === 'dance' || k === 'court')) v += 3; } } catch (e) {}
  return v; }; }
if (C.tfFlirt) { const tf0 = C.tfFlirt; C.tfFlirt = function (g, hh) { const prev = DANCE_ON; if (hh && g && hh.tnDance === day(g)) DANCE_ON = hh; try { return tf0.apply(this, arguments); } finally { DANCE_ON = prev; } }; }
if (C.fcNightAll) { const na0 = C.fcNightAll; C.fcNightAll = function (g) { const d = day(g), before = new Set(((g && g.mercs) || []).filter(m => m && m.fwComp && m.fwComp.night === d).map(m => m.id));
  const out = na0.apply(this, arguments);
  try { const by = {}; ((g && g.mercs) || []).forEach(m => { if (m && m.fwComp && m.fwComp.night === d && !before.has(m.id)) (by[m.fwComp.hero] = by[m.fwComp.hero] || []).push(m); });
    for (const hid in by) { const L = by[hid]; if (L.length < 2) continue; const h = (g.heroes || []).find(x => x.id === hid); if (!h) continue;
      const lift = Math.max(0, ...L.concat([h]).map(x => (kindOf(x) === 'court' ? 2 : kindOf(x) === 'dance' ? 1 : 0))); if (!lift) continue;
      [h].concat(L).forEach(x => { try { C.spiritAdd && C.spiritAdd(g, lift, lift >= 2 ? 'Шёлк, жемчуг и долгая ночь.' : 'Монетки на поясах звенели до утра.', x); } catch (e) {} }); } } catch (e) {}
  return out; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* dress_night.js */
/* Колдовство — раздевание по наряду (Ник 10.12: «в генератор сцен раздевания можно вплести, какой наряд снимает / снимаешь?» — «да»).
   C.nhDressLine(g, h, p, sx, salt, lead) зовёт генератор ночей (night_heat.js) вместо общей строки «рубаха, понёва».
   • Что на ней (на нём): наёмница или спутница — её надетый наряд; жена, знакомая, жительница — по народу и достатку
     (южанка и степнячка — шаровары и кушак; купчиха, боярыня — летник и парча; лесная — листья; из весёлого дома — монисты).
   • Что на тебе: доспех (кольчуга, пластины, кожа) или твой наряд — изредка, второй строкой.
   • Не всякий раз: треть ночей — прежние общие строки, чтобы не приедалось. Только слова; живёт во взрослом режиме вместе с генератором.
   Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
const hsh = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); x ^= x >>> 15; return x >>> 0; };
const pk = (a, s) => a[hsh(s) % a.length];
const base = id => { try { return R.baseId ? R.baseId(id) : String(id || '').split(':')[0]; } catch (e) { return id; } };
const first = n => String(n || '').split(' ')[0];
const F = {
  east: ['Она развязывает кушак — долго, виток за витком, — и шаровары сами соскальзывают к щиколоткам; звякают серьги-кольца.', 'Застёжки антерия поддаются одна за другой под твоими пальцами, шёлк расходится, и под ним — тёплая кожа, пахнущая розовым маслом.', 'Она снимает расшитую шапочку, вытряхивает косы и только потом, глядя на тебя, распускает кушак.'],
  dance: ['Монисты на поясе звенят при каждом её шаге — и замолкают, когда пояс падает на пол.', 'Она расстёгивает лиф на спине, не оборачиваясь, и юбка в разрезах соскальзывает следом, шурша бусинами.', 'Она пляшет, раздеваясь: лиф летит тебе в руки, монетки на бёдрах звенят всё тише — и стихают совсем.'],
  court: ['Тонкий шёлк соскальзывает с её плеч, как вода; нитка жемчуга рвётся, и бусины катятся по полу во все углы.', 'Она снимает всё, кроме золотых цепочек, — они остаются на коже, холодные, и звенят, когда она тянется к тебе.', 'Шнуровка, лоскуты, прозрачная ткань — она развязывает их так ловко, что ты не успеваешь уследить, где кончается наряд.'],
  leaf: ['Листья осыпаются с неё, как с осенней берёзы, — под ними ничего, только мох, застрявший за ухом.', 'Она обрывает плети плюща с груди и бёдер и бросает их в огонь — пахнет летом и дымом.'],
  noble: ['Летник тяжёлый, парчовый, — без служанки его не снять, и ей помогаешь ты: крючок за крючком, до самого подола.', 'Она снимает жемчужный убор, бережно, как святыню, — а парча потом летит на лавку, как простая холстина.'],
  rag: ['Снимать почти нечего: лохмотья расползаются под пальцами сами.', 'Она стягивает то, что осталось от наряда, — и смеётся: «Всё равно латать нечего».'],
  plain: null
};
const M = {
  east: ['Он разматывает кушак, и шаровары падают; на груди — шрам, а на шее — степной оберег.'],
  noble: ['Кафтан с золотыми пуговицами он сбрасывает на пол, не глядя, — пусть слуги поднимают.'],
  rag: ['Он стягивает рваную рубаху через голову — она трещит и остаётся у тебя в руках клочьями.'],
  plain: null
};
const YOU = {
  kolch: ['С тебя стягивают кольчугу, взявшись за ремни, — она падает на пол с тяжёлым звоном, и сразу становится легко дышать.'],
  plast: ['Пряжки доспеха поддаются одна за другой; пластины звякают о пол, и ты наконец выпрямляешь плечи.'],
  kozh: ['Кожаный доспех снимается со скрипом; под ним рубаха, мокрая насквозь.'],
  east: ['С тебя разматывают кушак, смеясь: «Сколько ж его тут!»'], dance: ['Твои монисты звенят, пока ты их снимаешь, — и она слушает этот звон, как песню.'],
  court: ['Твой шёлк она снимает бережно, как дорогую вещь, — и тут же забывает о нём.'], rag: ['Твоё рваньё она снимает двумя пальцами и бросает за порог: «Завтра новое сошьём»']
};
const kindOfDress = id => { id = base(id); if (!id) return ''; if ((C.EAST_DRESS || []).includes(id)) return 'east'; if ((C.COURT_DRESS || []).includes(id)) return 'court'; if ((C.DANCE_DRESS || []).includes(id)) return 'dance';
  if (id === 'rvanina_lesnaya') return 'leaf'; if ((C.DRESS_T || {})[id] >= 4) return 'noble'; return 'plain'; };
const wornKind = x => { if (!x || !x.eq || !x.eq.dress) return ''; let k = kindOfDress(x.eq.dress); try { if (C.dressCond && C.dressCond(x) < 20) k = 'rag'; } catch (e) {} return k; };
/* кто она: живой человек в отряде — по надетому; иначе — по народу, достатку, роду */
const partnerOf = (g, h, p) => { const n = first(p.n); if (!n) return null; const all = ((g && g.mercs) || []).concat((g && g.heroes) || []);
  return all.find(x => x && x !== h && first(x.name) === n && (x.sex || 'f') === (p.sex || 'f')) || null; };
const guessKind = (g, h, p) => { const ppl = p.ppl || (h.spouse && first(h.spouse.n) === first(p.n) ? h.spouse.ppl : null), rank = p.rank || '';
  if (p.forest || p.lesn || /lesn|forest/.test(p.place || '')) return 'leaf'; if (p.ves || /ves/.test(p.st || '')) return 'dance';
  if (['yuzhnober', 'stepnyak'].includes(ppl)) return 'east'; if (/boyar|nobl|kupec|merchant|noble/.test(rank)) return 'noble'; return 'plain'; };
C.nhDressLine = function (g, h, p, sx, salt, lead) { try { if (!g || !h || !p) return null; if (hsh(salt + 'dr') % 3 === 0) return null;
    const x = partnerOf(g, h, p), k = (x && wornKind(x)) || guessKind(g, h, p), L = (sx === 'm' ? M : F)[k];
    let s = L ? pk(L, salt + 'dl') : null; if (!s) return null;
    /* и с тебя: доспех или твой наряд — через раз */
    if (hsh(salt + 'you') % 2 === 0) { const b = h.eq && h.eq.body ? base(h.eq.body) : '', yk = /kolch|kolchug/.test(b) ? 'kolch' : /plast|bron|cheshu|zertsal|kuyak/.test(b) ? 'plast' : /kozh|steg/.test(b) ? 'kozh' : '';
      const k2 = yk || (h.eq && h.eq.dress ? wornKind(h) : ''); const Y = YOU[k2]; if (Y) s = (s ? s + ' ' : '') + pk(Y, salt + 'yl'); }
    return s; } catch (e) { return null; } };
C.nhDressKind = (g, h, p) => { const x = partnerOf(g, h, p); return (x && wornKind(x)) || guessKind(g, h, p); };
})(typeof window !== 'undefined' ? window : globalThis);

/* check_keep.js */
/* Колдовство — строка проверки под исходом — от той самой проверки (Ник 10.12, «Лишняя ложка»: под удачной развязкой
   «Купава берёт свечу…» стояло «Малефикта — не вышло» и «Речь выходит сбивчивой»). Пока дело закрывается (Q.finish:
   плата, молва, спутники, нрав), побочные броски могли перезаписать g.lastCheck — и под исходом показывался чужой бросок.
   Теперь Q.finish возвращает на место проверку, которой решилась развязка. Без DOM. */
(function (G) {
'use strict';
const C = G.C, Q = C && C.Q;
if (!Q || !Q.finish) return;
const f0 = Q.finish;
Q.finish = function (g) { const keep = g ? g.lastCheck : null; const r = f0.apply(this, arguments); try { if (g && keep && g.lastCheck !== keep) g.lastCheck = keep; } catch (e) {} return r; };
})(typeof window !== 'undefined' ? window : globalThis);

/* check_say.js */
/* Колдовство — исход любой проверки словами, к месту (Ник 10.12: «долго ли заменять ярлыки?» — «почему бы и нет;
   речь мастера должна быть уместной»).
   • Ярлыка «X — не вышло» / «бросок … против …» больше нет нигде: если у проверки нет своего рассказа, ui.js зовёт C.checkSayAny.
   • Основа — пулы talk_vary.js (C.TV_CHECK) по навыку. Сверху — уместность:
     – собеседник по имени, когда он известен (житель, мастер, торговец, знакомая): «собеседник», «в ответ» → имя;
     – мера удачи: на волосок («Ещё бы чуть — и…»), с запасом, блестяще (двадцать на кости), провал с треском (единица);
   • Числа броска — во всплывающей подсказке (ui.js). Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.tvCheckSay) return;
const hsh = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); x ^= x >>> 15; return x >>> 0; };
const pk = (a, s) => a[hsh(s) % a.length];
const fx = (s, f) => String(s).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => (f ? b : a));
const TAIL = {
  okNear: ['Еле-еле — но вышло.', 'На волосок, а всё же своё взял[|а].', 'Ещё бы чуть — и сорвалось бы.'],
  okBig: ['Вышло легко, будто само.', 'Даже с запасом.', 'Лучше и не придумаешь.'],
  ok20: ['Такое запоминают надолго.', 'Будто удача сама вела под руку.'],
  noNear: ['Совсем чуть-чуть не хватило.', 'Ещё бы немного — и вышло бы.', 'Самой малости недостало.'],
  noBad: ['Хуже и не придумаешь.', 'Лучше бы и не начинал[|а].'],
  no1: ['Всё, что могло пойти не так, пошло не так.', 'Неловко вышло — до красных ушей.']
};
const deg = chk => { const m = (chk.total != null && chk.dc != null) ? chk.total - chk.dc : 0, r = chk.roll;
  if (chk.ok) return r === 20 ? 'ok20' : m <= 1 ? 'okNear' : m >= 8 ? 'okBig' : '';
  return r === 1 ? 'no1' : m >= -2 ? 'noNear' : m <= -8 ? 'noBad' : ''; };
/* к месту: собеседник по имени */
const withWho = (s, w) => { if (!w || !w.n) return s; const n = String(w.n).split(' ')[0], f = w.sex === 'f';
  return s.replace(/собеседник(?=[^а-яё])/, n).replace(/Собеседник(?=[^а-яё])/, n).replace(/торговец(?=[^а-яё])/, n).replace(/в ответ слышится/, `${n} отвечает`)
    .replace(/в ответ лишь качают головой/, `${n} лишь качает головой`).replace(/качают головой/, 'качает головой').replace(/отвечают (ему|ей)/, `отвечает ${n}`).replace(/слышится в ответ/, `отвечает ${n}`)
    .replace(/усмехаются в ответ/, f ? 'усмехается она' : 'усмехается он').replace(/прищуриваются в ответ/, f ? 'прищуривается она' : 'прищуривается он').replace(/сдаются наконец/, f ? 'сдаётся она наконец' : 'сдаётся он наконец')
    .replace(/машут рукой/, 'машет рукой'); };
const tv0 = C.tvCheckSay;
C.tvCheckSay = function (g, chk, salt, who) { let s = tv0.apply(this, arguments); if (!s || !chk) return s;
  try { const h = chk.hero || {}, f = h.sex === 'f'; s = withWho(s, who || chk.tvWho);
    const d = deg(chk); if (d && TAIL[d]) s = s.replace(/\s*$/, '') + (/[.!?…]»?$/.test(s) ? ' ' : /»$/.test(s) ? '. ' : '. ') + fx(pk(TAIL[d], salt + '|t'), f);
  } catch (e) {} return s; };
/* для ui.js: что угодно — словами */
C.checkSayAny = function (g, chk, salt) { try { if (!chk || chk.groupLine || !chk.hero) return null; return C.tvCheckSay(g, chk, salt || [chk.tvSk || chk.tvSt || '', g && g.day, chk.roll, chk.total].join('|')); } catch (e) { return null; } };
/* Ник 11.12: «что значит "дыхание раненого выравнивается" над мёртвым телом — некоторые блоки в этом режиме не нужны»:
   у способа дела (Q.resolve) свой исход словами (ok/bad) — общий рассказчик проверки там лишний и не к месту */
if (C.Q && C.Q.resolve) { const rs0 = C.Q.resolve; C.Q.resolve = function (g, j, o) { const lc0 = g && g.lastCheck; const r = rs0.apply(this, arguments);
  try { const lc = g && g.lastCheck; if (lc && lc !== lc0 && o && o.w && (o.w.ok || o.w.bad)) { lc.own = 1; delete lc.say; } } catch (e) {} return r; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* walk_conds.js */
/* Колдовство — чары держатся и вне схватки по счёту ходов (Ник 10.12: «не может так долго висеть спелл» — Никанор скован на десять ходов,
   а на поле без боя ходы не шли, и оковы висели вечно). На прогулке каждый её круг — как ход: оковы, сон, страх и очарование
   убывают, и каждый круг — спасбросок, если чары его допускают. */
(function (G) {
'use strict';
const C = G.C, B = G.B; if (!C || !B || !C.walkTick) return;
const NM = {held: 'оковы', sleep: 'сон', fear: 'страх', charm: 'очарование'};
C.walkWake = S => { try { const Wk = S && S.walk; if (!Wk || Wk.fight || S.over) return;
  (S.units || []).forEach(u => { if (u.side === 'party' && u.down && !u.dead && !u.gone) { u.down = false; u.hp = Math.max(1, u.hp || 0); u.bleed = 0; u.stable = true; u.pose = 'stand'; try { B.log(S, `${u.name} приходит в себя: живой, хоть и еле стоит на ногах.`, 'heal'); } catch (e) {} }
      if (u.side === 'foe' && !u.dead && u.conds && u.conds.running) { u.gone = true; u.c = null; } }); } catch (e) {} };
const wt0 = C.walkTick;
C.walkTick = function (S) { const r = wt0.apply(this, arguments);
  try { const Wk = S && S.walk; if (!Wk || Wk.fight || S.over) { if (Wk && Wk.fight) Wk._wasFight = 1; return r; }
    /* Ник 10.12: после схватки «Основное действие уже потрачено» висело на всём — вне боя оно снова свободно */
    if (Wk._wasFight) { Wk._wasFight = 0; S.acted = false; S.bonus = false; S.moved = 0; }
    /* Ник 10.12: «меня вырубили без чувств — есть живой напарник, а кнопки не работают»: бой кончился — сбитые с ног приходят в себя,
       бегущие враги уходят с поля */
    C.walkWake(S); const rn = Wk.rnd || 0; if (Wk._condR === rn) return r; if (S.acted && Wk._condR != null) { S.acted = false; S.bonus = false; } const steps = Wk._condR == null ? 1 : Math.max(1, Math.min(10, rn - Wk._condR)); Wk._condR = rn;
    (S.units || []).forEach(u => { const c = u.conds; if (!c || u.dead) return;
      for (const k of Object.keys(NM)) { const x = c[k]; if (!x || typeof x !== 'object' || x.n == null) continue;
        let gone = false; for (let i = 0; i < steps && !gone; i++) { if (x.each && B.saveRoll && B.saveRoll(u, x.save, x.dc)) gone = true; else { x.n--; if (x.n <= 0) gone = true; } }
        if (gone) { delete c[k]; try { B.log(S, k === 'sleep' ? `${u.name} просыпается.` : `${u.name} стряхивает чары (${NM[k]}).`); } catch (e) {} } } }); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; };
})(typeof window !== 'undefined' ? window : globalThis);

/* preg_signs.js */
/* Колдовство — тяжесть даёт знать раньше, чем героиня поймёт (Ник 10.12: «а чего героиня не забеременела» → «ну можно»).
   Сама понимает только к девяностому дню (preg_road.js). До того:
   • примерно с месяца — в описании героини (лист героя): мутит по утрам, от жареного воротит; потом — лунные дни не пришли, тесно в груди;
   • ко второму месяцу — сны: колыбель, тёплая вода, маленькая ладонь (раз-другой, в журнал, без слова «беременна»);
   • знахарка, лекарь, волхв или повитуха — «Показаться: что-то со мной не так» (когда знаки уже есть): присмотрится и скажет.
     Тогда героиня узнаёт сразу — дальше всё как обычно (вести, сватовство, поздний срок).
   Без DOM, без чисел. */
(function (G) {
'use strict';
const C = G.C, R = G.R; if (!C) return;
const hsh = s => { let x = 2166136261; for (const ch of String(s || '')) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; };
const pk = (a, s) => a[hsh(s) % a.length];
const NEWS = () => ((C.PREGROAD || {}).NEWS || 90);
/* тяжесть героини, о которой она ещё не знает: {F, P, since} */
C.pregQuiet = function (g, h) { if (!g || !h || h.sex !== 'f' || !C.kidsFams) return null; const d = g.day || 1;
  for (const F of C.kidsFams(g) || []) { if (!F || F.hero !== h.id) continue;
    const P = F.kv && F.kv.mom === 'hero' ? F.kvPreg : F.preg && F.preg.mom === 'hero' ? F.preg : null; if (!P || P.told) continue; return {F, P, since: d - (P.start || d)}; }
  return null; };
/* узнать сейчас: срок вести сдвигаем на сегодня — завтрашний пересчёт (intimacy / w2_kids) скажет как обычно; а пока — сразу запись */
C.pregTellNow = function (g, h) { const q = C.pregQuiet(g, h); if (!q) return false; const d = g.day || 1, back = Math.max(NEWS(), (C.KIDS || {}).NEWS || 0, (C.KV || {}).NEWS || 0);
  q.P.start = Math.min(q.P.start || d, d - back); q.P.early = d; return true; };

/* лист героя */
const SIGN1 = ['По утрам её мутит, и от запаха жареного воротит — хоть беги.', 'С утра её тянет к солёному, а от каши с салом отворачивается.', 'Ест через силу: то не лезет, то вдруг хочется кислого.'];
const SIGN2 = ['Лунные дни не пришли — и не идут. Грудь налилась и ноет, рубаха стала тесна.', 'Устаёт она быстрее прежнего и засыпает, едва присев. Грудь ноет, лунных дней нет.'];
if (C.heroProse) { const hp0 = C.heroProse; C.heroProse = function (g, h) { let s = hp0.apply(this, arguments);
  try { const q = C.pregQuiet(g, h); if (q && q.since >= 25) { const t = pk(q.since >= 55 ? SIGN2 : SIGN1, h.id + '|' + Math.floor(q.since / 10)); s = s ? s + ' ' + t : t; } } catch (e) {}
  return s; }; }

/* сны */
const DREAM = ['у печи стоит колыбель — пустая, но тёплая, будто только что качали.', 'тёплая вода по самое горло, и в ней кто-то маленький толкается, как рыбка.',
  'чья-то крохотная ладонь держит её палец — крепко, не отпускает. Проснулась — а палец ещё помнит.'];
const dreamTick = g => { (C.alive ? C.alive(g) : g.heroes || []).forEach(h => { const q = C.pregQuiet(g, h); if (!q) return; const P = q.P; P.dr = P.dr || 0;
  if ((q.since >= 40 && P.dr < 1) || (q.since >= 70 && P.dr < 2)) { const t = DREAM[(hsh(h.id) + P.dr) % DREAM.length]; P.dr++; try { C.note(g, `${h.name} видит сон: ${t}`); } catch (e) {} } }); };
if (C.pass) { const ps0 = C.pass; C.pass = function (g) { const d0 = g && g.day; const r = ps0.apply(this, arguments); try { if (g && g.day !== d0) dreamTick(g); } catch (e) {} return r; }; }

/* знахарка и прочие лекари */
const HEAL_SC = ['ail_heal'];
if (C.sceneOf) { const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (sc && HEAL_SC.includes(id) && Array.isArray(sc.choices)) { (C.alive ? C.alive(g) : []).filter(h => h.kind !== 'merc').forEach(h => { const q = C.pregQuiet(g, h); if (!q || q.since < 20 || q.P.early) return;
      sc.choices.unshift({t: `${h.name}: показаться — что-то со мной не так`, do: g2 => { C.pregTellNow(g2, h);
        try { C.note(g2, `${h.name} рассказывает про утреннюю муть. Лекарка щупает живот, заглядывает в глаза — и улыбается: «Ты, милая, не одна теперь ходишь. Жди в свой срок. И береги себя».`); } catch (e) {}
        return id; }}); }); } } catch (e) {}
  return sc; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* case_notes.js */
/* Колдовство — рассказчик о деле (Ник 11.12: «рассказчик хоть о задании говорит или про взятый хворост пишет?» → «да»).
   • В блоке рассказчика на поле дела — только дело: что случилось (одной строкой, словами заказчика), что уже известно
     (показания, находки, куда указали), и что дальше (красная строка — quests_chain C.chLine).
   • «Что известно» хранится в самом деле (j.jfKnown) — на всё дело, сколько бы дней ни шло.
   • Мелочи (хворост, травы, звериные следы, переодевания, погода, ожидание) остаются в ходе событий справа.
   Без DOM: C.caseHead, C.caseKnown, C.caseKnow. */
(function (G) {
'use strict';
const C = G.C, Q = C && C.Q, B = G.B; if (!C || !Q) return;
const G_ = () => C.__g || (C._walkG && C._walkG()) || null;
const cap = s => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const first = t => { const m = String(t || '').match(/^.*?[.!?…](\s|$)/); return (m ? m[0] : String(t || '')).trim(); };
C.caseKnow = function (g, j, text) { if (!j || !text) return; const t = String(text).replace(/\s+/g, ' ').trim(); if (!t) return; const L = j.jfKnown = j.jfKnown || [];
  if (L.includes(t)) return; L.push(t); if (L.length > 10) L.splice(0, L.length - 10); };
C.caseHead = function (g, j) { try { const K = Q.KIND[j.kind]; if (!K || !K.hook || !j.v) return ''; const f = K.hook[(j.hook | 0) % K.hook.length]; return first(f(j.v)); } catch (e) { return ''; } };
C.caseKnown = (g, j) => ((j && j.jfKnown) || []).slice(-4);
C.caseOf = S => { try { const Wk = S && S.walk, g = G_(); if (!Wk || !g) return null; return Q.byId(g, Wk.jf || Wk.tq) || null; } catch (e) { return null; } };

/* что записывать в «известно»: строки хода, сказанные по делу */
const KEEP = /^По словам|показывает|говорил[аи]?,|«С .* мы были|«У .* я был|Не было (его|её) у меня|ловит взгляд|врёт|Раны говорят|пуговица|Зола|ушли|след ведёт|Следы ведут|видел[аи]? |Видал[аи]?|Примечал|Встречал|Пили мы|ключ|Ключ|тайник|Теперь ясно/;
const DROP = / Идти |— расспросить|расспрашивает|набирает|собирает|вязанку|хворост|целебн|читает след|переодева|Переждаете|Пережидаете|вскидывает голову|Верхом|Лес обступает|Луг до|Болото:|дождь|туман|Моросит|Льёт|Сеется/;
if (B && B.log) { const bl0 = B.log; B.log = function (S, t) { const r = bl0.apply(this, arguments);
  try { if (S && S.walk && (S.walk.jf || S.walk.tq) && typeof t === 'string' && KEEP.test(t) && !DROP.test(t)) { const g = G_(), j = g && Q.byId(g, S.walk.jf || S.walk.tq); if (j) C.caseKnow(g, j, t.replace(/\s*(Круг на миникарте|Отметка на миникарте)[^.]*\./g, '')); } } catch (e) {}
  return r; }; }
})(typeof window !== 'undefined' ? window : globalThis);

/* merc_flirt_reply.js */
/* Колдовство — ответ героя на заигрывание к месту (Ник 11.12: «реплики внутри отряда — отшутиться и прочее: сам герой говорит
   какую-то лепету на разные вариации. Продумай, что показывать»).
   • На кнопке — сама фраза героя (в кавычках), а не «Подыграть / Отшутиться»: игрок видит, что скажет.
   • Фраза — про то, что наёмник сказал: о бое и дозоре, о подарке и торге, о вере, о старых обрядах и приметах, о страхе, — или
     просто о словах. Внутри — подыграть, отшутиться, отказать по-доброму. Смутиться — как было (без слов).
   • [м|ж] — пол наёмника, <м|ж> — героя (C.mrFill). */
(function (G) {
'use strict';
const C = G.C; if (!C || !C.MR_KIND || !C.MR_KIND.r_flirt || !C.mrScene) return;
const hsh = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); x ^= x >>> 15; return x >>> 0; };
const pk = (a, s) => a[hsh(s) % a.length];
const THEME = [['want', /купишь|стоишь|торгуюсь|долгами|продашь|добыч/i], ['war', /щит|дозор|в бою|бой|рубил|свалил|пятерых|кулачк|лезу|по шее/i], ['gift', /мёд|бус|ягод|подар|рубах|оберег|долю|монет|уступил|торг|стоишь|долгами|даром|добыч/i],
  ['faith', /Око|молит|лучин|звезд|грех|искушени/i], ['rite', /Купал|костёр|костер|венок|Лада|Леш|бабка|снишься|огонь|примет|ветер/i], ['shy', /страшно|боюсь|рядом лягу|посижу|не к тебе|Ой|Я… я/i]];
const themeOf = t => (THEME.find(([, re]) => re.test(t || '')) || ['talk'])[0];
const L = {
  war: {play: ['Ну так стой рядом, {m}. В дозоре вдвоём теплее — и не только в дозоре.', 'Видел<|а> я, как ты рубишься, {m}. Ладно, признаюсь: я тоже загляделся<|ась>.'],
    joke: ['Пятерых, говоришь? Сперва одного догони, {m}, — того, что вчера от тебя удрал.', 'Ты в бою на меня не заглядывайся, {m}, а то мне за тебя ещё и щитом махать.'],
    no: ['В бою я тебе спину доверю, {m}, без раздумий. А больше — не надо. Так нам обоим лучше.', 'Рядом стоять будем, {m}, — и в дозоре, и в сече. Но только рядом. Не обижайся.']},
  gift: {play: ['Даром, говоришь? От тебя, {m}, и даром приму. Только смотри — привыкну.', 'Ну, раз уж принёс[|ла] — давай сюда. И сядь рядом, пока я не передумал<|а>.'],
    joke: ['Ты, {m}, сперва долг за прошлый мёд отдай, а потом уж улыбки торгуй.', 'Щедрость твоя, {m}, — до первого дележа. Знаю я тебя.'],
    no: ['Спасибо, {m}, — от души. Только подарки береги для того, кто ответит тебе тем же. Я — другом отвечу.', 'Возьму, {m}, — как от товарища. Ты не держи на меня обиды, ладно?']},
  want: {play: ['Коли так — пойдём на торг, {m}. Выбирай, а я заплачу.', 'Не продаётся, говоришь? А если по-честному, без торга — сам<|а> отдам.'],
    joke: ['Торгуйся, торгуйся, {m}. Я тебе цену-то и не скажу — сам[|а] догадайся.', 'Ты, {m}, сперва долг за прошлый мёд отдай, а потом уж улыбки торгуй.'],
    no: ['Не всё на торгу берут, {m}. Друг я тебе — и это без цены.', 'Цена тут ни при чём, {m}. Давай останемся товарищами — так честнее.']},
  faith: {play: ['Раз Око видит — пусть смотрит, {m}. Худого в этом нет.', 'Помолись за меня ещё разок, {m}. Мне нравится, когда обо мне вспоминают.'],
    joke: ['Смотри, {m}, так намолишься — звезда за тебя краснеть начнёт.', 'Ты лучше помолись, чтоб завтра дождя не было. А то вместе и промокнем.'],
    no: ['Молись за меня как за друга, {m}. Этого мне довольно — и это много.', 'Сердце у тебя доброе, {m}, и вера светлая. Только побереги его — не мне оно.']},
  rite: {play: ['Позовёшь — прыгну, {m}. Только руку не отпускай.', 'Ну, раз приметы за тебя — спорить не стану, {m}.'],
    joke: ['Приметы приметами, {m}, а дрова к костру всё равно тебе нести.', 'Это леший тебя водит, {m}, а не я. С него и спрашивай.'],
    no: ['Красивый обычай, {m}. Только не на мне его пробовать. Пусть Лада найдёт тебе пару по сердцу.', 'Венок свой, {m}, сбереги до Купалы. Не мне его ловить.']},
  shy: {play: ['Садись, {m}, не бойся. С краю и правда дует. Да и вообще.', 'Сиди рядом, {m}. Мне с тобой тоже не так страшно.'],
    joke: ['Медведь, говоришь, показался? А ягоды всё-таки собраны. Храбрости в тебе больше, чем ты думаешь, {m}.', 'Сиди уж, трусишка. Волков я на себя возьму.'],
    no: ['Сиди у огня, {m}, никто тебя не гонит. Только я тебе другом буду — так верней.', 'Не бойся, {m}, никуда я не денусь. Но давай останемся просто рядом — без этого.']},
  talk: {play: ['Говори ещё, {m}. Мне нравится тебя слушать.', 'Ох, договоришься ты у меня, {m}. Садись уж ближе, раз начал[|а].'],
    joke: ['Это ты всем так говоришь, {m}, или только по вторникам?', 'Ты, {m}, видать, мёду перебрал[|а]. Утро вечера мудренее.'],
    no: ['Человек ты хороший, {m}, и друг верный. Только не надо этого, ладно?', 'Слова добрые, {m}, спасибо. Но пусть останется дружба — это немало.']}};
const fl0 = C.mrScene;
C.mrScene = function (g, m, hero, kind, title, lines, opts, data) {
  try { if (kind === 'r_flirt' && Array.isArray(opts) && lines && lines[0]) { const th = themeOf(lines[0].text), salt = (m && m.id) + '|' + (lines[0].text || '').slice(0, 12), hl = {};
      opts.forEach(o => { if (!['play', 'joke', 'no'].includes(o.c)) return; const s = C.mrFill(g, m, hero, pk(L[th][o.c], salt + o.c)); hl[o.c] = s; o.t = `«${s}»`; o.nar = 0; });
      data = Object.assign({}, data || {}, {hl}); } } catch (e) {}
  return fl0.call(this, g, m, hero, kind, title, lines, opts, data); };
const pick0 = C.MR_KIND.r_flirt.pick;
C.MR_KIND.r_flirt.pick = function (g, m, hero, P, O) { const out = pick0.apply(this, arguments);
  try { const s = P && P.data && P.data.hl && P.data.hl[O.c]; if (s && Array.isArray(out)) { const i = out.findIndex(x => x.who === 'h'); if (i >= 0) out[i] = Object.assign({}, out[i], {text: s}); } } catch (e) {}
  return out; };
})(typeof window !== 'undefined' ? window : globalThis);

/* heroine_cycle.js */
/* Колдовство — женские дни: тоска по ласке и самые плодные дни (Ник 11.12: «героиня чувствует, что хочет мужчину, — в статусе
   строка "соскучилась по ласке"; висит, если долго не было близости. Но есть статус "думает о любимом" — это та самая овуляция:
   шанс возрастает в четыре раза, длится всего семь дней. В остальных случаях — как было. Отвар пустоцвета работает как обычно,
   беречься — идеально. И в генератор: в этот период — строка, когда доходит до близости, на этапе ожиданий; и со стороны мужчины»).
   • Круг у каждой женщины свой (сдвиг — от её имени), длиной K.CYCLE дней; плодные — K.FERT дней подряд. Беременной — круга нет.
   • Плодные дни: понести в K.MUL раз вероятнее — лишние броски того же «понести» (kvMaybeKid, kidsNight); «беречься» и пустоцвет
     их гасят, как и раньше (heroine_kid.js, heroine_charm.js). Касается и героини, и женщины героя.
   • Ночь (C.nightGen): в плодные дни — строка перед самой близостью: героиня чувствует это сама, и он замечает;
     у героя — он понимает это по ней.
   • «Состояние» героини: «думает о любимом» (плодные дни) или «соскучилась по ласке» (близости не было K.MISS дней). Без чисел. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C) return;
C.HCYC = Object.assign({CYCLE: 28, FERT: 7, FERT_AT: 10, MUL: 4, MISS: 12}, C.HCYC || {});
const K = () => C.HCYC;
const day = g => (g && g.day) || 1;
const hsh = s => { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } x ^= x >>> 15; return x >>> 0; };
const pick = (L, s) => L[hsh(s) % L.length];
let GG = null;
const pregnant = (g, h) => { try { return (C.kidsFams ? C.kidsFams(g) : []).some(F => F && F.hero === h.id && ((F.kv && F.kv.mom === 'hero' && F.kvPreg) || (F.preg && F.preg.mom === 'hero'))); } catch (e) { return false; } };
const inWin = (g, key) => { const k = K(), ph = (day(g) + hsh('cyc|' + key)) % k.CYCLE; return ph >= k.FERT_AT && ph < k.FERT_AT + k.FERT; };
C.hcFertile = (g, h) => !!(g && h && h.sex === 'f' && !h.lich && !(C.ageOf && /old|стар/.test(String(C.ageOf(h) || ''))) && !pregnant(g, h) && inWin(g, h.id));
C.hcFertileNpc = (g, n) => !!(g && n && inWin(g, 'npc|' + String(n).split(' ')[0]));
C.hcMissing = (g, h) => !!(g && h && h.sex === 'f' && day(g) - (h.loveDay != null ? h.loveDay : 1) >= K().MISS);
const fertFor = (g, h, pn) => h && h.sex === 'f' ? C.hcFertile(g, h) : (pn ? C.hcFertileNpc(g, pn) : false);
/* лишние броски «понести» в плодные дни */
const more = (fn, self, args, g, fert) => { let r = fn.apply(self, args); if (r || !fert) return r; for (let i = 1; i < K().MUL && !r; i++) r = fn.apply(self, args); return r; };
if (C.kvMaybeKid) { const mk0 = C.kvMaybeKid; C.kvMaybeKid = function (g, h, o) { GG = g || GG; let fert = false; try { fert = fertFor(g, h, o && o.p && o.p.n); } catch (e) {} return more(mk0, this, arguments, g, fert); }; }
if (C.kidsNight) { const kn0 = C.kidsNight; C.kidsNight = function (g, key) { GG = g || GG; let fert = false;
  try { const rr = (g.folkRel || {})[key] || {}, h = (g.heroes || []).find(x => x.id === rr.who); if (h) { h.loveDay = day(g); fert = fertFor(g, h, rr.n || key); } } catch (e) {}
  return more(kn0, this, arguments, g, fert); }; }
if (C.kvAfter) { const ka0 = C.kvAfter; C.kvAfter = function (g, h) { try { if (h) h.loveDay = day(g); } catch (e) {} return ka0.apply(this, arguments); }; }
/* ---------- строка в ночи: перед близостью ---------- */
const HER = ['Эти дни ты знаешь по себе: тело тянется к нему само, низ живота ноет сладко и тяжело. Самые плодные дни — понести сейчас легче лёгкого, и от этой мысли жар только сильнее.',
  'Ты думаешь о нём уже который день не переставая — так бывает только в твои плодные дни: кожа горит, грудь налилась, и хочется его всего, до конца.',
  'Ты чувствуешь: сейчас твои дни — те самые, когда женщина особенно жадна и особенно легко зачинает. Голова кружится от этого знания.'];
const HIS = ['И он это чует — по запаху твоей кожи, по тому, как ты дышишь: сегодня ты другая, спелая и нетерпеливая.', 'Он замечает это сразу: «Ты сегодня горячая, как печь», — и в голосе у него хрипотца.',
  'Он ловит твой взгляд — и понимает без слов: сегодня ты ждёшь его, как никогда.'];
const HERS = ['Она сегодня не такая, как всегда: горячая, нетерпеливая, пахнет чем-то тёплым и хмельным, — и ты понимаешь: у неё самые плодные дни. Сейчас понести ей проще всего.',
  '«Сегодня — мои дни», — шепчет она, и по тому, как она прижимается, ясно, о чём речь: зачать сейчас — легче лёгкого.', 'Она смотрит на тебя жадно, не отрываясь; грудь налилась, губы горят — ты знаешь эти приметы: её плодные дни.'];
const CUT = /(в одной позе|глубже|над тобой|под тобой|обвиваешь|обвивает|недолго,|принимаешь|принимает|глубоко|в тебе|в неё|в ней|заполня|наполня|входит|войдёт|вошёл|войти|садится сверху|сажает тебя|ложится на спину|опрокидывает|разводит|подминает|оказывается сверху|оказываешься сверху|сверху,|на колени|спиной к|двигаетесь|движется|Потом |А потом )/;
const addLine = (txt, line) => { const S = String(txt).split(/(?<=[.!?»])\s+/); let at = S.findIndex((x, i) => i > 1 && CUT.test(x)); if (at < 0 || at > S.length * 0.55) at = Math.max(1, Math.min(at < 0 ? 99 : at, Math.floor(S.length * 0.45))); S.splice(at, 0, line); return S.join(' '); };
const wrapNight = (ng0, oAt) => function (g, h) { const o = arguments[oAt]; const r = ng0.apply(this, arguments);
  try { if (!g || !h || !r) return r; h.loveDay = day(g); const p = (o && o.p) || {}, salt = (p.n || '') + day(g) + h.id; let line = '';
    if (h.sex === 'f' && p.sex === 'm' && C.hcFertile(g, h)) line = pick(HER, salt + 'h') + ' ' + pick(HIS, salt + 'm');
    else if (h.sex !== 'f' && p.sex !== 'm' && p.n && C.hcFertileNpc(g, p.n)) line = pick(HERS, salt + 's');
    if (!line) return r; const T0 = typeof r === 'string' ? r : String(r.text || ''); if (/статую|неживая|мимо твоего плеча|не отвечает|холодн/.test(T0)) line = h.sex === 'f' ? pick(HER, salt + 'h') : 'Её дни — самые плодные, ты это знаешь; только сама она сегодня будто далеко.';
    if (typeof r === 'string') return addLine(r, line);
    if (r && typeof r.text === 'string') return Object.assign({}, r, {text: addLine(r.text, line)}); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return r; };
if (C.nightGen) C.nightGen = wrapNight(C.nightGen, 3);
if (C.nightShort) C.nightShort = wrapNight(C.nightShort, 2);
/* ---------- «Состояние» ---------- */
if (C.heroStatus) { const hst = C.heroStatus; C.heroStatus = function (g, h) { const out = hst.apply(this, arguments) || [];
  try { if (Array.isArray(out) && g && h && h.sex === 'f') {
    if (C.hcFertile(g, h)) out.push({t: 'думает о любимом', cls: '', why: 'Тело тянется к мужчине, мысли — о нём. Самые плодные дни: понести сейчас куда легче. Длится с седмицу.'});
    else if (!pregnant(g, h) && C.hcMissing(g, h)) out.push({t: 'соскучилась по ласке', cls: '', why: 'Давно никто не обнимал. Хочется мужского тепла.'}); } } catch (e) {}
  return out; }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
/* Ник 11.12: «во время секса фигурки близко друг к другу» — отметка, что в этой сцене была близость (для кукол сцены) */
(function (G) {
  const C = G.C; if (!C) return;
  const mark = f => function () { const r = f.apply(this, arguments); try { if (r) C._sexTick = Date.now(); } catch (e) {} return r; };
  /* Ник 11.12: «слабым, а чем жарче — сильнее»: жар ночи для кукол сцены — от вида ночи (холодная … голодная) */
  const HEAT = {cold: 0.1, usual: 0.45, forest: 0.6, hot: 0.85, wild: 0.9, hungry: 1};
  if (C.nightGen) { const ng = C.nightGen; C.nightGen = function (g, h, mode) { const r = ng.apply(this, arguments); try { if (r) C._sexHeat = HEAT[mode] != null ? HEAT[mode] : 0.45; } catch (e) {} return r; }; }
  if (C.nightShort) { const ns = C.nightShort; C.nightShort = function () { const r = ns.apply(this, arguments); try { if (r) C._sexHeat = 0.3; } catch (e) {} return r; }; }
  if (C.nightGen) C.nightGen = mark(C.nightGen); if (C.nightShort) C.nightShort = mark(C.nightShort); if (C.nightHeat) C.nightHeat = mark(C.nightHeat);
})(typeof window !== 'undefined' ? window : globalThis);

/* family_gate.js */
/* Колдовство — семейный режим (Ник 11.12, вечер): «в не взрослом режиме никаких вообще секса с банщицами, никаких банщиков (по
   цепочкам — банщица просто парит), никакого публичного дома и квестов с ними новых не появляется — просто нет кнопок и нет событий;
   никаких случайных сексов ни с кем, только с женой». «Пока игрок не прошёл первый раз (финал „Суда над капищами“) — этих квестов
   нет вовсе и всех событий тоже». «Если есть цепочки с баней и весёлым домом — там просто есть банщица и игра в триньку во втором
   с высокими ставками». «Вывеску оставь».
   • C.familyMode() — взрослый пласт не включён (adult_gate.js: замок до «Суда над капищами»).
   • Ночь — только с супругом (дома, в корчме с женой, у костра с венчанным): кнопки ночей с кем-то ещё убраны, события-соблазны
     не случаются (нечаянный соблазн, лесная ворожба в бане, спутник под одеялом, женатый ухажёр, гостья после выступления,
     уединение с невенчанным спутником, ночь с любовницей в корчме).
   • Баня — помыться, попариться, банщица (банщик) парит и разминает; «заиграть» нет.
   • Весёлый дом — та же вывеска, внутри только тринька по высоким ставкам; вышибала у двери.
   Модуль — последний в списке world: его обёртки внешние. Без DOM. */
(function (G) {
'use strict';
const R = G.R, C = G.C;
if (!R || !C || !C.CAMPS) return;
const FAM = () => !(C.adultOn && C.adultOn());
C.familyMode = FAM;
const HIGH = 5;   // весёлый дом: вход за стол — впятеро против корчмы

/* ---------- кнопки ---------- */
const BAN = [/^Остаться на ночь/, /Остаться у него на ночь/, /: заиграть с банщи/, /за долгий пар/, /^Поддаться/, /пар густеет/,
  /^Пойти с (ним|ней)/, /корчма опустеет/, /^Провести с (ним|ней) вечер/, /: прийти$/, /Позвать в воду|Позвать искупаться/,
  /: принять приглашение$/, /: позвать молодца|: к знатным гулякам|: к вышибале|: к весёлым девицам|: к лучшей в доме/,
  /у хозяйки — |«служанк|по её плану/, /^Банщи(к|ца) из-под полы/];
C.familyBan = BAN;
/* своя (свой): венчанная (r.st 'wed'), лесная жена, или имя совпадает с супругом героя */
const first = n => String(n || '').split(' ')[0];
const ownSpouse = (g, r) => { try { if (!r) return false; if (r.st === 'wed') return true; if (C.kvForestW && C.kvForestW(r)) return true;
  const h = (g.heroes || []).find(x => x.id === r.hid); return !!(h && h.spouse && first(h.spouse.n) === first(r.n)); } catch (e) { return false; } };
C.familySpouse = ownSpouse;
const lab = c => String((c && (c.label || c.t)) || '');
const nodeScene = g => { try { const n = C.CAMPS[g.camp].map.nodes[g.loc]; return (n && n.scene) || 'map'; } catch (e) { return 'map'; } };

/* весёлый дом без девиц: тринька по-крупному */
const VES_LINES = {folk: 'За дубовой дверью — гомон, смех и стук костяшек. В нижней горнице длинные столы, на них свечи и рассыпанное серебро: здесь играют в триньку по-крупному. Вход за стол — серебром, ставки растут быстро, и проигрываются тут целыми возами. У двери стоит вышибала и смотрит, чтобы никто не ушёл с чужими деньгами.',
  imp: 'За резной дверью — гомон и звон монет. В зале столы под зелёным сукном: здесь играют в триньку по-крупному, ставки здесь такие, что купцы закладывают лавки. У двери стоит вышибала и смотрит, чтобы никто не ушёл с чужими деньгами.'};
const vesFam = g => {
  const L = C.kvLand ? C.kvLand(g) : 'folk', lines = [['n', VES_LINES[L] || VES_LINES.folk]];
  const ch = [];
  let who = []; try { who = C.trkWho ? C.trkWho(g) : []; } catch (e) {}
  if (C.trkOpen && who.length) ch.push({fam: 1, t: 'Сесть за триньку — по высоким ставкам', do: g2 => { g2.kvLast = null; return C.trkOpen(g2, {high: HIGH, ret: 'kv_vesely'}) || 'kv_vesely'; }});
  else ch.push({fam: 1, t: 'Сесть за триньку — по высоким ставкам', if: () => false, off: 'за столами пусто — игроки сходятся к вечеру'});
  ch.push({fam: 1, t: 'Уйти', do: g2 => { g2.kvLast = null; g2.kvWho = null; delete g2.kvArt; return nodeScene(g2); }});
  return {title: L === 'imp' ? 'Дом приятных бесед' : 'Весёлый дом', bg: 'town', art: 'tavern_night_song', lines, choices: ch};
};

const so0 = C.sceneOf;
C.sceneOf = function (g, id) {
  if (!FAM() || !g) return so0.apply(this, arguments);
  try { if (g.tempt) delete g.tempt; if (g.lureCur) delete g.lureCur; if (g.clSlip && !g.clSlip.res) g.clSlip = null; } catch (e) {}
  if (id === 'kv_vesely') { const camp = C.CAMPS[g.camp], raw = camp && camp.scenes && camp.scenes.kv_vesely; if (raw) { camp.scenes.kv_vesely = vesFam; try { const sc = so0.apply(this, arguments); if (sc) { const own = vesFam(g); sc.lines = own.lines; sc.choices = (sc.choices || []).filter(c => c && (c.fam || /^Подождать/.test(c.label || c.t || ''))); /* днём дом закрыт — «Подождать до вечера» оставляем */ delete sc.face; } return sc; } finally { camp.scenes.kv_vesely = raw; } } }   // только своё: ни девиц, ни их хозяйки
  const sc = so0.apply(this, arguments);
  if (id === 'kv_local' && C.kvLocOf && ownSpouse(g, C.kvLocOf(g, g.kvCur))) return sc;   // у своей жены (лесной, венчанной) — всё как было
  try { if (sc && Array.isArray(sc.choices)) sc.choices = sc.choices.filter(c => !BAN.some(rx => rx.test(lab(c)))); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc;
};

/* ---------- события и пути к ночи ---------- */
if (C.kvGuestRoll) { const gr0 = C.kvGuestRoll; C.kvGuestRoll = function () { if (FAM()) return null; return gr0.apply(this, arguments); }; }
if (C.kvCampOk) { const co0 = C.kvCampOk; C.kvCampOk = function () { if (FAM()) return false; return co0.apply(this, arguments); }; }
if (C.campPairs) { const cp0 = C.campPairs; C.campPairs = function () { const out = cp0.apply(this, arguments) || []; return FAM() && Array.isArray(out) ? out.filter(x => !(x && x.kv)) : out; }; }
if (C.innLoveWhy) { const iw0 = C.innLoveWhy; C.innLoveWhy = function () { if (FAM()) return 'нельзя'; return iw0.apply(this, arguments); }; }
if (C.charmNight) { const cn0 = C.charmNight; C.charmNight = function () { if (FAM()) return null; return cn0.apply(this, arguments); }; }
['clAfter', 'clDrink'].forEach(k => { if (!C[k]) return; const f0 = C[k]; C[k] = function (g) { const r = f0.apply(this, arguments); try { if (FAM() && g && g.clSlip && !g.clSlip.res) g.clSlip = null; } catch (e) {} return r; }; });
if (C.TL_EV) ['kv_husband'].forEach(k => { const E = C.TL_EV[k]; if (!E || E._fam) return; const ok0 = E.ok; E.ok = function () { if (FAM()) return false; return ok0 ? ok0.apply(this, arguments) : true; }; E._fam = 1; });
/* страховка: если какая-то тропа всё же дошла до ночи не с супругом — без последствий (детей, молвы, ревности) */
if (C.kvAfter) { const ka0 = C.kvAfter; C.kvAfter = function (g, h, o) { if (FAM() && !(o && o.loc && C.kvLocOf && ownSpouse(g, C.kvLocOf(g, o.loc)))) return []; return ka0.apply(this, arguments); }; }
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* zern.js */
/* Колдовство — зернь: кости в весёлом доме (Ник 12.12: «у нас только одна азартная игра, а в те годы было ещё несколько»; зернь — да;
   «зернь не играют в корчме — это игра публичных домов»).
   Круг против банкомета (мечущего) — старинный «азар» на трёх костях. Без DOM: обычная сцена, кости — точками (⚀…⚅), числа — словами.
   • За столом — местные из того же круга, что за триньку (C.trkPool): у каждого лицо, имя, повадка, кошель. Банкомет — кто выкинул
     больше одной костью; дальше кости идут по кругу.
   • Банкомет кладёт банк — потолок выплат. Стол ставит «против руки» (из банка, один к одному) или «за руку» (пари с теми, кто против).
   • Мечущий загадывает «шанс» от семи до четырнадцати и мечет три кости: выпал шанс — победа; крайние (три–шесть, пятнадцать–восемнадцать)
     — «азар», проигрыш; иное — «точка», и кости летят, пока не выпадет точка (победа мечущего) или шанс (проигрыш).
     При точке — боковые пари: что выпадет раньше.
   • Пока выигрывает — мечет дальше (или сам сдаёт кости); проиграл — кости соседу.
   • Счёт по правде: шанс в розыгрыше становится числом проигрыша, а частое выпадает раньше. Бывалые потому зовут крайние числа
     (семь, четырнадцать) и выигрывают чаще; новичок зовёт десятку и проигрывает. Игра этого не говорит: заметить можно,
     понаблюдав за столом (Мудрость), — тогда в памяти героя остаётся строка, без чисел.
   • Свинчатка: тать (или кто владеет ловкостью рук) метает утяжелёнными зарами — проверка Ловкости; поймали — драка в корчме,
     худая молва и три дня к костям не пустят. Местный шулер мечет так же; заметить (Мудрость, Поиск) — схватить за руку.
   • Брат Ока и обетник — грех азарта (как в триньке).
   Состояние: g.zrn = {cur: стол, loc: {место: {n, net, ban}}, know}. Числа — C.ZRN. */
(function (G) {
'use strict';
const R = G.R, C = G.C, Q = C && C.Q;
if (!R || !C || !C.CAMPS || !C.CAMPS.free || !C.trkPool) return;
const FREE = C.CAMPS.free;

C.ZRN = Object.assign({
  ON: 1, HIGH: 2, SEATS: [2, 5], SIT_MIN: 4, KOSH: [10, 18, 32], BANK: [4, 6, 8, 12], HBANK: [4, 8, 12],
  BUSY: {утро: 0.2, день: 0.5, вечер: 0.95, ночь: 0.9}, ROUND_H: 0.1,
  STAKE_P: 0.7, RETIRE_WINS: 3, SHULER_P: 0.6, SHULER_EYE: 14, CHEAT_DC: 12, KNOW_DC: 13, KNOW_AFTER: 3,
  BAN_DAYS: 3, REL_PLAY: 1, REL_WIN: 2, REL_HURT: -3, REL_CHEAT: -10, REL_SHULER: 3,
}, C.ZRN || {});
const K = () => C.ZRN;

/* ---------- мелочи ---------- */
const hsh = s => { let x = 2166136261; for (const ch of String(s)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); x ^= x >>> 15; x = Math.imul(x, 2246822507); x ^= x >>> 13; return x >>> 0; };
const r10 = v => Math.max(10, Math.round(v / 10) * 10);
const price = v => (R.priceText ? R.priceText(v) : v + ' мм');
const pick = a => (a && a.length ? a[Math.floor(R.rand() * a.length)] : '');
const canPlay = g => !!(g && g.heroes && !g.net && C.CAMPS[g.camp] && C.CAMPS[g.camp].map && C.CAMPS[g.camp].map.nodes);
const alive = g => (g && g.heroes ? C.alive(g) : []);
const heroes = g => alive(g).filter(h => h.kind !== 'merc');
const nodeOf = g => ((C.CAMPS[g.camp] && C.CAMPS[g.camp].map && C.CAMPS[g.camp].map.nodes) || {})[g.loc] || null;
const cls = g => (C.tlClass ? C.tlClass(g) : 'village') || 'village';
const sx = (s, m, f) => (s && s.sex === 'f' ? f : m);
const decl = (n, sex) => { try { return (Q && Q.decl ? Q.decl(n, sex) : null) || {n, g: n, d: n, a: n, i: n, p: n}; } catch (e) { return {n, g: n, d: n, a: n, i: n, p: n}; } };
const slot = g => (g.day || 1) + '|' + (g.time || 0);
const S = g => { const s = g.zrn = g.zrn && typeof g.zrn === 'object' ? g.zrn : {}; s.loc = s.loc || {}; return s; };
const LS = (g, loc) => { const s = S(g); return (s.loc[loc || g.loc] = s.loc[loc || g.loc] || {n: 0, net: 0}); };
const T_ = g => (g.zrn && g.zrn.cur) || null;

/* кости и слова */
const DIE = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const SUMW = {3: 'три', 4: 'четыре', 5: 'пять', 6: 'шесть', 7: 'семь', 8: 'восемь', 9: 'девять', 10: 'десять', 11: 'одиннадцать', 12: 'двенадцать', 13: 'тринадцать', 14: 'четырнадцать', 15: 'пятнадцать', 16: 'шестнадцать', 17: 'семнадцать', 18: 'восемнадцать'};
C.ZRN_SUMW = SUMW;
const roll3 = () => [R.d(6), R.d(6), R.d(6)];
const sum = r => r[0] + r[1] + r[2];
const dice = r => r.map(v => DIE[v]).join(' ');
const azar = s => s <= 6 || s >= 15;
/* вероятность суммы трёх костей (из двухсот шестнадцати) — для ИИ и проверок, не для глаз */
const P3 = (() => { const p = {}; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) p[a + b + c] = (p[a + b + c] || 0) + 1; return p; })();
C.zrnBankerOdds = c => { let w = P3[c] / 216; for (let p = 7; p <= 14; p++) if (p !== c) w += P3[p] / 216 * P3[p] / (P3[p] + P3[c]); return w; };

/* повадки: бывалый зовёт крайние, новичок — десятку и одиннадцать, рисковый — как придётся, шулер мечет свинчаткой */
const TRAIT = {byv: ['бывалый', 'бывалая'], nov: ['играет первый год', 'играет первый год'], risk: ['рисковый', 'рисковая'], shuler: ['бывалый', 'бывалая'], shulerOpen: ['шулер', 'шулерша']};
const traitOf = (key, rich) => { const v = hsh(key + '|zrn') % 20; return v < 2 ? 'shuler' : v < 8 ? 'byv' : v < 14 ? 'nov' : rich && v < 16 ? 'byv' : 'risk'; };
const callOf = s => { const t = s.trait; if (t === 'byv' || t === 'shuler') return R.rand() < 0.5 ? 7 : 14; if (t === 'nov') return R.rand() < 0.5 ? 10 : 11; return 7 + Math.floor(R.rand() * 8); };

/* ---------- кто за столом ---------- */
C.zrnBusy = function (g) {
  if (!K().ON || !canPlay(g) || !C.tlClass || !C.tlClass(g)) return false;
  const p = (K().BUSY[C.timeName ? C.timeName(g) : 'день'] || 0.3) * (cls(g) === 'village' ? 0.85 : 1);
  return (hsh('zrnbusy|' + g.camp + '|' + g.loc + '|' + slot(g)) % 1000) / 1000 < p;
};
C.zrnWho = function (g) {
  let pool = []; try { pool = C.trkPool(g) || []; } catch (e) { pool = []; }
  if (pool.length < 2) return [];
  const w = p => (p.kind === 'own' && !p.rich ? 1.6 : p.kind === 'tl' ? 1.4 : p.kind === 'kv' ? 0.4 : 1) * (p.sex === 'f' ? 0.6 : 1) * (0.5 + (hsh('zrn|' + slot(g) + '|' + p.id) % 1000) / 1000);
  const [lo, hi] = K().SEATS, want = lo + (hsh('zrnn|' + g.loc + '|' + slot(g)) % (hi - lo + 1));
  return pool.map(p => [w(p), p]).sort((a, b) => b[0] - a[0] || (a[1].id < b[1].id ? -1 : 1)).slice(0, Math.max(2, want)).map(x => x[1]);
};
C.zrnAnte = g => { let a = 10; try { a = C.trkAnte ? C.trkAnte(g, []) : 10; } catch (e) {} return r10(a * K().HIGH); };   // в весёлом доме ставки крупнее, чем за триньку в корчме
C.zrnBanned = g => { const L = (S(g).loc || {})[g.loc]; return !!(L && L.ban && (g.day || 1) < L.ban); };
const seatOf = (g, p, ante) => {
  const key = g.camp + '|' + p.id, trait = p.shulerOpen ? 'shuler' : traitOf(key, p.rich);
  const wi = p.wealth >= 2.5 ? 2 : p.wealth >= 1.5 ? 1 : 0, mul = 0.8 + ((hsh(key + '|zk|' + g.day) % 100) / 100) * 0.5;
  const kosh = r10(ante * K().KOSH[wi] * mul);
  return {pid: p.id, p, name: p.name, sex: p.sex, face: p.face, sub: p.sub, trait, kosh, kosh0: kosh, wins: 0, played: 0};
};

/* ---------- лог ---------- */
const nar = (T, t) => { if (!t) return; T.log.push(t); if (T.log.length > 60) T.log.splice(0, T.log.length - 60); };
const heroOf = (g, T) => alive(g).find(h => h.id === T.hid) || null;
const nm = (T, i) => (i === 0 ? 'вы' : T.seats[i].name);
const NM = (T, i) => (i === 0 ? 'Вы' : T.seats[i].name);
const purse = (g, T, i) => (i === 0 ? (g.purse || 0) : T.seats[i].kosh);
const add = (g, T, i, d) => { if (i === 0) g.purse = Math.max(0, (g.purse || 0) + d); else T.seats[i].kosh = Math.max(0, T.seats[i].kosh + d); };
const others = (T, i) => T.seats.map((s, j) => j).filter(j => j !== i && !T.seats[j].gone);
const richest = (T, ex) => T.seats.map((s, j) => j).filter(j => j && !ex.includes(j) && !T.seats[j].gone).sort((a, b) => T.seats[b].kosh - T.seats[a].kosh)[0];

/* реплики */
const SAY = {
  call: {byv: ['«На {C}. Старые кости любят края».', '«{C}. Не первый год мечу»'], nov: ['«{C}! Её чаще всех кидают, верное дело»', '«Зову {C}, она самая ходкая»'], risk: ['«А пусть будет {C}!»', '«{C}, и будь что будет»']},
  win: ['«Ну, кто ещё против руки?»', '«Кости меня любят»', '«Подставляй шапку, считать буду!»'],
  lose: ['«Тьфу, нечистая…»', '«Отыграюсь, дай срок»', '«Забирайте, ироды»'],
};
const say = (T, i, ev, o) => { const s = T.seats[i]; if (!s || i === 0) return; let a = SAY[ev]; if (a && !Array.isArray(a)) a = a[s.trait === 'shuler' ? 'byv' : s.trait] || a.risk;
  let t = pick(a); if (!t) return; Object.keys(o || {}).forEach(k => { t = t.split('{' + k + '}').join(o[k]); }); t = t.replace(/«([а-яё])/, (m, c) => '«' + c.toUpperCase()); nar(T, `${s.name}: ${t}`); };

/* ---------- открыть стол ---------- */
C.zrnOpen = function (g) {
  if (!canPlay(g) || C.zrnBanned(g)) return null;
  const who = C.zrnWho(g); if (!who.length) return null;
  const ante = C.zrnAnte(g);
  const seats = [{hero: 1, name: 'вы'}].concat(who.map(p => seatOf(g, p, ante)));
  S(g).cur = {v: 1, loc: g.loc, camp: g.camp, day: g.day || 1, ante, seats, bank: 0, phase: 'seat', rounds: 0, watched: 0, log: [], won: 0};
  nar(S(g).cur, pick(['В дальней горнице, за пологом, метают зернь: кожаный стаканчик, три костяных зара, серебро горкой под свечой. Девицы разносят мёд, и вам кивают на край лавки.',
    'Зернь: три зара, банк в бархатном мешочке, а вокруг стола — гуляки, кто сидя, кто стоя за плечом. Место для вас найдётся.']));
  return 'zrn_table';
};
C.zrnSit = function (g, hid) {
  const T = T_(g); if (!T || T.phase !== 'seat') return {err: 'не время'};
  const h = heroes(g).find(x => x.id === hid) || heroes(g)[0]; if (!h) return {err: 'некому сесть'};
  if ((g.purse || 0) < T.ante * K().SIT_MIN) return {err: 'не хватает серебра'};
  T.hid = h.id; T.purse0 = g.purse || 0; T.seats[0] = {hero: 1, name: h.name, sex: h.sex, face: h.portrait || ''};
  try { if (C.trkSin) C.trkSin(g, h); } catch (e) {}
  // кто первым мечет: каждый бросает одну кость
  const one = T.seats.map(() => R.d(6)); let best = Math.max(...one), first = one.indexOf(best);
  nar(T, 'Кто первым мечет — решает одна кость: ' + T.seats.map((s, i) => `${i === 0 ? 'у вас' : 'у ' + decl(s.name, s.sex).g} ${DIE[one[i]]}`).join(', ') + '.');
  T.bank = first; nar(T, first === 0 ? 'Кости ваши: вы мечете первым.' : `Первым мечет ${T.seats[first].name}.`);
  startRound(g, T); return {ok: 1};
};

/* ---------- круг ---------- */
const startRound = (g, T) => {
  T.r = {against: [], forH: 0, side: null, point: null, chance: null, bk: 0, load: false};
  if (T.bank === 0) { T.phase = 'hbank'; return; }
  const b = T.seats[T.bank], mul = K().BANK[Math.floor(R.rand() * K().BANK.length)], bk = r10(Math.min(b.kosh, T.ante * mul));
  if (bk < T.ante * 2) { nar(T, `${b.name} пересчитывает медь и машет рукой: метать не на что. Кости идут дальше.`); return passDice(g, T); }
  b.kosh -= bk; T.r.bk = bk; T.r.load = b.trait === 'shuler' && R.rand() < K().SHULER_P;
  nar(T, `${b.name} берёт кости и кладёт в банк ${price(bk)}.`);
  npcStakes(g, T);
  T.phase = 'bet';
};
const room = T => T.r.bk - T.r.against.reduce((a, x) => a + x.amt, 0);
const npcStakes = (g, T) => {
  others(T, T.bank).filter(j => j).forEach(j => { const s = T.seats[j]; if (R.rand() > K().STAKE_P) return;
    const amt = Math.min(r10(T.ante * pick([1, 1, 2, 3])), room(T), Math.floor(s.kosh / 10) * 10); if (amt < 10) return;
    s.kosh -= amt; s.played++; T.r.against.push({i: j, amt}); });
  const n = T.r.against.length; if (n) nar(T, n === 1 ? `Против руки ставит ${T.seats[T.r.against[0].i].name}.` : `Против руки ставят ${T.r.against.map(x => T.seats[x.i].name).join(', ')}.`);
};
/* ставка героя */
C.zrnStake = function (g, kind, amt) {
  const T = T_(g); if (!T || T.phase !== 'bet') return {err: 'не время'};
  if (amt > (g.purse || 0)) return {err: 'не хватает серебра'};
  if (kind === 'against') { if (amt > room(T)) return {err: 'банк не покроет'}; g.purse -= amt; T.r.against.push({i: 0, amt}); nar(T, `Вы ставите против руки ${price(amt)}.`); }
  else if (kind === 'for') { if (!T.r.against.some(x => x.i)) return {err: 'не с кем биться'}; g.purse -= amt; T.r.forH = amt; nar(T, `Вы ставите за руку ${price(amt)}: бьётесь с теми, кто против.`); }
  else nar(T, 'Вы пропускаете круг и смотрите.');
  T.watched++;
  throwNpc(g, T); return {ok: 1};
};
/* мечет местный */
const throwNpc = (g, T) => { const c = callOf(T.seats[T.bank]); T.r.chance = c; say(T, T.bank, 'call', {C: SUMW[c]}); first(g, T); };
/* мечет герой: банк, затем шанс */
C.zrnHeroBank = function (g, amt) {
  const T = T_(g); if (!T || T.phase !== 'hbank') return {err: 'не время'};
  if (!amt) { nar(T, 'Вы отдаёте кости соседу.'); return passDice(g, T); }
  if (amt > (g.purse || 0)) return {err: 'не хватает серебра'};
  g.purse -= amt; T.r.bk = amt; nar(T, `Вы берёте кости и кладёте в банк ${price(amt)}.`); npcStakes(g, T);
  if (!T.r.against.length) { nar(T, 'Против вашей руки никто не ставит. Банк возвращается к вам.'); g.purse += amt; T.r.bk = 0; T.phase = 'hbank'; T.idle = (T.idle || 0) + 1; return {ok: 1}; }
  T.phase = 'call'; return {ok: 1};
};
C.zrnCanCheat = g => { const T = T_(g), h = T && heroOf(g, T); return !!(h && T.bank === 0 && T.phase === 'call' && (h.cls === 'tat' || (R.skill && R.skill(h, 'Ловкость рук') > 0))); };
C.zrnCall = function (g, c, cheat) {
  const T = T_(g); if (!T || T.phase !== 'call' || !(c >= 7 && c <= 14)) return {err: 'не время'};
  T.r.chance = c; nar(T, `Вы загадываете ${SUMW[c]}.`);
  if (cheat) { const h = heroOf(g, T), eye = Math.max(0, ...T.r.against.map(x => T.seats[x.i].trait === 'byv' || T.seats[x.i].trait === 'shuler' ? 2 : 0));
    const r = R.check(h, 'dex', 'Ловкость рук', K().CHEAT_DC + eye + Math.floor((C.zoneLevel ? C.zoneLevel(g) : 1) / 3)); T.lastCheck = {ok: r.ok, what: 'Ловкость рук'};
    if (!r.ok) return caught(g, T);
    T.r.load = true; T.cheatOk = (T.cheatOk || 0) + 1; nar(T, 'Свинчатка сама ложится в ладонь: подмены никто не заметил.'); }
  first(g, T); return {ok: 1};
};
/* первый бросок */
const first = (g, T) => {
  const loaded = T.r.load, c = T.r.chance; let r = roll3(), s = sum(r);
  if (loaded && s !== c && (azar(s) || R.rand() < 0.5)) { r = roll3(); s = sum(r); if (T.bank === 0 && azar(s)) { r = roll3(); s = sum(r); } }
  nar(T, `${NM(T, T.bank)} ${T.bank === 0 ? 'мечете' : sx(T.seats[T.bank], 'мечет', 'мечет')}: ${dice(r)} — ${SUMW[s]}.`);
  if (s === c) return settle(g, T, true, 'Шанс с первого броска!');
  if (azar(s)) return settle(g, T, false, 'Азар! Крайнее число — мечущий проиграл.');
  T.r.point = s; nar(T, `Точка — ${SUMW[s]}. Теперь кто раньше: ${SUMW[s]} — рука выиграла, ${SUMW[c]} — проиграла.`);
  T.phase = 'point';
};
/* боковое пари и розыгрыш точки */
C.zrnSide = function (g, which, amt) {
  const T = T_(g); if (!T || T.phase !== 'point') return {err: 'не время'};
  if (which && amt) { if (amt > (g.purse || 0)) return {err: 'не хватает серебра'}; const opp = richest(T, [T.bank]); if (opp == null) return {err: 'не с кем биться'};
    g.purse -= amt; T.r.side = {which, amt, opp}; nar(T, `Вы бьётесь об заклад с ${decl(T.seats[opp].name, T.seats[opp].sex).i} на ${price(amt)}: раньше выпадет ${SUMW[which === 'point' ? T.r.point : T.r.chance]}.`); }
  roll(g, T); return {ok: 1};
};
const roll = (g, T) => {
  const p = T.r.point, c = T.r.chance, shown = []; let n = 0, r, s;
  for (;;) { r = roll3(); s = sum(r); n++; if (T.r.load && s === c && R.rand() < 0.7) { r = roll3(); s = sum(r); } if (s === p || s === c || n > 300) break; if (shown.length < 4) shown.push(dice(r)); }
  const more = n - 1 - shown.length;
  nar(T, (shown.length ? 'Кости летят: ' + shown.join(' · ') + (more > 0 ? ' … и ещё ' + (more === 1 ? 'раз' : more < 5 ? 'пару раз' : 'долго') : '') + '. ' : '') + `Наконец ${dice(r)} — ${SUMW[s]}.`);
  if (T.r.side) { const sd = T.r.side, okS = (sd.which === 'point') === (s === p), o = T.seats[sd.opp];
    if (okS) { g.purse += sd.amt * 2; o.kosh = Math.max(0, o.kosh - sd.amt); T.won += sd.amt; nar(T, `Заклад ваш: ${o.name} отсчитывает ${price(sd.amt)}.`); }
    else { o.kosh += sd.amt; T.won -= sd.amt; nar(T, `Заклад проигран: ${o.name} сгребает вашу медь.`); } }
  settle(g, T, s === p, s === p ? 'Точка! Рука выиграла.' : 'Шанс выпал раньше точки — рука проиграла.');
};
/* расчёт круга */
const settle = (g, T, win, head) => {
  nar(T, head); T.rounds++;
  const b = T.bank, A = T.r.against, sumA = A.reduce((a, x) => a + x.amt, 0);
  if (win) { add(g, T, b, T.r.bk + sumA); A.forEach(x => { if (x.i === 0) T.won -= x.amt; }); if (b === 0) T.won += sumA;
    if (T.r.forH) { const o = richest(T, [b]); if (o != null) { const pay = Math.min(T.r.forH, T.seats[o].kosh); T.seats[o].kosh -= pay; g.purse += T.r.forH + pay; T.won += pay; nar(T, `За руку вы выиграли: ${T.seats[o].name} отдаёт ${price(pay)}.`); } else g.purse += T.r.forH; }
    if (b) { T.seats[b].wins++; say(T, b, 'win'); }
    T.r.bk = 0;
    if (b && (T.seats[b].wins >= K().RETIRE_WINS && R.rand() < 0.5)) { nar(T, `${T.seats[b].name} забирает банк и сам отдаёт кости соседу.`); return passDice(g, T); }
    if (b && T.r.load && notice(g, T)) return;
    return startRound(g, T); }
  A.forEach(x => { add(g, T, x.i, x.amt * 2); if (x.i === 0) T.won += x.amt; }); add(g, T, b, T.r.bk - sumA); if (b === 0) T.won -= sumA;
  if (T.r.forH) { const o = richest(T, [b]); if (o != null) T.seats[o].kosh += T.r.forH; T.won -= T.r.forH; nar(T, 'Ставка за руку пропала.'); }
  if (b) say(T, b, 'lose');
  T.r.bk = 0; passDice(g, T);
};
const passDice = (g, T) => {
  const n = T.seats.length; let j = T.bank;
  for (let k = 1; k <= n; k++) { const x = (T.bank + k) % n; if (!T.seats[x].gone && (x === 0 || T.seats[x].kosh >= T.ante * 2)) { j = x; break; } }
  if (j !== T.bank) { T.bank = j; nar(T, j === 0 ? 'Кости переходят к вам.' : `Кости переходят к ${decl(T.seats[j].name, T.seats[j].sex).d}.`); T.seats.forEach(s => { s.wins = 0; }); }
  if (T.seats.filter((s, i) => i && !s.gone && s.kosh >= T.ante * 2).length < 1) { nar(T, 'Медь у местных кончилась: стол расходится.'); return endSession(g, T); }
  knowCheck(g, T); startRound(g, T);
};
/* понаблюдав, герой замечает, что бывалые зовут крайние числа и выигрывают чаще */
const knowCheck = (g, T) => {
  const s = S(g); if (s.know || T.knowTried || T.rounds < K().KNOW_AFTER) return; T.knowTried = 1;
  const h = heroOf(g, T); if (!h) return; const r = R.check(h, 'wis', null, K().KNOW_DC); T.lastCheck = {ok: r.ok, what: 'Мудрость'};
  if (r.ok) { s.know = 1; nar(T, 'Вы присматриваетесь к столу и замечаете: кто постарше, всегда зовёт крайние числа — семь или четырнадцать, и рука у них держится дольше. А кто зовёт десятку, тот скоро отдаёт кости.'); }
};
/* шулер-местный: заметить свинчатку */
const notice = (g, T) => {
  const h = heroOf(g, T); if (!h || T.seats[T.bank].noticed) return false;
  const r = R.check(h, 'wis', 'Поиск', K().SHULER_EYE); T.lastCheck = {ok: r.ok, what: 'Поиск'};
  if (!r.ok) return false;
  T.seats[T.bank].noticed = 1; T.phase = 'catch'; nar(T, `Кости у ${decl(T.seats[T.bank].name, T.seats[T.bank].sex).g} ложатся слишком послушно, а один зар после броска он прячет в кулак быстрее прочих. Свинчатка?`);
  return true;
};
C.zrnCatch = function (g, yes) {
  const T = T_(g); if (!T || T.phase !== 'catch') return {err: 'не время'};
  const i = T.bank, s = T.seats[i];
  if (!yes) { nar(T, 'Вы промолчали. Кости идут дальше своим чередом.'); startRound(g, T); return {ok: 1}; }
  s.shulerOpen = 1; if (s.p) s.p.shulerOpen = 1; s.gone = 1; T.caughtShuler = 1;
  const rest = others(T, i), part = Math.floor(s.kosh / Math.max(1, rest.length) / 10) * 10; rest.forEach(j => add(g, T, j, part)); s.kosh -= part * rest.length;
  if (rest.includes(0)) T.won += part;
  try { if (C.repAdd && nodeOf(g)) C.repAdd(g, g.loc, 1, 'вывели шулера за костями'); } catch (e) {}
  if (s.trait === 'shuler' && R.rand() < 0.4) { nar(T, `Вы хватаете ${decl(s.name, s.sex).a} за руку — на стол катится зар со свинцом внутри. ${s.name} вскакивает и бьёт первым.`); T.phase = 'shfight'; return {ok: 1, fight: 1}; }
  nar(T, `Вы хватаете ${decl(s.name, s.sex).a} за руку — на стол катится зар со свинцом внутри. Шулера выталкивают за дверь, а его медь делят на всех.`);
  passDice(g, T); return {ok: 1};
};
const caught = (g, T) => {
  const L = LS(g); L.ban = (g.day || 1) + K().BAN_DAYS; T.caught = 1;
  try { if (C.repAdd && nodeOf(g)) C.repAdd(g, g.loc, -1, 'пойман со свинчаткой за костями'); } catch (e) {}
  const w = T.r.against.map(x => x.i).filter(j => j)[0], wn = w ? T.seats[w].name : 'Сосед';
  nar(T, `${wn} перехватывает вашу руку: «А ну, покажь зары!» Свинцовый зар катится по столу. Банк делят те, кто ставил против.`);
  T.r.against.forEach(x => add(g, T, x.i, x.amt + Math.floor(T.r.bk / Math.max(1, T.r.against.length) / 10) * 10)); T.won -= T.r.bk; T.r.bk = 0;
  T.phase = 'caught'; return {ok: 0, caught: 1};
};
/* конец */
const endSession = (g, T) => {
  if (T.done) { T.phase = 'end'; return; } T.done = 1; T.phase = 'end';
  const L = LS(g, T.loc), net = (g.purse || 0) - (T.purse0 || 0); L.n++; L.net += net;
  if (C.passH && T.rounds) try { C.passH(g, Math.max(0.5, Math.round(T.rounds * K().ROUND_H * 2) / 2)); } catch (e) {}
  const res = T.res = {lines: []};
  res.head = net > 0 ? `Вы встаёте из-за стола с прибытком: ${price(net)}.` : net < 0 ? `Зернь обошлась вам в ${price(-net)}.` : 'Вы встаёте из-за стола при своих.';
  T.seats.forEach((x, i) => { if (!i || !x.played || !x.p || !C.trkRelAdd) return; let d = K().REL_PLAY; const d0 = x.kosh - x.kosh0;
    if (net > 0 && d0 < -T.ante * 6) d = K().REL_HURT; else if (net > 0) d += 1;
    if (T.caught) d = K().REL_CHEAT; if (T.caughtShuler && !x.shulerOpen) d += K().REL_SHULER; if (x.shulerOpen) d = -15;
    try { C.trkRelAdd(g, x.p, d, 'зернь'); } catch (e) {} });
  if (T.caughtShuler) res.lines.push('Про то, как вы вывели шулера, в корчме будут говорить ещё долго.');
  if (net >= T.ante * 10) res.lines.push('Про удачливую руку на зерни быстро узнают — и не только те, с кем вы играли.');
};
C.zrnLeave = function (g) { const T = T_(g); if (!T) return; if (T.r && T.r.bk && T.bank === 0) { g.purse += T.r.bk; T.r.bk = 0; } endSession(g, T); };
C.zrnFightSpec = function (g, kind) {
  const T = T_(g), n = kind === 'shuler' ? 1 : Math.max(1, Math.min(3, T ? T.seats.filter((s, i) => i && !s.gone).length : 2));
  let spec = null; const title = kind === 'shuler' ? 'Драка с шулером' : 'Драка за костями';
  try { spec = C.tlFightSpec ? C.tlFightSpec(g, {id: 'zrn'}, {fist: 1, place: 'house', n, up: kind === 'shuler' ? 1 : 0, title}) : null; } catch (e) { spec = null; }
  if (!spec) spec = {title, foes: ['tl_buyan'], field: C.fieldFor ? C.fieldFor('village', false) : null, place: 'корчма', tlIn: 'house', tlFist: 1, noHorse: 1};
  spec.win = 'zrn_won'; spec.lose = 'zrn_lost'; spec.zrn = kind; spec.tlEv = null; return spec;
};

/* ---------- сцена ---------- */
const SC = {};
const ret = g => S(g).ret || 'kv_vesely';
const amounts = (T, cap, ks) => { const out = []; ks.forEach(k => { const v = r10(T.ante * k); if (v <= cap && !out.includes(v)) out.push(v); }); return out; };
SC.zrn_table = g => {
  const T = T_(g);
  if (!T) return {title: 'Зернь', bg: 'town', lines: [['n', 'Кости убраны, стол пуст.']], choices: [{t: 'Назад', zrn: 1, do: g2 => ret(g2)}]};
  const lines = T.log.slice(-9).map(t => ['n', t]), ch = [], P = g.purse || 0;
  const seatsLine = T.seats.map((s, i) => i === 0 ? null : `${s.name}${s.sub ? ', ' + s.sub : ''} — ${(TRAIT[s.shulerOpen ? 'shulerOpen' : s.trait] || TRAIT.risk)[s.sex === 'f' ? 1 : 0]}${s.gone ? ', ушёл' : ''}`).filter(Boolean);
  if (T.phase !== 'end') lines.unshift(['n', 'За столом: ' + seatsLine.join('; ') + '.']);
  const leave = {t: 'Встать из-за стола', zrn: 1, do: g2 => { C.zrnLeave(g2); return 'zrn_table'; }};
  if (T.phase === 'seat') {
    heroes(g).forEach(h => ch.push({t: `Сесть к столу: ${h.name}${C.faithOf && C.faithOf(h) === 'oko' ? ' (для давшего обет Оку азарт — грех)' : ''}`, zrn: 1, if: g2 => (g2.purse || 0) >= T.ante * K().SIT_MIN, off: 'не хватает серебра на игру', do: g2 => { C.zrnSit(g2, h.id); return 'zrn_table'; }}));
    ch.push({t: 'Не садиться', zrn: 1, do: g2 => { S(g2).cur = null; return ret(g2); }});
  } else if (T.phase === 'bet') {
    const rm = room(T);
    amounts(T, Math.min(rm, P), [1, 2, 4]).forEach(v => ch.push({t: `Против руки: ${price(v)}`, zrn: 1, do: g2 => { C.zrnStake(g2, 'against', v); return 'zrn_table'; }}));
    if (T.r.against.some(x => x.i)) amounts(T, P, [1, 2]).forEach(v => ch.push({t: `За руку: ${price(v)}`, zrn: 1, do: g2 => { C.zrnStake(g2, 'for', v); return 'zrn_table'; }}));
    ch.push({t: 'Пропустить круг, смотреть', zrn: 1, do: g2 => { C.zrnStake(g2, 'skip', 0); return 'zrn_table'; }});
    ch.push(leave);
  } else if (T.phase === 'hbank') {
    amounts(T, P, K().HBANK).forEach(v => ch.push({t: `Метать: положить в банк ${price(v)}`, zrn: 1, do: g2 => { C.zrnHeroBank(g2, v); return 'zrn_table'; }}));
    ch.push({t: 'Отдать кости соседу', zrn: 1, do: g2 => { C.zrnHeroBank(g2, 0); return 'zrn_table'; }});
    ch.push(leave);
  } else if (T.phase === 'call') {
    if (S(g).know) lines.push(['n', 'Вы помните: бывалые зовут крайние числа.']);
    for (let c = 7; c <= 14; c++) ch.push({t: `Загадать ${SUMW[c]}`, zrn: 1, do: g2 => { C.zrnCall(g2, c); return 'zrn_table'; }});
    if (C.zrnCanCheat(g)) ch.push({t: `Метать свинчаткой на ${SUMW[14]} (Ловкость, Ловкость рук)`, zrn: 1, do: g2 => { C.zrnCall(g2, 14, true); return 'zrn_table'; }});
  } else if (T.phase === 'point') {
    const pt = T.r.point, cc = T.r.chance, v = amounts(T, P, [1, 2]);
    v.forEach(a => ch.push({t: `Об заклад, что раньше ${SUMW[pt]}: ${price(a)}`, zrn: 1, do: g2 => { C.zrnSide(g2, 'point', a); return 'zrn_table'; }}));
    v.forEach(a => ch.push({t: `Об заклад, что раньше ${SUMW[cc]}: ${price(a)}`, zrn: 1, do: g2 => { C.zrnSide(g2, 'chance', a); return 'zrn_table'; }}));
    ch.push({t: T.bank === 0 ? 'Метать дальше' : 'Смотреть, как мечут', zrn: 1, do: g2 => { C.zrnSide(g2, null, 0); return 'zrn_table'; }});
  } else if (T.phase === 'catch') {
    const s = T.seats[T.bank];
    ch.push({t: `Схватить ${decl(s.name, s.sex).a} за руку`, zrn: 1, do: g2 => { const r = C.zrnCatch(g2, true); if (r && r.fight) return {battle: C.zrnFightSpec(g2, 'shuler')}; return 'zrn_table'; }});
    ch.push({t: 'Промолчать', zrn: 1, do: g2 => { C.zrnCatch(g2, false); return 'zrn_table'; }});
  } else if (T.phase === 'shfight') {
    ch.push({t: 'Драться', zrn: 1, do: g2 => ({battle: C.zrnFightSpec(g2, 'shuler')})});
  } else if (T.phase === 'caught') {
    ch.push({t: 'Отбиваться', zrn: 1, do: g2 => { const spec = C.zrnFightSpec(g2, 'cheat'); endSession(g2, T_(g2)); return {battle: spec}; }});
    ch.push({t: 'Бросить всё и уйти под свист', zrn: 1, do: g2 => { endSession(g2, T_(g2)); S(g2).cur = null; return ret(g2); }});
  } else {
    if (T.res) { lines.push(['n', T.res.head]); T.res.lines.forEach(x => lines.push(['n', x])); }
    ch.push({t: 'Отойти от стола', zrn: 1, do: g2 => { S(g2).cur = null; return ret(g2); }});
  }
  ch.forEach(c => { c.free = 1; });
  const node = nodeOf(g);
  return {title: 'Зернь' + (node && node.name ? ' — ' + node.name : ''), bg: 'town', art: 'tavern_night_song', lines, choices: ch, check: T.lastCheck || null};
};
const afterFight = (g, win) => {
  const T = T_(g); if (!T || T.fightDone) return; T.fightDone = 1;
  if (T.caught) nar(T, win ? 'Вы отмахались и ушли, но в эту корчму вам теперь лучше не соваться с костями.' : 'Вас выкинули за порог, помятых и без медного гроша из банка.');
  else { nar(T, win ? 'Шулер лежит под лавкой, корчма одобрительно гудит.' : 'Шулер вывернулся и сбежал, но его медь осталась на столе.'); try { if (win && C.repAdd && nodeOf(g)) C.repAdd(g, g.loc, 1, 'побили шулера в корчме'); } catch (e) {} }
  endSession(g, T);
};
SC.zrn_won = g => { afterFight(g, true); return SC.zrn_table(g); };
SC.zrn_lost = g => { afterFight(g, false); return SC.zrn_table(g); };
{ const so0 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  try { if (sc && /^zrn_/.test(String(id)) && sc.raw) { sc.choices = (sc.choices || []).filter(c => c.zrn); sc.people = []; } } catch (e) {} return sc; }; }
Object.entries(SC).forEach(([id, sc]) => { FREE.scenes[id] = sc; });
Object.values(C.CAMPS).forEach(c => { if (c && c.scenes && c !== FREE) Object.entries(SC).forEach(([id, sc]) => { if (!c.scenes[id]) c.scenes[id] = sc; }); });

/* ---------- весёлый дом: кнопка «Метать зернь» (и в семейном режиме, где вместо девиц — игра) ---------- */
const zrnChoice = g => {
  const T = T_(g); if (T && (T.loc !== g.loc || T.camp !== g.camp || T.phase === 'end')) S(g).cur = null;
  if (T_(g)) return {t: 'Вернуться к костям', fam: 1, free: 1, go: 'zrn_table'};
  if (C.zrnBanned(g)) return {t: 'Зернь', fam: 1, dis: 'со свинчаткой здесь вас помнят — к костям не пустят'};
  if (!C.zrnBusy(g)) return {t: 'Зернь', fam: 1, dis: 'кости пока никто не мечет — гуляки сходятся к ночи'};
  const who = C.zrnWho(g); if (!who.length) return null;
  const names = who.map(p => p.name.split(' ')[0]);
  return {t: `Метать зернь: за столом ${names.slice(0, -1).join(', ')} и ${names[names.length - 1]}`, fam: 1, free: 1, do: g2 => { g2.kvLast = null; S(g2).ret = 'kv_vesely'; return C.zrnOpen(g2) || 'kv_vesely'; }};
};
{ const so2 = C.sceneOf; C.sceneOf = function (g, id) { const sc = so2.apply(this, arguments);
  try { if (id === 'kv_vesely' && sc && Array.isArray(sc.choices) && canPlay(g) && K().ON && !g.kvLast && !g.kvWho) { const c = zrnChoice(g);
      if (c) { c.label = c.t; c.i = 9001; if (c.dis) delete c.do;   /* сцена уже собрана: своя метка и номер выбора (C.choose ищет по i) */
        sc.choices = sc.choices.slice(); const out = sc.choices.findIndex(x => /^(Уйти|Назад)/.test(String(x.t || x.label || ''))); if (out >= 0) sc.choices.splice(out, 0, c); else sc.choices.push(c); } } } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; }; }
/* старый стол в другом месте или дне — закрыть */
{ const ps0 = C.pass; if (ps0) C.pass = function (g) { const r = ps0.apply(this, arguments); try { const T = T_(g); if (T && (g.day || 1) - (T.day || 0) > 1) { if (!T.done) C.zrnLeave(g); g.zrn.cur = null; } } catch (e) {} return r; }; }

G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* sex_mark.js */
/* Колдовство — какие строки сцены о близости (Ник 12.12: «проверь все кнопки, что вызывают сцены близости: голые там, где надо…
   нет ли одетых во время близости»). Куклы сцены раздеваются, если в её строках есть текст из генераторов близости.
   Прежде — только по отметке времени (C._sexTick, 3 с) от C.nightGen/Short/Heat: ласки между женщинами (C.ffNight), ночь в лагере
   (C.campHeat), короткая ночь героини (C.femShort) и прочие, вызванные мимо них, оставляли кукол одетыми.
   C.sexMark(t) — запомнить строку (начало); C.sexIn(lines) — есть ли среди строк сцены такая. Без DOM. */
(function (G) {
'use strict';
const C = G.C; if (!C) return;
const norm = t => String(t || '').toLowerCase().replace(/[^а-яёa-z]+/g, ''), SN = [], key = t => { const n = norm(t), m = Math.max(0, (n.length >> 1) - 24); return n.slice(m, m + 48); };   // середина текста: начало (место, описание человека) бывает и в обычных сценах   // только буквы: tidyText и переносы строк не мешают
C.sexMark = t => { try { const k = key(t); if (k.length >= 30 && !SN.includes(k)) { SN.push(k); if (SN.length > 40) SN.shift(); } } catch (e) {} return t; };   // без отметки времени: ночь, ушедшая в журнал, не раздевает следующую сцену
C.sexIn = lines => { if (!SN.length) return false; try { const s = norm((lines || []).map(l => (Array.isArray(l) ? l[1] : l) || '').join(' ')); return SN.some(k => s.includes(k)); } catch (e) { return false; } };
const wrap = name => { const f0 = C[name]; if (typeof f0 !== 'function' || f0._sm) return; const f = function () { const r = f0.apply(this, arguments);
  try { if (typeof r === 'string') C.sexMark(r); else if (Array.isArray(r)) r.forEach(x => C.sexMark(typeof x === 'string' ? x : x && (x.text || x.t))); else if (r && typeof r === 'object') C.sexMark(r.text || r.t); } catch (e) {} return r; };
  f._sm = 1; C[name] = f; };
['nightGen', 'nightShort', 'nightHeat', 'femShort', 'ffNight', 'campHeat', 'fcNightAll', 'kvCampNight', 'kvVisitGen'].forEach(wrap);
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* bed_seq.js */
/* Колдовство — ночь по порядку (Ник 11.12: «после кнопки „Уснуть“ постельные разговоры появляются снова; последовательность
   сна / близости / постельных разговоров / выбора ребёнка нарушена. Изучи связку»).
   Связка теперь одна на всех:
   1) вечер: «этой ночью — хочу ребёнка / беречься / как выйдет» стоит ПЕРЕД кнопкой ночи (heroine_kid.js);
   2) «Остаться на ночь» — показана сама ночь (близость), без утра и без «Ночь проходит…»;
   3) в постели — только «Постельный разговор» и «Уснуть»; ни «Поговорить», ни «Остаться на ночь», ни «Уйти»;
   4) «Уснуть» (здесь или в самом разговоре) — утро отдельным экраном («Ночь проходит…», утро, «Дальше»); разговор и ночь до следующего вечера не возвращаются.
   Состояние: g.kvBed = {id, d, morn} (vesely.js C.kvLocalNight). Модуль — последний в списке world: его обёртка внешняя. Без DOM. */
(function (G) {
'use strict';
const C = G.C;
const day = g => (g && g.day) || 1;
const QK = ['news', 'me', 'bed', 'love', 'hide', 'talk'];

/* утро — после сна, где бы ни уснули (кнопка тут или в разговоре) */
const wake = g => { const B = g && g.kvBed; if (!B || B.woke) return; B.woke = 1; B.d = day(g); g.kvLast = B.morn || null; g.kvArt = g.kvArt || 'morning_after'; };
if (C.pillowSleep) { const ps0 = C.pillowSleep; C.pillowSleep = function (g, key) { const r = ps0.apply(this, arguments);
  try { if (g && g.kvBed && (!key || key === 'kv:' + g.kvBed.id)) wake(g); } catch (e) {} return r; }; }

/* та же ночь не «размечается» заново (лишний ночлег, ревность, лесная у костра — и разговор вылезал снова после «Уснуть») */
if (C.pillowMark) { const pm0 = C.pillowMark; C.pillowMark = function (g, key) { try { const P = g && g.pillow && g.pillow[key]; if (P && P.d === day(g)) return; } catch (e) {} return pm0.apply(this, arguments); }; }

const so0 = C.sceneOf;
C.sceneOf = function (g, id) { const sc = so0.apply(this, arguments);
  /* лента у неё — внизу и по порядку: campaign.js (порядок строк сцены) */
  /* «этой ночью — хочу ребёнка…» — только когда ночь и правда можно выбрать (утром кнопка ночи серая — и выбор ни к чему) */
  try { if (sc && Array.isArray(sc.choices)) { const K = c => c && c.i >= 910000 && c.i < 910010 && /этой ночью — /.test(c.label || c.t || '');
    const k = sc.choices.findIndex(K); if (k >= 0) { let j = k; while (j < sc.choices.length && K(sc.choices[j])) j++; const n = sc.choices[j]; if (!n || n.dis) sc.choices = sc.choices.filter(c => !K(c)); } } } catch (e) {}
  try { const B = g && g.kvBed; if (!B || !sc || g.net) return sc;
    /* ушли, не уснув (карта, другой день) — постель закрыта, утро не навязываем */
    if (B.d !== day(g) || (id === 'kv_local' && g.kvCur !== B.id)) { delete g.kvBed; return sc; }
    if (id !== 'kv_local') return sc;
    const lines = g.kvLast ? String(g.kvLast).split(/\n+/).map(x => x.trim()).filter(Boolean).map(x => ['n', C.tidyText ? C.tidyText(x) : x]) : [];
    /* утро — отдельным экраном: сперва проснулись, потом уже обычный день у неё (ревность, разговоры, молва) */
    if (B.woke) return Object.assign({}, sc, {lines, choices: [{i: 930003, t: '', label: 'Дальше', do: g2 => { delete g2.kvBed; g2.kvLast = null; return 'kv_local'; }}], art: g.kvArt || sc.art});
    const key = 'kv:' + B.id, P = C.pillowOn ? C.pillowOn(g, key) : null, ch = [];
    if (P && QK.some(k => !P.asked[k])) ch.push({i: 930001, own: P.hid, t: '', label: 'Постельный разговор', do: g2 => C.pillowOpen(g2, key, 'kv_local', sc.bg)});
    ch.push({i: 930002, own: P && P.hid, t: '', label: 'Уснуть', do: g2 => { if (C.pillowSleep) C.pillowSleep(g2, key); else wake(g2); return 'kv_local'; }});
    return Object.assign({}, sc, {lines, choices: ch, art: sc.art || g.kvArt}); } catch (e) { if (C.BF_DEBUG) console.error(e); }
  return sc; };
G.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
