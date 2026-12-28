// ===== YOUR SETTINGS =====
// 1. Sign-ups and messages: paste your form link, e.g. "https://formspree.io/f/abcdwxyz"
const SIGNUP_URL = "https://formspree.io/f/mgaydwjw";
// 2. Google Analytics (optional): paste your Measurement ID, e.g. "G-XXXXXXXXXX"
const ANALYTICS_ID = "";
// 3. Public support email (optional): shows on the Contact page
const SUPPORT_EMAIL = "";
// 4. The public GitHub repository shown on "How we built it"
const GITHUB_REPO = "hansikabalanarayanan-dev/CareConnect-Beta";
// ===== END OF SETTINGS =====

const T = {
en: {dir:'ltr', w:'Welcome!', sub:'Find healthcare providers who understand you.', ins:'Insurance', spec:'Specialty', loc:'Location', use:'Use Current Location', go:'Search', n:'Sample Clinic', a:'Family medicine', mi:'6 miles away', med:'Accepts Medicare', h:'Home', res:'Resources', ap:'Appointments', set:'Settings'},
es: {dir:'ltr', w:'Le damos la bienvenida', sub:'Encuentre proveedores de salud que le entiendan.', ins:'Seguro médico', spec:'Especialidad', loc:'Ubicación', use:'Usar mi ubicación', go:'Buscar', n:'Clínica de ejemplo', a:'Medicina familiar', mi:'A 6 millas', med:'Acepta Medicare', h:'Inicio', res:'Recursos', ap:'Citas', set:'Ajustes'},
fr: {dir:'ltr', w:'Bienvenue !', sub:'Trouvez des soignants qui vous comprennent.', ins:'Assurance', spec:'Spécialité', loc:'Lieu', use:'Utiliser ma position', go:'Rechercher', n:'Clinique exemple', a:'Médecine familiale', mi:'À 6 miles', med:'Accepte Medicare', h:'Accueil', res:'Ressources', ap:'Rendez-vous', set:'Réglages'},
ru: {dir:'ltr', w:'Добро пожаловать!', sub:'Найдите врачей, которые вас понимают.', ins:'Страховка', spec:'Специальность', loc:'Местоположение', use:'Моё местоположение', go:'Искать', n:'Клиника (пример)', a:'Семейная медицина', mi:'6 миль от вас', med:'Принимает Medicare', h:'Главная', res:'Ресурсы', ap:'Приёмы', set:'Настройки'},
ar: {dir:'rtl', w:'مرحبًا!', sub:'اعثر على مقدمي رعاية صحية يفهمونك.', ins:'التأمين', spec:'التخصص', loc:'الموقع', use:'استخدام موقعي الحالي', go:'بحث', n:'عيادة نموذجية', a:'طب الأسرة', mi:'على بُعد 6 أميال', med:'يقبل Medicare', h:'الرئيسية', res:'الموارد', ap:'المواعيد', set:'الإعدادات'},
zh: {dir:'ltr', w:'欢迎！', sub:'寻找懂您的医疗服务提供者。', ins:'保险', spec:'专科', loc:'位置', use:'使用当前位置', go:'搜索', n:'示例诊所', a:'家庭医学', mi:'距离 6 英里', med:'接受 Medicare', h:'首页', res:'资源', ap:'预约', set:'设置'}
};

