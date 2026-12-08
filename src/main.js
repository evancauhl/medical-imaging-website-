import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './style.css';
import { domains, topicCount, categories, findDomain, filterDomains } from './content.js';
import { mountSignalField } from './visual.js';

const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.5"/></svg>';
const diagonal = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg>';
const mark = '<svg class="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="17"/><ellipse cx="20" cy="20" rx="17" ry="10" transform="rotate(-45 20 20)"/><ellipse cx="20" cy="20" rx="17" ry="4" transform="rotate(-45 20 20)"/></svg>';
const main = document.querySelector('#main');
const esc = (text) => String(text).replace(/[&<>"']/g, (char) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
let destroyVisual = () => {};
let currentView = '';

document.querySelector('#site-header').innerHTML = `
  <a class="brand" href="#/" aria-label="Medical Imaging Atlas home">${mark}<span>MEDICAL IMAGING<span class="brand-sub">ATLAS / AN OPEN LEARNING PROJECT</span></span></a>
  <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav"><span></span><span></span></button>
  <nav id="main-nav" aria-label="Main navigation"><a href="#/explore" data-nav="explore">Explore the atlas <span class="nav-dot"></span></a><a href="#/about" data-nav="about">The project ${diagonal}</a></nav>`;

document.querySelector('#site-footer').innerHTML = `
  <div class="footer-top"><a class="brand" href="#/">${mark}<span>MEDICAL IMAGING<span class="brand-sub">ATLAS / AN OPEN LEARNING PROJECT</span></span></a><p>Curiosity is the starting point.<br><span>Understanding is the journey.</span></p><a class="back-top" href="#main">Back to top ↑</a></div>
  <div class="footer-bottom"><span>INDEPENDENT PROJECT · ${new Date().getFullYear()}</span><span>For learning. Not for clinical decision-making.</span><a href="#/about">About & sources ${diagonal}</a></div>`;

const toggle = document.querySelector('.menu-toggle');
function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); document.querySelector('#main-nav').classList.remove('is-open'); }
toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(expanded));
  toggle.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
  document.querySelector('#main-nav').classList.toggle('is-open', expanded);
});
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
document.querySelector('#main-nav').addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });

function domainCard(domain) {
  return `<a class="domain-card" href="#/field/${domain.id}"><div class="card-top"><span class="eyebrow">${domain.number} / ${esc(domain.category)}</span><span class="card-symbol" aria-hidden="true">${domain.id === 'organizations' ? diagonal : domain.symbol}</span></div><div><h3>${esc(domain.title)}</h3><p>${esc(domain.short)}</p></div><div class="card-bottom"><span>${String(domain.topics.length).padStart(2, '0')} TOPICS</span><span class="card-arrow">${arrow}</span></div></a>`;
}

function exploreMarkup() {
  return `<section id="explore" class="explore-section section-pad" aria-labelledby="explore-title"><div class="section-heading"><div><p class="eyebrow"><span class="mini-cross">+</span> THE KNOWLEDGE MAP</p><h2 id="explore-title">One field.<br><span>Many perspectives.</span></h2></div><p class="section-intro">From the first principles of physics to the systems that make a scanner work. Find your starting point, then follow the connections.</p></div>
    <div class="index-controls"><div class="filters" role="group" aria-label="Filter by field">${categories.map((category, i) => `<button class="filter ${i === 0 ? 'active' : ''}" data-category="${category}" aria-pressed="${i === 0}">${category}</button>`).join('')}</div><label class="search"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="1.5"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="1.5"/></svg><span class="sr-only">Search fields and topics</span><input id="field-search" type="search" placeholder="Find a subject…" autocomplete="off" /></label></div>
    <p id="results-count" class="results-count" role="status">${domains.length} fields · ${topicCount} topics to discover</p><div id="domain-grid" class="domain-grid">${domains.map(domainCard).join('')}</div>
  </section>`;
}

function bindExplore() {
  let category = 'All fields';
  const input = document.querySelector('#field-search');
  function update() {
    const results = filterDomains(input.value, category);
    document.querySelector('#results-count').textContent = `${results.length} ${results.length === 1 ? 'field' : 'fields'}${input.value.trim() ? ` matching “${input.value.trim()}”` : ` · ${results.reduce((sum, d) => sum + d.topics.length, 0)} topics to discover`}`;
    document.querySelector('#domain-grid').innerHTML = results.length ? results.map(domainCard).join('') : '<div class="empty-state"><span aria-hidden="true">⌕</span><h3>No matching fields.</h3><p>Try a broader term like “MRI”, “signal”, or “biology”.</p><button class="text-link" id="reset-search">Reset search & filters ↗</button></div>';
    document.querySelector('#reset-search')?.addEventListener('click', () => { input.value = ''; category = 'All fields'; setButtons(); update(); input.focus(); });
  }
  function setButtons() { document.querySelectorAll('.filter').forEach((button) => { const active = button.dataset.category === category; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); }); }
  document.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => { category = button.dataset.category; setButtons(); update(); }));
  input.addEventListener('input', update);
}

