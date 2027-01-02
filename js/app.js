(function () {
  const D = window.WikiData;
  const main = document.getElementById('main');
  const leftNav = document.getElementById('leftNav');
  const rightNav = document.getElementById('rightNav');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const menuToggle = document.getElementById('menuToggle');

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const category = (id) => D.categories.find((c) => c.id === id);
  const pagesIn = (id) => D.pages.filter((p) => p.category === id);
  const page = (cat, id) => D.pages.find((p) => p.category === cat && p.id === id);
  const route = () => (location.pathname.replace(/\/$/, '') || '/').replace('/index.html', '/');

  const icons = {
    mug: 'M24 30h42v34c0 13-9 22-21 22S24 77 24 64zM66 38h10c8 0 12 6 12 14s-4 14-12 14H66M32 22h26',
    fortress: 'M16 82h68V34L50 14 16 34zM30 82V54h40v28M25 38h50',
    anvil: 'M16 58h42c12 0 17-12 26-12v-9H60L52 25H26l8 12H16zM31 69h38v13H31z',
    shield: 'M50 12l30 14v24c0 20-12 33-30 42-18-9-30-22-30-42V26z',
    dragon: 'M18 70c18-34 43-48 74-42-18 6-24 17-20 32 3 13-7 24-22 24H24zM44 46l-18-18M60 42l18-22',
    mountain: 'M10 82l30-52 16 26 12-18 24 44z',
    sword: 'M68 12l14 14-42 42H28V56zM30 70l-14 14M22 62l16 16',
    gear: 'M50 20l8 9 12-2 4 12-9 8 3 13-11 7-8-9-10 9-11-7 3-13-9-8 4-12 12 2z',
    scroll: 'M30 18h40c7 0 10 5 10 11s-4 10-10 10H36v43c-8 0-14-5-14-13V27c0-5 3-9 8-9z',
    grid: 'M18 18h64v64H18zM18 39h64M18 61h64M39 18v64M61 18v64',
    horn: 'M16 60h20l38-24v48L36 60M72 44c10 3 16 9 18 18'
  };
  const icon = (name) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${icons[name] || icons.fortress}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function adSlot(kind) {
    // Keep the home feature break and the separate end-of-article slot.
    if (kind === 'banner' && route() !== '/') return '';
    if (category(route().slice(1)) || route() === '/industry/steel-production' || D.infoPages[route().split('/')[1]]) return '';
    const banner = kind === 'banner';
    return `<div class="ad-slot ad-${esc(kind)}" role="complementary" aria-label="Advertisement"><span class="ad-label">Advertisements</span><ins class="adsbygoogle" style="display:block;${banner ? 'width:100%;height:90px;' : ''}" data-ad-client="ca-pub-1319817671788428" data-ad-slot="6141169453" ${banner ? '' : 'data-ad-format="auto"'} data-full-width-responsive="true"></ins></div>`;
  }
  function loadAds() {
    if (category(route().slice(1))) return;
    if (window.__GW_PRERENDER__) return;
    const script = document.querySelector('script[src*="/pagead/js/adsbygoogle.js"]');
    if (!script) return;

    // The asynchronous library and the initial loading screen can finish in either order.
    function start() {
      const pending = new Map();
      for (const unit of document.querySelectorAll('.ad-slot > ins.adsbygoogle:not([data-adsbygoogle-status])')) {
        pending.set(unit.parentElement, unit);
        // A push selects the next unit in DOM order. Do not let a hidden
        // sidebar take the request intended for an article.
        unit.remove();
      }
      if (!pending.size) return;
      const observer = window.ResizeObserver ? new ResizeObserver(requestVisible) : null;
      const reveal = new MutationObserver(requestVisible);
      function requestVisible() {
        if (document.documentElement.classList.contains('loading') || document.body.classList.contains('is-loading')) return;
        for (const [box, unit] of pending) {
          if (!box.isConnected || !box.clientWidth || getComputedStyle(box).visibility !== 'visible') continue;
          pending.delete(box);
          if (observer) observer.unobserve(box);
          box.appendChild(unit);
          try { window.adsbygoogle.push({}); } catch (e) { /* Ads unavailable. */ }
        }
        if (!pending.size) {
          reveal.disconnect();
          window.removeEventListener('resize', requestVisible);
        }
      }
      if (observer) pending.forEach((unit, box) => observer.observe(box));
      else window.addEventListener('resize', requestVisible);
      for (const node of [document.documentElement, document.body]) {
        reveal.observe(node, { attributes: true, attributeFilter: ['class'] });
      }
      requestVisible();
    }

    if (window.adsbygoogle) start();
    else script.addEventListener('load', start, { once: true });
  }
  function sourceNotes(entity) {
    if (entity?.references?.length) {
      const links = entity.references.map(s => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('');
      return `<aside class="source-notes"><b>Sources and scope</b><div class="src-meta"><span>${esc(entity.scope)}</span> <span>Updated <time datetime="${esc(entity.lastUpdated)}">${esc(entity.lastUpdated)}</time></span></div><ul>${links}</ul><a href="/contact/">Report a correction</a></aside>`;
    }
    if (entity?.releaseSources) {
      const links = entity.releaseSources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('');
      return `<aside class="source-notes"><b>Developer sources</b><div class="src-meta">Guide updated <time datetime="${esc(entity.lastUpdated)}">${esc(entity.lastUpdated)}</time></div><ul>${links}</ul><a href="https://gamewikihub.com/news/#dwarf-fortress">More Dwarf Fortress news on GameWikiHub</a></aside>`;
    }
    const list = (entity && entity.sources || ['communityWiki', 'bay12']).map((k) => D.sourceRegistry[k]).filter(Boolean);
    return `<aside class="source-notes"><div class="src-head">Sources &amp; Update Notes</div><div class="src-meta"><span><strong>Last updated:</strong> ${esc(D.site.lastUpdated)}</span><span><strong>Build focus:</strong> ${esc(D.site.buildStatus)}</span></div><ul>${list.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a> - ${esc(s.note)}</li>`).join('')}</ul><p>Exact mechanics, interface names and DFHack commands can vary by version. Verify fragile details before building a fortress around them.</p></aside>`;
  }
  function relatedBlock(p) {
    const related = relatedPages(p);
    if (!related.length) return '';
    return `<nav class="related" aria-label="Related guides"><h3>Related Guides</h3><div class="related-grid">${related.map((r) => `<a href="${esc(r.href)}">${esc(r.label)}</a>`).join('')}</div></nav>`;
  }
  function relatedPages(p, count = 5) {
    const sameCategory = D.pages
      .filter((candidate) => candidate.category === p.category && candidate.id !== p.id)
      .slice(0, count)
      .map((candidate) => ({ label: candidate.title, href: `/${candidate.category}/${candidate.id}` }));
    const explicit = (p.related || [])
      .filter((r) => r && r.href && r.href !== `/${p.category}`)
      .map((r) => ({ label: r.label, href: r.href }));
    const seen = new Set();
    return [...explicit, ...sameCategory].filter((item) => {
      if (seen.has(item.href)) return false;
      seen.add(item.href);
      return true;
    }).slice(0, count);
  }
  function sectionsHTML(sections) {
    return sections.map((s) => `<section class="article-section"><h3>${esc(s.h)}</h3>${s.body || ''}${s.list ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</section>`).join('');
  }
  const categoryGuidance = {
    blueprints: [
      {
        h: 'How To Use These Blueprints',
        body: '<p>Blueprints are starting points, not sacred diagrams. A good Dwarf Fortress layout solves one problem clearly: short hauling routes, safer entrances, cleaner industry chains, or a megaproject that can be expanded without trapping half the fort behind construction jobs.</p><p>When copying a layout, check your embark first. Soil depth, aquifers, magma access, cavern height and surface threats can all change what "best" means. The strongest designs are easy to seal, easy to inspect, and boring enough that you can find a broken stockpile rule before the fort starts starving.</p>'
      },
      {
        h: 'Common Planning Mistakes',
        list: [
          'Building symmetrical halls that look good but force dwarves to haul across the entire map.',
          'Putting bedrooms, workshops, stockpiles and hospitals wherever there is empty stone instead of near the systems they support.',
          'Designing a defense entrance that cannot be locked down quickly during thieves, beasts or sieges.',
          'Starting a megaproject before drink, food, bedrooms, refuse handling and militia training are stable.'
        ]
      },
      {
        h: 'Recommended Approach',
        body: '<p>Start with the starter fortress blueprint, then graft on industry and defense modules as the fort earns them. If you are still learning, choose compact reliability over elegance. Once the survival loop is stable, use the megaproject examples for identity and spectacle.</p>'
      }
    ],
    updates: [
      {
        h: 'How To Read Updates',
        body: '<p>Dwarf Fortress updates are worth reading through a practical lens: what changes how you build, defend, assign labor, manage stress, or use the interface? Patch notes can mention dozens of fixes, but the important question for an active fortress is whether any change affects pathing, military behavior, workshops, saves, mods or DFHack workflows.</p><p>Returning players should scan update summaries before resuming an old fort. Even small interface and bug-fix changes can make old habits less efficient, especially around Steam edition quality-of-life tools, adventure mode work, workshop changes and community utility support.</p>'
      },
      {
        h: 'Common Mistakes',
        list: [
          'Resuming a heavily modded save without checking whether Workshop mods and DFHack are compatible.',
          'Assuming an old tutorial still matches the current Steam interface.',
          'Treating patch notes as trivia instead of looking for changes that affect active fortress systems.',
          'Ignoring dev diaries when planning long-term forts that depend on future systems or major mode updates.'
        ]
      },
      {
        h: 'Recommended Approach',
        body: '<p>Use patch notes for immediate save safety and dev diary summaries for long-term expectations. If a change touches military, hauling, jobs, pathing, adventure mode or mod tooling, treat it as something to verify in a small test fort before risking a major mountainhome.</p>'
      }
    ]
  };
  function setMeta(attr, key, value) {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = value || '';
  }
  function applySeo(r) {
    if (!window.WikiMeta || !document.head) return;
    const seo = window.WikiMeta.seoFor(r);
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'keywords', seo.keywords.join(', '));
    setMeta('property', 'og:title', seo.ogTitle);
    setMeta('property', 'og:description', seo.ogDescription);
    setMeta('property', 'og:type', seo.ogType);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:image', seo.ogImage);
    setMeta('name', 'twitter:title', seo.ogTitle);
    setMeta('name', 'twitter:description', seo.ogDescription);
    setMeta('name', 'twitter:image', seo.ogImage);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = seo.canonical;
    let ld = document.getElementById('dfw-jsonld');
    if (!ld) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.id = 'dfw-jsonld';
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(window.WikiMeta.jsonLdFor(r));
  }

  function renderLeftNav(active) {
    if (!leftNav) return;
    leftNav.querySelectorAll('a').forEach((a) => {
      const r = a.getAttribute('data-r');
      a.classList.remove('active');
      if (active === r || (r !== '/' && active.startsWith(r + '/'))) a.classList.add('active');
    });
  }
  function renderRightNav() {
    const steelPage = ['/industry/steel-production', '/guides/make-steel'].includes(route());
    const guideNote = category(route().slice(1))?.directory?.tip || {
      '/': 'Count stacks of plump helmets to plan brewing jobs. Count individual mushrooms to predict drinks.',
      '/creatures/necromancers': 'Trace the walk between your work areas before sealing the gate.',
      '/beginner-guide/getting-started': 'Zoom out to the regional map if you cannot see Find embark location.',
      '/beginner-guide/first-fortress-tutorial': 'Place the finished bed before drawing the dormitory over it.',
      '/beginner-guide/common-beginner-mistakes': 'Check the order quantity as well as the condition that starts the next batch.',
      '/guides/best-embark-locations': 'Check each local tile before choosing where to dig through an aquifer.',
      '/guides/best-fortress-layouts': 'Count the dividing walls when you mark the length of the bedroom hall.',
      '/guides/forgotten-beasts': 'Check the mining stairs as well as the gate for a route out of the caverns.',
      '/fortress/fortress-design': 'If the still can only draw from linked piles, check where the empty barrels are stored.',
      '/fortress/bedrooms-happiness': 'Check for a second bedroom in the same name before digging another room.',
      '/fortress/hospitals': 'Keep one table for surgery before making traction benches.',
      '/military/squad-setup': 'Check the current month’s orders before changing a quiet barracks.',
      '/military/armor': 'On the Equip screen, check whether the item is assigned and whether the soldier is wearing it.',
      '/military/defenses': 'Keep the bridge clear and watch it close before relying on the gate.',
      '/mods/dfhack-commands': 'Use Follow mouse for a route from the cursor and Depot for a wagon approach.',
      '/mods/dfhack-installation': 'For a manual install, look for the hack and data folders side by side.',
      '/mods/performance-optimization': 'Record both FPS numbers. The one in parentheses tracks graphical frames.',
      '/industry/farming': 'Check the crop selection for each season before expanding a plot.',
      '/industry/industry-chains': 'Check both the size of a batch and the condition that starts it.',
      '/industry/cloth-industry': 'Keep thread for sutures before weaving the rest into cloth.',
      '/industry/glass-industry': 'Order a window directly. Raw glass goes to the gem cutter.',
      '/industry/brewing': 'Count empty barrels or watertight pots before queuing more brewing jobs.',
      '/updates/patch-notes': 'Check the extinct animal setting before picking a new embark site.',
      '/updates/dev-diary-summaries': 'Check which end of the announcement list shows the newest events.',
      '/guides/best-military-setup': 'Check whether the station square reaches an exterior tile before calling the squad.',
      '/guides/survive-first-winter': 'Check where a carer can fetch water once the pond freezes.',
      '/guides/why-fortresses-fail': 'When a job fails, trace a single item from its stockpile to the workshop.',
      '/industry/cooking': 'Reserve your planting stock before giving the kitchen a repeat order.'
    }[route()];
    const tip = steelPage ? 'Each steel job needs one ordinary iron bar alongside the pig iron.'
      : guideNote || D.tips[Math.floor(Math.random() * D.tips.length)];
    const tipEl = document.getElementById('overseerTip') || (rightNav && rightNav.querySelector('.overseer-note'));
    if (tipEl) tipEl.textContent = tip;
  }

  function renderHome() {
    const guides = {
      'first-fortress-tutorial': 'Follow the first dig from the wagon to your underground rooms.',
      'best-embark-locations': 'Compare soil, trees and aquifers before settling on a site.',
      'fortress-design': 'Sketch a route between storage and workshops before you expand.',
      'bedrooms-happiness': 'Check room assignments before you dig more bedrooms.',
      farming: 'Check the plot, the current season and your supply of spawn.',
      brewing: 'Match stacks of plants to empty containers.',
      'squad-setup': 'Check your training area and orders before changing the squad schedule.',
      'steel-production': 'Enter a steel target and subtract the materials you already have.',
      'dfhack-commands': 'Look up commands for hospitals, walking routes and wagon access.'
    };
    const topics = {
      'beginner-guide': 'Choose an edition, start a fortress and check the first layout.',
      fortress: 'Plan bedrooms, taverns, temples and hospitals.',
      industry: 'Follow a product from a farm or mine to the workshop.',
      military: 'Organize squads, choose equipment and prepare for sieges.',
      creatures: 'Look up forgotten beasts, necromancers and werebeasts.',
      world: 'Explore biomes, aquifers, caverns and magma.',
      'adventure-mode': 'Create an adventurer and find companions.',
      mods: 'Browse Workshop mods, graphics packs and DFHack commands.',
      guides: 'Troubleshoot winter shortages, falling frame rates and fortress failures.',
      blueprints: 'Compare starter layouts, defenses and workshop plans.',
      updates: 'Find patch notes and developer diary summaries.'
    };
    const featured = Object.keys(guides).map(id => D.pages.find(p => p.id === id));
    main.innerHTML = `<section class="hero"><img src="/assets/images/hero/homepage-hero.svg" alt="Dwarf Fortress tile-map mountainhome with halls, workshops, magma and carved records" /><div class="hero-content"><span class="hero-kicker">Fortress mode</span><h1>Dwarf Fortress Wiki</h1><p>Plan your first dig, trace a shortage from the farm to the still, or calculate how much iron to set aside for steel.</p><div class="hero-buttons"><a class="btn" href="/beginner-guide/getting-started">Getting started</a><a class="btn" href="/fortress">Fortress Guides</a><a class="btn" href="/beginner-guide/first-fortress-tutorial">First fortress tutorial</a><a class="btn" href="/industry/industry-chains">Industry Chains</a></div></div></section><nav class="game-news" aria-label="Game updates"><strong>News</strong><a data-gwh-news="dwarf-fortress" href="https://gamewikihub.com/news/#dwarf-fortress">Dwarf Fortress news on GameWikiHub</a><a href="https://gamewikihub.com/news/feed.xml" type="application/rss+xml">All games RSS</a><a href="/updates/patch-notes/">Patch guide</a></nav>
      <div class="home-grid">
        <section class="page">
          <h2>Four plump helmets and one empty barrel</h2>
          <p>You want 20 drinks. Before you queue more work at the still, check how the mushrooms are stacked. Each plump helmet yields five units of dwarven wine, but a brewing job takes one stack and needs its own empty container.</p>
          <p><strong>One stack of four.</strong> Order Brew drink from plant once. All four mushrooms go into one job and the barrel takes all 20 drinks.</p>
          <p><strong>Two stacks of two.</strong> The first job gives you 10 drinks. To brew the second stack while the first barrel holds wine, supply another empty barrel or a watertight large pot. With only one container, adding a second still will leave you stuck.</p>
          <h2>What if the next crop fails?</h2>
          <p>Open Labor and select Kitchen. Keep brewing enabled for plump helmets and disable cooking for both the mushrooms and their spawn. Brewing can return spawn for replanting, but cooking destroys it. If you already have spawn, check the <a href="/industry/farming/">farm plot</a> next.</p>
          <p>Choose plump helmets for the current season on an underground plot of soil or muddy ground. Set each season separately if you want them all year.</p>
          ${sourceNotes(D.home)}
        </section>
        <section class="page">
          <h2>Choose a fortress project</h2>
          <ul class="link-list">${featured.map(p => `<li><a href="/${esc(p.category)}/${esc(p.id)}/">${esc(p.title)}<span>${esc(guides[p.id])}</span></a></li>`).join('')}</ul>
        </section>
      </div>
      ${adSlot('banner')}<h2 class="section-head">Browse by topic</h2>
      <div class="cards cat-cards">${D.categories.map(c => `<a class="card cat-card" href="/${esc(c.id)}/"><span class="ico">${icon(c.icon)}</span><h4>${esc(c.title)}</h4><p>${esc(topics[c.id] || c.summary)}</p></a>`).join('')}</div>${adSlot('in-article')}`;
  }
  function renderCaseStudy(example, id) {
    if (!example) return '';
    const layouts = id === 'world' || id === 'adventure-mode';
    const trail = example.trail.map((step, index) => {
      const survey = id === 'world' ? `<span class="survey" aria-hidden="true">${Array.from({length:16}, (_, tile) =>
        `<span>${(tile === 5) === (index === 0) ? 'H' : 'L'}</span>`).join('')}</span>` : '';
      return `<li>${survey}${esc(step)}</li>`;
    }).join('');
    return `<section class="directory-case case-${esc(id)}" aria-labelledby="case-heading">
          <h2 id="case-heading">${esc(example.question)}</h2>
          <p>${esc(example.setup)}</p>
          <ul class="case-trail${layouts ? ' case-map' : ''}">${trail}</ul>
          <details><summary>${esc(example.prompt)}</summary><p>${esc(example.answer)}</p></details>
          <div class="case-sources"><strong>References</strong> · ${example.sources.map(s => `<a href="${esc(s.url)}">${esc(s.label)}</a>`).join(' · ')}</div>
        </section>`;
  }

  function renderCategory(id) {
    const c = category(id);
    if (!c) return render404(id);
    const pages = pagesIn(id);
    const directory = c.directory;
    if (directory) {
      const cards = Object.entries(directory.cards).map(([slug, summary]) => {
        const guide = page(id, slug);
        if (!guide) throw Error('Missing directory entry ' + slug);
        return `<a class="card" href="/${esc(id)}/${esc(slug)}/"><h4>${esc(guide.title)}</h4><p>${esc(summary)}</p></a>`;
      });
      const other = pages.filter(p => !Object.hasOwn(directory.cards, p.id));
      main.innerHTML = `${adSlot('banner')}<section class="page">
        <h1>${esc(c.title)}</h1><div class="breadcrumb">Home / ${esc(c.title)}</div>
        <p class="lead">${esc(directory.lead)}</p>
        <h2>${esc(directory.heading)}</h2><p>${esc(directory.body)}</p>${renderCaseStudy(directory.caseStudy, id)}
        <div class="cards">${cards.join('')}</div>
${other.length ? `        <h2>More in this section</h2><ul>${other.map(p => `<li><a href="/${esc(id)}/${esc(p.id)}/">${esc(p.title)}</a></li>`).join('')}</ul>` : ''}
        <p>Check the version and sources in each featured guide before applying it to your save. <a href="/contact/">Report a correction</a>.</p>
      </section>${adSlot('in-article')}`;
      return;
    }
    const guidance = categoryGuidance[id] ? `<div class="category-guidance">${sectionsHTML(categoryGuidance[id])}</div>` : '';
    main.innerHTML = `${adSlot('banner')}<section class="page"><h1>${esc(c.title)}</h1><div class="breadcrumb">Home / ${esc(c.title)}</div><p class="lead">${esc(c.summary)}</p>${guidance}<div class="cards">${pages.map((p) => `<a class="card" href="/${esc(p.category)}/${esc(p.id)}"><h4>${esc(p.title)}</h4><p>${esc(p.summary)}</p></a>`).join('')}</div></section>${adSlot('in-article')}`;
  }
  function renderDetail(cat, id) {
    const c = category(cat);
    const p = page(cat, id);
    if (!c || !p) return render404(cat + '/' + id);
    main.innerHTML = `${adSlot('banner')}<article class="page article"><div class="breadcrumb"><a href="/${esc(c.id)}">${esc(c.title)}</a> / ${esc(p.title)}</div><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p><div class="info-grid"><div>${sectionsHTML(p.sections)}${relatedBlock(p)}${sourceNotes(p)}</div><aside class="infobox"><div class="infobox-head">${p.releaseSources ? 'Versions' : 'Requirements'}</div><dl>${p.stats.map((x, i) => `<dt>${String(i + 1).padStart(2, '0')}</dt><dd>${esc(x)}</dd>`).join('')}</dl></aside></div></article>${adSlot('in-article')}`;
  }
  function renderInfo(slug) {
    const p = D.infoPages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `${adSlot('banner')}<section class="page legal-page"><h1>${esc(p.title)}</h1><div class="breadcrumb">Home / ${esc(p.title)}</div>${p.body}${slug === 'privacy-policy' ? '' : sourceNotes(null)}</section>${adSlot('in-article')}`;
  }
  function render404(slug) {
    main.innerHTML = `<section class="page"><h1>Archive Page Missing</h1><p>No engraved record found for <code>${esc(slug)}</code>.</p><p><a href="/">Return to the mountainhome</a></p></section>`;
  }
  function navigate() {
    const r = route();
    renderLeftNav(r);
    renderRightNav();
    const seg = r.split('/').filter(Boolean);
    if (r === '/') renderHome();
    else if (seg.length === 1 && category(seg[0])) renderCategory(seg[0]);
    else if (seg.length === 1 && D.infoPages[seg[0]]) renderInfo(seg[0]);
    else if (seg.length === 2) renderDetail(seg[0], seg[1]);
    else render404(r);
    applySeo(r);
    setTimeout(loadAds, 0);
  }
  function go(path) {
    const clean = path.replace(/\/$/, '') || '/';
    if (clean === route()) return;
    history.pushState({}, '', clean);
    if (leftNav) leftNav.classList.remove('open');
    navigate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function finishLoading() {
    const reveal = () => document.body && document.body.classList.remove('is-loading');
    if (window.requestAnimationFrame) window.requestAnimationFrame(reveal);
    else setTimeout(reveal, 0);
  }
  const searchIndex = Array.isArray(D.searchIndex) ? D.searchIndex : [
    ...D.categories.map((c) => ({ title: c.title, sub: 'Category', href: '/' + c.id })),
    ...D.pages.map((p) => ({ title: p.title, sub: category(p.category).title, href: '/' + p.category + '/' + p.id, tags: p.stats.join(' ') })),
    ...Object.entries(D.infoPages).map(([k, p]) => ({ title: p.title, sub: 'Site Info', href: '/' + k }))
  ];
  // Use directory URLs in live search and filter results as well as in static pages.
  function pageHref(href) {
    return href.replace(/^(\/[\w-]+(?:\/[\w-]+)*)(?=[?#]|$)/, '$1/');
  }

  function runSearch(q) {
    if (!searchResults) return;
    if (!q) {
      searchResults.classList.remove('open');
      return;
    }
    const low = q.toLowerCase();
    const matches = searchIndex.filter((x) => (x.title + ' ' + x.sub + ' ' + (x.tags || '')).toLowerCase().includes(low)).slice(0, 12);
    searchResults.innerHTML = matches.length ? matches.map((m) => `<a href="${esc(pageHref(m.href))}">${esc(m.title)}<span>${esc(m.sub)}</span></a>`).join('') : '<div class="empty">No fortress records match.</div>';
    searchResults.classList.add('open');
  }
  if (searchInput) {
    searchInput.addEventListener('input', () => runSearch(searchInput.value.trim()));
    searchInput.addEventListener('focus', () => runSearch(searchInput.value.trim()));
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) {
      if (searchResults && !e.target.closest('.search')) searchResults.classList.remove('open');
      return;
    }
    const href = a.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return;
    const url = new URL(href, location.origin);
    if (url.origin !== location.origin) return;
    if (!window.__GW_PRERENDER__) {
      if (searchInput) searchInput.value = '';
      if (searchResults) searchResults.classList.remove('open');
      return;
    }
    e.preventDefault();
    if (searchInput) searchInput.value = '';
    if (searchResults) searchResults.classList.remove('open');
    go(url.pathname);
  });
  document.addEventListener('keydown', (e) => {
    if (searchInput && e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
    if (searchResults && e.key === 'Escape') searchResults.classList.remove('open');
  });
  window.addEventListener('popstate', () => { if (window.__GW_PRERENDER__) navigate(); });
  if (menuToggle && leftNav) menuToggle.onclick = () => leftNav.classList.toggle('open');
  if (window.__GW_PRERENDER__) {
    navigate();
  } else {
    renderLeftNav(route());
    renderRightNav();
    setTimeout(loadAds, 0);
  }
  finishLoading();
  if (document.documentElement?.hasAttribute?.('data-gwh-static')) document.documentElement.classList.add('gwh-bound');
})();
