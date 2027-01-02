'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;

function mkEl() {
  return {
    _html: '',
    _text: '',
    attributes: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html; },
    set textContent(v) { this._text = String(v); },
    get textContent() { return this._text; },
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || null; },
    addEventListener() {},
    querySelector() { return mkEl(); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {},
    closest() { return null; },
    focus() {},
    blur() {}
  };
}

const els = {};
['main', 'leftNav', 'rightNav', 'searchInput', 'searchResults', 'menuToggle'].forEach((id) => { els[id] = mkEl(); });
const headEl = mkEl();
global.document = {
  getElementById: (id) => els[id] || null,
  querySelector: () => mkEl(),
  querySelectorAll: () => [],
  createElement: () => mkEl(),
  addEventListener() {},
  get activeElement() { return mkEl(); },
  head: headEl
};
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.history = { pushState() {} };
let CURRENT = '/';
global.location = { get pathname() { return CURRENT; }, origin: 'https://dwarf-fortress.gamewikihub.com' };
global.window = { addEventListener() {}, scrollTo() {}, adsbygoogle: [] };
global.URL = URL;
global.setTimeout = () => {};

require('./js/data.js');
global.window.WikiData = window.WikiData;
require('./js/meta.js');
global.window.WikiMeta = window.WikiMeta;
const D = window.WikiData;
const M = window.WikiMeta;
const APP = require.resolve('./js/app.js');

