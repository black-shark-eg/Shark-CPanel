
/* BLACK SHARK UI patch: bottom tabs, search section, new About page, Enter-to-search.
   Self-contained: adds styles + views, leaves the theme's home/app/category views untouched. */
(function () {
  if (window.__BS_UI_PATCH) return;
  window.__BS_UI_PATCH = 1;

  var RAW = 'https://raw.githubusercontent.com/black-shark-eg/Shark-CPanel/main/';
  var DATA_URLS = [RAW + 'apps.json', 'https://cdn.jsdelivr.net/gh/black-shark-eg/Shark-CPanel@main/apps.json', 'https://black-shark-eg.github.io/Shark-CPanel/apps.json'];
  var ICON_URLS = [RAW + 'icons.json', 'https://cdn.jsdelivr.net/npm/../x', 'https://black-shark-eg.github.io/Shark-CPanel/icons.json'];

  var DATA = null, ICON_MAP = {}, Q = '';

  var BRAND = {"telegram": "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z", "youtube": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "blogger": "M21.976 24H2.026C.9 24 0 23.1 0 21.976V2.026C0 .9.9 0 2.025 0H22.05C23.1 0 24 .9 24 2.025v19.95C24 23.1 23.1 24 21.976 24zM12 3.975H9c-2.775 0-5.025 2.25-5.025 5.025v6c0 2.774 2.25 5.024 5.025 5.024h6c2.774 0 5.024-2.25 5.024-5.024v-3.975c0-.6-.45-1.05-1.05-1.05H18c-.524 0-.976-.45-.976-.976 0-2.776-2.25-5.026-5.024-5.026zm3.074 12H9c-.525 0-.975-.45-.975-.975s.45-.976.975-.976h6.074c.526 0 .977.45.977.976s-.45.976-.975.976zm-2.55-7.95c.527 0 .976.45.976.975s-.45.975-.975.975h-3.6c-.525 0-.976-.45-.976-.975s.45-.975.975-.975h3.6z", "contact": "M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-3 11H7v-2h10v2zm0-4H7V7h10v2z", "github": "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"};

  function svgPath(d, size) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('width', size || 20);
    s.setAttribute('height', size || 20);
    s.setAttribute('fill', 'currentColor');
    s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    s.appendChild(p);
    return s;
  }
  function lineIcon(kind, size) {
    var paths = {
      home: ['M3 10.5 12 3l9 7.5', 'M5.5 9.5V21h13V9.5'],
      search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z', 'm16.2 16.2 4.3 4.3'],
      info: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 10.5v6', 'M12 7.4v.1'],
      chevron: ['M9 6l6 6-6 6']
    };
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('width', size || 20);
    s.setAttribute('height', size || 20);
    s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '2');
    s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    (paths[kind] || []).forEach(function (d) {
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d);
      s.appendChild(p);
    });
    return s;
  }

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  /* ---------- data ---------- */
  function cachedData() {
    try { var c = localStorage.getItem('bs-data-v1'); if (c) { var d = JSON.parse(c); if (d && d.apps && d.apps.length) return d; } } catch (e) {}
    return null;
  }
  function fetchData(i) {
    if (i >= DATA_URLS.length) return Promise.reject(new Error('no data'));
    return fetch(DATA_URLS[i], { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || !Array.isArray(d.apps) || !d.apps.length) throw new Error('empty');
      return d;
    }).catch(function () { return fetchData(i + 1); });
  }
  function fetchIcons(i) {
    if (i >= ICON_URLS.length) return;
    fetch(ICON_URLS[i], { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (m) {
      if (m && typeof m === 'object') { ICON_MAP = m; paint(); }
    }).catch(function () { fetchIcons(i + 1); });
  }

  function cats() { return (DATA && DATA.categories) || []; }
  function apps() { return ((DATA && DATA.apps) || []).filter(function (a) { return a && a.published !== false && a.id && a.name; }); }
  function catName(id) {
    var c = cats().filter(function (x) { return x.id === id; })[0];
    return c ? c.name : '';
  }
  function safeUrl(u) {
    if (typeof u !== 'string') return '';
    u = u.trim();
    if (/^https?:\/\//i.test(u)) return u;
    if (/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(u)) return u;
    if (/^[\w./-]+\.(png|jpe?g|webp|svg|gif)$/i.test(u) && u.indexOf('..') === -1) return u;
    return '';
  }
  function iconFor(app) {
    var url = safeUrl(app.icon) || (app && ICON_MAP[app.id]) || '';
    if (url) return el('img', { class: 'row-img', src: url, alt: '', loading: 'lazy' });
    return el('div', { class: 'row-img cover-fallback', 'aria-hidden': 'true', text: (app.name || '?').trim().charAt(0) });
  }
  /* ---------- developer rule ----------
     store app            -> «Google LLC»
     official-site app    -> the real developer name (stored value)
     his own app          -> «الهرم الرابع»
     a friend's app       -> the name he gives (see DEV_OVERRIDES)
     Nothing here rewrites apps.json: the rule is applied at render time only. */
  var DEV_OVERRIDES = {}; /* app name -> developer name, e.g. 'سكتشي': 'كيمو أندرويد' */
  var SELF_DEV = 'الهرم الرابع';
  function isStoreApp(app) {
    var srcs = app && app.sources || [];
    for (var i = 0; i < srcs.length; i++) {
      var u = String(srcs[i] && srcs[i].url || '');
      if (u.indexOf('play.google.com') !== -1) return true;
    }
    return false;
  }
  function devName(app) {
    if (!app) return '';
    var own = DEV_OVERRIDES[app.name];
    if (own) return own;
    if (isStoreApp(app)) return 'Google LLC';
    return app.developer || '';
  }
  function appByName(name) {
    var list = (DATA && DATA.apps) || [];
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return list[i];
    return null;
  }
  /* the theme's own views render the stored developer; align them with the rule */
  function alignDevs() {
    var rows = document.querySelectorAll('.row-info');
    for (var i = 0; i < rows.length; i++) {
      var h = rows[i].querySelector('h3'), d = rows[i].querySelector('.row-dev');
      if (!h || !d) continue;
      var a = appByName(h.textContent.trim());
      if (!a) continue;
      var want = devName(a);
      if (want && d.textContent !== want) d.textContent = want;
    }
    var h1 = document.querySelector('.app-h1');
    if (h1) {
      var app = appByName(h1.textContent.trim());
      if (app) {
        var want2 = devName(app);
        var pills = document.querySelectorAll('.app-meta .pill');
        for (var j = 0; j < pills.length; j++) {
          if (pills[j].classList.contains('brand')) continue;
          if (want2 && pills[j].textContent !== want2) pills[j].textContent = want2;
          break;
        }
      }
    }
  }

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[\s\-_.,\u060C\u061B;:!?()\[\]{}'"\u00AB\u00BB/\\|+*&^%$#@~`=<>\u2013\u2014\u2022]+/g, '');
  }
  function matches(app, q) {
    if (!q) return true;
    var hay = [app.name, app.developer, devName(app), app.description, catName(app.category)].filter(Boolean).join(' ').toLowerCase();
    var qq = q.toLowerCase().trim();
    if (!qq) return true;
    if (hay.indexOf(qq) !== -1) return true;
    var nh = norm(hay), nq = norm(qq);
    if (nq && nh.indexOf(nq) !== -1) return true;
    var toks = qq.split(/\s+/).filter(Boolean).map(norm).filter(Boolean);
    return toks.length ? toks.every(function (t) { return nh.indexOf(t) !== -1; }) : false;
  }

  /* ---------- styles ---------- */
  var CSS = [
    ':root{--bs-tab-h:58px}',
    'body{padding-bottom:calc(var(--bs-tab-h) + env(safe-area-inset-bottom) + 10px)}',
    '.site-head .nav{display:none}',
    '.bs-tabbar{position:fixed;inset-inline:0;bottom:0;z-index:60;display:flex;align-items:stretch;justify-content:space-around;gap:2px;background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-top:1px solid var(--line);padding:6px 6px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -8px 24px rgba(3,162,247,.10)}',
    '.bs-tabbar a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:44px;padding:3px 2px;border-radius:13px;color:var(--muted);font-size:11.5px;font-weight:700;text-decoration:none;line-height:1}',
    '.bs-tabbar a.is-active{color:var(--accent);background:var(--accent-soft)}',
    '.bs-tabbar svg{width:21px;height:21px}',
    '.bs-search-wrap{padding-top:12px}',
    '.bs-searchbar{position:relative;margin:0}',
    '.bs-searchbar input{width:100%;height:48px;border-radius:15px;border:1px solid var(--line);background:#fff;padding-block:0;padding-inline-start:54px;padding-inline-end:16px;font:inherit;font-size:14px;color:var(--ink);box-shadow:var(--shadow);outline:none}',
    '.bs-searchbar input:focus{border-color:var(--primary)}',
    '.bs-searchbar button{position:absolute;inset-inline-start:6px;top:50%;transform:translateY(-50%);width:38px;height:38px;border:0;border-radius:12px;background:var(--grad-accent);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}',
    '.bs-sec-title{margin:16px 3px 8px;font-size:12.5px;font-weight:800;color:var(--muted)}',
    '.bs-cats{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.bs-cats > :last-child:nth-child(odd){grid-column:1 / -1;justify-self:center;width:calc(50% - 4px)}',
    '.bs-cat{padding:12px 10px;justify-content:center;text-align:center}',
    '.bs-cat-name{font-size:13px;line-height:1.5}',
    '.bs-cat{display:flex;align-items:center;gap:10px;padding:13px 14px;border:1px solid var(--line);border-radius:16px;background:#fff;color:var(--ink);font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 8px 20px rgba(3,162,247,.06)}',
    '.bs-cat .bs-cat-name{flex:1;min-width:0}',
    '.bs-cat svg{color:var(--primary);flex:0 0 auto}',
    '.bs-results{display:flex;flex-direction:column;gap:10px;margin-top:12px}',
    '.bs-empty{padding:18px 14px;border:1px dashed var(--line);border-radius:16px;color:var(--muted);font-size:13.5px;text-align:center;background:#fff}',
    '.bs-about{display:flex;flex-direction:column;gap:12px;margin-top:10px}',
    '.bs-about-main{border:1px solid var(--line);border-radius:var(--r-box);background:#fff;box-shadow:var(--shadow);padding:16px 14px}',
    '.bs-about-main h1{margin:0 0 10px;font-size:20px;letter-spacing:.2px}',
    '.bs-about-main h1 span{color:var(--primary)}',
    '.bs-about-main h3{margin:16px 0 7px;font-size:14.5px;color:var(--accent)}',
    '.bs-about-main p{margin:0 0 10px;font-size:13px;line-height:1.9;color:var(--body)}',
    '.bs-about-main ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px}',
    '.bs-about-main li{font-size:12.5px;line-height:1.85;color:var(--body);border-inline-start:3px solid var(--accent-soft);padding-inline-start:9px}',
    '.bs-cta-wrap{display:flex;justify-content:center;margin:16px 0 6px}.bs-cta{display:flex;align-items:center;justify-content:center;gap:8px;width:250px;flex:0 0 250px;height:50px;margin:0;border-radius:15px;background:var(--grad-accent);color:#fff;font-weight:800;font-size:14px;text-decoration:none;box-shadow:0 12px 26px rgba(3,162,247,.28)}',
    '.bs-cta svg{width:19px;height:19px}',
    '.bs-about-side{border:1px solid var(--line);border-radius:var(--r-box);background:#fff;box-shadow:var(--shadow);padding:14px 13px}',
    '.bs-divider{height:1px;background:linear-gradient(90deg,transparent,var(--line),transparent);margin:0 0 10px}',
    '.bs-dev-title{font-size:12px;font-weight:800;color:var(--muted);margin:0 0 6px}',
    '.bs-dev-text{margin:0 0 12px;font-size:12px;line-height:1.85;color:var(--body)}',
    '.bs-social{display:grid;grid-template-columns:repeat(4,42px);justify-content:center;gap:10px}',
    '@media(min-width:640px){.bs-social{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}}',
    '.bs-social a{position:relative;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--paper);border:1px solid var(--line);color:var(--accent);text-decoration:none}',
    '.bs-social a svg{width:19px;height:19px}',
    '.bs-support{margin-top:4px}',
    '.bs-support .bs-divider{margin:0 0 14px}',
    '.bs-support-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:250px;flex:0 0 250px;height:50px;margin:0 auto;border-radius:16px;border:1.5px solid var(--accent);background:#fff;color:var(--accent);font:inherit;font-size:14.5px;font-weight:800;cursor:pointer;box-shadow:var(--shadow)}',
    '.bs-support-btn:active{transform:translateY(1px)}',
    '.bs-modal-backdrop{position:fixed;inset:0;z-index:200;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(6,22,42,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}',
    '.bs-modal-backdrop.is-open{display:flex}',
    '.bs-modal{width:100%;max-width:370px;max-height:80vh;overflow:auto;background:#fff;border-radius:20px;box-shadow:0 24px 60px rgba(6,22,42,.35);padding:18px 16px 14px}',
    '.bs-modal h3{margin:0 0 10px;font-size:16.5px;font-weight:800;color:var(--ink);text-align:center}',
    '.bs-modal p{margin:0 0 10px;font-size:13px;line-height:1.95;color:var(--body);text-align:start}',
    '.bs-modal-actions{display:flex;gap:10px;margin-top:14px}',
    '.bs-modal-actions a,.bs-modal-actions button{flex:1;display:flex;align-items:center;justify-content:center;height:46px;border-radius:14px;font:inherit;font-size:14px;font-weight:800;text-decoration:none;cursor:pointer;border:1.5px solid #111}',
    '.bs-modal-primary{background:var(--grad-accent);color:#fff;border-color:#111;box-shadow:0 8px 20px rgba(3,162,247,.3)}',
    '.bs-modal-ghost{background:#E5484D;border-color:#111;color:#fff;box-shadow:0 8px 20px rgba(229,72,77,.28)}',
    'body.bs-locked{overflow:hidden}',
    '.bs-gate{position:fixed;inset:0;top:0;right:0;bottom:0;left:0;z-index:400;width:100%;max-width:100vw;height:auto;background:var(--paper);display:none;flex-direction:column;overflow:hidden}',
    '.bs-gate.is-open{display:flex}',
    '.bs-gate-head{flex:0 0 auto;padding:14px 14px 10px;background:#fff;border-bottom:1px solid var(--line)}',
    '.bs-gate-head h3{margin:0 0 6px;font-size:17px;font-weight:800;color:var(--ink);text-align:center}',
    '.bs-gate-intro{margin:0;font-size:12.5px;line-height:1.85;color:var(--body);text-align:start}',
    '.bs-gate-body{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:12px 14px 6px}',
    '.bs-gate-body h4{margin:0 0 8px;font-size:13.5px;font-weight:800;color:var(--accent)}',
    '.bs-gate-body p{margin:0 0 9px;font-size:12.5px;line-height:1.85;color:var(--body);text-align:start}',
    '.bs-gate-foot{flex:0 0 auto;background:#fff;border-top:1px solid var(--line);padding:10px 14px calc(12px + env(safe-area-inset-bottom, 0px));display:flex;flex-direction:column;gap:8px}',
    '.bs-robot{display:flex;align-items:center;gap:10px;width:100%;max-width:304px;margin:0 auto;border:1px solid #d3d3d3;border-radius:4px;background:#f9f9f9;padding:9px 11px}',
    '.bs-robot-box{width:26px;height:26px;border:2px solid #c1c1c1;border-radius:2px;background:#fff;display:grid;place-items:center;cursor:pointer;flex:0 0 auto}',
    '.bs-robot-box.is-busy{border-color:#d3d3d3}',
    '.bs-robot-box.is-done{border-color:#f9f9f9;background:#fff}',
    '.bs-robot-spin{width:18px;height:18px;border:2.5px solid #d9d9d9;border-top-color:#4285f4;border-radius:50%;animation:bs-spin .7s linear infinite}',
    '@keyframes bs-spin{to{transform:rotate(360deg)}}',
    '.bs-robot-tick{width:22px;height:22px;color:#1e9e4a}',
    '.bs-robot-label{flex:1;font-size:14px;color:#222}',
    '.bs-robot-brand{font-size:9px;line-height:1.25;color:#9aa0a6;text-align:center}',
    '.bs-agree{display:flex;align-items:flex-start;gap:8px;font-size:13px;line-height:1.6;color:var(--body);cursor:pointer;padding:0 2px}',
    '.bs-agree input{width:18px;height:18px;margin:1px 0 0;flex:0 0 auto;accent-color:var(--accent);cursor:pointer}',
    '.bs-gate-msg{min-height:15px;font-size:12px;font-weight:700;color:#E5484D;text-align:center}',
    '.bs-gate-actions{display:flex;gap:10px}',
    '.bs-gate-actions button{flex:1;display:flex;align-items:center;justify-content:center;height:46px;border-radius:14px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;border:1.5px solid #111}',
    '.bs-gate-go{background:var(--grad-accent);color:#fff;box-shadow:0 8px 20px rgba(3,162,247,.3)}',
    '.bs-gate-go[aria-disabled="true"]{opacity:.55;box-shadow:none;cursor:not-allowed}',
    '.bs-gate-cancel{background:#E5484D;color:#fff;box-shadow:0 8px 20px rgba(229,72,77,.28)}',
    '.bs-gate-terms{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}',
    '.bs-gate[data-step="verify"] .bs-gate-terms{display:none}',
    '.bs-gate[data-step="terms"] .bs-gate-verify{display:none}',
    '.bs-gate-verify{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px 16px calc(20px + env(safe-area-inset-bottom, 0px))}',
    '.bs-gate-verify p{margin:0;font-size:13px;line-height:1.9;color:var(--body);text-align:center;max-width:320px}',
    '.bs-gate-steps{font-size:11.5px;font-weight:800;color:var(--muted);letter-spacing:.2px}',
    'html,body{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-touch-callout:none}',
    'input,textarea,select,option,[contenteditable="true"]{-webkit-user-select:text;-moz-user-select:text;-ms-user-select:text;user-select:text}',
    'img{-webkit-user-drag:none;user-drag:none}',
    '.bs-social .bs-badge{position:absolute;inset-inline-end:-3px;inset-block-start:-3px;min-width:16px;height:16px;border-radius:999px;background:var(--accent);color:#fff;font-size:10px;font-weight:800;display:grid;place-items:center;padding:0 3px;box-shadow:0 2px 6px rgba(2,110,244,.4)}'
  ].join('\n');

  (function () {
    var st = document.getElementById('bs-ui-css');
    if (!st) { st = document.createElement('style'); st.id = 'bs-ui-css'; document.head.appendChild(st); }
    st.textContent = CSS;
  })();

  /* ---------- content ---------- */
  var ABOUT = [
    ['p', 'مرحباً بك في BLACK SHARK، منصتك التقنية المتكاملة لاكتشاف التطبيقات والأدوات التقنية وتعلم التكنولوجيا والبرمجة والأمن السيبراني مباشرة من هاتفك، دون الحاجة إلى كمبيوتر أو لابتوب.'],
    ['h3', '🚀 ماذا نقدم؟'],
    ['ul', [
      'تطبيقات الأمن السيبراني Cybersecurity: تطبيقات وأدوات الأمن السيبراني، أمن المعلومات، الاختبار الأمني، تحليل الثغرات والاختراق الأخلاقي.',
      'أدوات أمان الهاتف Phone Security: أدوات فحص الهاتف، تحليل معلومات الجهاز، اختبار الحماية، فحص النظام واكتشاف المشكلات الأمنية.',
      'أدوات الشبكات والواي فاي Wi-Fi & Networking: أدوات الشبكات والواي فاي، تحليل الاتصالات، إدارة الشبكات، اختبار الاتصال وأدوات الشبكات المتقدمة.',
      'خدمات الشبكات الافتراضية VPN Services: مجموعة متنوعة من تطبيقات VPN الاحترافية، بخيارات مدفوعة ومجانية، لتوفير الخصوصية وحماية الاتصال.',
      'متصفحات الإنترنت Web Browsers: متصفحات الإنترنت بمختلف أنواعها، مع التركيز على الخصوصية والحماية والأمان وسرعة التصفح وحجب التتبع والإعلانات.',
      'أدوات البرمجة والتطوير Programming & Development: تطبيقات وأدوات تعلم وتطوير البرمجيات بمختلف لغات البرمجة، مثل Python وJava وKotlin وC وC++ وPHP وJavaScript وغيرها.',
      'محررات الأكواد Code Editors: محررات أكواد احترافية لتحرير وكتابة وتطوير المشاريع البرمجية، مثل VS Code وQuickEdit وHTML Editor وغيرها، مع أدوات تحرير HTML وCSS وJavaScript وPHP وPython والعديد من اللغات الأخرى.',
      'بيئات تشغيل البرمجة Programming Environments: بيئات تشغيل وتنفيذ الأكواد والبرامج مباشرة من الهاتف، مثل Pydroid 3 وCxxdroid وSketchware Pro وغيرها، مع أدوات بناء وتجربة المشاريع البرمجية.',
      'أنظمة لينكس والطرفية Linux & Terminals: تطبيقات وبيئات Linux وKali Linux وKali NetHunter وTermux، وأدوات الطرفية وسطر الأوامر وتشغيل بيئات العمل والأدوات المختلفة.',
      'مدراء الملفات File Managers: تطبيقات إدارة الملفات، استكشاف ملفات النظام، ضغط وفك ضغط الملفات، إدارة المجلدات والتعامل مع ملفات المشاريع.',
      'أدوات الذكاء الاصطناعي AI Tools: تطبيقات وأدوات الذكاء الاصطناعي، المساعدات الذكية، توليد المحتوى، البرمجة بالذكاء الاصطناعي وأدوات الإنتاجية.',
      'تطبيقات التصوير والوسائط Photography & Multimedia: تطبيقات التصوير الفوتوغرافي، تحرير الصور، تعديل الفيديو، تسجيل الشاشة، الصوت وأدوات الوسائط المتعددة.',
      'أدوات المراقبة والخدمات Monitoring & Utilities: أدوات مراقبة وفحص الأجهزة، معلومات النظام، إدارة التطبيقات، أدوات الهاتف المتقدمة، إدارة المكالمات والتسجيل وفق الإمكانيات والأذونات المتاحة.',
      'تطبيقات متنوعة More Applications: مجموعة واسعة من التطبيقات والأدوات الأخرى في مجالات تقنية واستخدامات متنوعة.'
    ]],
    ['h3', '🛡️ الجودة والأمان:'],
    ['p', 'نحرص على فحص ومراجعة التطبيقات وروابط التحميل قبل نشرها، والاعتماد على المصادر والمواقع الرسمية قدر الإمكان، مع توفير معلومات التطبيقات ومتطلباتها وروابطها.'],
    ['h3', '📥 مصادر التحميل:'],
    ['p', 'روابط تحميل مباشرة من المواقع والمصادر الرسمية، بالإضافة إلى التطبيقات والأدوات المطورة بواسطة BLACK SHARK والمتاحة عبر قناتنا الرسمية.']
  ];

  var DEV_TEXT = 'مبرمج ومطوّر تطبيقات أندرويد ومواقع ويب، ماهر في Python - PHP - JavaScript - HTML - CSS، وتطوير بوتات تيليجرام وتعديل التطبيقات. مهتم بالأمن السيبراني وصناعة المحتوى التقني.';

  var ACCOUNTS = [
    { key: 'telegram', url: 'https://t.me/dmxnclp', label: 'تليجرام' },
    { key: 'telegram', url: 'https://t.me/Fourt7_Pyr4mid', label: 'تليجرام 2', badge: '2' },
    { key: 'youtube', url: 'https://youtube.com/@fourth_pyr4mid', label: 'يوتيوب' },
    { key: 'tiktok', url: 'https://www.tiktok.com/@fourth_pyramid', label: 'تيك توك' },
    { key: 'facebook', url: 'https://www.facebook.com/share/1BGN6XdMuu/', label: 'فيسبوك' },
    { key: 'blogger', url: 'https://fourth-pyr4mid.blogspot.com', label: 'المدونة' },
    { key: 'github', url: 'https://github.com/Pyr4mid', label: 'جيثهب' },
    { key: 'contact', url: 'https://t.me/l1w_a1i', label: 'تواصل' }
  ];

  /* ---------- views ---------- */
  function renderSearch(host) {
    host.innerHTML = '';
    var input = el('input', { id: 'bs-q', type: 'search', placeholder: 'ابحث في التطبيقات…', 'aria-label': 'ابحث في التطبيقات', autocomplete: 'off', enterkeyhint: 'search' });
    input.value = Q;
    var btn = el('button', { type: 'submit', 'aria-label': 'بحث' }, [lineIcon('search', 18)]);
    var form = el('form', { class: 'bs-searchbar', role: 'search' }, [input, btn]);
    var wrap = el('section', { class: 'bs-search-wrap', 'data-bs': 'search' }, [form]);
    host.appendChild(wrap);

    var title = el('div', { class: 'bs-sec-title', text: 'الأقسام' });
    var list = el('div', { class: 'bs-cats' });
    var results = el('div', { class: 'bs-results' });
    host.appendChild(title);
    host.appendChild(list);
    host.appendChild(results);

    function paintCats() {
      list.innerHTML = '';
      if (!DATA) { list.appendChild(el('div', { class: 'bs-empty', text: 'بيتم تحميل الأقسام…' })); return; }
      cats().forEach(function (c) {
        list.appendChild(el('a', { class: 'bs-cat', href: '#/c/' + encodeURIComponent(c.id) }, [
          el('span', { class: 'bs-cat-name', text: c.name }),
          lineIcon('chevron', 16)
        ]));
      });
    }
    function paintResults() {
      results.innerHTML = '';
      var q = Q.trim();
      if (!q) return;
      title.textContent = 'نتائج البحث';
      list.style.display = 'none';
      if (!DATA) { results.appendChild(el('div', { class: 'bs-empty', text: 'بيتم تحميل التطبيقات…' })); return; }
      var found = apps().filter(function (a) { return matches(a, q); });
      if (!found.length) { results.appendChild(el('div', { class: 'bs-empty', text: 'لا نتائج مطابقة. جرّب كلمة تانية.' })); return; }
      found.forEach(function (a) { results.appendChild(appRow(a)); });
    }
    function onQ(v) { Q = v; paintResults(); if (!Q.trim()) { list.style.display = ''; title.textContent = 'الأقسام'; } }

    input.addEventListener('input', function () { onQ(input.value); });
    form.addEventListener('submit', function (e) { e.preventDefault(); onQ(input.value); input.blur(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.keyCode === 13) { e.preventDefault(); onQ(input.value); input.blur(); }
    });
    paintCats();
    paintResults();
    setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  function appRow(app) {
    return el('article', { class: 'cat-row' }, [
      el('div', { class: 'row-top' }, [
        el('div', { class: 'row-ico' }, [iconFor(app)]),
        el('div', { class: 'row-info' }, [
          el('h3', { text: app.name }),
          devName(app) ? el('span', { class: 'row-dev', text: devName(app) }) : null,
          el('p', { class: 'row-desc', text: String(app.description || '').slice(0, 130) })
        ])
      ]),
      el('div', { class: 'row-actions' }, [
        el('a', { class: 'btn-red', href: '#/app/' + encodeURIComponent(app.id) }, [el('span', { text: 'تفاصيل التطبيق' })])
      ])
    ]);
  }

  function renderAbout(host) {
    host.innerHTML = '';
    var main = el('div', { class: 'bs-about-main' }, [
      el('h1', {}, [document.createTextNode('BLACK '), el('span', { text: 'SHARK' })])
    ]);
    ABOUT.forEach(function (block) {
      if (block[0] === 'p') main.appendChild(el('p', { text: block[1] }));
      else if (block[0] === 'h3') main.appendChild(el('h3', { text: block[1] }));
      else if (block[0] === 'ul') {
        var ul = el('ul');
        block[1].forEach(function (t) { ul.appendChild(el('li', { text: t })); });
        main.appendChild(ul);
      }
    });

    var social = el('div', { class: 'bs-social' });
    ACCOUNTS.forEach(function (a) {
      var link = el('a', { href: a.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': a.label, title: a.label }, [svgPath(BRAND[a.key], 19)]);
      if (a.badge) link.appendChild(el('span', { class: 'bs-badge', 'aria-hidden': 'true', text: a.badge }));
      social.appendChild(link);
    });

    var side = el('aside', { class: 'bs-about-side' }, [
      el('div', { class: 'bs-divider' }),
      el('div', { class: 'bs-dev-title', text: 'المطوّر' }),
      el('p', { class: 'bs-dev-text', text: DEV_TEXT }),
      social
    ]);

    var cta = el('div', { class: 'bs-cta-wrap' }, [
      el('a', { class: 'bs-cta', href: 'https://t.me/BlackSharkWeb', target: '_blank', rel: 'noopener noreferrer' }, [
        svgPath(BRAND.telegram, 19),
        el('span', { text: 'قناتنا الرسمية على تليجرام' })
      ])
    ]);
    host.appendChild(el('section', { class: 'bs-about', 'data-bs': 'about' }, [main, cta, side]));
    host.appendChild(el('div', { class: 'bs-support' }, [
      el('div', { class: 'bs-divider' }),
      el('button', { class: 'bs-support-btn', type: 'button', id: 'bs-support-open' }, [
        el('span', { text: 'دعم المطور' }),
        el('span', { 'aria-hidden': 'true', text: '☕' })
      ])
    ]));
    document.title = 'عن الموقع — BLACK SHARK';
  }


  /* ---------- support dialog ---------- */
  var SUPPORT_TEXT = [
    'مرحباً! أنا الهرم الرابع، مؤسس BLACK SHARK. أعمل بشكل مستقل على تطوير الموقع وتحسين خدماته وإضافة المزيد من الأدوات والمميزات التقنية.',
    'إذا كنت ترغب في دعم المشروع مادياً، يمكنك إرسال نجوم Telegram ⭐ عبر حسابي، للمساهمة في استمرار التطوير وتحسين تجربة المستخدم.',
    'شكراً لثقتك ودعمك، فكل مساهمة تعني الكثير وتساعدني على مواصلة التطوير! ❤️'
  ];
  var lastFocus = null;
  function supportModal() {
    var bd = document.getElementById('bs-support-modal');
    if (bd) return bd;
    var card = el('div', { class: 'bs-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'bs-support-title' }, [
      el('h3', { id: 'bs-support-title', text: 'دعم المطور' })
    ]);
    SUPPORT_TEXT.forEach(function (t) { card.appendChild(el('p', { text: t })); });
    var primary = el('a', { class: 'bs-modal-primary', href: 'https://t.me/l1w_a1i', target: '_blank', rel: 'noopener noreferrer', text: 'حساب المطور' });
    var cancel = el('button', { class: 'bs-modal-ghost', type: 'button', text: 'إلغاء' });
    card.appendChild(el('div', { class: 'bs-modal-actions' }, [primary, cancel]));
    bd = el('div', { class: 'bs-modal-backdrop', id: 'bs-support-modal' }, [card]);
    bd.addEventListener('click', function (e) { if (e.target === bd) closeSupport(); });
    cancel.addEventListener('click', closeSupport);
    primary.addEventListener('click', function () { closeSupport(); });
    document.body.appendChild(bd);
    return bd;
  }
  function openSupport() {
    var bd = supportModal();
    lastFocus = document.activeElement;
    bd.classList.add('is-open');
    document.body.classList.add('bs-locked');
    var p = bd.querySelector('.bs-modal-primary');
    if (p) setTimeout(function () { try { p.focus({ preventScroll: true }); } catch (e) {} }, 30);
  }
  function closeSupport() {
    var bd = document.getElementById('bs-support-modal');
    if (!bd) return;
    bd.classList.remove('is-open');
    document.body.classList.remove('bs-locked');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    lastFocus = null;
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      var bd = document.getElementById('bs-support-modal');
      if (bd && bd.classList.contains('is-open')) { e.preventDefault(); closeSupport(); }
    }
  });
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#bs-support-open') : null;
    if (t) { e.preventDefault(); openSupport(); }
  });

  /* ---------- first-visit terms gate (full screen) ---------- */
  var TERMS_KEY = 'bs-terms-v1';
  var TERMS_INTRO = 'يرجى قراءة الشروط والأحكام والموافقة عليها قبل المتابعة.';
  var TERMS_BODY = [
    'توفّر منصة BLACK SHARK مجموعة من التطبيقات والأدوات التقنية، بما في ذلك تطبيقات البرمجة والأمن السيبراني وغيرها من المجالات التقنية، بهدف إتاحة الموارد والأدوات للمستخدمين.',
    'يلتزم المستخدم باستخدام التطبيقات والأدوات المتاحة وفقاً للقوانين واللوائح المعمول بها، ويُحظر استخدامها في أي أنشطة غير قانونية أو الإضرار بالآخرين أو انتهاك خصوصيتهم.',
    'تقع على عاتق المستخدم مسؤولية التأكد من امتلاكه التصاريح اللازمة قبل استخدام أي تطبيق أو أداة للتعامل مع الأنظمة أو الشبكات أو البيانات.',
    'يُمنع استخدام التطبيقات أو الأدوات في الوصول غير المصرح به إلى الأجهزة أو الحسابات أو الأنظمة، أو سرقة البيانات أو إساءة استخدامها بأي شكل من الأشكال.',
    'لا تتحمل BLACK SHARK مسؤولية سوء استخدام التطبيقات أو الأضرار الناتجة عن استخدامها خارج نطاقها المشروع، ويظل المستخدم مسؤولاً عن تصرفاته وطريقة استخدامه للموارد المتاحة.'
  ];
  var TERMS_ACK = 'أقر بأنني قرأت الشروط والأحكام وفهمتها وأوافق على الالتزام بها.';
  var robotOk = false, agreeOk = false;

  function tickSvg() {
    return '<svg class="bs-robot-tick" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#1e9e4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M4 12.5l5.2 5.2L20 6.8"/></svg>';
  }
  function gateEl() {
    var g = document.getElementById('bs-gate');
    if (g) return g;

    /* step 1: robot check */
    var box = el('div', { class: 'bs-robot-box', id: 'bs-robot-box', role: 'checkbox', 'aria-checked': 'false', tabindex: '0' });
    var robot = el('div', { class: 'bs-robot' }, [
      box,
      el('span', { class: 'bs-robot-label', text: 'أنا لست روبوت' }),
      el('span', { class: 'bs-robot-brand' }, [
        el('span', { text: 'reCAPTCHA' }),
        el('br'),
        el('span', { text: 'الخصوصية - الشروط' })
      ])
    ]);
    var verify = el('div', { class: 'bs-gate-verify', id: 'bs-gate-verify' }, [
      el('div', { class: 'bs-gate-steps', text: 'الخطوة 2 من 2' }),
      el('p', { text: 'أكد أنك لست روبوتاً للدخول إلى الموقع.' }),
      robot
    ]);

    /* step 2: terms */
    var head = el('div', { class: 'bs-gate-head' }, [
      el('h3', { id: 'bs-gate-title', text: 'الشروط والأحكام' }),
      el('p', { class: 'bs-gate-intro', text: TERMS_INTRO })
    ]);
    var body = el('div', { class: 'bs-gate-body', id: 'bs-gate-body' }, [
      el('h4', { text: 'شروط استخدام المنصة' })
    ]);
    TERMS_BODY.forEach(function (t) { body.appendChild(el('p', { text: t })); });
    body.appendChild(el('h4', { text: 'الإقرار والموافقة', style: 'margin-top:14px' }));
    body.appendChild(el('p', { text: TERMS_ACK }));

    var cb = el('input', { type: 'checkbox', id: 'bs-agree-box' });
    var agree = el('label', { class: 'bs-agree', for: 'bs-agree-box' }, [cb, el('span', { text: 'أوافق على الشروط والأحكام' })]);
    var msg = el('div', { class: 'bs-gate-msg', id: 'bs-gate-msg' });
    var go = el('button', { class: 'bs-gate-go', type: 'button', id: 'bs-gate-go', 'aria-disabled': 'true', text: 'أتابع' });
    var cancel = el('button', { class: 'bs-gate-cancel', type: 'button', id: 'bs-gate-cancel', text: 'إلغاء' });
    var foot = el('div', { class: 'bs-gate-foot' }, [agree, msg, el('div', { class: 'bs-gate-actions' }, [go, cancel])]);
    var terms = el('div', { class: 'bs-gate-terms', id: 'bs-gate-terms' }, [head, body, foot]);

    g = el('div', { class: 'bs-gate', id: 'bs-gate', 'data-step': 'terms', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'bs-gate-title' }, [verify, terms]);
    document.body.appendChild(g);

    function refresh() { go.setAttribute('aria-disabled', agreeOk ? 'false' : 'true'); }
    function toTerms() {
      g.setAttribute('data-step', 'terms');
      robotOk = true;
    }
    box.addEventListener('click', function () {
      if (robotOk || box.classList.contains('is-busy')) return;
      box.classList.add('is-busy');
      box.innerHTML = '<span class="bs-robot-spin"></span>';
      setTimeout(function () {
        box.classList.remove('is-busy');
        box.classList.add('is-done');
        box.innerHTML = tickSvg();
        box.setAttribute('aria-checked', 'true');
        robotOk = true;
        setTimeout(acceptGate, 700);
      }, 750);
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); box.click(); }
    });
    cb.addEventListener('change', function () { agreeOk = !!cb.checked; if (agreeOk) msg.textContent = ''; refresh(); });
    go.addEventListener('click', function () {
      if (!agreeOk) { msg.textContent = 'يجب أن توافق على الشروط والأحكام أولاً.'; return; }
      g.setAttribute('data-step', 'verify');
    });
    cancel.addEventListener('click', leaveSite);
    refresh();
    return g;
  }
  function openGate() {
    var g = gateEl();
    g.classList.add('is-open');
    document.body.classList.add('bs-locked');
  }
  function acceptGate() {
    try { localStorage.setItem(TERMS_KEY, '1'); } catch (e) {}
    var g = document.getElementById('bs-gate');
    if (g) g.classList.remove('is-open');
    document.body.classList.remove('bs-locked');
  }
  function leaveSite() {
    try { window.location.replace('about:blank'); } catch (e) {}
    setTimeout(function () {
      try { document.documentElement.innerHTML = ''; } catch (e) {}
      try { window.close(); } catch (e) {}
    }, 80);
  }
  var termsSeen = false;
  try { termsSeen = localStorage.getItem(TERMS_KEY) === '1'; } catch (e) { termsSeen = false; }
  (function maybeGate() {
    if (termsSeen) return;
    if (!document.body) { setTimeout(maybeGate, 100); return; }
    openGate();
  })();

  /* ---------- copy protection ---------- */
  function inField(t) {
    if (!t || !t.tagName) return false;
    var n = t.tagName.toLowerCase();
    return n === 'input' || n === 'textarea' || n === 'select' || t.isContentEditable === true;
  }
  document.addEventListener('contextmenu', function (e) { if (!inField(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target && /^(img|svg|a)$/i.test(e.target.tagName)) e.preventDefault(); });
  document.addEventListener('copy', function (e) { if (!inField(e.target)) e.preventDefault(); });
  document.addEventListener('cut', function (e) { if (!inField(e.target)) e.preventDefault(); });
  document.addEventListener('keydown', function (e) {
    if (inField(e.target)) return;
    var k = String(e.key || '').toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    if (e.key === 'F12' || e.keyCode === 123) { e.preventDefault(); return; }
    if (mod && !e.shiftKey && (k === 'c' || k === 'a' || k === 'u' || k === 'x' || k === 's' || k === 'p')) { e.preventDefault(); return; }
    if (mod && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) { e.preventDefault(); return; }
  }, true);

  /* ---------- tabbar ---------- */
  function tabbar() {
    var bar = document.getElementById('bs-tabbar');
    if (bar) return bar;
    bar = el('nav', { class: 'bs-tabbar', id: 'bs-tabbar', 'aria-label': 'التنقل الرئيسي' }, [
      el('a', { href: '#/', 'data-tab': 'home' }, [lineIcon('home', 21), el('span', { text: 'الرئيسية' })]),
      el('a', { href: '#/search', 'data-tab': 'search' }, [lineIcon('search', 21), el('span', { text: 'بحث' })]),
      el('a', { href: '#/about', 'data-tab': 'about' }, [lineIcon('info', 21), el('span', { text: 'عن الموقع' })])
    ]);
    document.body.appendChild(bar);
    return bar;
  }
  function paintTabs(seg) {
    var bar = tabbar();
    var active = (seg[0] === 'search') ? 'search' : (seg[0] === 'about' ? 'about' : 'home');
    Array.prototype.forEach.call(bar.querySelectorAll('a'), function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-tab') === active);
    });
  }

  /* ---------- route ---------- */
  function segs() {
    var h = String(location.hash || '').replace(/^#!?\/?/, '');
    try { return h.split('/').filter(Boolean).map(decodeURIComponent); } catch (e) { return []; }
  }
  function tidy() {
    Array.prototype.forEach.call(document.querySelectorAll('.cat-stats span'), function (s) {
      if (s.textContent && s.textContent.indexOf('تصنيف') !== -1) s.remove();
    });
    var inp = document.getElementById('search');
    if (inp && !inp.dataset.bsEnter) {
      inp.dataset.bsEnter = '1';
      inp.setAttribute('enterkeyhint', 'search');
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.keyCode === 13) {
          e.preventDefault();
          var f = inp.form;
          if (f) { if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }
          inp.blur();
        }
      });
    }
  }
  function paint() {
    var seg = segs();
    paintTabs(seg);
    var view = document.getElementById('view');
    if (!view) return;
    if (seg[0] === 'search') {
      if (!view.querySelector('[data-bs="search"]')) renderSearch(view);
    } else if (seg[0] === 'about') {
      if (!view.querySelector('[data-bs="about"]')) renderAbout(view);
    } else {
      tidy();
    }
    try { alignDevs(); } catch (e) {}
  }
  function schedule() { setTimeout(paint, 0); setTimeout(paint, 120); setTimeout(paint, 450); }

  document.addEventListener('DOMContentLoaded', function () { tabbar(); schedule(); });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule);

  DATA = cachedData();
  try { var ic = localStorage.getItem('bs-icons-v1'); if (ic) ICON_MAP = JSON.parse(ic) || {}; } catch (e) {}
  fetchData(0).then(function (d) { DATA = d; paint(); }).catch(function () {});
  fetchIcons(0);

  if (document.readyState !== 'loading') { tabbar(); schedule(); }

  var mo = new MutationObserver(function () { paint(); });
  function startMO() {
    var v = document.getElementById('view');
    if (v) mo.observe(v, { childList: true });
    else setTimeout(startMO, 300);
  }
  startMO();
})();