// The whole site in six languages. The words are in TR: each English phrase, then es, fr, ru, ar, zh.
const LG = { en: 'en', es: 'es', fr: 'fr', ru: 'ru', ar: 'ar', zh: 'zh-Hans' }, LOC = { en: 'en-US', es: 'es-US', fr: 'fr-FR', ru: 'ru-RU', ar: 'en-US', zh: 'zh-CN' };
let lang = 'en';
const tr = (s, v) => { const w = TR[s], i = Object.keys(LG).indexOf(lang) - 1; let o = i >= 0 && w ? w[i] : s; for (const k in v) o = o.replace('{' + k + '}', v[k]); return o; };
function languages() {
  const root = document.querySelector('.wr'); if (!root || root.dataset.tr) return; root.dataset.tr = 1;
  const words = [], attrs = [], skip = 'script,style,code,#phone,.lang,[data-h],[role=status],#read,#fzr', walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  // Menus keep sending their English value, so every sign-up reads the same in the inbox
  root.querySelectorAll('option').forEach(o => o.setAttribute('value', o.value));
  while (walk.nextNode()) { const n = walk.currentNode, t = n.nodeValue, key = t.trim().replace(/\s+/g, ' '); if (TR[key] && !n.parentElement.closest(skip)) words.push([n, key, /^\s/.test(t) ? ' ' : '', /\s$/.test(t) ? ' ' : '']); }
  root.querySelectorAll('[placeholder],[aria-label]').forEach(e => { for (const a of ['placeholder', 'aria-label']) { const v = e.getAttribute(a); if (v && TR[v]) attrs.push([e, a, v]); } });
  const pick = (k, save) => {
    lang = k; root.lang = LG[k]; root.dir = k === 'ar' ? 'rtl' : 'ltr';
    for (const [n, key, a, b] of words) n.nodeValue = a + tr(key) + b;
    for (const [e, a, v] of attrs) e.setAttribute(a, tr(v));
    root.querySelectorAll('[data-h]').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === k));
    root.querySelectorAll('[data-en-hide]').forEach(e => { e.style.display = k === 'en' ? 'none' : ''; });
    // The sign-up form and the phone preview follow the visitor's language
    const i = Object.keys(LG).indexOf(k), own = root.querySelector('#lang2'), wall = root.querySelectorAll('.lang')[i];
    if (own) own.selectedIndex = i; if (wall) wall.click();
    if (save) try { localStorage.setItem('cc-lang', k); } catch {}
    document.dispatchEvent(new CustomEvent('cc-lang', { detail: { save } }));
  };
  root.querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => pick(b.dataset.h, true)));
  // A link such as /?lang=es opens in that language. Otherwise use the last choice made in this browser.
  let first = null; try { first = new URLSearchParams(location.search).get('lang'); } catch {}
  const linked = !!LG[first]; if (!linked) try { first = localStorage.getItem('cc-lang'); } catch {}
  if (LG[first] && (linked || first !== 'en')) return () => pick(first, linked);
}

const TITLE = document.title, openIn = languages();
document.addEventListener('cc-lang', e => {
  document.documentElement.lang = LG[lang]; document.title = tr(TITLE);
  // Keep the language in the address, so a copied link opens the same way
  try { const u = new URL(location); lang === 'en' ? u.searchParams.delete('lang') : u.searchParams.set('lang', lang); history.replaceState(null, '', u); } catch {}
});

// Data map and closest-match search