function home() {
  main.innerHTML = `<section class="hero"><div class="hero-grid" aria-hidden="true"></div><div class="hero-copy"><p class="eyebrow"><span class="live-dot"></span> SCIENCE. TECHNOLOGY. HUMAN UNDERSTANDING.</p><h1>See beyond<br>the <span>surface.</span></h1><p class="hero-description">An open atlas of the science and engineering<br class="desktop-break"> behind medical imaging. Built for the curious.</p><a class="primary-button" href="#/explore">Explore the atlas ${arrow}</a></div><div class="hero-art"><div class="art-label"><span>FIG. 001 / SIGNAL TO STRUCTURE</span><span>+ AXIS Z</span></div><canvas id="signal-field" aria-hidden="true"></canvas><div class="art-caption"><span><i></i> CONCEPTUAL IMAGING FIELD</span><span>VOLUME / 01</span></div></div><div class="hero-bottom"><span>A PERSONAL JOURNEY INTO MEDICAL IMAGING</span><a href="#/explore">SCROLL TO DISCOVER <span>↓</span></a></div></section>
    <section class="overview-strip" aria-label="Atlas at a glance"><p>Understanding images.<br><span>Connecting disciplines.</span></p><div><strong>10</strong><span>CONNECTED FIELDS</span></div><div><strong>${topicCount}</strong><span>STARTING POINTS</span></div><div><strong>01</strong><span>SHARED CURIOSITY</span></div></section>
    ${exploreMarkup()}
    <section class="pathway section-pad"><div class="pathway-intro"><p class="eyebrow"><span class="mini-cross">+</span> A SUGGESTED FIRST PATH</p><h2>Every image<br>starts with<br> <em>a question.</em></h2><p>No single background required. Start with the essentials and build your own route through the field.</p><a class="text-link light" href="#/field/basics">Begin with the foundations ${diagonal}</a></div><div class="pathway-steps"><a href="#/field/physics"><span class="step-number">01</span><div><h3>Understand the signal</h3><p>Discover how energy interacts with matter.</p><span>PHYSICS & MATHEMATICS</span></div>${arrow}</a><a href="#/field/biology"><span class="step-number">02</span><div><h3>Understand the body</h3><p>Connect image contrast with living systems.</p><span>BIOLOGY & MEDICINE</span></div>${arrow}</a><a href="#/field/computing"><span class="step-number">03</span><div><h3>Build the picture</h3><p>Turn measurements into meaningful images.</p><span>COMPUTATION & ENGINEERING</span></div>${arrow}</a></div></section>
    <section class="closing section-pad"><p class="eyebrow">AN EVOLVING LEARNING PROJECT</p><h2>A place to connect<br>what you learn.</h2><a href="#/about" class="text-link">The story behind the atlas ${diagonal}</a><span class="closing-symbol" aria-hidden="true">${mark}</span></section>`;
  bindExplore();
  destroyVisual = mountSignalField(document.querySelector('#signal-field'));
}

function field(domain) {
  main.innerHTML = `<section class="field-hero section-pad"><a class="breadcrumb" href="#/explore">← ALL FIELDS</a><div class="field-meta"><p class="eyebrow">FIELD ${domain.number} / ${esc(domain.category)}</p><span class="eyebrow">${domain.topics.length} TOPICS</span></div><h1>${esc(domain.title)}</h1><div class="field-lede"><span class="field-symbol" aria-hidden="true">${domain.id === 'organizations' ? diagonal : domain.symbol}</span><p>${esc(domain.description)}</p></div></section>
    <section class="field-body section-pad"><aside class="topic-nav"><p class="eyebrow">IN THIS FIELD</p><nav aria-label="Topics in ${esc(domain.title)}">${domain.topics.map((topic, index) => `<a href="#/field/${domain.id}/topic-${index + 1}"><span>${String(index + 1).padStart(2, '0')}</span>${esc(topic.title)}</a>`).join('')}</nav><a class="text-link" href="#/explore">Explore another field ${arrow}</a></aside><div class="field-content"><p class="field-intro">${esc(domain.intro)}</p><div class="topic-list">${domain.topics.map((topic, index) => `<article class="topic" id="topic-${index + 1}" tabindex="-1"><span class="topic-index">${String(index + 1).padStart(2, '0')}</span><div><h2>${esc(topic.title)}</h2><p>${esc(topic.description)}</p><div class="connection"><span class="eyebrow">THE IMAGING CONNECTION</span><p>${esc(topic.connection)}</p></div>${topic.url ? `<a class="text-link" href="${esc(topic.url)}" target="_blank" rel="noopener noreferrer">${esc(topic.linkLabel)} ${diagonal}<span class="sr-only"> (opens in a new tab)</span></a>` : ''}</div></article>`).join('')}</div><div class="takeaway"><p class="eyebrow">WHAT TO TAKE WITH YOU</p><p>${esc(domain.takeaway)}</p></div></div></section>
    <section class="related section-pad"><div class="section-heading"><div><p class="eyebrow">KEEP CONNECTING</p><h2>Follow your curiosity.</h2></div><a class="text-link" href="#/explore">All fields ${arrow}</a></div><div class="related-grid">${domain.related.map((id) => domainCard(findDomain(id))).join('')}</div></section>`;
}