function escAttr(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escText(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function renderMain(route) {
  CURRENT = route;
  delete require.cache[APP];
  els.main._html = '';
  els.leftNav._html = '';
  els.rightNav._html = '';
  require('./js/app.js');
  return els.main._html;
}
function headBlock(route) {
  const seo = M.seoFor(route);
  return '    ' + [
    `<title>${escText(seo.title)}</title>`,
    `<meta name="description" content="${escAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escAttr((seo.keywords || []).join(', '))}" />`,
    `<link rel="canonical" href="${escAttr(seo.canonical)}" />`,
    ...(route === '/' ? ['<link rel="alternate" type="application/rss+xml" title="GameWikiHub news" href="https://gamewikihub.com/news/feed.xml" />'] : []),
    `<meta property="og:site_name" content="Dwarf Fortress Wiki" />`,
    `<meta property="og:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta property="og:type" content="${escAttr(seo.ogType)}" />`,
    `<meta property="og:url" content="${escAttr(seo.canonical)}" />`,
    `<meta property="og:image" content="${escAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escAttr(seo.ogImage)}" />`
  ].join('\n    ');
}
// Directory pages are served at the trailing-slash URL. Leave files and fragments intact.
function directPageLinks(html) {
  return html.replace(/(<a\b[^>]*?\shref=["'])(\/[\w-]+(?:\/[\w-]+)*)(?=["'?#])/gi, '$1$2/');
}

function buildPage(template, route) {
  let html = template.replace(/\s*<script defer src="\/js\/hub-news\.js"><\/script>/g, '');
  if (route === '/') {
    html = html.replace('</head>', '  <script defer src="/js/hub-news.js"></script>\n  </head>');
  } else {
    // The homepage is also the template. Preserve the interior navigation styles.
    html = html.replace(/\s*<style id="dfw-static-home">[\s\S]*?<\/style>/, '');
  }
  const isDirectory = M.routeInfo(route).kind === 'category';
  if (isDirectory && M.routeInfo(route).category.directory?.caseStudy) {
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/directory-case.css" />\n  </head>');
  }
  if (isDirectory || M.routeInfo(route).kind === 'info' || route === '/industry/steel-production') {
    html = html.replace(/\s*<script\b[^>]*\bsrc="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/g, '');
  }
  html = html.replace(/<!-- dfw:head -->[\s\S]*?<!-- \/dfw:head -->/, '<!-- dfw:head -->\n' + headBlock(route) + '\n    <!-- /dfw:head -->');
  html = html.replace(/<script type="application\/ld\+json" id="dfw-jsonld">[\s\S]*?<\/script>/, '<script type="application/ld+json" id="dfw-jsonld">' + JSON.stringify(M.jsonLdFor(route)) + '</script>');
  let mainHtml = renderMain(route);
  if (route === '/beginner-guide') {
    const marker = '<h2>';
    if (!mainHtml.includes(marker)) throw Error('Missing beginner guide section');
    const brew = fs.readFileSync(path.join(ROOT, 'partials/first-brew.html'), 'utf8');
    mainHtml = mainHtml.replace(marker, () => brew + marker);
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/first-brew.css" />\n  </head>');
  }
  if (route === '/industry/steel-production') {
    const marker = '<div class="info-grid">';
    if (!mainHtml.includes(marker)) throw Error('Missing steel planner insertion point');
    const planner = fs.readFileSync(path.join(ROOT, 'partials/steel.html'), 'utf8');
    mainHtml = mainHtml.replace(marker, () => planner + marker);
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/steel.css" />\n    <script defer src="/js/steel.js"></script>\n  </head>');
  }
  html = html.replace(/<main id="main">[\s\S]*?<\/main>/, '<main id="main">' + mainHtml + '</main>');
  return directPageLinks(html);
}
function routes() {
  return ['/', '/about', '/privacy-policy', '/contact']
    .concat(D.categories.map((c) => '/' + c.id))
    .concat(D.pages.map((p) => '/' + p.category + '/' + p.id));
}
function outPath(route) {
  return route === '/' ? path.join(ROOT, 'index.html') : path.join(ROOT, route.replace(/^\//, ''), 'index.html');
}
function writeSitemap(allRoutes) {
  const urls = allRoutes.map((r) => {
    const loc = M.seoFor(r).canonical;
    const depth = r.split('/').filter(Boolean).length;
    return `  <url><loc>${loc}</loc><lastmod>${r === '/privacy-policy' ? '2026-12-30' : ['/about','/contact'].includes(r) ? '2026-12-18' : (r === '/' && D.home.lastUpdated) || M.routeInfo(r).page?.lastUpdated || (depth === 1 && M.routeInfo(r).category?.directory?.updated) || D.site.lastUpdated}</lastmod><changefreq>${r === '/' ? 'daily' : 'weekly'}</changefreq><priority>${r === '/' ? '1.0' : (depth === 1 ? '0.8' : '0.7')}</priority></url>`;
  }).join('\n');
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
}
// index.html is both the input template and a generated page. Refresh each
// marked region from its source once per build, before rendering any routes.
function embedNavigation(template) {
  for (const name of ['header', 'engraving-bar', 'sidebar-left', 'sidebar-right', 'footer']) {
    const start = '<!-- dfw:' + name + ' -->';
    const end = '<!-- /dfw:' + name + ' -->';
    const before = template.split(start);
    const after = template.split(end);
    if (before.length !== 2 || after.length !== 2 || !before[1].includes(end)) {
      throw new Error('Invalid navigation markers for ' + name);
    }
    const html = fs.readFileSync(path.join(ROOT, 'partials', name + '.html'), 'utf8').trim();
    if (!html) throw new Error('Empty navigation partial for ' + name);
    template = before[0] + start + '\n' + html + '\n' + end + after[1];
  }
  return template;
}
function run() {
  const template = embedNavigation(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'));
  const allRoutes = routes();
  allRoutes.forEach((route) => {
    const file = outPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, staticArticle(route, buildPage(template, route)), 'utf8');
  });
  writeSitemap(allRoutes);
  console.log('Static prerender complete: ' + allRoutes.length + ' HTML files generated.');
}
run();

// Include hand-picked next steps in the static article, even without JavaScript.
function addFurtherReading() {
  const links = {
    "beginner-guide/first-fortress-tutorial/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/beginner-guide/beginner-layouts/",
        "Compare beginner fortress layouts"
      ]
    ],
    "beginner-guide/getting-started/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/",
        "Browse all Dwarf Fortress guides"
      ],
      [
        "https://dwarf-fortress.gamewikihub.com/beginner-guide/steam-vs-classic/",
        "Choose between Steam and Classic"
      ]
    ],
    "beginner-guide/steam-vs-classic/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/updates/dev-diary-summaries/",
        "See which Dwarf Fortress updates are playable"
      ]
    ],
    "blueprints/megaproject-examples/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/military/megaproject-defenses/",
        "Plan defenses for a megaproject"
      ]
    ],
    "creatures/titans/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/creatures/dragons/",
        "Prepare for a dragon attack"
      ]
    ],
    "fortress/bedrooms-happiness/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/fortress/nobility/",
        "Review noble room requirements"
      ]
    ],
    "fortress/hospitals/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/creatures/werebeasts/",
        "What to do after a werebeast bite"
      ],
      [
        "https://dwarf-fortress.gamewikihub.com/industry/soap-industry/",
        "Make soap for the hospital"
      ]
    ],
    "guides/stop-tantrum-spirals/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/fortress/justice-system/",
        "Check the fortress justice system"
      ]
    ],
    "industry/cloth-industry/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/industry/leather-industry/",
        "Set up leather production"
      ]
    ],
    "industry/mining/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/industry/stoneworking/",
        "Turn mined stone into furniture"
      ]
    ],
    "industry/steel-production/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/about/",
        "How the guide checks steel calculations"
      ]
    ],
    "military/sieges/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/creatures/necromancers/",
        "Recognize a necromancer threat"
      ]
    ],
    "military/squad-setup/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/guides/best-military-setup/",
        "Plan a beginner military squad"
      ]
    ],
    "mods/performance-optimization/index.html": [
      [
        "https://dwarf-fortress.gamewikihub.com/guides/fps-optimization/",
        "Diagnose a slow fortress"
      ]
    ]
  };
  const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [name, items] of Object.entries(links)) {
    const file = require('path').join(__dirname, name);
    const doc = fs.readFileSync(file, 'utf8');
    if (doc.split('</main>').length !== 2 || doc.includes('aria-label="Further reading"')) {
      throw new Error('Unexpected article layout in ' + name);
    }
    const anchors = items.map(([url, label]) =>
      '<a style="display:block;min-width:0;padding:.5rem 0;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:.22em;color:inherit;font-size:1rem" href="' + url + '">' + escapeText(label) + '</a>'
    ).join('');
    const nav = '<nav aria-label="Further reading" style="display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem;margin:2.25rem 0 1.25rem;padding:1rem;border:1px solid currentColor;border-radius:.45rem;text-align:left;line-height:1.45"><strong style="font-size:.9rem">Further reading</strong>' + anchors + '</nav>';
    const end = doc.includes('<nav class="gwh-collection"') ? '<nav class="gwh-collection"' : '</main>';
    fs.writeFileSync(file, doc.replace(end, () => nav + '\n' + end));
  }
}
addFurtherReading();