function UI() {
  const $ = id => document.getElementById(id), cv = $('map'); if (!cv || cv.dataset.on) return; cv.dataset.on = 1;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), g = cv.getContext('2d');
  const n = D.n, X = new Float32Array(n), Y = new Float32Array(n), K = new Uint8Array(n), C = new Uint16Array(n);
  for (let i = 0; i < n; i++) { X[i] = D.p[i * 4] / 10; Y[i] = D.p[i * 4 + 1] / 10; K[i] = D.p[i * 4 + 2]; C[i] = D.p[i * 4 + 3]; }
  // Table view: the same records in rows, grouped by kind of care
  const GX = new Float32Array(n), GY = new Float32Array(n), byCare = [...Array(n).keys()].sort((a, b) => K[a] - K[b] || C[a] - C[b]);
  // On wide screens the introduction sits in the canvas's lower left corner. The table and the close-up keep clear of it.
  let gap = 0; const intro = document.querySelector('.intro');
  const corner = () => { const a = intro.getBoundingClientRect(), b = cv.getBoundingClientRect(), z = W / b.width; gap = a.bottom > b.top + 40 && a.top < b.bottom && a.right > b.left && a.right < b.right - b.width * .35 && b.left - a.left < a.width ? (a.right - b.left) * z + 28 : 0; };
  const table = () => { const mx = D.w / 2 + gap / 2 / k0, w = (W - gap) / k0 - 64, h = H / k0 - 70, cols = Math.round(Math.sqrt(n * w / h * 1.8)), rows = Math.ceil(n / cols), last = Math.ceil(n / rows) - 1;
    byCare.forEach((i, k) => { GX[i] = mx + w * (Math.floor(k / rows) / last - .5); GY[i] = D.h / 2 + h * ((k % rows) / (rows - 1) - .5); }); };
  const land = new Path2D(D.st), lines = new Path2D(D.co), mid = {};
  for (let i = 0; i < n; i++) { const m = mid[C[i]] = mid[C[i]] || [0, 0, 0]; m[0] += X[i]; m[1] += Y[i]; m[2]++; }
  const label = (list) => list.map(t => { const k = D.c.indexOf(t); return k < 0 ? null : [t.replace('Winston Salem', 'Winston-Salem'), mid[k][0] / mid[k][2], mid[k][1] / mid[k][2]]; }).filter(Boolean);
  const far = label(['Charlotte', 'Raleigh', 'Asheville', 'Wilmington', 'Greensboro', 'Fayetteville', 'Greenville']), near = label(['Charlotte', 'Huntersville', 'Concord', 'Gastonia', 'Matthews', 'Monroe', 'Mooresville', 'Davidson', 'Pineville']);
  const V = { map: [D.w / 2, D.h / 2, 1], clt: [D.clt[0], D.clt[1] - 6, 5] };
  let W, H, k0, place = calm.matches ? 1 : 0, goal = 1, cam = [...V.map], to = V.map, view = 'map', chosen = false, sel = -1, mix = 0, hot = -1, raf = 0, last = 0, wait = calm.matches ? 0 : 650;
  const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); k0 = Math.min(W / (D.w + 24), H / (D.h + 20)); corner(); table(); V.clt[2] = W < 480 ? 7.6 : 5; V.clt[0] = D.clt[0] - gap / 2 / k0 / V.clt[2]; if (cam[2] > 4.9) cam = [...V.clt]; go(); };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, clamp = t => Math.max(0, Math.min(1, t));
  const sx = x => W / 2 + (x - cam[0]) * k0 * cam[2], sy = y => H / 2 + (y - cam[1]) * k0 * cam[2];
  function draw() {
    g.clearRect(0, 0, W, H); const s = k0 * cam[2], shown = ease(clamp(place * 1.6 - .6));
    g.save(); g.globalAlpha = shown; g.translate(W / 2 - cam[0] * s, H / 2 - cam[1] * s); g.scale(s, s);
    g.fillStyle = '#4a5594'; g.fill(land); g.lineWidth = .8 / s; g.strokeStyle = 'rgba(255,255,255,.22)'; g.stroke(lines); g.lineWidth = 1.3 / s; g.strokeStyle = 'rgba(255,255,255,.6)'; g.stroke(land); g.restore();
    const r = Math.max(W < 480 ? .62 : .8, 2.05 * k0 * Math.pow(cam[2], .62));
    for (let pass = 0; pass < 2; pass++) {
      g.fillStyle = pass ? '#f3bd4b' : '#fff'; g.globalAlpha = pass ? 1 : 1 - .68 * mix; g.beginPath();
      for (let i = 0; i < n; i++) {
        const on = (sel >= 0 && K[i] === sel) || (hot >= 0 && C[i] === hot); if (on != pass) continue;
        const e = ease(clamp(place * 1.7 - .7 * (X[i] / D.w))), x = sx(GX[i] + (X[i] - GX[i]) * e), y = sy(GY[i] + (Y[i] - GY[i]) * e);
        if (x < -9 || y < -9 || x > W + 9 || y > H + 9) continue;
        const q = pass ? r * (1 + .35 * (hot >= 0 ? 1 : mix)) : r; g.moveTo(x + q, y); g.arc(x, y, q, 0, 6.2832);
      }
      g.fill();
    }
    if (gap && cam[2] > 1.05) g.clearRect(0, 0, gap, H);
    g.globalAlpha = shown; const big = W > 640; g.font = '600 ' + (big ? 15 : 12) + 'px Archivo, sans-serif'; g.textBaseline = 'middle';
    for (const [t, x, y] of (cam[2] > 2.4 ? (big ? near : near.filter(l => !/Matthews|Davidson|Monroe|Pineville/.test(l[0]))) : big ? far : far.slice(0, 4))) {
      const off = cam[2] > 2.4 ? 30 : t === 'Charlotte' || t === 'Raleigh' ? 38 * k0 + 8 : 24 * k0 + 6, px = sx(x), py = sy(y) + off + 8, w = g.measureText(t).width;
      if (px < 20 || px > W - 20 || py > H - 6 || (gap && cam[2] > 1.05 && px - w / 2 < gap)) continue;
      g.fillStyle = '#4a5594'; g.fillRect(px - w / 2 - 5, py - 10, w + 10, 20); g.fillStyle = '#fff'; g.fillText(t, px - w / 2, py);
    }
    g.globalAlpha = 1;
  }
  function tick(t) {
    raf = 0; const dt = Math.min(50, last ? t - last : 16); last = t; let busy = false;
    if (wait > 0) { wait -= dt; busy = true; }
    else if (place !== goal) /* fly */ { const d = calm.matches ? 1 : dt / 1900; place = goal > place ? Math.min(goal, place + d) : Math.max(goal, place - d * 1.4); busy = true; }
    const f = calm.matches ? 1 : 1 - Math.exp(-dt / 170), want = sel >= 0 || hot >= 0 ? 1 : 0;
    for (let i = 0; i < 3; i++) { const d = to[i] - cam[i]; if (Math.abs(d) > .002 * (i < 2 ? 100 : 1)) { cam[i] += d * f; busy = true; } else cam[i] = to[i]; }
    if (Math.abs(want - mix) > .01) { mix += (want - mix) * f; busy = true; } else mix = want;
    if (place === 1 && to !== V[view]) { to = V[view]; busy = true; }
    draw(); if (busy) go(); else last = 0;
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const read = $('read'), base = read.textContent, fmt = v => v.toLocaleString(LOC[lang]), rec = v => tr(v === 1 ? '{n} record' : '{n} records', { n: fmt(v) });
  const say = () => { read.textContent = hot >= 0 ? tr('{g}: {r}', { g: D.c[hot].replace('Winston Salem', 'Winston-Salem'), r: rec(D.cn[hot]) }) : sel >= 0 ? tr('{g}: {r} across the state', { g: tr(D.g[sel]), r: rec(D.gn[sel]) }) : view === 'clt' ? tr('Greater Charlotte, up close. {r} statewide.', { r: rec(n) }) : tr(base); };
  const press = (q, b) => document.querySelectorAll(q).forEach(e => e.setAttribute('aria-pressed', e === b));
  document.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.g; hot = -1; press('[data-g]', b); say(); go(); }));
  const show = v => { view = v === 'clt' ? 'clt' : 'map'; goal = v === 'rec' ? 0 : 1; if (place === 1 || v === 'rec' || calm.matches) to = V[view]; hot = -1; press('[data-v]', document.querySelector('[data-v=' + v + ']')); say(); go(); };
  document.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { chosen = true; wait = 0; show(b.dataset.v); }));
  // An upright phone opens on Charlotte, where the dots are big enough to see. Wider screens show the whole state. Turning the phone switches.
  const upright = matchMedia('(max-width: 700px) and (orientation: portrait)'), fit = () => { if (!chosen) show(upright.matches ? 'clt' : 'map'); };
  upright.addEventListener('change', fit); fit();
  const probe = e => {
    if (place < 1) return; const b = cv.getBoundingClientRect(), z = W / b.width, mx = (e.clientX - b.left) * z, my = (e.clientY - b.top) * z; let best = 484, hit = -1;
    for (let i = 0; i < n; i++) { const dx = sx(X[i]) - mx, dy = sy(Y[i]) - my, d = dx * dx + dy * dy; if (d < best) { best = d; hit = C[i]; } }
    if (hit !== hot) { hot = hit; say(); go(); }
  };
  cv.addEventListener('pointermove', probe); cv.addEventListener('pointerdown', probe);
  cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && hot >= 0) { hot = -1; say(); go(); } });
  new ResizeObserver(size).observe(cv); if (document.fonts) document.fonts.ready.then(go);

  // Close the menu after a choice
  const menu = document.querySelector('.menu'); if (menu) menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });

  // Closest-match search: the fewest single-letter edits that turn the query into part of the name (Sellers' algorithm)
  const edits = (q, t) => { let a = new Array(t.length + 1).fill(0); for (let i = 1; i <= q.length; i++) { const b = [i]; for (let j = 1; j <= t.length; j++) b[j] = Math.min(a[j - 1] + (q[i - 1] !== t[j - 1]), a[j] + 1, b[j - 1] + 1); a = b; } return Math.min(...a); };
  const fz = $('fz'), li = [...$('fzr').children];
  const find = () => {
    const q = fz.value.trim().toLowerCase(), hits = q.length < 2 ? [] : D.s.map(([t, c]) => { const l = t.toLowerCase(); return { t, c, e: edits(q, l), p: l.indexOf(q[0]) === 0 ? 0 : 1 }; }).filter(h => h.e <= Math.max(1, Math.floor(q.length * .4))).sort((a, b) => a.e - b.e || a.p - b.p || b.c - a.c).slice(0, 4);
    li.forEach((el, i) => { const h = hits[i], [a, b, c] = el.children; el.style.visibility = h || (!i && q.length > 1) ? 'visible' : 'hidden';
      a.textContent = h ? h.t : i ? '' : tr('Nothing close enough. Try another word.'); b.textContent = h ? tr(h.e ? (h.e > 1 ? '{e} letters off, {r}' : '{e} letter off, {r}') : 'Exact, {r}', { e: h.e, r: rec(h.c) }) : ''; c.firstElementChild.style.width = h ? Math.round((1 - h.e / q.length) * 100) + '%' : '0'; });
  };
  fz.addEventListener('input', find); find(); document.addEventListener('cc-lang', () => { say(); find(); size(); });
}
if (typeof D !== 'undefined') UI();