function about() {
  main.innerHTML = `<section class="about-hero section-pad"><p class="eyebrow"><span class="mini-cross">+</span> THE PROJECT / INFORMATION</p><h1>Learning to see.<br><span>Learning to connect.</span></h1><p class="about-lede">A personal starting point for understanding the extraordinary technology behind medical images.</p></section><section class="about-body section-pad"><div class="about-aside"><span class="eyebrow">WHY THIS EXISTS</span><p>Built from a study agenda.<br>Designed to grow with it.</p>${mark}</div><div class="about-content"><h2>A map for a multidisciplinary field.</h2><p>Medical imaging brings physics, chemistry, biology, medicine, and engineering together. This website turns a personal study agenda into a structured place to explore those connections, revisit the basics, and choose what to learn next.</p><p>It is a learning companion and a foundation for a future portfolio: a place where notes, practical projects, and deeper explanations can grow over time.</p><h2>How to use the atlas</h2><ol class="about-list"><li><strong>Find your starting point.</strong> Browse the ten fields or search for a subject in the atlas.</li><li><strong>Make the connection.</strong> Every topic explains its role in medical imaging, not just its definition.</li><li><strong>Go a little deeper.</strong> Follow related fields, consult the foundational books, and explore the official organizations.</li></ol><h2>Sources & editorial approach</h2><p>The structure comes from the supplied agenda, <cite>1 st website.pdf</cite>. Short introductory explanations have been added to make each named subject approachable. They are summaries, not excerpts from the listed books.</p><p>The three books are collected in <a href="#/field/basics">The foundations</a>. The seven organizations have official links in <a href="#/field/organizations">Organizations & communities</a>. Check publishers for current editions and organizations for current guidance.</p><div class="editorial-note"><span class="eyebrow">A NOTE ON THE ORIGINAL AGENDA</span><p>Blank numbered entries have not been treated as subjects. “Sirius” appears without enough context to identify a specific resource; it is retained as an unresolved source note rather than given an invented description.</p></div><h2>Made for learning</h2><p>This is an independent educational project, not a clinical tool or an official resource of any listed organization. It does not provide diagnostic advice, patient-specific recommendations, or equipment operating instructions.</p><p>The visual direction takes inspiration from minimal, cinematic technology websites. The identity, layout, and abstract signal illustration are original; the illustration is not patient data or a diagnostic scan.</p><a class="primary-button" href="#/explore">Find your next subject ${arrow}</a></div></section>`;
}

function notFound() {
  main.innerHTML = `<section class="not-found section-pad"><p class="eyebrow">404 / OUTSIDE THE ATLAS</p><h1>A new direction?</h1><p>This field hasn’t been mapped. Return to the atlas to find a subject.</p><a class="primary-button" href="#/explore">Back to the atlas ${arrow}</a></section>`;
}

function route() {
  const hash = location.hash || '#/';
  if (hash === '#main' && currentView) { main.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
  const isNavigation = Boolean(currentView);
  const parts = (hash === '#main' ? '#/' : hash).replace(/^#\/?/, '').split('/');
  const domain = parts[0] === 'field' ? findDomain(parts[1]) : null;
  const view = !parts[0] || parts[0] === 'explore' ? 'home' : domain ? `field-${domain.id}` : parts[0] === 'about' ? 'about' : '404';
  const changed = currentView !== view;
  if (changed) {
    destroyVisual();
    if (view === 'home') home(); else if (domain) field(domain); else if (view === 'about') about(); else notFound();
    currentView = view;
  }
  closeMenu();
  document.querySelectorAll('[data-nav]').forEach((link) => { const active = link.dataset.nav === (view === 'about' ? 'about' : 'explore'); if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current'); });
  document.title = `${domain ? domain.title : view === 'about' ? 'The project' : view === '404' ? 'Page not found' : 'See beyond the surface'} — Medical Imaging Atlas`;
  document.querySelector('meta[name="description"]').content = domain?.description || 'Explore the science, medicine, and engineering behind medical imaging. An open learning atlas.';
  requestAnimationFrame(() => {
    const target = parts[0] === 'explore' ? document.querySelector('#explore') : domain && parts[2] ? document.getElementById(parts[2]) : null;
    if (target) { target.scrollIntoView({ behavior: 'instant', block: 'start' }); if (target.hasAttribute('tabindex')) target.focus({ preventScroll: true }); }
    else window.scrollTo({ top: 0, behavior: 'instant' });
    if (changed && isNavigation) main.focus({ preventScroll: true });
  });
}

window.addEventListener('hashchange', route);
// Clicking a section link again should still take the reader there.
document.addEventListener('click', (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor?.hash === '#main') { event.preventDefault(); main.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
  if (anchor && anchor.hash === location.hash) { event.preventDefault(); route(); }
});
route();
