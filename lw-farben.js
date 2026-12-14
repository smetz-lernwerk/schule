/* LernWerk-Farben (S. Metz): Farbwahl wie im LernWerk Mentor – Automatisch (Original der App, folgt dem Gerät)
   plus die neun Mentor-Farbwelten. Jede App gibt mit LWFarben.init({key, map, place}) an, wie eine Farbwelt
   auf ihre eigenen CSS-Variablen übertragen wird und wo der Knopf sitzt. Die Wahl wird je App gemerkt. */
(function () {
  var T = [
    // id, Name, dunkel?, bg, surface, surface2, ink, ink2, ink3, line, accent, accentInk, accentSoft
    ['light', 'Hell', 0, '#F5F5F7', '#FFFFFF', '#EDEDF0', '#1D1D1F', '#4A4A4F', '#86868B', '#D2D2D7', '#0071E3', '#FFFFFF', '#E8F1FC'],
    ['dark', 'Dunkel', 1, '#000000', '#1D1D1F', '#2C2C2E', '#F5F5F7', '#A1A1A6', '#86868B', '#3A3A3C', '#2997FF', '#FFFFFF', '#0B2A4A'],
    ['gruen', 'Grün', 1, '#151A18', '#1E2522', '#252D29', '#E7ECE9', '#B2BDB7', '#85918B', '#34403A', '#5FC596', '#0D1A14', '#1F3A2E'],
    ['warm', 'Warm', 0, '#F7F1EE', '#FFFFFF', '#F3EAE6', '#2B2320', '#6F615C', '#8E817C', '#E3D6D1', '#B8506B', '#FFFFFF', '#F8E4EA'],
    ['blau', 'Blau', 0, '#EEF3F8', '#FFFFFF', '#E7EEF5', '#1B2430', '#4F5D6E', '#7E8A99', '#D5DEE8', '#2F6FB0', '#FFFFFF', '#DCE8F5'],
    ['salbei', 'Salbei', 0, '#EFF3EE', '#FFFFFF', '#E6ECE4', '#1F2A22', '#55635A', '#84918A', '#D6DED3', '#3E7D5A', '#FFFFFF', '#DCEBE1'],
    ['sand', 'Sand', 0, '#F4EFE4', '#FBF8F1', '#EEE7D9', '#2E2A22', '#645C4E', '#8C8474', '#E0D7C5', '#8A6A2F', '#FFFFFF', '#F1E6CC'],
    ['lavendel', 'Lavendel', 0, '#F3F1F8', '#FFFFFF', '#ECE8F4', '#25212F', '#5D5770', '#8A849C', '#DDD7E9', '#6B5BA8', '#FFFFFF', '#E7E2F5'],
    ['nacht', 'Nacht', 1, '#0F1622', '#172131', '#1D2A3D', '#E4EAF2', '#AAB6C6', '#7D8A9C', '#2A3A50', '#6FA8E8', '#0B1420', '#1D3350']
  ];
  function pal(r) { return { id: r[0], name: r[1], dark: !!r[2], bg: r[3], surface: r[4], surface2: r[5], ink: r[6], ink2: r[7], ink3: r[8], line: r[9], accent: r[10], accentInk: r[11], accentSoft: r[12] }; }
  var P = {}; T.forEach(function (r) { P[r[0]] = pal(r); });
  var cfg = null, cur = 'auto', mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function sysDark() { return !!(mq && mq.matches); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function el(id) { return document.getElementById(id); }

  function apply() {
    var root = document.documentElement, st = el('lwf-theme');
    if (cur === 'auto' || !P[cur]) {
      root.removeAttribute('data-theme'); root.removeAttribute('data-lwf');
      if (st) st.textContent = '';
    } else {
      var p = P[cur];
      root.setAttribute('data-theme', p.dark ? 'dark' : 'light'); root.setAttribute('data-lwf', p.id);
      if (!st) { st = document.createElement('style'); st.id = 'lwf-theme'; (document.head || root).appendChild(st); }
      st.textContent = 'html:root:root{' + cfg.map(p) + ';color-scheme:' + (p.dark ? 'dark' : 'light') + '}' + (cfg.extra ? cfg.extra(p) : '');
    }
    var ui = uiPal();
    var pop = el('lwf-pop'); if (pop) paintPop(pop, ui);
    var b = el('lwf-btn'); if (b) paintBtn(b, ui);
    if (cfg.onChange) try { cfg.onChange(cur, P[cur] || null); } catch (e) {}
  }
  function uiPal() { return P[cur] || (sysDark() ? P.dark : P.light); }

  var CSS = '.lwf-btn{width:36px;height:36px;flex:none;border-radius:50%;border:1px solid var(--lwf-line);background:var(--lwf-s2);color:var(--lwf-ink);display:inline-grid;place-items:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.lwf-btn svg{width:19px;height:19px;display:block}.lwf-btn:active{transform:scale(.94)}' +
    '.lwf-btn.fix{position:fixed;z-index:9000;top:calc(env(safe-area-inset-top,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 12px);box-shadow:0 2px 8px rgba(0,0,0,.18)}' +
    '.lwf-bg{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.38);display:grid;place-items:center;padding:16px;animation:lwfIn .16s ease}' +
    '@keyframes lwfIn{from{opacity:0}to{opacity:1}}' +
    '.lwf-pop{width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;background:var(--lwf-s);color:var(--lwf-ink);border-radius:22px;box-shadow:0 24px 60px rgba(0,0,0,.3);padding:18px 18px 14px;font-family:inherit}' +
    '.lwf-pop h3{margin:0 0 4px;font-size:1.1rem}.lwf-pop p{margin:0 0 14px;font-size:.84rem;color:var(--lwf-ink3)}' +
    '.lwf-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}@media (max-width:520px){.lwf-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '.lwf-t{border:0;background:none;color:inherit;font:inherit;padding:6px;border-radius:16px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px}' +
    '.lwf-t .pv{width:100%;aspect-ratio:1/.78;border-radius:13px;position:relative;overflow:hidden;background:var(--b);box-shadow:inset 0 0 0 1px rgba(0,0,0,.14)}' +
    '.lwf-t .pv i{position:absolute;left:14%;right:14%;top:16%;height:34%;border-radius:7px;background:var(--c)}' +
    '.lwf-t .pv i::after{content:"";position:absolute;left:12%;top:30%;width:60%;height:15%;border-radius:4px;background:var(--k);opacity:.55}' +
    '.lwf-t .pv b{position:absolute;left:14%;bottom:14%;width:46%;height:16%;border-radius:99px;background:var(--a)}' +
    '.lwf-t .pv u{position:absolute;right:14%;bottom:14%;width:22%;height:16%;border-radius:99px;background:var(--n)}' +
    '.lwf-t .pv.auto{background:linear-gradient(135deg,#F5F5F7 0 50%,#1D1D1F 50% 100%)}' +
    '.lwf-t .pv.auto em{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-weight:700;font-size:1.25rem;color:#888}' +
    '.lwf-t span{font-size:.82rem;font-weight:600;white-space:nowrap}' +
    '.lwf-t.on{box-shadow:0 0 0 2px var(--lwf-acc)}.lwf-t.on span::after{content:" ✓";color:var(--lwf-acc)}' +
    '.lwf-foot{display:flex;align-items:center;gap:10px;margin-top:14px}.lwf-foot small{color:var(--lwf-ink3);font-size:.78rem;flex:1}' +
    '.lwf-ok{border:0;border-radius:99px;background:var(--lwf-acc);color:var(--lwf-acci);font:inherit;font-weight:700;padding:10px 22px;cursor:pointer;min-height:44px}';

  function paintVars(n, p) {
    n.style.setProperty('--lwf-s', p.surface); n.style.setProperty('--lwf-s2', p.surface2); n.style.setProperty('--lwf-ink', p.ink);
    n.style.setProperty('--lwf-ink3', p.ink3); n.style.setProperty('--lwf-line', p.line); n.style.setProperty('--lwf-acc', p.accent); n.style.setProperty('--lwf-acci', p.accentInk);
  }
  function paintBtn(b, p) { paintVars(b, p); }
  function paintPop(bg, p) {
    paintVars(bg, p);
    [].forEach.call(bg.querySelectorAll('.lwf-t'), function (t) { t.classList.toggle('on', t.dataset.v === cur); });
  }
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10" cy="7.3" r="1.2" fill="currentColor"/><circle cx="14.5" cy="7.3" r="1.2" fill="currentColor"/><circle cx="17" cy="11" r="1.2" fill="currentColor"/></svg>';

  function open() {
    if (el('lwf-pop')) return;
    var bg = document.createElement('div'); bg.className = 'lwf-bg'; bg.id = 'lwf-pop';
    var tiles = '<button type="button" class="lwf-t" data-v="auto"><div class="pv auto"><em>A</em></div><span>Automatisch</span></button>' +
      T.map(function (r) { var p = P[r[0]]; return '<button type="button" class="lwf-t" data-v="' + p.id + '"><div class="pv" style="--b:' + p.bg + ';--c:' + p.surface + ';--k:' + p.ink + ';--a:' + p.accent + ';--n:' + p.surface2 + '"><i></i><b></b><u></u></div><span>' + p.name + '</span></button>'; }).join('');
    bg.innerHTML = '<div class="lwf-pop" role="dialog" aria-modal="true" aria-label="Farben"><h3>Farben</h3><p>„Automatisch“ zeigt die App in ihren eigenen Farben, hell oder dunkel wie dein Gerät. Jede andere Farbwelt gilt immer – egal ob das Gerät im Dunkelmodus ist.</p><div class="lwf-grid">' + tiles + '</div><div class="lwf-foot"><small>Wird für diese App gemerkt.</small><button type="button" class="lwf-ok">Fertig</button></div></div>';
    bg.addEventListener('click', function (e) {
      var t = e.target.closest('.lwf-t');
      if (t) { cur = t.dataset.v; lsSet(cfg.store, cur); apply(); return; }
      if (e.target === bg || e.target.closest('.lwf-ok')) close();
    });
    document.body.appendChild(bg); paintPop(bg, uiPal());
  }
  function close() { var p = el('lwf-pop'); if (p) p.remove(); }
  function button() {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lwf-btn'; b.id = 'lwf-btn';
    b.title = 'Farben'; b.setAttribute('aria-label', 'Farben wählen'); b.innerHTML = ICON;
    b.addEventListener('click', function (e) { e.stopPropagation(); open(); });
    paintBtn(b, uiPal()); return b;
  }

  window.LWFarben = {
    themes: P, open: open, close: close, current: function () { return cur; },
    init: function (c) {
      cfg = c; cfg.store = 'lw-farben-' + c.key;
      cur = lsGet(cfg.store) || 'auto';
      var s = document.createElement('style'); s.textContent = CSS; (document.head || document.documentElement).appendChild(s);
      apply();
      if (mq) { var f = function () { if (cur === 'auto') apply(); }; mq.addEventListener ? mq.addEventListener('change', f) : mq.addListener(f); }
      var btn = null;
      var place = function () {
        if (!btn) btn = button();
        var r = c.place ? c.place(btn) : false;
        if (r === false) { btn.classList.add('fix'); if (btn.parentNode !== document.body) document.body.appendChild(btn); }
        else btn.classList.remove('fix');
      };
      var start = function () {
        place();
        // Apps, die ihre Kopfleiste neu zeichnen: Knopf danach wieder an die richtige Stelle setzen
        if (c.keep && window.MutationObserver) new MutationObserver(place).observe(document.body, { childList: true, subtree: true });
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
    }
  };
})();