// Phone preview: switch languages
const phone = document.getElementById('phone');
function show(k) {
  const t = T[k]; phone.dir = t.dir; phone.lang = k === 'zh' ? 'zh-Hans' : k;
  phone.querySelectorAll('[data-t]').forEach(e => e.textContent = t[e.dataset.t]);
  document.querySelectorAll('.lang').forEach(b => { b.classList.toggle('on', b.dataset.l === k); b.setAttribute('aria-pressed', b.dataset.l === k); });
}
if (phone) { document.querySelectorAll('.lang').forEach(b => b.onclick = () => show(b.dataset.l)); show('en'); }

// Interpreter card preview: English for the front desk, the visitor's language below. It starts with the language the page is in.
const CARD = {
  es: ['Spanish', 'Hablo español.', 'Por favor, consígame un intérprete.'],
  fr: ['French', 'Je parle français.', 'Merci de me trouver un interprète.'],
  ru: ['Russian', 'Я говорю по-русски.', 'Пожалуйста, найдите мне переводчика.'],
  ar: ['Arabic', 'أتحدث العربية.', 'من فضلكم، أحضروا لي مترجمًا فوريًا.'],
  zh: ['Mandarin Chinese', '我说普通话。', '请帮我找一位口译员。']
};
const card = document.getElementById('icard');
if (card) {
  const [top, own] = card.children, set = (p, a, b) => { p.firstElementChild.textContent = a; p.lastChild.nodeValue = ' ' + b; };
  const pick = k => {
    set(top, 'I speak ' + CARD[k][0] + '.', 'Please find me an interpreter.'); set(own, CARD[k][1], CARD[k][2]);
    own.lang = LG[k]; own.dir = k === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('.cl').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === k));
  };
  document.querySelectorAll('.cl').forEach(b => b.addEventListener('click', () => pick(b.dataset.c)));
  document.addEventListener('cc-lang', () => { if (CARD[lang]) pick(lang); });
}

