// Reusable view components. Each returns an HTML string; all interpolated
// content is escaped automatically by the `html` tag.

import { site } from './content/site.js';
import { journey } from './content/journey.js';
import { projects, CATEGORIES } from './content/projects.js';
import { entries, TYPES } from './content/journal.js';

/* ---------- tiny safe-templating helpers ---------- */
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const part = (v) => (v instanceof Raw ? v.s : Array.isArray(v) ? v.map(part).join('') : v == null || v === false ? '' : esc(v));
export const html = (strings, ...vals) => new Raw(strings.reduce((a, s, i) => a + s + (i < vals.length ? part(vals[i]) : ''), ''));
export const render = (r) => r.s;

const pad = (n) => String(n).padStart(2, '0');
const fmtDate = (iso) => new Date(iso + 'T00:00:00Z')
  .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

/* ---------- shared pieces ---------- */
const sectionHead = (index, label, lines, extra = '') => html`
  <div class="section-head reveal">
    <p class="meta"><span>(${pad(index)})</span><span>${label}</span></p>
    <h2 class="display">${lines.map((l) => html`<span class="dl">${l}</span>`)}</h2>
    ${extra}
  </div>`;

const sampleTag = (item) => (item.sample ? html`<span class="tag">Sample</span>` : '');

/** Monochrome media. Real images when supplied; otherwise a generated pattern. */
export const preview = (item, i = 0) => {
  const img = item.images && item.images[0];
  if (img) {
    return html`<div class="media"><img src="${img.src}" alt="${img.alt || ''}" loading="lazy" decoding="async"></div>`;
  }
  return html`<div class="media ph ph-${i % 5}" aria-hidden="true"><span>${pad(i + 1)}</span></div>`;
};

const gallery = (images = []) => (images.length ? html`
  <ul class="gallery">
    ${images.map((m) => html`
      <li class="reveal"><figure>
        <div class="media"><img src="${m.src}" alt="${m.alt || ''}" loading="lazy" decoding="async"></div>
        ${m.caption ? html`<figcaption>${m.caption}</figcaption>` : ''}
      </figure></li>`)}
  </ul>` : '');

const blocks = (body = []) => html`${body.map((b) => {
  if (typeof b === 'string') return html`<p>${b}</p>`;
  if (b.h) return html`<h3>${b.h}</h3>`;
  if (b.quote) return html`<blockquote>${b.quote}</blockquote>`;
  if (b.list) return html`<ul>${b.list.map((x) => html`<li>${x}</li>`)}</ul>`;
  return '';
})}`;

const filters = (id, label, options) => html`
  <div class="filters reveal" role="group" aria-label="${label}" data-filter="${id}">
    <button type="button" class="chip" aria-pressed="true" data-value="*">All</button>
    ${options.map((o) => html`<button type="button" class="chip" aria-pressed="false" data-value="${o}">${o}</button>`)}
  </div>`;

/* ---------- home sections ---------- */
export const hero = () => html`
  <section class="hero" id="top" aria-label="Introduction">
    <h1 class="display hero-title" aria-label="${site.hero.lines.join(' ')}">
      ${site.hero.lines.map((l, i) => html`<span class="line" aria-hidden="true"><span style="--i:${i}">${l}</span></span>`)}
    </h1>
    <div class="hero-foot">
      <a class="scroll-cue" href="#/journey"><span class="cue-line" aria-hidden="true"></span>Scroll</a>
      <p class="intro">${site.hero.intro}</p>
    </div>
  </section>`;

export const journeySection = () => html`
  <section id="journey" aria-label="Career journey">
    ${sectionHead(1, 'Career journey', ['THE', 'JOURNEY.'])}
    <ol class="timeline">
      ${journey.map((m) => html`
        <li class="milestone reveal${m.current ? ' is-current' : ''}">
          <p class="year">${m.year}</p>
          <div class="milestone-body">
            <p class="meta"><span>${m.label}</span>${m.current ? html`<span class="now">● Current</span>` : ''}</p>
            <h3>${m.title}</h3>
            <p class="text">${m.text}</p>
            ${gallery(m.media)}
            ${m.projects && m.projects.length ? html`
              <p class="related"><span>Related</span>
                ${m.projects.map((s) => {
                  const p = projects.find((x) => x.slug === s);
                  return p ? html`<a href="#/work/${p.slug}">${p.title} →</a>` : '';
                })}
              </p>` : ''}
          </div>
        </li>`)}
    </ol>
  </section>`;

export const workSection = () => html`
  <section id="work" aria-label="Selected works">
    ${sectionHead(2, 'Projects', ['SELECTED', 'WORKS.'], filters('work', 'Filter projects by category', CATEGORIES))}
    <ul class="rows work-list">
      ${projects.map((p, i) => html`
        <li class="row reveal" data-cat="${p.category}">
          <a href="#/work/${p.slug}">
            <span class="num">${pad(i + 1)}</span>
            <span class="row-main">
              <span class="row-title">${p.title}</span>
              <span class="row-sub">${p.category} ${sampleTag(p)}</span>
            </span>
            <span class="row-year">${p.year}</span>
            ${preview(p, i)}
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
        </li>`)}
    </ul>
  </section>`;

const sortedEntries = () => [...entries].sort((a, b) => b.date.localeCompare(a.date));

