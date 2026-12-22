/** Export public, author-specified teaching relationships as a self-contained JSON-LD graph. */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const graphURL = 'https://capabilitymatters.org/agents/graph.jsonld';
const relations = [
  'programLink', 'offersPath', 'includesResource', 'nextGuide', 'guides', 'comparesWith', 'primaryCompetency',
  'secondaryCompetency', 'subject', 'citation', 'hasBrief', 'hasGuide', 'prototype', 'evidenceAnchor', 'linksTo',
];
const context = {
  '@vocab': graphURL + '#',
  name: 'https://schema.org/name',
  sourcePage: { '@id': 'http://www.w3.org/ns/prov#wasDerivedFrom', '@type': '@id' },
  description: 'https://schema.org/description',
  ...Object.fromEntries(relations.map(key => [key, {
    '@id': key === 'citation' ? 'https://schema.org/citation' : graphURL + '#' + key,
    '@type': '@id', '@container': '@set',
  }])),
};
const types = {
  'Learning guides': 'LearningGuide', 'Case studies': 'CaseStudy', Readings: 'Reading',
  Prototypes: 'Prototype', Experiments: 'Experiment', Overview: 'Overview',
};

/** @typedef {Record<string, any>} Node */
/** @typedef {{nodes: Map<string, Node>, $: import('cheerio').CheerioAPI, page: Node}} Page */

/** @param {Map<string,Node>} nodes @param {string} id @param {string} type @param {string} name @returns {Node} Reuse shared sources and subjects. */
function entity(nodes, id, type, name) {
  if (!id || !type || !name?.trim()) throw new Error('Incomplete graph node ' + id);
  if (!nodes.has(id)) nodes.set(id, { '@id': id, '@type': type, name: name.replace(/\s+/g, ' ').trim() });
  return nodes.get(id);
}

/** @param {Node} from @param {string} predicate @param {Node} to @returns {void} Keep each directed relationship unique. */
function link(from, predicate, to) {
  const targets = from[predicate] ??= [];
  if (!targets.includes(to['@id'])) targets.push(to['@id']);
}

/** @param {Page} ctx @param {Node} from @param {string} predicate @param {import('cheerio').Cheerio<any>} links @returns {void} Never follow or crawl links. */
function connect({ nodes, page, $ }, from, predicate, links) {
  for (const el of links) {
    const a = $(el);
    const url = new URL(a.attr('href'), page['@id']);
    if (url.protocol !== 'https:' || url.username || url.password) continue;
    const local = url.origin === new URL(page['@id']).origin;
    let target = nodes.get(url.href) || nodes.get(url.origin + url.pathname.replace(/\/index\.html$/, '/'));
    // An unlisted local target must never become a new node through an inbound link.
    if (predicate === 'programLink' && url.hostname === 'education.jhu.edu') {
      target = entity(nodes, url.href, 'ProgramInformation', a.text());
    }
    if (!local && ['guides', 'citation', 'evidenceAnchor'].includes(predicate)) {
      const label = predicate === 'guides' ? page.name : a.closest('li').find('a').length === 1 && a.closest('.paper').length
        ? a.closest('li').text() : a.text();
      target = entity(nodes, url.href, predicate === 'guides' ? 'ExternalResource' : 'Source', label);
    }
    if (target && target !== from && (local || predicate !== 'linksTo')) link(from, predicate, target);
  }
}

/** @param {Page} ctx @returns {void} Preserve the role of each competency and material qualifications on cases. */
function caseStudy(ctx) {
  const { nodes, page, $ } = ctx;
  for (const role of ['primary', 'secondary']) {
    for (const item of $('.case .lensbar .' + role)) {
      const id = 'D' + $(item).find('.num').text().trim();
      link(page, role + 'Competency', entity(nodes, graphURL + '#' + id, 'Competency', $(item).find('.label').text()));
    }
  }
  for (const item of $('.case .dom')) {
    const label = $(item).text().trim();
    link(page, 'subject', entity(nodes, graphURL + '#subject-' + encodeURIComponent(label), 'Subject', label));
  }
  page.scopeLimit = $('.case .scope p').text().trim();
  page.competingReadings = $('.case .contested li').toArray().map(el => $(el).text().trim());
  page.disclosures = $('.case .disclosures aside').toArray().map(el => $(el).text().trim());
  connect(ctx, page, 'citation', $('.case .sources a[href]'));
  connect(ctx, page, 'comparesWith', $('.case section:not(.sources) a[href^="/case-studies/"]'));
  if (!page.citation || !page.primaryCompetency) throw new Error('Missing case relationships for ' + page.resourceId);
}