// Forms. The hidden "_gotcha" box is a trap: people never see it, and anything that fills it in is treated as spam.
document.querySelectorAll('[data-join]').forEach(f => { const g = document.createElement('input'); g.name = '_gotcha'; g.tabIndex = -1; g.autocomplete = 'off'; g.style.display = 'none'; g.setAttribute('aria-hidden', 'true'); f.append(g); });
document.querySelectorAll('[data-join]').forEach(f => f.addEventListener('submit', async e => {
  e.preventDefault();
  const m = document.getElementById(f.dataset.join), b = f.querySelector('button'), contact = f.dataset.join === 'msg3';
  if (!SIGNUP_URL) { m.textContent = tr('This form isn’t connected yet, so nothing was sent.'); return; }
  b.disabled = true; m.textContent = tr('Sending…');
  try {
    const data = new FormData(f); data.append('form', contact ? 'Contact' : 'Email list'); data.append('_subject', contact ? 'CareConnect: new message' : 'CareConnect: new sign-up');
    const r = await fetch(SIGNUP_URL, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    // 403 means the form service wants to check for robots first, so let its own page do that
    if (r.status === 403) { data.forEach((v, k) => { if (!f.elements[k]) { const h = document.createElement('input'); h.type = 'hidden'; h.name = k; h.value = v; f.append(h); } }); f.action = SIGNUP_URL; f.method = 'POST'; f.submit(); return; }
    if (!r.ok) throw 0;
    f.reset();
    if (contact) m.textContent = tr('Got it. We’ll reply within 3 days.'); else location.href = 'thank-you.html';
  } catch { m.textContent = tr('That didn’t go through. Please try again.'); }
  b.disabled = false;
}));

// Support email on the Contact page
const mail = document.getElementById('support');
if (mail && SUPPORT_EMAIL) { const a = document.createElement('a'); a.href = 'mailto:' + SUPPORT_EMAIL; a.textContent = SUPPORT_EMAIL; mail.append('Or email us:', ' ', a); }

// GitHub REST API: when the code was last updated, and what it is written in
const gh = document.getElementById('gh-text');
if (gh && GITHUB_REPO) (async () => {
  try {
    let d = null; try { d = JSON.parse(sessionStorage.getItem('cc-gh')); } catch {}
    if (!d) {
      const get = async p => { const r = await fetch('https://api.github.com/repos/' + GITHUB_REPO + p, { headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } }); if (!r.ok) throw 0; return r.json(); };
      const [repo, langs] = await Promise.all([get(''), get('/languages')]);
      d = { at: repo.pushed_at, langs }; try { sessionStorage.setItem('cc-gh', JSON.stringify(d)); } catch {}
    }
    const when = document.createElement('span'), date = () => { when.textContent = ' ' + tr('Last updated {d}.', { d: new Date(d.at).toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : LOC[lang], { month: 'long', day: 'numeric', year: 'numeric' }) }); }; gh.append(when); date(); document.addEventListener('cc-lang', date);
    const all = Object.entries(d.langs), sum = all.reduce((n, l) => n + l[1], 0), top = all.map(l => [l[0], l[1] / sum * 100]).filter(l => l[1] >= 1).slice(0, 4);
    const bar = document.getElementById('gh-bar'), ink = ['#5661a3', '#202a44', '#94a1dc', '#c3ccf0'];
    top.forEach((l, i) => { const s = document.createElement('span'); s.style.cssText = 'border-radius:5px;background:' + ink[i] + ';flex:' + l[1] + ' 1 0'; bar.append(s); });
    document.getElementById('gh-langs').textContent = top.map(l => l[0] + ' ' + Math.round(l[1]) + '%').join('  ·  ');
  } catch { document.getElementById('gh-bar').remove(); }
})();