export const archiveSection = () => html`
  <section id="archive" aria-label="Field notes">
    ${sectionHead(3, 'Journal', ['FIELD', 'NOTES.'], filters('archive', 'Filter notes by type', TYPES))}
    <ul class="rows note-list">
      ${sortedEntries().map((e) => html`
        <li class="row note reveal" data-cat="${e.type}">
          <a href="#/archive/${e.slug}">
            <time class="row-date" datetime="${e.date}">${fmtDate(e.date)}</time>
            <span class="row-main">
              <span class="row-title">${e.title}</span>
              <span class="row-sub">${e.excerpt}</span>
            </span>
            <span class="row-type">${e.type} ${sampleTag(e)}</span>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
        </li>`)}
    </ul>
  </section>`;

export const aboutSection = () => html`
  <section id="about" aria-label="About">
    ${sectionHead(4, 'About', ['THE', 'PERSON', 'BEHIND', 'THE PROCESS.'])}
    <div class="about-grid">
      <div class="about-copy reveal">
        <p class="lede">${site.about.lede}</p>
        ${site.about.bio.map((p) => html`<p>${p}</p>`)}
      </div>
      <dl class="facts reveal">
        ${site.about.facts.map(([k, v]) => html`
          <div><dt>${k}</dt><dd><ul>${v.map((x) => html`<li>${x}</li>`)}</ul></dd></div>`)}
      </dl>
    </div>
  </section>`;

export const contactSection = () => html`
  <section id="contact" aria-label="Contact">
    ${sectionHead(5, 'Contact', ["LET'S", 'CONNECT.'])}
    <ul class="contact-links">
      ${site.contact.links.map((l) => html`
        <li class="reveal"><a href="${l.href}" ${/^https?:/.test(l.href) ? html`target="_blank" rel="noopener"` : ''}>
          <span class="meta">${l.label}</span><span class="link-text">${l.text}</span><span class="arrow" aria-hidden="true">↗</span>
        </a></li>`)}
    </ul>
  </section>`;

export const home = () => html`${hero()}${journeySection()}${workSection()}${archiveSection()}${aboutSection()}${contactSection()}`;

/* ---------- detail pages ---------- */
const pager = (list, idx, base, label) => {
  const next = list[(idx + 1) % list.length];
  return list.length > 1 ? html`
    <nav class="pager reveal" aria-label="Next ${label}">
      <a href="#/${base}/${next.slug}"><span class="meta">Next ${label}</span><span class="pager-title">${next.title} →</span></a>
    </nav>` : '';
};

export const projectPage = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const p = projects[i];
  return html`
    <article class="detail">
      <a class="back" href="#/work">← All works</a>
      <p class="meta"><span>${p.category}</span><span>${p.year}</span>${sampleTag(p)}</p>
      <h1 class="display detail-title">${p.title}</h1>
      <p class="detail-lede">${p.summary}</p>
      <dl class="spec">
        ${p.role ? html`<div><dt>Role</dt><dd>${p.role}</dd></div>` : ''}
        <div><dt>Category</dt><dd>${p.category}</dd></div>
        <div><dt>Year</dt><dd>${p.year}</dd></div>
        ${p.tech && p.tech.length ? html`<div><dt>Technologies</dt><dd><ul class="inline">${p.tech.map((t) => html`<li>${t}</li>`)}</ul></dd></div>` : ''}
      </dl>
      ${p.images && p.images.length ? gallery(p.images) : html`<div class="media ph ph-${i % 5} ph-hero" aria-hidden="true"><span>${pad(i + 1)}</span></div>`}
      <div class="prose">${blocks(p.body)}</div>
      ${p.links && p.links.length ? html`<p class="related"><span>Links</span>${p.links.map((l) => html`<a href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`)}</p>` : ''}
      ${pager(projects, i, 'work', 'project')}
    </article>`;
};

export const entryPage = (slug) => {
  const list = sortedEntries();
  const i = list.findIndex((e) => e.slug === slug);
  if (i < 0) return null;
  const e = list[i];
  return html`
    <article class="detail">
      <a class="back" href="#/archive">← All field notes</a>
      <p class="meta"><time datetime="${e.date}">${fmtDate(e.date)}</time><span>${e.type}</span>${sampleTag(e)}</p>
      <h1 class="display detail-title">${e.title}</h1>
      <p class="detail-lede">${e.excerpt}</p>
      <div class="prose">${blocks(e.body)}</div>
      ${pager(list, i, 'archive', 'note')}
    </article>`;
};

export const notFound = () => html`
  <article class="detail">
    <p class="meta"><span>404</span></p>
    <h1 class="display detail-title">NOT<br>FOUND.</h1>
    <p class="detail-lede">That page does not exist — yet.</p>
    <a class="back" href="#/">← Back home</a>
  </article>`;

/** Metadata used for <title> and description on detail pages. */
export const metaFor = (kind, slug) => {
  if (kind === 'work') { const p = projects.find((x) => x.slug === slug); return p && { title: `${p.title} — Sonal Antony`, description: p.summary }; }
  if (kind === 'archive') { const e = entries.find((x) => x.slug === slug); return e && { title: `${e.title} — Field Notes — Sonal Antony`, description: e.excerpt }; }
  return null;
};
