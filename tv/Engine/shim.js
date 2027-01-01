/* A tiny stand-in for the browser, so the game's own code can run in JavaScriptCore on tvOS.
   It keeps the page as a tree, and tvScreen() turns that tree into simple blocks for SwiftUI. */
(function (G) {
  const VOID = new Set(['img', 'br', 'input', 'hr', 'meta', 'link', 'path', 'circle', 'rect', 'line', 'use', 'stop', 'ellipse', 'polygon', 'polyline']);
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', times: '×', middot: '·', rarr: '→', larr: '←', minus: '−', mdash: '—', ndash: '–', hellip: '…' };
  const dec = s => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);
  const camel = s => s.replace(/-(\w)/g, (m, c) => c.toUpperCase());
  function styleOf(el) {
    return new Proxy({ setProperty(k, v) { el._st[k] = v; }, removeProperty(k) { delete el._st[k]; } }, {
      get: (t, k) => k in t ? t[k] : el._st[k] ?? '', set: (t, k, v) => { el._st[k] = String(v); return true; }
    });
  }
  class Txt { constructor(t) { this.text = t; this.parent = null; } get textContent() { return this.text; } }
  class El {
    constructor(tag) { this.tag = tag; this.tagName = tag.toUpperCase(); this.at = {}; this.kids = []; this.parent = null; this._st = {}; this._ls = []; this.style = styleOf(this); }
    get id() { return this.at.id || ''; } set id(v) { this.at.id = v; }
    get className() { return this.at.class || ''; } set className(v) { this.at.class = v; }
    get hidden() { return 'hidden' in this.at; } set hidden(v) { if (v) this.at.hidden = ''; else delete this.at.hidden; }
    get disabled() { return 'disabled' in this.at; } set disabled(v) { if (v) this.at.disabled = ''; else delete this.at.disabled; }
    get value() { return this._v ?? this.at.value ?? ''; } set value(v) { this._v = String(v); }
    get checked() { return 'checked' in this.at; }
    get isConnected() { let e = this; while (e.parent) e = e.parent; return e === doc; }
    get parentElement() { return this.parent; } get parentNode() { return this.parent; }
    get children() { return this.kids.filter(k => k instanceof El); }
    get dataset() {
      const el = this; return new Proxy({}, {
        get: (t, k) => typeof k === 'string' ? el.at['data-' + k.replace(/[A-Z]/g, c => '-' + c.toLowerCase())] : undefined,
        set: (t, k, v) => { el.at['data-' + k] = String(v); return true; }, has: (t, k) => ('data-' + k) in el.at
      });
    }
    get classList() {
      const el = this, get = () => new Set(el.className.split(/\s+/).filter(Boolean)), put = s => { el.className = [...s].join(' '); };
      return { contains: c => get().has(c), add: (...c) => { const s = get(); c.forEach(x => s.add(x)); put(s); }, remove: (...c) => { const s = get(); c.forEach(x => s.delete(x)); put(s); }, toggle: (c, f) => { const s = get(), on = f === undefined ? !s.has(c) : !!f; on ? s.add(c) : s.delete(c); put(s); return on; } };
    }
    getAttribute(k) { return this.at[k] ?? null; } setAttribute(k, v) { this.at[k] = String(v); } removeAttribute(k) { delete this.at[k]; } hasAttribute(k) { return k in this.at; }
    get textContent() { return this.kids.map(k => k.textContent).join(''); } set textContent(t) { this.kids = [new Txt(String(t))]; this.kids[0].parent = this; }
    get innerHTML() { return ''; } set innerHTML(h) { this.kids.forEach(k => { k.parent = null; }); this.kids = parse(h); this.kids.forEach(k => { k.parent = this; }); }
    appendChild(c) { if (c.parent) c.remove?.(); this.kids.push(c); c.parent = this; return c; } append(...c) { c.forEach(x => this.appendChild(typeof x === 'string' ? new Txt(x) : x)); }
    remove() { if (!this.parent) return; const i = this.parent.kids.indexOf(this); if (i >= 0) this.parent.kids.splice(i, 1); this.parent = null; }
    insertAdjacentHTML(w, h) {
      const n = parse(h), host = w === 'beforeend' || w === 'afterbegin' ? this : this.parent; n.forEach(k => { k.parent = host; });
      if (w === 'beforeend') host.kids.push(...n); else if (w === 'afterbegin') host.kids.unshift(...n); else host.kids.splice(host.kids.indexOf(this) + (w === 'afterend' ? 1 : 0), 0, ...n);
    }
    matches(s) { return sel(s).some(p => hit(this, p)); }
    closest(s) { let e = this; while (e instanceof El) { if (e.matches(s)) return e; e = e.parent; } return null; }
    querySelectorAll(s) { const o = [], ps = sel(s); const w = e => e.kids.forEach(k => { if (k instanceof El) { if (ps.some(p => hit(k, p))) o.push(k); w(k); } }); w(this); return o; }
    querySelector(s) { return this.querySelectorAll(s)[0] || null; }
    addEventListener(t, f, c) { this._ls.push([t, f, !!(c && (c === true || c.capture))]); } removeEventListener() { }
    getBoundingClientRect() { return { top: 0, left: 0, width: 0, height: 0, bottom: 0, right: 0 }; }
    focus() { } blur() { } scrollIntoView() { } scrollTo() { } setPointerCapture() { } animate() { return { finished: Promise.resolve() }; }
    get offsetWidth() { return 0; } get offsetHeight() { return 0; } get scrollHeight() { return 0; }
  }
  function parse(h) {
    h = String(h); const root = { kids: [] }, st = [root]; const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?|\s*\/(?!>))*)\s*(\/?)>/g; let m, i = 0;
    const text = t => { if (t) { const n = new Txt(dec(t)), p = st[st.length - 1]; n.parent = p; p.kids.push(n); } };
    while ((m = re.exec(h))) {
      text(h.slice(i, m.index)); i = re.lastIndex; if (!m[2]) continue; const tag = m[2].toLowerCase();
      if (m[1]) { for (let k = st.length - 1; k > 0; k--) if (st[k].tag === tag) { st.length = k; break; } continue; }
      const e = new El(tag); const ar = /([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+)))?/g; let a; while ((a = ar.exec(m[3]))) e.at[a[1]] = dec(a[2] ?? a[3] ?? a[4] ?? '');
      (e.at.style || '').split(';').forEach(x => { const j = x.indexOf(':'); if (j > 0) e._st[x.slice(0, j).trim()] = x.slice(j + 1).trim(); });
      const p = st[st.length - 1]; e.parent = p; p.kids.push(e); if (!VOID.has(tag) && !m[4]) st.push(e);
    }
    text(h.slice(i)); return root.kids;
  }
  const cache = {};
  function sel(s) {
    return cache[s] || (cache[s] = s.split(',').map(x => x.trim().split(/\s*>\s*|\s+/).map(c => {
      const o = { tag: null, id: null, cls: [], at: [], not: [] }; c = c.replace(/:not\(([^)]*)\)/g, (m, n) => { o.not.push(n); return ''; }).replace(/::?[\w-]+(\([^)]*\))?/g, '');
      c.replace(/\[([\w-]+)(?:([\^*$]?=)"?([^"\]]*)"?)?\]/g, (m, k, op, v) => { o.at.push([k, op, v]); return ''; }).replace(/([#.]?)([\w-]+)/g, (m, t, n) => { t === '#' ? o.id = n : t === '.' ? o.cls.push(n) : o.tag = n; return ''; }); return o;
    })));
  }
  const one = (e, o) => (!o.tag || e.tag === o.tag) && (!o.id || e.at.id === o.id) && o.cls.every(c => e.classList.contains(c)) && o.at.every(([k, op, v]) => k in e.at && (!op || (op === '=' ? e.at[k] === v : op === '^=' ? e.at[k].startsWith(v) : op === '*=' ? e.at[k].includes(v) : e.at[k].endsWith(v)))) && !o.not.some(n => e.matches(n));
  function hit(e, p) { let i = p.length - 1; if (!one(e, p[i])) return false; i--; let x = e.parent; while (i >= 0 && x instanceof El) { if (one(x, p[i])) i--; x = x.parent; } return i < 0; }

  const doc = new El('#document'); doc.documentElement = new El('html'); doc.appendChild(doc.documentElement); doc.body = new El('body'); doc.documentElement.appendChild(doc.body); doc.head = new El('head');
  doc.createElement = t => new El(t); doc.getElementById = i => doc.querySelector('#' + i); doc.hidden = false;
  doc.body.innerHTML = '<div class="hud" id="hud" hidden></div><div id="tick" hidden><b>NEWS</b><div><span></span></div></div><main id="main"></main>';
  function fire(type, target) {
    let stop = false, now = false; const e = { type, target, key: '', clientX: 0, preventDefault() { }, stopPropagation() { stop = true; }, stopImmediatePropagation() { stop = now = true; } };
    const path = []; let x = target; while (x) { path.push(x); x = x.parent; }
    for (const el of [...path].reverse()) { for (const [t, f, c] of [...el._ls]) if (t === type && c && !now) f.call(el, e); if (stop) return; }
    for (const el of path) { for (const [t, f, c] of [...el._ls]) if (t === type && !c && !now) f.call(el, e); if (stop) return; }
  }

  /* timers and storage come from Swift; each timer that fires asks for a fresh screen */
  let tid = 1; const timers = {};
  G.setTimeout = (f, ms) => { const i = tid++; timers[i] = { f }; G.__timer(i, ms || 0); return i; };
  G.setInterval = (f, ms) => { const i = tid++; timers[i] = { f, every: Math.max(16, ms || 0) }; G.__timer(i, timers[i].every); return i; };
  G.clearTimeout = G.clearInterval = i => { delete timers[i]; };
  G.__fire = i => { const t = timers[i]; if (!t) return false; if (t.every) G.__timer(i, t.every); else delete timers[i]; t.f(); return true; };
  const mem = {}; G.localStorage = { getItem: k => k in mem ? mem[k] : null, setItem: (k, v) => { mem[k] = String(v); G.__store(k, mem[k]); }, removeItem: k => { delete mem[k]; G.__store(k, null); } }; G.__load = (k, v) => { mem[k] = v; };
  G.window = G; G.document = doc; G.navigator = { userAgent: 'tvOS', vibrate() { } }; G.scrollTo = G.scrollBy = () => { }; G.scrollY = 0; G.innerWidth = 1920; G.innerHeight = 1080;
  G.addEventListener = () => { }; G.matchMedia = () => ({ matches: !!G.__reduceMotion, addEventListener() { } }); G.requestAnimationFrame = f => G.setTimeout(f, 16); G.location = { href: '', hash: '' };
  G.Audio = class { play() { return Promise.resolve(); } pause() { } addEventListener() { } }; G.performance = G.performance || { now: () => Date.now() };
  G.alert = () => { }; G.getComputedStyle = () => ({ getPropertyValue: () => '' });

  /* ===== page tree -> TV blocks ===== */
  const clean = s => s.replace(/\s+/g, ' ').trim(), cls = (e, c) => e.classList.contains(c);
  const pic = e => { const m = /icons\/([\w-]+)\.webp/.exec(e.at.src || ''); return m ? m[1] : null; };
  const pct = e => { const m = /([\d.]+)%/.exec(e._st.width || ''); return m ? +m[1] : null; };
  const BLOCK = new Set(['p', 'div', 'section', 'h1', 'h2', 'h3', 'ul', 'li', 'details', 'main', 'label', 'small']);
  let nodes = [];
  const shown = e => !(e.hidden || e._st.display === 'none' || ['svg', 'style', 'script', 'a'].includes(e.tag) || cls(e, 'hint') || cls(e, 'confetti'));
  /* text of an element, leaving out nested buttons' chips and anything hidden */
  function txt(e, skip) { let o = ''; e.kids.forEach(k => { if (k instanceof Txt) o += k.text; else if (shown(k) && !(skip && skip(k))) { o += (k.tag === 'br' || BLOCK.has(k.tag) ? ' ' : '') + txt(k, skip) + (BLOCK.has(k.tag) ? ' ' : ''); } }); return o; }
  function button(e) {
    nodes.push(e); const im = e.querySelector('img'), arr = e.querySelector('.arr'), small = e.querySelectorAll('small').filter(x => !(arr && x.closest('.arr')));
    const isArr = k => cls(k, 'arr') || k.tag === 'small' || k.tag === 'em', chips = arr ? arr.querySelectorAll('i').map(i => ({ s: clean(i.textContent), c: cls(i, 'g') ? 1 : cls(i, 'b') ? -1 : 0 })) : [];
    const em = e.querySelector('em'), B = e.querySelector('b'); let ttl = clean(txt(e, isArr)), more = ''; if (B && !isArr(B)) { ttl = clean(txt(B)); more = clean(txt(e, k => k === B || isArr(k))); }
    return { t: 'btn', id: nodes.length - 1, s: ttl || e.at['aria-label'] || '', sub: small.map(x => clean(txt(x))).concat(more).filter(Boolean).join(' · '), note: em ? clean(em.textContent) : '', chips, img: im ? pic(im) : null, on: e.at['aria-pressed'] === 'true' || cls(e, 'on') || cls(e, 'sel'), off: e.disabled, big: cls(e, 'big'), sec: cls(e, 'sec') || cls(e, 'chip'), rec: !!e.querySelector('.rec') || cls(e, 'rec'), key: e.at['data-go'] || '' };
  }
  function walk(e, out) {
    let run = ''; const flush = () => { const s = clean(run); run = ''; if (s) out.push({ t: 'p', s, mute: cls(e, 'mute') || e.tag === 'small', b: e.tag === 'b' }); };
    for (const k of e.kids) {
      if (k instanceof Txt) { run += k.text; continue; }
      if (!shown(k)) continue;
      if (k.tag === 'button') { if (cls(k, 'gw')) { nodes.push(k); run += k.textContent; out._words.push({ id: nodes.length - 1, s: clean(k.textContent) }); continue; } flush(); out.push(button(k)); continue; }
      if (k.tag === 'img') { flush(); const n = pic(k); if (n) out.push({ t: 'img', s: n, big: cls(k, 'big2') || !!k.closest('.art') }); continue; }
      if (k.tag === 'input') { flush(); nodes.push(k); out.push(k.at.type === 'range' ? { t: 'slide', id: nodes.length - 1, v: +k.value, lo: +(k.at.min || 1), hi: +(k.at.max || 10), s: k.at['aria-label'] || '' } : { t: 'text', id: nodes.length - 1, s: k.value, sub: k.at.placeholder || '' }); continue; }
      if (k.tag === 'details') { continue; }
      if (/^h[1-4]$/.test(k.tag)) { flush(); const s = clean(txt(k)); if (s) out.push({ t: 'h', s, n: +k.tag[1], grp: cls(k, 'grp') }); continue; }
      if (cls(k, 'yrs')) { flush(); const w = k.querySelector('.now'); out.push({ t: 'p', s: w ? clean(txt(w)) + ' of 4' : '', b: true }); continue; }
      if (cls(k, 'mgr')) { flush(); const im = k.querySelector('img'), b = k.querySelector('b'); out.push({ t: 'mgr', img: im ? pic(im) : null, s: b ? clean(txt(b)) : '', sub: clean(txt(k, x => x === b)) }); continue; }
      if (cls(k, 'tag')) { flush(); out.push({ t: 'tag', s: clean(txt(k)) }); continue; }
      if (cls(k, 'field')) { flush(); out.push({ t: 'h', s: clean(txt(k)), n: 3, grp: true }); continue; }
      if (cls(k, 'row')) { flush(); const u = k.querySelector('u'), sp = k.children.filter(x => x.tag === 'span'); out.push({ t: 'bar', s: clean(sp[0]?.textContent || ''), val: clean(sp[sp.length - 1]?.textContent || ''), pct: u ? pct(u) ?? 0 : 0, c: cls(k, 'you') ? 'you' : 'them' }); continue; }
      if (cls(k, 'prec')) { flush(); out.push({ t: 'prec', cells: k.children.map(i => cls(i, 'y') ? 1 : cls(i, 't') ? -1 : 0) }); continue; }
      if (cls(k, 'evb')) { flush(); const u = k.querySelector('u'), s = k.querySelector('s'); out.push({ t: 'ev', you: pct(u) ?? 0, them: pct(s) ?? 0 }); continue; }
      if (cls(k, 'wst') || cls(k, 'deltas')) { flush(); out.push({ t: 'stats', cells: k.children.map(d => { const b = d.querySelector('b'), u = d.querySelector('u'), m = d.querySelector('em'); return { s: clean(txt(d, x => x.tag === 'b' || x.tag === 'em')), val: b ? clean(b.textContent) : '', d: m ? clean(m.textContent) : '', pct: u ? pct(u) ?? -1 : -1 }; }) }); continue; }
      if (cls(k, 'dl2') || cls(k, 'evn')) { flush(); const u = k.querySelector('u'), b = k.querySelectorAll('b'); if (cls(k, 'evn')) out.push({ t: 'pair', s: clean(k.querySelector('span')?.textContent || ''), l: clean(b[0]?.textContent || ''), r: clean(b[1]?.textContent || '') }); else out.push({ t: 'bar', s: clean(k.children[0].textContent), val: clean(b[b.length - 1]?.textContent || ''), pct: u ? pct(u) ?? 0 : 0, c: cls(k, 'me') ? 'you' : 'them' }); continue; }
      if (cls(k, 'arr')) { flush(); out.push({ t: 'chips', chips: k.querySelectorAll('i').map(i => ({ s: clean(i.textContent), c: cls(i, 'g') ? 1 : cls(i, 'b') ? -1 : 0 })) }); continue; }
      if (cls(k, 'sts') || cls(k, 'regs') || cls(k, 'bdg') || cls(k, 'mids') || cls(k, 'car')) { flush(); out.push({ t: 'tiles', kind: ['sts', 'regs', 'bdg', 'mids', 'car'].find(c => cls(k, c)), cells: k.children.map(d => { const im = d.querySelector('img'), b = d.querySelector('b'); return { img: im ? pic(im) : null, s: b ? clean(b.textContent) : '', sub: clean(txt(d, x => x === b)), c: cls(d, 'y') ? 1 : cls(d, 't') ? -1 : 0, pct: d.querySelector('u') ? pct(d.querySelector('u')) ?? -1 : -1 }; }) }); continue; }
      if (cls(k, 'paper') || cls(k, 'news') || cls(k, 'np')) { flush(); const im = k.querySelector('img'), h = k.querySelector('h1,h2,h3'); const ps = k.querySelectorAll('p,figcaption').map(x => clean(txt(x))).filter(Boolean); out.push({ t: 'paper', s: h ? clean(txt(h)) : '', img: im ? pic(im) : null, lines: ps }); k.querySelectorAll('button').forEach(b => { if (!cls(b, 'gw')) out.push(button(b)); }); continue; }
      if (BLOCK.has(k.tag)) { flush(); walk(k, out); continue; }
      const inner = k.querySelector('button,img,div,p,input,h2,h3'); if (inner) { flush(); walk(k, out); } else run += (run && !/\s$/.test(run) && k.tag === 'span' ? ' ' : '') + txt(k);
    }
    flush();
  }
  /* text before the first button sits on the left; headings that label a group of buttons, and everything after, go on the right */
  function split(all) {
    /* a minus, a number and a plus become one stepper */
    for (let j = 0; j + 3 < all.length; j++) { const [a, m, v, p] = all.slice(j, j + 4); if (m.t === 'btn' && /^[−-]$/.test(m.s) && v.t === 'p' && p.t === 'btn' && p.s === '+') all.splice(j, 4, { t: 'step', s: a.s, val: v.s, lo: m.id, hi: p.id, off: m.off, on: p.off }); }
    /* sound switches go last, so they never split a story from its choices */
    const quiet = all.filter(b => b.t === 'btn' && ['mus', 'snd'].includes(b.key)); all = all.filter(b => !quiet.includes(b)); const r = split2(all.filter(b => b.s !== 'app-icon')); r.right.push(...quiet);
    /* scoreboard after the story; volunteers beside the week plan */
    const st = r.left.findIndex(b => b.t === 'stats'); if (st >= 0 && r.left.slice(st + 1).some(b => b.t === 'h')) r.left.push(r.left.splice(st, 1)[0]);
    const a = r.right.findIndex(b => b.t === 'step'); if (a > 0 && r.right.some(b => b.key === 'week')) { let z = r.right.length - 1; while (r.right[z].t !== 'step') z--; const from = r.right[a - 1].t === 'p' ? a - 1 : a; let to = z + 1; if (r.right[to] && /evenly/i.test(r.right[to].s)) to++; r.left.push(...r.right.splice(from, to - from)); }
    return r;
  }
  function split2(all) {
    const act = b => b.t === 'btn' || b.t === 'text' || b.t === 'slide' || b.t === 'step'; let i = all.findIndex(act); if (i < 0) return { left: all, right: [] };
    while (i > 0 && all[i - 1].t === 'h' && all[i - 1].grp) i--;
    const left = all.slice(0, i), right = all.slice(i); const keep = []; right.forEach((b, j) => { if (['img', 'paper', 'tiles', 'stats', 'ev', 'prec', 'bar'].includes(b.t)) left.push(b); else keep.push(b); }); return { left, right: keep };
  }
  G.tvScreen = () => {
    nodes = []; const over = ['.gwo', '.dealo', '.pop', '.dosw', '.adbw'].map(s => doc.querySelector(s)).find(Boolean), host = over || doc.querySelector('#main'), all = []; all._words = []; walk(host, all); const words = all._words, sp = split(all);
    const hud = doc.querySelector('#hud'), tick = doc.querySelector('#tick'), rs = doc.documentElement._st; let meters = [];
    if (hud && !hud.hidden) hud.querySelectorAll('.m').forEach(m => { const u = m.querySelector('u'), b = m.querySelector('b'); meters.push({ s: clean(txt(m, x => x.tag === 'b')), val: b ? clean(b.textContent) : '', pct: u ? pct(u) ?? -1 : -1 }); });
    const q = G.__tvScope(`({phase:S.phase,name:S.name,office:S.office,week:S.week,music:(()=>{try{return musOn()?musFor():''}catch(e){return ''}})(),m:S.m?{D:S.m.D,R:S.m.R,I:S.m.I,en:S.m.en,cred:S.m.cred,fam:S.m.fam,press:S.m.press,integ:S.m.integ,funds:S.m.funds,rec:S.m.rec,vol:S.m.vol}:null,weeks:typeof WEEKS==='undefined'?0:WEEKS,party:S.party||''})`);
    return JSON.stringify({ ...q, hud: !!(hud && !hud.hidden), ticker: tick && !tick.hidden ? clean(tick.querySelector('span').textContent.replace(/★/g, ' ★ ')) : '', you: rs['--you'] || '#1f4bd8', them: rs['--them'] || '#d81f3a', overlay: over ? over.className.split(' ')[0] : '', left: sp.left, right: sp.right, words, meters });
  };
  G.tvTap = i => { const e = nodes[i]; if (!e || e.disabled) return false; fire('pointerdown', e); fire('click', e); return true; };
  G.tvSet = (i, v) => { const e = nodes[i]; if (!e) return false; e.value = v; fire('input', e); fire('change', e); return true; };
  G.tvCloseWord = () => { const b = doc.querySelector('.gwo [data-gx]'); if (b) fire('click', b); };
})(globalThis);
