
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
      chevron: ['M9 6l6 6-6 6'],
      grid: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h6v6h-6z'],
      book: ['M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13Z', 'M11 4h7.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H11'],
      wrench: ['M14.5 6.5a3.5 3.5 0 0 1-4.6 4.6L5 16v3h3l4.9-4.9a3.5 3.5 0 0 0 4.6-4.6l-2 2-2-2 2-2Z']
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
    '.bs-math{box-sizing:border-box;width:100%;max-width:100%;align-self:stretch;border:1px solid #dbe6f2;border-radius:14px;background:linear-gradient(180deg,#f7fbff,#eef5fd);padding:12px}',
    '.bs-math-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}',
    '.bs-math-label{font-size:12.5px;font-weight:800;color:#222}',
    '.bs-math-q{font-size:17px;font-weight:800;color:var(--accent);letter-spacing:.4px}',
    '.bs-math-row{display:flex;gap:8px}',
    '.bs-math-input{flex:1 1 0%;width:100%;min-width:0;height:44px;border:1px solid #cfdceb;border-radius:11px;background:#fff;font:inherit;font-size:16px;font-weight:700;text-align:center;color:var(--ink);padding:0 10px}',
    '.bs-math-input:focus{outline:0;border-color:var(--accent);box-shadow:0 0 0 3px rgba(3,162,247,.15)}',
    '.bs-math-go{flex:0 0 auto;height:44px;padding:0 18px;border:0;border-radius:11px;background:var(--grad-accent);color:#fff;font:inherit;font-size:14px;font-weight:800;cursor:pointer}',
    '.bs-math-msg{min-height:16px;margin-top:8px;font-size:11.5px;font-weight:700;color:#c0392b}',
    '.bs-math.is-done .bs-math-msg{color:#1e9e4a}',
    '.bs-math.is-bad .bs-math-input{border-color:#e08080;background:#fff6f6}',
    '.bs-page{display:flex;flex-direction:column;gap:10px}',
    '.bs-page h1{margin:0;font-size:1.4rem;font-weight:800;color:var(--ink)}',
    '.bs-page .bs-sub{margin:0;font-size:12.5px;color:var(--muted)}',
    '.bs-chips{display:flex;gap:7px;overflow-x:auto;padding:2px 0 4px;margin:0 -14px;padding-inline:14px}',
    '.bs-chips::-webkit-scrollbar{display:none}',
    '.bs-chip{flex:0 0 auto;border:1px solid var(--line);background:#fff;border-radius:12px;padding:6px 10px;font:inherit;font-size:12px;font-weight:700;color:var(--body);cursor:pointer;white-space:nowrap}',
    '.bs-chip.is-active{color:var(--accent);border-color:#bfe3fd;background:#f5fbff}',
    '.bs-chip b{margin-inline-start:5px;color:var(--accent)}',
    '.bs-books{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}',
    '.bs-book{display:flex;flex-direction:column;gap:7px;background:#F8FBFF;border:1px solid var(--line);border-radius:16px;padding:11px;text-decoration:none;min-height:112px}',
    '.bs-book:active{transform:scale(.985)}',
    '.bs-book .bm{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent);font-weight:800;font-size:12px}',
    '.bs-book h3{margin:0;font-size:13px;font-weight:700;line-height:1.45;color:var(--ink);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.bs-book .bm2{display:flex;flex-wrap:wrap;gap:5px;margin-top:auto;font-size:10.5px;color:var(--muted)}',
    '.bs-book .bm2 span{background:#eef6ff;border-radius:8px;padding:2px 6px;font-weight:700}',
    '.bs-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f1f6fc;border:1px solid var(--line);border-radius:16px;padding:5px}',
    '.bs-seg button{border:0;background:transparent;border-radius:12px;padding:9px 6px;font:inherit;font-size:13.5px;font-weight:800;color:var(--muted);cursor:pointer}',
    '.bs-seg button.is-active{background:#fff;color:var(--accent);box-shadow:0 6px 16px rgba(3,162,247,.14)}',
    '.bs-note{display:flex;gap:9px;align-items:flex-start;padding:11px 12px;border-radius:15px;background:#fff8e8;border:1px solid #f7e2b8;color:#7a5a12;font-size:12.5px;line-height:1.7}',
    '.bs-note svg{flex:0 0 auto;width:17px;height:17px;margin-top:3px;stroke:#c98a00;fill:none;stroke-width:2}',
    '.bs-tools{display:flex;flex-direction:column;gap:9px}',
    '.bs-tool{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}',
    '.bs-tool[open]{border-color:#bfe3fd;box-shadow:var(--shadow)}',
    '.bs-tool>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:9px;padding:12px 13px}',
    '.bs-tool>summary::-webkit-details-marker{display:none}',
    '.bs-tool .tn{flex:1 1 auto;line-height:1.5;word-break:break-word}',
    '.bs-tool .tn b{font-size:14px;font-weight:800;color:var(--ink)}',
    '.bs-tool .tn i{font-style:normal;font-size:11.5px;font-weight:600;color:var(--muted)}',
    '.bs-tool .tdanger{font-size:10px;font-weight:800;color:#fff;background:#d21f1f;border-radius:8px;padding:2px 7px}',
    '.bs-tool .chev{color:var(--muted);transition:transform .2s ease;flex:0 0 auto}',
    '.bs-tool[open] .chev{transform:rotate(180deg)}',
    '.bs-tool .tb{padding:0 13px 13px}',
    '.bs-warn{display:flex;gap:9px;align-items:flex-start;border-radius:13px;padding:10px 11px;margin-bottom:10px;font-size:12px;line-height:1.7;font-weight:700}',
    '.bs-warn svg{flex:0 0 auto;width:17px;height:17px;margin-top:3px;fill:none;stroke-width:2}',
    '.bs-warn-hard{background:#fff1f1;border:1px solid #f6c9c9;color:#8f1414}',
    '.bs-warn-hard svg{stroke:#d21f1f}',
    '.bs-warn-soft{background:#fff8e8;border:1px solid #f7e2b8;color:#7a5a12}',
    '.bs-warn-soft svg{stroke:#c98a00}',
    '.bs-tdesc{margin:0 0 9px;font-size:12.5px;line-height:1.75;color:var(--body)}',
    '.bs-cmds-head{font-size:12px;font-weight:800;color:var(--ink);margin-bottom:6px}',
    '.bs-cmd{display:flex;align-items:flex-start;gap:8px;background:#0A1220;border-radius:12px;padding:8px 9px;margin-bottom:6px}',
    '.bs-cmd code{flex:1 1 auto;direction:ltr;text-align:left;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;line-height:1.6;color:#d7e9ff;overflow-wrap:anywhere;white-space:pre-wrap}',
    '.bs-cmd .cp{flex:0 0 auto;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#cfe6ff;border-radius:9px;padding:5px 7px;font:inherit;font-size:10.5px;font-weight:800;cursor:pointer}',
    '.bs-cmd .cp.done{background:#0e9f6e;border-color:#0e9f6e;color:#fff}',
    '.bs-tfoot{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}',
    '.bs-tfoot a{font-size:11.5px;font-weight:800;color:var(--accent);border:1px solid #bfe3fd;border-radius:11px;padding:6px 10px;background:#f5fbff;text-decoration:none}',
    '.bs-tool-row{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 13px;text-decoration:none;color:var(--ink)}',
    '.bs-tool-row:active{background:#f7fbff}',
    '.bs-tool-row .tn{flex:1 1 auto;min-width:0;display:flex;align-items:baseline;gap:3px;overflow:hidden;line-height:1.5}',
    '.bs-tool-row .tn b{font-size:13.5px;font-weight:800;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:0}',
    '.bs-tool-row .tn i{font-style:normal;font-size:11.5px;font-weight:600;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:0}',
    '.bs-tool-row .tdanger{flex:0 0 auto;white-space:nowrap;font-size:10px;font-weight:800;color:#fff;background:#d21f1f;border-radius:8px;padding:2px 7px}',
    '.bs-tool-row .chev{flex:0 0 auto;color:var(--muted)}',
    '.bs-back{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;font-size:12.5px;font-weight:800;color:var(--accent);text-decoration:none;background:#f5fbff;border:1px solid #bfe3fd;border-radius:11px;padding:7px 11px}',
    '.bs-tp-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
    '.bs-tp-head h1{margin:0;font-size:1.15rem;font-weight:800;color:var(--ink);line-height:1.5;overflow-wrap:anywhere}',
    '.bs-tp-ar{margin:0;font-size:12.5px;color:var(--muted);font-weight:700}',
    '.bs-tp-head .tdanger{font-size:10.5px;font-weight:800;color:#fff;background:#d21f1f;border-radius:8px;padding:2px 8px}',
    '.bs-chips--home{margin:12px 0 0;padding-inline:0;justify-content:flex-start}',
    '.bs-chips--home .bs-chip{display:inline-flex;align-items:center;text-decoration:none}',
    '.bs-lessons{margin-top:14px}',
    '.bs-lessons summary{cursor:pointer;font-weight:800;font-size:13.5px;color:var(--ink);padding:9px 0}',
    '.bs-lesson{display:flex;gap:8px;align-items:baseline;padding:7px 0;border-bottom:1px solid var(--line-2);font-size:12.5px}',
    '.bs-lesson a{flex:1 1 auto;color:var(--body);text-decoration:none}',
    '.bs-lesson .k{font-size:10px;font-weight:800;color:var(--muted);background:#f1f6fc;border-radius:7px;padding:2px 6px;white-space:nowrap}',
    '.bs-lesson .dt{font-size:10.5px;color:var(--muted);white-space:nowrap}',
    '.bs-more{margin-top:16px}',
    '.bs-more summary{cursor:pointer;font-weight:800;font-size:13.5px;color:var(--ink);padding:9px 0}',
    '.bs-social .bs-badge{position:absolute;inset-inline-end:-3px;inset-block-start:-3px;min-width:16px;height:16px;border-radius:999px;background:var(--accent);color:#fff;font-size:10px;font-weight:800;display:grid;place-items:center;padding:0 3px;box-shadow:0 2px 6px rgba(2,110,244,.4)}'
  ].join('\n');

  (function () {
    var st = document.getElementById('bs-ui-css');
    if (!st) { st = document.createElement('style'); st.id = 'bs-ui-css'; document.head.appendChild(st); }
    st.textContent = CSS;
  })();

  /* ---------- content ---------- */
  var ABOUT = [
    ['p', 'يُعد BLACK SHARK مستودعًا تقنيًا رقميًا متكاملًا، يهدف إلى جمع وتنظيم وتوفير مجموعة واسعة من الموارد والأدوات الرقمية في مكان واحد، ليكون وجهة تقنية متخصصة للمهتمين بالتكنولوجيا والبرمجة والأمن السيبراني وأنظمة التشغيل.'],
    ['h3', '🚀 ماذا يضم المستودع؟'],
    ['p', 'يحتوي المستودع على مجموعة متنوعة من الموارد التقنية، تشمل:'],
    ['ul', [
      '• التطبيقات والبرامج: تطبيقات وأدوات مخصصة لأنظمة أندرويد، تغطي مختلف الاستخدامات التقنية والعملية.',
      '• أدوات الأمن السيبراني: موارد وأدوات متخصصة في أمن المعلومات والحماية الرقمية والاختبارات الأمنية والتوعية بالمخاطر الإلكترونية.',
      '• أدوات لينكس وكالي لينكس: أدوات وملفات وموارد متعلقة بأنظمة لينكس وبيئات كالي لينكس، بما يشمل أدوات الطرفية وسطر الأوامر.',
      '• الكتب والمراجع التقنية: كتب رقمية ومراجع متخصصة ومواد معرفية في مجالات البرمجة والشبكات والأمن السيبراني وأنظمة التشغيل.',
      '• أدوات البرمجة والتطوير: محررات أكواد وبيئات تطوير وتشغيل وأدوات بناء المشاريع والتعامل مع لغات البرمجة المختلفة.',
      '• أدوات الذكاء الاصطناعي: تطبيقات ومساعدات ذكية وأدوات تعتمد على تقنيات الذكاء الاصطناعي.',
      '• أدوات الشبكات والاتصالات: موارد لفحص الشبكات وتحليل الاتصالات وإدارة البيئات الشبكية.',
      '• المصادر التعليمية: شروحات ومواد تعليمية ومحتوى تقني يساعد على اكتساب المعرفة وتطوير المهارات.',
      '• الملفات والموارد الرقمية: مشاريع وملفات وأدوات تقنية متنوعة تخدم مجالات الاستخدام والتطوير المختلفة.'
    ]],
    ['h3', '🛡️ الجودة والمصداقية'],
    ['p', 'نعمل على تنظيم المحتوى ومراجعة الموارد وروابط التحميل قدر الإمكان، مع الاهتمام بتوفير معلومات واضحة حول الملفات ومتطلباتها ومصادرها، والاعتماد على المصادر الرسمية والموثوقة متى توفرت.'],
    ['h3', '🎯 هدفنا'],
    ['p', 'تسهيل الوصول إلى المعرفة والأدوات التقنية، وتوفير بيئة رقمية تجمع بين التعلم والتطوير والاستكشاف، مع إتاحة موارد متنوعة تناسب احتياجات المستخدمين بمختلف مستوياتهم واهتماماتهم التقنية.']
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

    host.appendChild(el('section', { class: 'bs-about', 'data-bs': 'about' }, [main, side]));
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

    /* step 2: simple arithmetic check (replaces the robot checkbox) */
    var verify = el('div', { class: 'bs-gate-verify', id: 'bs-gate-verify' }, [
      el('div', { class: 'bs-gate-steps', text: 'الخطوة 2 من 2' }),
      el('p', { text: 'أجب على السؤال البسيط لإكمال التحقق والدخول إلى الموقع.' }),
      el('div', { class: 'bs-math', id: 'bs-math' }, [
        el('div', { class: 'bs-math-head' }, [
          el('span', { class: 'bs-math-label', text: 'تحقق أمني' }),
          el('b', { class: 'bs-math-q', id: 'bs-math-text', text: '؟' })
        ]),
        el('div', { class: 'bs-math-row' }, [
          el('input', { class: 'bs-math-input', id: 'bs-math-input', type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'الإجابة', placeholder: 'اكتب الناتج' }),
          el('button', { class: 'bs-math-go', id: 'bs-math-go', type: 'button', text: 'تحقق' })
        ]),
        el('div', { class: 'bs-math-msg', id: 'bs-math-msg' })
      ])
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
    var mathA = 0, mathB = 0, mathDone = false;
    var mathBox = document.getElementById('bs-math');
    var mathText = document.getElementById('bs-math-text');
    var mathInput = document.getElementById('bs-math-input');
    var mathMsg = document.getElementById('bs-math-msg');
    function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
    function newQuestion() {
      mathA = 1 + Math.floor(Math.random() * 9);
      mathB = 1 + Math.floor(Math.random() * 9);
      mathDone = false;
      if (mathText) mathText.textContent = arNum(mathA) + ' + ' + arNum(mathB) + ' = ؟';
      if (mathInput) { mathInput.value = ''; mathInput.disabled = false; }
      if (mathMsg) mathMsg.textContent = '';
      if (mathBox) mathBox.classList.remove('is-bad', 'is-done');
    }
    function digitsOnly(v) {
      return String(v || '').replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
        .replace(/[۰-۹]/g, function (d) { return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); })
        .replace(/[^0-9]/g, '');
    }
    function checkMath() {
      if (mathDone) return;
      var v = digitsOnly(mathInput ? mathInput.value : '');
      if (!v) { if (mathMsg) mathMsg.textContent = 'اكتب الإجابة الأول.'; return; }
      if (+v === mathA + mathB) {
        mathDone = true;
        robotOk = true;
        if (mathBox) mathBox.classList.add('is-done');
        if (mathMsg) mathMsg.textContent = 'تم التحقق';
        if (mathInput) mathInput.disabled = true;
        setTimeout(acceptGate, 600);
      } else {
        if (mathBox) { mathBox.classList.remove('is-bad'); void mathBox.offsetWidth; mathBox.classList.add('is-bad'); }
        if (mathMsg) mathMsg.textContent = 'الإجابة غير صحيحة، جرّب تاني.';
        if (mathInput) { mathInput.value = ''; try { mathInput.focus(); } catch (e) {} }
      }
    }
    if (mathInput) {
      mathInput.addEventListener('input', function () {
        if (mathMsg && mathBox && !mathBox.classList.contains('is-done')) mathMsg.textContent = '';
      });
      mathInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); checkMath(); }
      });
    }
    var mathGo = document.getElementById('bs-math-go');
    if (mathGo) mathGo.addEventListener('click', checkMath);
    newQuestion();
    cb.addEventListener('change', function () { agreeOk = !!cb.checked; if (agreeOk) msg.textContent = ''; refresh(); });
    go.addEventListener('click', function () {
      if (!agreeOk) { msg.textContent = 'يجب أن توافق على الشروط والأحكام أولاً.'; return; }
      g.setAttribute('data-step', 'verify');
      newQuestion();
      var mi = document.getElementById('bs-math-input');
      if (mi) setTimeout(function () { try { mi.focus(); } catch (e) {} }, 60);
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

  /* ---------- data for the new tabs ---------- */
  var BOOKS_URLS = [RAW + 'books.json', 'https://cdn.jsdelivr.net/gh/black-shark-eg/Shark-CPanel@main/books.json', 'https://black-shark-eg.github.io/Shark-CPanel/books.json'];
  var TOOLS_URLS = {
    termux: [RAW + 'tools-termux.json', 'https://cdn.jsdelivr.net/gh/black-shark-eg/Shark-CPanel@main/tools-termux.json', 'https://black-shark-eg.github.io/Shark-CPanel/tools-termux.json'],
    kali: [RAW + 'tools-kali.json', 'https://cdn.jsdelivr.net/gh/black-shark-eg/Shark-CPanel@main/tools-kali.json', 'https://black-shark-eg.github.io/Shark-CPanel/tools-kali.json']
  };
  var BOOKS = null, TOOLS = { termux: null, kali: null };

  function getJson(urls, cb) {
    (function next(i) {
      if (i >= urls.length) { cb(null); return; }
      fetch(urls[i], { cache: 'force-cache' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (d) { cb(d); })
        .catch(function () { next(i + 1); });
    })(0);
  }
  function copyCmd(text, btn) {
    function ok() {
      if (!btn) return;
      var old = btn.getAttribute('data-l') || btn.textContent;
      btn.setAttribute('data-l', old);
      btn.textContent = 'تم النسخ';
      btn.classList.add('done');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('done'); }, 1400);
    }
    function fb() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fb);
    else fb();
  }
  function normAr(x) {
    return String(x || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[\s\-_.,:;!?()\[\]{}'"\/\\|+*&^%$#@~`=<>]+/g, '');
  }
  function hit(hay, q) {
    var h = String(hay || '').toLowerCase(), s2 = String(q || '').toLowerCase().trim();
    if (!s2) return true;
    if (h.indexOf(s2) !== -1) return true;
    var nh = normAr(h), nq = normAr(s2);
    if (nq && nh.indexOf(nq) !== -1) return true;
    return s2.split(/\s+/).filter(Boolean).map(normAr).filter(Boolean).every(function (t) { return nh.indexOf(t) !== -1; });
  }
  function fmtD(d) {
    var p = String(d || '').split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : String(d || '');
  }
  function bookCard(b) {
    var a = el('a', { class: 'bs-book', href: b.u, target: '_blank', rel: 'noopener noreferrer' }, [
      el('span', { class: 'bm', text: String(b.x || 'pdf').toUpperCase().slice(0, 4) }),
      el('h3', { text: b.t })
    ]);
    var meta = el('div', { class: 'bm2' });
    if (b.s) meta.appendChild(el('span', { text: b.s }));
    a.appendChild(meta);
    return a;
  }

  function renderBooks(host) {
    host.innerHTML = '';
    var q = '', cat = 'all';
    var page = el('div', { class: 'bs-page', 'data-bs': 'books' });
    var sub = el('p', { class: 'bs-sub', text: 'كتب تقنية بالعربية، كل كتاب برابط مباشر على تليجرام.' });
    page.appendChild(el('h1', { text: 'كتب' }));
    page.appendChild(sub);
    var input = el('input', { id: 'bs-book-q', type: 'search', placeholder: 'ابحث عن كتاب…', 'aria-label': 'ابحث في الكتب', autocomplete: 'off' });
    var form = el('form', { class: 'bs-searchbar', role: 'search' }, [input, el('button', { type: 'submit', 'aria-label': 'بحث' }, [lineIcon('search', 18)])]);
    page.appendChild(form);
    var chips = el('div', { class: 'bs-chips' });
    var grid = el('div', { class: 'bs-books' });
    var empty = el('div', { class: 'bs-empty hidden', text: 'مفيش كتاب مطابق. جرّب كلمة تانية أو قسم مختلف.' });
    var more = el('details', { class: 'bs-more' });
    page.appendChild(chips); page.appendChild(grid); page.appendChild(empty); page.appendChild(more);
    host.appendChild(page);

    function paintChips() {
      chips.innerHTML = '';
      var all = el('button', { class: 'bs-chip' + (cat === 'all' ? ' is-active' : ''), type: 'button', text: 'الكل' });
      all.addEventListener('click', function () { cat = 'all'; paintChips(); paint(); });
      chips.appendChild(all);
      (BOOKS.categories || []).forEach(function (c) {
        var b = el('button', { class: 'bs-chip' + (cat === c.id ? ' is-active' : ''), type: 'button', text: c.name });
        b.addEventListener('click', function () { cat = c.id; paintChips(); paint(); });
        chips.appendChild(b);
      });
    }
    function paint() {
      var list = (BOOKS.books || []).filter(function (b) {
        if (cat !== 'all' && b.c !== cat) return false;
        return hit(b.t + ' ' + (b.x || ''), q);
      });
      grid.innerHTML = '';
      list.forEach(function (b) { grid.appendChild(bookCard(b)); });
      empty.classList.toggle('hidden', list.length > 0);
      sub.textContent = 'كل كتاب برابط مباشر على تليجرام.';
      more.innerHTML = '';
      if (BOOKS.support && BOOKS.support.length) {
        more.appendChild(el('summary', { text: 'ملفات مساندة — قوائم كلمات وأدوات، ليست كتبًا' }));
        var g2 = el('div', { class: 'bs-books' });
        BOOKS.support.forEach(function (b) { g2.appendChild(bookCard(b)); });
        more.appendChild(g2);
      }
    }
    input.addEventListener('input', function () { q = input.value; paint(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); q = input.value; paint(); input.blur(); });

    if (BOOKS) { paintChips(); paint(); return; }
    grid.appendChild(el('div', { class: 'bs-empty', text: 'بيتم تحميل الكتب…' }));
    getJson(BOOKS_URLS, function (d) {
      BOOKS = d || { books: [], categories: [], support: [] };
      paintChips(); paint();
    });
  }

  var HARD = ['credential_attack', 'phishing', 'card_fraud', 'bombing', 'malware_rat', 'dos'];
  var SOFT = ['account_osint', 'network_attack'];
  var WARN_HARD = 'تحذير شديد: أداة هجومية، غير مناسبة للمبتدئين. استخدامها على أجهزة أو حسابات لا تملكها أو بدون إذن صريح ممنوع ويعرّضك للمساءلة القانونية. المطوّر وصاحب الموقع غير مسؤولين عن أي ضرر أو سوء استخدام ينتج عن هذه الأداة. استخدامك لها على مسؤوليتك وحدك.';
  var WARN_SOFT = 'تنبيه: أداة متقدمة لجمع المعلومات أو فحص الشبكات. استخدمها على أهدافك أو بإذن واضح فقط، وصاحب الموقع غير مسؤول عن سوء الاستخدام.';
  var WARN_ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5"/><circle cx="12" cy="16.5" r=".9" fill="currentColor" stroke="none"/><path d="M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>';

  function warnNode(text, cls) {
    var n = el('div', { class: 'bs-warn ' + cls, role: 'note' });
    n.innerHTML = WARN_ICO;
    n.appendChild(el('span', { text: text }));
    return n;
  }
  function cleanText(t) {
    if (!t) return '';
    var s = String(t);
    s = s.replace(/الأوامر\s*المستخدمة\s*في\s*الشرح\s*[:：]?\s*(?:المطور)?\s*\S*/g, ' ');
    s = s.replace(/حقوق\s*[^\n]*/g, ' ');
    s = s.replace(/الشرح\s*مقدم[هة]?\s*من\s*\S+/g, ' ');
    s = s.replace(/مقدم[هة]?\s*من\s*ال\S+/g, ' ');
    s = s.replace(/المطور\s*[:：]?\s*\S*/g, ' ');
    s = s.replace(/المؤلف\s*[:：]?\s*\S*/g, ' ');
    s = s.replace(/المصدر\s*[:：]\s*\S*/g, ' ');
    s = s.replace(/[#@][A-Za-z0-9_]+/g, ' ');
    try {
      s = s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2500}-\u{27BF}\u{2900}-\u{297F}\u{2B00}-\u{2BFF}\u{FFFD}\u{25A0}-\u{25FF}]/gu, ' ');
    } catch (e) {
      s = s.replace(/[\u2190-\u21FF\u2300-\u23FF\u25A0-\u25FF\uFFFD]/g, ' ');
    }
    s = s.replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, '');
    s = s.replace(/\s*[:：]\s*(?=$)/g, '');
    s = s.replace(/^[\s:：\-–—•·]+/, '');
    s = s.replace(/[\s:：\-–—•·]+$/, '');
    s = s.replace(/\s{2,}/g, ' ');
    return s.trim();
  }

  function toolRow(t, sec, idx) {
    var f = t.f || [];
    var hard = f.some(function (x) { return HARD.indexOf(x) !== -1; });
    var a = el('a', { class: 'bs-tool-row', href: '#/tool/' + sec + '/' + idx });
    var tn = el('span', { class: 'tn' }, [el('b', { text: t.n || 'أداة' })]);
    a.appendChild(tn);
    if (hard) a.appendChild(el('span', { class: 'tdanger', text: 'خطر' }));
    a.insertAdjacentHTML('beforeend', '<svg class="chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>');
    return a;
  }

  function cmdsBlock(t, into) {
    if (!t.c || !t.c.length) return;
    into.appendChild(el('div', { class: 'bs-cmds-head', text: 'الأوامر' }));
    t.c.forEach(function (cmd) {
      var row = el('div', { class: 'bs-cmd' });
      row.appendChild(el('code', { text: cmd }));
      var btn = el('button', { class: 'cp', type: 'button', text: 'نسخ', 'aria-label': 'نسخ الأمر' });
      btn.addEventListener('click', function () { copyCmd(cmd, btn); });
      row.appendChild(btn);
      into.appendChild(row);
    });
  }

  function toolLinks(t, into) {
    var foot = el('div', { class: 'bs-tfoot' });
    if (t.u) foot.appendChild(el('a', { href: t.u, target: '_blank', rel: 'noopener noreferrer', text: 'فتح المنشور على تليجرام' }));
    if (t.r) foot.appendChild(el('a', { href: 'https://github.com/' + t.r, target: '_blank', rel: 'noopener noreferrer', text: 'المستودع على GitHub' }));
    into.appendChild(foot);
  }

  var BSDESC = {"kali:0": "أداة هجوم DDoS ترسل طلبات متعددة على هدف لإسقاطه. تُستخدم لاختبار تحمّل خادمك.", "kali:1": "مجموعة أدوات لاختبار شبكات الواي فاي من Kali (مسح، التقاط handshake، محاولة كسر). تُستخدم على شبكتك فقط.", "kali:10": "أداة OSINT تجمع معلومات عن رقم هاتف (المشغّل، الدولة، الحسابات المرتبطة). تُستخدم للتحقق من رقم.", "kali:11": "أوامر إصلاح حزم Kali Linux (apt-get -f install) عند تعطّل التثبيت أو الاعتماديات. تُستخدم لاستعادة النظام بعد خطأ تثبيت.", "kali:12": "محلل حزم شبكة (packet analyzer) يعرض كل ما يمر على الشبكة ويحلله. يُستخدم لتشخيص الشبكة وفهم البروتوكولات.", "kali:13": "أداة OSINT لتحليل أرقام الهواتف وجمع معلوماتها من مصادر عامة. تُستخدم للتحقق من رقم.", "kali:14": "أداة تدمج payload ميتاسبلويت داخل صورة أو ملف ليُفتح على الجهاز الهدف. تُستخدم في تدريب تحليل البرمجيات الخبيثة.", "kali:15": "أداة تجعل أجهزة البلوتوث القريبة تتصل إجباريًا بجهاز يدعم البلوتوث ما يعطّل الاتصال. تُستخدم لاختبار مناعة أجهزتك.", "kali:16": "أداة تحدد موقع شخص على الخريطة عبر رابط يطلب إذن الموقع الجغرافي. تُستخدم لتتبع جهاز تملكه أو بموافقة صاحبه.", "kali:2": "سكربت يثبّت Kali Linux داخل تريمكس بدون صلاحيات جذر عبر بيئة معزولة. يُستخدم لتشغيل أدوات كالي على الهاتف بدون صلاحيات جذر.", "kali:3": "أداة ترسل كميات كبيرة من الرسائل إلى بريد هدف. تُستخدم لاختبار مقاومة صندوق بريدك للبريد المزعج.", "kali:4": "سكربت يثبّت توزيعات لينكس (Ubuntu، Debian، Kali وغيرها) على أندرويد داخل بيئة معزولة، ويُستخدم لتشغيل لينكس كامل على الهاتف.", "kali:5": "فاحص ثغرات مواقع ويب يكشف الملفات الخطرة والإعدادات الضعيفة والإصدارات القديمة. يُستخدم في اختبار أمان موقعك.", "kali:6": "أداة مسح شبكات وبورتات وخدمات، من أشهر أدوات جمع المعلومات. تُستخدم لاستكشاف شبكتك ومعرفة ما يعمل عليها.", "kali:7": "حزمة أدوات لكسر تشفير شبكات الواي فاي (WPA/WPA2) عبر التقاط حزمة المصافحة ثم محاولة كسرها. تُستخدم على شبكتك فقط.", "kali:8": "أداة تزيل قفل الشاشة (PIN/pattern) من أجهزة أندرويد عبر ADB، وتُستخدم على جهاز تملكه.", "kali:9": "أداة تستغل ADB على أجهزة أندرويد المتصلة بالشبكة للتحكم بها (الكاميرا، الملفات، الشاشة). تُستخدم بموافقة صاحب الجهاز.", "termux:0": "أداة brute force تخمّن كلمة مرور حسابات فيسبوك من قائمة كلمات مرور. تُستخدم لاختبار قوة كلمة سر حساب تملكه، وتحتاج اسم المستخدم وتلك القائمة.", "termux:1": "مجموعة أوامر مساعدة في تريمكس تعرض المسار الحالي (pwd) وأوامر التنقل بين المجلدات. مفيدة لما تتوه أثناء تثبيت أداة.", "termux:10": "أداة هجوم حجب خدمة (DDoS) تضرب موقعًا بحجم طلبات كبير لتعطيله. تُستخدم لاختبار تحمّل خادمك أمام هجمات حجب الخدمة.", "termux:100": "سكربت يعدّل واجهة تريمكس (الشعار والاسم أعلى الطرفية) لتخصيص شكل التطبيق.", "termux:101": "واجهة تشغيل لنموذج لغوي بدون فلاتر (WormGPT) داخل Termux لتوليد نصوص. تُستخدم في التوعية الأمنية ضد هجمات التصيّد.", "termux:102": "سكربت يفتح خادم DoS بسيط يرسل طلبات متكررة على هدف. يُستخدم لاختبار تحمّل خادمك.", "termux:103": "أداة فحص بريد إلكتروني تتحقق من صلاحية العناوين وأنواع الحسابات. تُستخدم للتحقق من بريدك.", "termux:104": "أداة brute force لتخمين كلمة مرور حسابات Gmail من قائمة كلمات مرور. تُستخدم لاختبار أمان حسابك.", "termux:105": "أداة تلتقط صورًا من كاميرا جهاز عبر رابط phishing أو جلسة مخترقة. تُستخدم في التوعية الأمنية.", "termux:106": "سكربت DDoS يرسل طلبات متكررة إلى موقع أو عنوان IP لاختبار تحمّل خادمك. يُستخدم لاختبار تحمّل خادمك.", "termux:107": "أداة brute force لتخمين كلمات مرور فيسبوك بقوائم كلمات مرور. تُستخدم لاختبار أمان حسابك.", "termux:108": "أداة brute force لحسابات فيسبوك تدعم قوائم كلمات مرور وبروكسي. تُستخدم لاختبار أمان حسابك.", "termux:109": "أداة فحص واستغلال ثغرات مواقع الويب الشائعة مثل لوحات الإدارة وSQL injection في موقع تملكه. تُستخدم في اختبار اختراق موقع تملكه.", "termux:11": "أداة brute force لتخمين كلمات مرور فيسبوك تعتمد قوائم كلمات مرور وبروكسي. تُستخدم في اختبار أمان الحسابات.", "termux:110": "أداة تحاول تسجيل الدخول إلى إنستغرام بكلمات مرور متعددة بأسلوب brute force على حسابك. تُستخدم لاختبار أمان حسابك.", "termux:111": "سكربت يثبّت Metasploit Framework داخل تريمكس. يُستخدم لتشغيل msfconsole وأدوات الاستغلال على الهاتف.", "termux:112": "أداة تنشئ نفقًا (tunnel) من الإنترنت إلى جهازك لتوجيه الاتصالات. ضرورية في اختبار الاختراق لفتح reverse shell من خارج الشبكة.", "termux:113": "أداة تجمع معلومات عن نطاق أو موقع (DNS، النطاقات الفرعية، التقنيات المستخدمة). تُستخدم في مرحلة جمع المعلومات.", "termux:114": "سكربت ينشئ خادم ويب محلي عبر PHP داخل Termux ويعرضه على الشبكة. يُستخدم لاستضافة صفحة أو استقبال طلبات.", "termux:115": "مجموعة أدوات لاختبار شبكات الواي فاي من Termux (مسح، التقاط handshake، محاولة كسر). تُستخدم على شبكتك.", "termux:116": "أداة تحاكي عملية كسر شبكة واي فاي (WPA/WPS) لأغراض تدريبية. تُستخدم على شبكتك فقط.", "termux:117": "أداة ترسل رسائل ومكالمات مكثفة إلى رقم هاتف. تُستخدم لاختبار مقاومة رقمك.", "termux:118": "طريقة تثبيت Metasploit داخل Termux عبر سكربت gushmazuko لإنشاء payloads واختبار اختراق الهواتف.", "termux:119": "خطوات تثبيت proot وأدوات وهمية لمنح صلاحيات جذر داخل تريمكس. تُستخدم لتشغيل أوامر تحتاج صلاحيات أعلى.", "termux:12": "سكربت يرسل إعجابات (likes) تلقائيًا لحساب إنستغرام عبر بيانات الدخول. يُستخدم لزيادة التفاعل ويحتاج حسابك ويوزر الحساب الهدف.", "termux:120": "مجموعة أدوات ALHacking التي تجمع أدوات فحص وتصيّد وbrute force في قائمة واحدة. تُستخدم في اختبار الاختراق.", "termux:121": "أداة تبني payload وتحقنه في تطبيق أندرويد للتحكم في الجهاز عن بعد (RAT) بموافقة صاحب الجهاز. تُستخدم بموافقة صاحب الجهاز وفي تدريب تحليل البرمجيات الخبيثة.", "termux:122": "مجموعة أدوات اختراق حديثة (Brutal) تجمع استغلالات وتصيّدًا وأدوات شبكة. تُستخدم في اختبار الاختراق الأخلاقي.", "termux:123": "أداة تبحث عن كاميرات مراقبة مكشوفة وتجرب بيانات الدخول الافتراضية. تُستخدم لفحص كاميراتك إن كانت مكشوفة.", "termux:124": "أداة phishing تلتقط صورة من كاميرا الضحية عبر صفحة مزيفة ونفق عام، وتُستخدم في التوعية الأمنية.", "termux:125": "أداة OSINT تجمع معلومات عن حسابات تيك توك (الاسم، المتابعون، البيانات العامة). تُستخدم للتحليل والتحقيق.", "termux:126": "أداة brute force لتخمين كلمات مرور فيسبوك من قائمة كلمات مرور. تُستخدم لاختبار أمان حسابك.", "termux:127": "أداة brute force على حسابات Gmail بقوائم كلمات مرور. تُستخدم لاختبار أمان حسابك.", "termux:128": "منصة اختبار تصيّد (phishing simulation) مفتوحة المصدر تنشئ حملات وتقيس نسبة التفاعل. تُستخدم في التوعية الأمنية داخل المؤسسات.", "termux:129": "إطار عمل لبناء payloads وحقنها في ملفات (صورة أو APK) لفتح جلسة تحكم. يُستخدم في تدريب تحليل البرمجيات الخبيثة.", "termux:13": "أداة تخمين عشوائي لكلمات مرور فيسبوك عبر بروكسي وقوائم كلمات مرور. تُستخدم لاختبار قوة كلمة السر.", "termux:130": "سكربت Python2 يجمع معلومات عن عنوان IP (الدولة، المزوّد، الموقع التقريبي) عبر API عام. يُستخدم في التحقيق الأولي.", "termux:131": "أداة RAT لإدارة أجهزة أندرويد عن بعد (الكاميرا، الملفات، الرسائل) عبر لوحة ويب. تُستخدم بموافقة صاحب الجهاز وفي التدريب.", "termux:132": "أداة تشفير وفك تشفير بطرق متعددة (ciphers) لأغراض تعليمية. تُستخدم لفهم التشفير وفك الرسائل.", "termux:133": "فاحص ثغرات مواقع ويب يكشف الملفات والإعدادات الخطرة والإصدارات القديمة. يُستخدم في اختبار أمان موقعك.", "termux:134": "أداة OSINT تبحث عن اسم مستخدم عبر مئات المواقع للعثور على الحسابات المرتبطة. تُستخدم للتحقق من اسم معيّن.", "termux:135": "سكربت يغيّر شكل Termux وواجهته (ثيم وشعار وألوان). يُستخدم لتخصيص الطرفية.", "termux:136": "أداة تزيد عدد المشاهدات (views) على منشورات قنوات تيليجرام. تُستخدم للتجربة، وقد تخالف شروط تيليجرام.", "termux:137": "أداة تشفير وتغليف ملفات خبيثة (payload) لتجاوز أنظمة الحماية. تُستخدم في تدريب تحليل البرمجيات الخبيثة داخل بيئة معزولة.", "termux:138": "إطار OSINT بلغة بايثون يجمع ويحلل بيانات حسابات تيك توك. يُستخدم في التحقيق والتحليل.", "termux:139": "سكربت تثبيت يجمع مئات أدوات اختبار الاختراق في قائمة واحدة داخل تريمكس. يُستخدم لتجهيز بيئة عمل سريعة.", "termux:14": "تثبيت أدوات ADB داخل Termux للتحكم في أجهزة أندرويد المتصلة عبر USB أو الشبكة. تُستخدم لتصحيح التطبيقات وتنفيذ أوامر shell على الجهاز.", "termux:140": "أداة تبني ملفات فيروسية جاهزة لأنظمة مختلفة. تُستخدم في تدريب تحليل البرمجيات الخبيثة فقط.", "termux:141": "أداة بايثون تفحص ثغرات XSS في موقع عبر الزحف إلى صفحاته واختبار الحقول. تُستخدم في اختبار أمان موقعك.", "termux:142": "طريقة عبر Metasploit (exploit safari_libtiff) لتوليد رابط يُرسل لجهاز iOS لفتح جلسة تحكم. تُستخدم في اختبار الاختراق على أجهزة تملكها.", "termux:143": "أداة تشفير وتغليف حمولات (payloads) أندرويد ودمجها في ملف تثبيت، وتُستخدم في تدريب تحليل البرمجيات الخبيثة.", "termux:144": "أداة تستخرج معلومات حساب فيسبوك العام (المعرّف، الصور، الروابط). تُستخدم في جمع المعلومات المفتوحة من مصادر عامة.", "termux:145": "إطار يجمع أوامر استغلال قصيرة (one-liners) لأنظمة ويندوز ولينكس وماك، يُستخدم في اختبار الاختراق.", "termux:146": "أداة OSINT تفاعلية لتحليل حسابات إنستغرام (المتابعون، التعليقات، المواقع). تُستخدم للتحقيق بموافقة صاحب الحساب.", "termux:147": "تطبيق ويب تدريبي مليء بالثغرات (OWASP Juice Shop) للتدرّب على اختبار الاختراق بأمان. يُستخدم كبيئة تعلم محلية.", "termux:148": "سكربت ينشئ قوائم كلمات مرور (wordlist) مخصّصة بناءً على بيانات الهدف. يُستخدم في اختبار الاختراق.", "termux:149": "أداة OSINT لتحليل أرقام الهواتف (الدولة، المشغّل، الحسابات المرتبطة). تُستخدم للتحقق من رقم.", "termux:15": "سكربت يجمع تثبيت مئات الأدوات الأمنية في أمر واحد داخل تريمكس. يُستخدم لتجهيز بيئة اختبار اختراق كاملة بسرعة.", "termux:150": "أداة تصيّد وتخمين لصيد حسابات فيسبوك. تُستخدم لاختبار أمان حساباتك.", "termux:151": "أداة phishing متقدمة تنشئ صفحات تصيّد يصعب كشفها عبر نفق. تُستخدم في التوعية الأمنية.", "termux:152": "أداة brute force لحسابات التواصل الاجتماعي بقوائم كلمات مرور. تُستخدم لاختبار أمان حساباتك.", "termux:153": "أداة تفحص قنوات ومجموعات تيليجرام وتجمع بياناتها العامة (الأعضاء، الرسائل). تُستخدم للتحليل.", "termux:154": "حزمة npm اسمها infoooze تجمع معلومات عن مستخدمي إنستغرام والنطاقات عبر خدمة معلومات النطاقات whois. تُثبّت بـnpm وتُشغّل من الطرفية.", "termux:155": "شرح لاستخدام Shodan API من Termux للبحث عن كاميرات مراقبة مكشوفة على الإنترنت. يُستخدم لفحص كاميراتك إن كانت ظاهرة.", "termux:156": "سكربت Nethunter-In-Termux يثبّت Kali NetHunter كامل داخل تريمكس بدون صلاحيات جذر. يُستخدم لتشغيل أدوات Kali على الهاتف.", "termux:157": "أداة تتبع تسريبات البريد الإلكتروني (email OSINT) عبر مصادر متعددة. تُستخدم للتحقق من تسريب بريدك.", "termux:158": "أداة استخبارات مصادر مفتوحة تجمع بيانات عن التسريبات والحسابات المرتبطة بجهاز أو بريد. تُستخدم في التحقيق.", "termux:159": "أداة OSINT متقدمة تفحص اسم مستخدم عبر آلاف المواقع وتبني تقريرًا. تُستخدم للتحقق من البصمة الرقمية.", "termux:16": "سكربت يولّد أرقام بطاقات بصيغة فيزا مع بيانات وهمية تحقق شرط Luhn الحسابي. تُستخدم في اختبار أنظمة الدفع والنماذج، ولا تعطي بطاقات حقيقية.", "termux:160": "أداة سطر أوامر تستخرج معلومات من حسابات إنستغرام (البريد، رقم جزئي، المعرّف، تغييرات الاسم). تُستخدم للتحقيق.", "termux:161": "شرح لاستغلال SQL injection يدويًا في المواقع المصابة خطوة بخطوة. يُستخدم في اختبار أمان موقع تملكه.", "termux:162": "أداة تجعل أجهزة البلوتوث القريبة تتصل إجباريًا بجهاز يدعم البلوتوث ما يعطّل الاتصال. تُستخدم لاختبار مناعة أجهزتك.", "termux:163": "مشروع للبحث الآلي عن الثغرات في المواقع والخوادم والشبكات باستخدام وكلاء ذكاء اصطناعي. يُستخدم في اختبار الاختراق المؤتمت.", "termux:17": "أداة تخمين رموز استرداد فيسبوك (recovery codes) بمحاولات متكررة. تُستخدم لاختبار قوة إعدادات الاسترداد على حسابك.", "termux:18": "أداة متعددة الوظائف تجمع جمع معلومات إنستغرام، محاولات فتح شاشة قفل أندرويد، صفحات تصيّد، وهجمات لاسلكية في واجهة واحدة. تُستخدم كمنصة تدريب على اختبار الاختراق.", "termux:19": "سكربت يولّد بيانات بطاقات ائتمان وهمية (رقم وتاريخ وCVV) بصيغة صحيحة حسابيًا. تُستخدم في اختبار النماذج والتحقق فقط.", "termux:2": "سكربت يبني payload ويرسله للهدف عبر ngrok مع فتح جلسة tmux للاستماع على الاتصال العكسي. يُستخدم في اختبار الاختراق لتجربة الاتصال العكسي (reverse shell) على أجهزة تملكها.", "termux:20": "أداة حجب خدمة (DDoS) ترسل طلبات متكررة إلى موقع أو IP لإسقاطه. تُستخدم لاختبار تحمّل خادم تملكه.", "termux:21": "أداة تنزيل ملفات موقع كامل عبر wget لسحب الصفحات والأصول المتاحة. تُستخدم لأخذ نسخة احتياطية من موقعك أو فحص مكوّناته.", "termux:22": "أداة OSINT تجمع معلومات حساب فيسبوك العام (الأصدقاء، الصور، المنشورات) عبر بيانات دخول. تُستخدم لتحليل حساب تملكه أو حساب عام.", "termux:23": "طريقة للحصول على صلاحيات جذر (root) داخل Termux عبر proot وأدوات بديلة. تُستخدم لتشغيل أوامر تحتاج صلاحيات أعلى على الهاتف.", "termux:24": "سكربت يرسل بلاغات (reports) متعددة على حسابات تيك توك. يُستخدم للإبلاغ عن محتوى مخالف، والإفراط فيه يعرّض حسابك للحظر.", "termux:25": "أداة إرسال بلاغات جماعية لحساب أو فيديو على تيك توك. تُستخدم للإبلاغ عن محتوى مخالف.", "termux:26": "نسخة RouterSploit داخل Termux لاختبار أجهزة التوجيه (routers) والبحث عن ثغرات معروفة واستغلالها. تُستخدم في اختبار أمان الشبكة التي تملكها.", "termux:27": "سكربت يثبّت توزيعة Fedora داخل Termux عبر proot مع إمكانية صلاحيات أعلى. يُستخدم لتشغيل أدوات لينكس على الهاتف بدون صلاحيات جذر.", "termux:28": "حزمة تعطي أمر sudo داخل Termux لتشغيل الأوامر بصلاحيات أعلى. تُستخدم لتثبيت حزم تحتاج صلاحيات جذر داخل بيئة معزولة.", "termux:29": "سكربت يجهّز بيئة root وهمية داخل Termux بدون فك قفل البوتلودر. يُستخدم لتشغيل أدوات تطلب صلاحيات جذر.", "termux:3": "مولّد فيروسات ينشئ ملفات خبيثة لأنظمة مختلفة (Android، Windows وغيرها) من قوالب جاهزة. يُستخدم في تدريب تحليل البرمجيات الخبيثة داخل بيئة معزولة.", "termux:30": "سكربت ينشئ أمرًا يقوم بفورمات للتخزين من داخل تريمكس. يُستخدم لمسح جهاز تجريبي، وخطير على جهازك الأساسي.", "termux:31": "مولّد أرقام بطاقات وهمية بصيغة صحيحة حسابيًا (Luhn) للاستخدام في اختبار أنظمة الدفع والنماذج.", "termux:32": "أداة حجب خدمة ترسل حملًا كبيرًا من الطلبات على هدف لإسقاط الخدمة. تُستخدم لاختبار تحمّل خادمك.", "termux:33": "سكربت يصطاد يوزرات (usernames) تيليجرام المتاحة عبر توكن بوت ويعرض الأسماء القصيرة القابلة للحجز. يُستخدم لاختيار يوزر لحسابك.", "termux:34": "سكربت فحص يبحث عن ثغرات شائعة (SQL injection، XSS) في موقع ويب. يُستخدم في اختبار أمان المواقع التي تملكها.", "termux:35": "مجموعة أدوات لاختبار شبكات الواي فاي من Termux: مسح الشبكات ومحاولة كسر تشفير WPS، WPA على شبكتك فقط.", "termux:36": "أداة phishing تنشئ صفحة دخول مزيفة (فيسبوك أو غيرها) لجمع البيانات عبر رابط. تُستخدم في التوعية الأمنية واختبار التصيّد.", "termux:37": "سكربت يحاكي مكالمة واردة وهمية على الهاتف للتمويه أو للتجربة، ولا يجري مكالمة حقيقية.", "termux:38": "سكربت يمنح بيئة جذر وهمية على أندرويد داخل تريمكس. يُستخدم لتشغيل تطبيقات وأوامر تطلب صلاحيات جذر.", "termux:39": "أداة تعمل spider على موقع لسحب كل الكلمات والأسماء والإيميلات الظاهرة ثم توليد قائمة كلمات مرور (wordlist) منها. تُستخدم لبناء قوائم مخصّصة في اختبار الاختراق.", "termux:4": "أداة brute force لتخمين كلمات مرور حسابات فيسبوك من قائمة كلمات مرور. تحتاج اسم المستخدم وقائمة passwords، وتُستخدم لاختبار أمان حساب تملكه.", "termux:40": "سكربت يفعّل حماية إضافية على حساب فيسبوك (Facebook Guard) لتقوية أمان الحساب.", "termux:41": "أداة تبحث عن كاميرات IP مكشوفة على الإنترنت عبر Shodan وتجرب بيانات الدخول الافتراضية. تُستخدم لفحص كاميراتك إن كانت مكشوفة.", "termux:42": "أداة تجمع قوائم بروكسي (proxy) شغّالة وتتحقق من صلاحيتها. تُستخدم لتوزيع الطلبات في أدوات الفحص.", "termux:43": "سكربت يجمع تثبيت الحزم والأدوات الأساسية في Termux بأمر واحد. يُستخدم لتجهيز بيئة العمل بسرعة.", "termux:44": "أداة مفتوحة المصدر لاختبار واستغلال ثغرات SQL injection في مواقع الويب، وتدعم قواعد بيانات كثيرة. تُستخدم في اختبار أمان موقع تملكه.", "termux:45": "سكربت يبني payload لأجهزة أندرويد عبر msfvenom داخل تريمكس. يُستخدم في اختبار الاختراق وتدريب تحليل البرمجيات الخبيثة.", "termux:46": "أداة تتبع موقع شخص عبر رابط يُرسل له يطلب إذن الموقع. تُستخدم لتتبع جهاز تملكه أو بموافقة صاحبه.", "termux:47": "أداة phishing تنشئ صفحات دخول مزيّفة لعشرات الخدمات (فيسبوك، إنستغرام، جوجل) عبر استضافة مجانية. تُستخدم في التوعية الأمنية واختبار التصيّد.", "termux:48": "شرح لتثبيت وتشغيل Nmap داخل Termux لمسح الشبكات والبورتات المفتوحة والخدمات. تُستخدم لاستكشاف شبكتك قبل اختبارها.", "termux:49": "أداة حجب خدمة (DoS) ترسل طلبات متكررة إلى هدف عبر سيرفر تحكم (C2) لأغراض الاختبار. تُستخدم لاختبار تحمّل الخوادم التي تملكها.", "termux:5": "سكربت يثبّت Kali Linux داخل Termux عبر proot مع أدوات فك وتعديل تطبيقات أندرويد (apktool) للعمل على الهاتف. يُستخدم لتشغيل أدوات كالي على الهاتف بدون صلاحيات جذر.", "termux:50": "سكربت ينشئ حسابات فيسبوك جديدة تلقائيًا. يُستخدم للتجربة، والإفراط فيه يخالف شروط فيسبوك ويعرّض الحسابات للحظر.", "termux:51": "أداة OSINT تجمع معلومات عن شخص أو حساب من مصادر عامة (بريد، رقم، يوزر). تُستخدم في التحقيق وجمع المعلومات.", "termux:52": "سكربت قديم لتخمين كلمات مرور حسابات فيسبوك بقوائم كلمات مرور. يُستخدم لاختبار أمان حساب تملكه.", "termux:53": "أداة جمع معلومات (information gathering) وفحص نقاط ضعف موقع مبنية بلغة PHP، تُستخدم في المرحلة الأولى من اختبار الاختراق.", "termux:54": "أداة تسحب أرقام واتساب من المجموعات وجهات الاتصال عبر واتساب ويب، وتُستخدم لبناء قائمة أرقام للتحليل.", "termux:55": "أداة OSINT تجمع معلومات عن شخص من اسم مستخدم أو رقم أو بريد على منصات متعددة. تُستخدم في التحقيق.", "termux:56": "مجموعة أدوات brute force لحسابات التواصل الاجتماعي (فيسبوك، إنستغرام، تويتر) بقوائم كلمات مرور. تُستخدم لاختبار أمان حساباتك.", "termux:57": "سكربت يبحث عن رقم هاتف مرتبط بحساب تيليجرام عبر واجهات البوت. يُستخدم للتحقق من حساب تملكه.", "termux:58": "سكربت يجمع أدوات اختبار الواي فاي في قائمة واحدة داخل تريمكس. يُستخدم لتجهيز بيئة فحص الشبكة اللاسلكية.", "termux:59": "أداة OSINT لجمع معلومات عن أرقام الهواتف (المشغّل، المنطقة، الحسابات المرتبطة). تُستخدم للتحقق من رقم تعرفه.", "termux:6": "طريقة تثبيت Metasploit Framework داخل Termux بعد إيقاف المستودع الرسمي، عبر سكربت تثبيت بديل. تُستخدم لتشغيل msfconsole على الهاتف في اختبار الاختراق.", "termux:60": "أداة brute force تستهدف حسابات مواقع التواصل الاجتماعي بقوائم كلمات مرور. تُستخدم لاختبار أمان حساباتك.", "termux:61": "واجهة تشغيل لنموذج لغوي مفتوح بدون فلاتر أمان داخل Termux، تُستخدم في توليد نصوص وهجمات تصيّد لأغراض التوعية الأمنية.", "termux:62": "أداة تخمين أكواد بطاقات جوجل بلاي (gift cards) بمحاولات متكررة. تُستخدم لاختبار قوة أنظمة الأكواد.", "termux:63": "قائمة أدوات جمع المعلومات (Information Gathering) مع أمثلة أوامر مثل host، whois، وتُستخدم لبدء استكشاف نطاق أو شبكة.", "termux:64": "سكربت هجوم على مواقع اختصار الروابط بخمس أدوات جاهزة. يُستخدم لاختبار تحمّل خدمة اختصار تملكها.", "termux:65": "أداة تلغم صورة (image payload) داخل Termux بحيث تحمل كودًا خبيثًا. تُستخدم في تدريب تحليل البرمجيات الخبيثة.", "termux:66": "أداة تزيل قفل الشاشة (PIN/pattern) من أجهزة أندرويد عبر ADB من جهاز كمبيوتر. تُستخدم على جهاز أندرويد تملكه أو بموافقة صاحبه.", "termux:67": "سكربت تثبيت لأداة DarkFly التي تجمع عشرات أدوات اختبار الاختراق في قائمة واحدة. يُستخدم لتجهيز بيئة عمل سريعة.", "termux:68": "أداة ترسل كميات كبيرة من الرسائل إلى بريد هدف لإغراقه. تُستخدم لاختبار مقاومة صندوق بريدك للبريد المزعج.", "termux:69": "سكربت إرسال رسائل بريد مزعجة (spam) بشكل متكرر إلى عنوان هدف. يُستخدم للاختبار على بريدك.", "termux:7": "أداة phishing تنشئ صفحة تطلب صلاحية الكاميرا ثم تلتقط صورة من متصفح الضحية عبر رابط. تُستخدم في التوعية الأمنية واختبار تفاعل الموظفين مع التصيّد.", "termux:70": "أداة brute force لحسابات فيسبوك تعتمد قائمة كلمات مرور وبروكسي. تُستخدم لاختبار أمان حساب تملكه.", "termux:71": "سكربت صغير لاختبار brute force على حسابات فيسبوك بقائمة كلمات مرور. يُستخدم لاختبار أمان حساب تملكه.", "termux:72": "أداة تبني ملفًا خبيثًا يحاكي USB Rubber Ducky عبر Termux لهجوم فيزيائي. تُستخدم في تدريب التوعية الأمنية.", "termux:73": "أداة تزيد متابعين وإعجابات إنستغرام تلقائيًا عبر حسابك. تُستخدم لزيادة التفاعل، وقد يعرّض حسابك للقيود.", "termux:74": "أداة brute force لتخمين كلمة مرور حسابات إنستغرام من قائمة كلمات مرور. تُستخدم لاختبار أمان حساب تملكه.", "termux:75": "أداة تجمع معلومات عن يوزر أو رقم هاتف (حسابات مرتبطة، بريد، مصدر). تُستخدم في OSINT والتحقق.", "termux:76": "برمجية خبيثة تحرق فلاش الهاتف وتغيّر الخلفية وتشغّل الهزاز وتجري اتصالات. تُستخدم لتحليل البرمجيات الخبيثة داخل بيئة معزولة فقط.", "termux:77": "سكربت تثبيت لمجموعة أدوات اختبار اختراق (LEDEAR) داخل تريمكس. يُستخدم لتجهيز بيئة الاختبار.", "termux:78": "سكربت خبيث يحذف ملفات الجهاز بالكامل عند تثبيته. يُستخدم كأداة تهديد أو مزحة، ولا يُشغّل إلا في بيئة تجريبية.", "termux:79": "سكربت يثبّت أساسيات Termux (python، git، curl وغيرها) بأمر واحد. يُستخدم لتجهيز البيئة قبل تثبيت الأدوات.", "termux:8": "أداة OSINT تجمع معلومات عن عنوان IP أو نطاق (الموقع، مزوّد الخدمة، البيانات المفتوحة) من مصادر عامة. تُستخدم في التحقيق الأولي وجمع المعلومات.", "termux:80": "أداة phishing تنشئ صفحات دخول مزيفة لفيسبوك وجوجل وغيرها عبر استضافة مجانية. تُستخدم في التوعية الأمنية.", "termux:81": "أداة OSINT تبحث عن اسم مستخدم واحد عبر مئات المواقع والمنصات. تُستخدم للتحقق من وجود حساب باسم معيّن.", "termux:82": "أداة إغراق برسائل SMS ومكالمات عبر أكثر من 300 خدمة. تُستخدم لاختبار مقاومة رقمك للرسائل المزعجة.", "termux:83": "مجموعة أدوات brute force وهجوم على حسابات التواصل الاجتماعي. تُستخدم لاختبار أمان حساباتك.", "termux:84": "أداة تلغم صورة تحمل كودًا يفتح جلسة اتصال عكسي. تُستخدم في تدريب تحليل البرمجيات الخبيثة.", "termux:85": "أداة إغراق رقم هاتف برسائل SMS ومكالمات متكررة. تُستخدم لاختبار مقاومة رقمك.", "termux:86": "سكربت تخمين عشوائي لكلمات مرور فيسبوك بقوائم كلمات مرور. يُستخدم لاختبار أمان حساب تملكه.", "termux:87": "أداة ترسل رسائل واتساب مكثفة لإغراق محادثة أو رقم. تُستخدم لاختبار مقاومة رقمك.", "termux:88": "أداة آلية لاختبار شبكات الواي فاي (WPS، WPA handshake) عبر أدوات aircrack لاختبار شبكة تملكها. تُستخدم على شبكة واي فاي تملكها فقط.", "termux:89": "أداة تحلل الصور بحثًا عن بيانات مخفية (steganography) وتكشف التلاعب فيها. تُستخدم في التحقيق الجنائي الرقمي.", "termux:9": "سكربت brute force لتخمين كلمة مرور فيسبوك من ملف كلمات مرور. يُستخدم لاختبار قوة كلمة السر على حساب تملكه.", "termux:90": "حزمة أوامر تجهّز Termux بالكامل (تحديث الحزم، إصلاح dpkg، تثبيت الأساسيات) في تسلسل واحد. تُستخدم عند إعداد تريمكس من جديد.", "termux:91": "أداة تنشئ صفحات مواقع مزيفة (phishing) لجمع بيانات الدخول. تُستخدم في التوعية الأمنية واختبار التصيّد.", "termux:92": "أداة هجوم هجين (DDoS/DoS) تستهدف الخوادم بحجم طلبات كبير. تُستخدم لاختبار تحمّل خادمك.", "termux:93": "أداة تقصف رقم هاتف بمكالمات ورسائل متكررة. تُستخدم لاختبار مقاومة رقمك، وإزعاج الغير مخالف للقانون.", "termux:94": "أداة تبحث عن كاميرات مراقبة مكشوفة على الإنترنت عبر Shodan وتجرب بيانات افتراضية. تُستخدم لفحص كاميراتك.", "termux:95": "استغلال (exploit) لثغرة Stagefright في إصدارات أندرويد القديمة عبر ملف وسائط معدّل. يُستخدم في تدريب تحليل الثغرات على أجهزة تجريبية.", "termux:96": "أداة تجمع معلومات عن حساب فيسبوك أو إنستغرام (الاسم، الصور، الأصدقاء). تُستخدم في OSINT والتحقيق.", "termux:97": "أداة OSINT تجمع معلومات عن اسم مستخدم أو رقم أو IP من مصادر عامة. تُستخدم في التحقيق الأولي.", "termux:98": "أداة اختبار حجب خدمة (HTTP DoS) تقيس تحمّل موقع تحت حمل طلبات متزامن. تُستخدم على موقع تملكه.", "termux:99": "أداة brute force قوية لاختبار كلمات المرور على بروتوكولات كثيرة (SSH، FTP، HTTP، RDP) في اختبار الاختراق الأخلاقي."};
  function renderToolPage(host, sec, idx) {
    host.innerHTML = '';
    var page = el('div', { class: 'bs-page', 'data-bs': 'toolpage' });
    host.appendChild(page);
    page.appendChild(el('a', { class: 'bs-back', href: '#/tools/' + sec }, [el('span', { text: 'رجوع إلى الأدوات' })]));
    function draw() {
      var data = TOOLS[sec];
      var t = data && (data.tools || [])[idx];
      if (!t) {
        page.appendChild(el('div', { class: 'bs-empty', text: 'الأداة مش موجودة.' }));
        return;
      }
      var f = t.f || [];
      var hard = f.some(function (x) { return HARD.indexOf(x) !== -1; });
      var soft = f.some(function (x) { return SOFT.indexOf(x) !== -1; });
      var head = el('div', { class: 'bs-tp-head' }, [el('h1', { text: t.n || 'أداة' })]);
      if (hard) head.appendChild(el('span', { class: 'tdanger', text: 'خطر' }));
      page.appendChild(head);
      if (hard) page.appendChild(warnNode(WARN_HARD, 'bs-warn-hard'));
      else if (soft) page.appendChild(warnNode(WARN_SOFT, 'bs-warn-soft'));
      var desc = BSDESC[sec + ':' + idx] || cleanText(t.a) || cleanText(t.d);
      if (desc) page.appendChild(el('p', { class: 'bs-tdesc', text: desc }));
      cmdsBlock(t, page);
    }
    if (TOOLS[sec]) { draw(); return; }
    page.appendChild(el('div', { class: 'bs-empty', text: 'بيتم تحميل الأداة…' }));
    getJson(TOOLS_URLS[sec], function (d) {
      TOOLS[sec] = d || { tools: [], lessons: [] };
      var msg = page.querySelector('.bs-empty');
      if (msg) msg.remove();
      draw();
    });
  }

  function renderTools(host, sec) {
    host.innerHTML = '';
    var q = '';
    var page = el('div', { class: 'bs-page', 'data-bs': 'tools' });
    page.appendChild(el('h1', { text: 'أدوات' }));
    var sub = el('p', { class: 'bs-sub', text: 'أوامر جاهزة لأدوات تريمكس وكالي لينكس، كل أمر بزر نسخ.' });
    page.appendChild(sub);

    var seg = el('div', { class: 'bs-seg', role: 'tablist' });
    [['termux', 'أدوات تريمكس'], ['kali', 'أدوات كالي لينكس']].forEach(function (p) {
      var b = el('button', { type: 'button', class: p[0] === sec ? 'is-active' : '', text: p[1] });
      b.addEventListener('click', function () {
        if (location.hash === '#/tools/' + p[0]) { return; }
        location.hash = '#/tools/' + p[0];
      });
      seg.appendChild(b);
    });
    var note = el('div', { class: 'bs-note', role: 'note' });
    note.innerHTML = WARN_ICO;
    note.appendChild(el('span', { text: 'هذه الأدوات للاستخدام التعليمي واختبار أنظمتك أو أنظمة مسموح لك باختبارها فقط. الاستخدام في غير ذلك مسؤوليتك وحدك.' }));
    page.appendChild(note);
    page.appendChild(seg);

    var input = el('input', { id: 'bs-tool-q', type: 'search', placeholder: 'ابحث باسم الأداة أو الأمر…', 'aria-label': 'ابحث في الأدوات', autocomplete: 'off' });
    var form = el('form', { class: 'bs-searchbar', role: 'search' }, [input, el('button', { type: 'submit', 'aria-label': 'بحث' }, [lineIcon('search', 18)])]);
    page.appendChild(form);
    var list = el('div', { class: 'bs-tools' });
    var empty = el('div', { class: 'bs-empty hidden', text: 'مفيش أداة مطابقة. جرّب اسم تاني أو كلمة من الوصف.' });
    var lessons = el('details', { class: 'bs-lessons hidden' });
    page.appendChild(list); page.appendChild(empty); page.appendChild(lessons);
    host.appendChild(page);

    function paint() {
      var data = TOOLS[sec];
      if (!data) return;
      var items = (data.tools || []).filter(function (t) { return hit([t.n, t.a, t.d, (t.c || []).join(' '), t.r].join(' '), q); });
      list.innerHTML = '';
      items.forEach(function (t) { list.appendChild(toolRow(t, sec, (data.tools || []).indexOf(t))); });
      empty.classList.toggle('hidden', items.length > 0);
      lessons.innerHTML = '';
      var L = data.lessons || [];
      if (L.length) {
        lessons.classList.remove('hidden');
        lessons.appendChild(el('summary', { text: 'دروس وشروحات كالي' }));
        L.forEach(function (l) {
          var row = el('div', { class: 'bs-lesson' }, [el('span', { class: 'k', text: l.k || 'درس' })]);
          row.appendChild(el('a', { href: l.u, target: '_blank', rel: 'noopener noreferrer', text: l.t || 'بدون عنوان' }));
          lessons.appendChild(row);
        });
      } else lessons.classList.add('hidden');
    }
    input.addEventListener('input', function () { q = input.value; paint(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); q = input.value; paint(); input.blur(); });

    if (TOOLS[sec]) { paint(); return; }
    list.appendChild(el('div', { class: 'bs-empty', text: 'بيتم تحميل الأدوات…' }));
    getJson(TOOLS_URLS[sec], function (d) {
      TOOLS[sec] = d || { tools: [], lessons: [] };
      paint();
    });
  }

  /* ---------- tabbar ---------- */
  function tabbar() {
    var bar = document.getElementById('bs-tabbar');
    if (bar) return bar;
    bar = el('nav', { class: 'bs-tabbar', id: 'bs-tabbar', 'aria-label': 'التنقل الرئيسي' }, [
      el('a', { href: '#/', 'data-tab': 'apps' }, [lineIcon('grid', 21), el('span', { text: 'تطبيقات' })]),
      el('a', { href: '#/books', 'data-tab': 'books' }, [lineIcon('book', 21), el('span', { text: 'كتب' })]),
      el('a', { href: '#/tools', 'data-tab': 'tools' }, [lineIcon('wrench', 21), el('span', { text: 'أدوات' })]),
      el('a', { href: '#/about', 'data-tab': 'about' }, [lineIcon('info', 21), el('span', { text: 'عن الموقع' })])
    ]);
    document.body.appendChild(bar);
    return bar;
  }
  function paintTabs(seg) {
    var bar = tabbar();
    var key = seg[0] === 'books' ? 'books' : ((seg[0] === 'tools' || seg[0] === 'tool') ? 'tools' : (seg[0] === 'about' ? 'about' : 'apps'));
    Array.prototype.forEach.call(bar.querySelectorAll('a'), function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-tab') === key);
    });
  }

  /* ---------- route ---------- */
  function segs() {
    var h = String(location.hash || '').replace(/^#!?\/?/, '');
    try { return h.split('/').filter(Boolean).map(decodeURIComponent); } catch (e) { return []; }
  }
  function appCats() {
    var view = document.getElementById('view');
    if (!view) return;
    var seg = segs();
    var old = document.getElementById('bs-appcats');
    if (seg.length) { if (old) old.remove(); return; }
    if (old) return;
    var hero = view.querySelector('.home-hero');
    var cats = (DATA && DATA.categories) || [];
    if (!hero || !cats.length) return;
    var wrap = el('div', { class: 'bs-chips bs-chips--home', id: 'bs-appcats' });
    wrap.appendChild(el('a', { class: 'bs-chip is-active', href: '#/', text: 'الكل' }));
    cats.forEach(function (c) {
      wrap.appendChild(el('a', { class: 'bs-chip', href: '#/c/' + encodeURIComponent(c.id) }, [el('span', { text: c.name })]));
    });
    hero.parentNode.insertBefore(wrap, hero.nextSibling);
  }
  function tidy() {
    appCats();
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
    if (document.title && document.title.indexOf('تطبيقات وأدوات تقنية') !== -1) document.title = 'BLACK SHARK';
    paintTabs(seg);
    var view = document.getElementById('view');
    if (!view) return;
    if (seg[0] === 'books') {
      if (!view.querySelector('[data-bs="books"]')) renderBooks(view);
    } else if (seg[0] === 'tools') {
      if (!view.querySelector('[data-bs="tools"]')) renderTools(view, seg[1] === 'kali' ? 'kali' : 'termux');
    } else if (seg[0] === 'tool' && seg[1]) {
      var tkey = seg[1] === 'kali' ? 'kali' : 'termux';
      var tidx = parseInt(seg[2], 10);
      if (!view.querySelector('[data-bs="toolpage"]')) renderToolPage(view, tkey, isNaN(tidx) ? 0 : tidx);
    } else if (seg[0] === 'about') {
      if (!view.querySelector('[data-bs="about"]')) renderAbout(view);
    } else if (seg[0] === 'search') {
      if (!view.querySelector('[data-bs="search"]')) renderSearch(view);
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