/** @param {Page} ctx @returns {void} Match the public Learning Map filters, including multiple paths per resource. */
function paths(ctx) {
  const { nodes, page, $ } = ctx;
  for (const option of $('#guide-path option')) {
    const key = $(option).attr('value');
    if (key === 'all') continue;
    const path = entity(nodes, graphURL + '#path-' + key, 'LearningPath', $(option).text());
    path.sourcePage = page['@id'];
    link(page, 'offersPath', path);
    connect(ctx, path, 'includesResource', $('.guide-list li[data-path~="' + key + '"] h3 a[href]'));
  }
}

/** @param {Page} ctx @returns {void} Distinguish a proposed brief from a working exercise and evidence motivating its design. */
function briefs(ctx) {
  const { nodes, page, $ } = ctx;
  for (const card of $('article.card[id]')) {
    const brief = entity(nodes, page['@id'] + '#' + card.attribs.id, 'DesignBrief', $(card).find('h2').first().text());
    brief.sourcePage = page['@id'];
    link(page, 'hasBrief', brief);
    connect(ctx, brief, 'hasGuide', $(card).find('a[href^="/guides/"]'));
    connect(ctx, brief, 'prototype', $(card).find('.try-prototype[href]'));
    connect(ctx, brief, 'evidenceAnchor', $(card).find('.sources a[href]'));
  }
}

/** @param {Page} ctx @returns {void} Map authored links to their narrowest supported meaning. */
function relationships(ctx) {
  const { page, $ } = ctx;
  switch (page['@type']) {
    case 'CaseStudy': return caseStudy(ctx);
    case 'LearningGuide':
      connect(ctx, page, 'guides', $('.open-project[href]'));
      connect(ctx, page, 'nextGuide', $('.continue a[href^="/guides/"]'));
      return;
    case 'Prototype':
      connect(ctx, page, 'evidenceAnchor', $('.brief-grid h3 + p + ul a[href]'));
      break;
  }
  if (page.resourceId === '/learning-map/') return paths(ctx);
  if (page.resourceId === '/problems-to-prototypes/') return;
  if (page.resourceId === '/show-your-work/') connect(ctx, page, 'citation', $('#references-and-companion-artifacts + ol a[href]'));
  if (page.resourceId === '/andon/research-brief.html') connect(ctx, page, 'citation', $('body > ol a[href]'));
  connect(ctx, page, 'programLink', $('main a[href^="https://education.jhu.edu/masters-programs/"]'));
  connect(ctx, page, 'linksTo', $('main a[href]').not('nav a,.resource-about-links a[href="/show-your-work/"],.ask-ai,.ai-critique a'));
}

/** @param {string} root @param {Map<string,{ $:import('cheerio').CheerioAPI }>} pages @param {Node[]} catalog @returns {void} Resolve only references to approved documents or explicit external sources. */
export function writeGraph(root, pages, catalog) {
  const nodes = new Map();
  const contexts = catalog.map(doc => {
    const page = entity(nodes, doc.url, types[doc.category], doc.title);
    page.resourceId = doc.id;
    page.description = doc.summary;
    return { nodes, page, $: pages.get(doc.id).$ };
  });
  // Register all fragments before resolving links to individual briefs from guides.
  for (const ctx of contexts) if (ctx.page.resourceId === '/problems-to-prototypes/') briefs(ctx);
  for (const ctx of contexts) relationships(ctx);
  const graph = { '@context': context, '@graph': [...nodes.values()] };
  writeFileSync(join(root, 'agents/graph.jsonld'), JSON.stringify(graph, null, 2) + '\n');
}