// Serve the article immediately. Only interactive navigation waits for app.js.
function staticArticle(route, html) {
  const key = route.replace(/\/+$/, '');
  if (!key || key === '/404' || /<meta name="robots" content="noindex/i.test(html)) return html;
  const collections = {
    "/guides/make-steel": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=dwarf-fortress.guides.make-steel,dwarf-fortress.industry.steel-production\">First steel bars in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Follow the first smelt, then check whether your iron, flux and fuel cover the next batch.</p></nav>",
    "/industry/steel-production": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=dwarf-fortress.guides.make-steel,dwarf-fortress.industry.steel-production\">First steel bars in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Follow the first smelt, then check whether your iron, flux and fuel cover the next batch.</p></nav>"
  };
  const pack = collections[key];
  const styles = `<style id="gwh-static">
    html[data-gwh-static] .loading-screen { display: none !important; }
    body.is-loading { overflow: auto; }
    body.is-loading > :not(.loading-screen) { visibility: visible; }
    html[data-gwh-static] body { min-width: 0; }
    html[data-gwh-static] #main { min-width: 0; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }
    html[data-gwh-static]:not(.gwh-bound) :is(header .search, #menuToggle) { display: none; }
    #main .gwh-collection { display: block; margin: 2rem 0 1rem; padding: 1rem 1.15rem; border-inline-start: .22rem solid currentColor; background: color-mix(in srgb,currentColor 5%,transparent); font: inherit; line-height: 1.55; overflow-wrap: anywhere; }
    #main .gwh-collection a { display: inline-block; padding: .25rem 0; font-weight: 700; text-decoration: underline; text-underline-offset: .18em; }
    #main .gwh-collection a:focus-visible { outline: 2px solid currentColor; outline-offset: .2rem; }
    #main .gwh-collection p { margin: .3rem 0 0; color: inherit; }
  </style>`;
  return html.replace('<html lang="en">', '<html lang="en" data-gwh-static>')
    .replace(/<body class="(?:is-loading|pzw-loading|site-loading)">/, '<body>')
    .replace('</head>', () => styles + '\n</head>')
    .replace('src="/js/app.js"', 'src="/js/app.js?v=static-20270102"')
    .replace('</main>', () => (pack || '') + '</main>');
}