// Phone button at the bottom hides while a sign-up form is on screen
const stick = document.querySelector('.stick');
if (stick && 'IntersectionObserver' in window) {
  const seen = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); stick.classList.toggle('off', seen.size > 0); });
  document.querySelectorAll('[data-join]').forEach(f => io.observe(f));
}

// Open in the visitor's language
if (openIn) openIn();

// Google Analytics loads only if an ID is set and the visitor says yes
if (ANALYTICS_ID) {
  let ok = null; try { ok = localStorage.getItem('cc-count'); } catch {}
  const start = () => { const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ANALYTICS_ID; document.head.append(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', ANALYTICS_ID); };
  if (ok === 'yes') start();
  else if (ok !== 'no') {
    const d = document.createElement('div'); d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Visitor counts');
    d.style.cssText = 'position:fixed;z-index:10;right:16px;bottom:84px;left:16px;max-width:400px;margin-left:auto;padding:20px;border-radius:12px;background:#202a44;color:#fff;font:16px/1.45 Figtree,sans-serif';
    d.innerHTML = '<p style="margin:0 0 14px">Can we count your visit with Google Analytics? The site works the same either way.</p>';
    for (const [t, v] of [['Yes', 'yes'], ['No', 'no']]) { const b = document.createElement('button'); b.textContent = tr(t); b.style.cssText = 'min-height:44px;padding:0 24px;margin-right:10px;border:0;border-radius:12px;background:#fff;color:#202a44;font-weight:600;cursor:pointer';
      b.onclick = () => { try { localStorage.setItem('cc-count', v); } catch {} d.remove(); if (v === 'yes') start(); }; d.append(b); }
    document.body.append(d);
  }
}
