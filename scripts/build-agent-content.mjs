/** Create citable Markdown and discovery files from the public, rendered teaching pages. */
import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { load } from 'cheerio';
import { NodeHtmlMarkdown } from 'node-html-markdown';
import { writeGraph } from "./knowledge-graph.mjs";
import { renderResourceAbout } from '../src/lib/resource-about.mjs';

const converter = new NodeHtmlMarkdown({ bulletMarker: '-', blockElements: ['summary', 'dt', 'dd'] });
const labels = {
  '/': 'Capability Matters',
  '/capability-pipeline/cases.html': 'Capability Pipeline worked cases',
  '/capability-pipeline/simulation.html': 'Capability Pipeline simulation',
};

/** @param {string} path @returns {string} Distinguish activities from guides and case evidence. */
function category(path) {
  if (path.startsWith('/guides/')) return 'Learning guides';
  if (path.startsWith('/prototypes/')) return 'Prototypes';
  if (/^\/case-studies\/.+/.test(path)) return 'Case studies';
  if (['/show-your-work/', '/field-notes/', '/andon/research-brief.html', '/agentic-le/flower-study/'].includes(path)) return 'Readings';
  if (/^\/(agentic-le|andon|llm101|microgpt|rainbow-bug|capability-pipeline)\//.test(path)) return 'Experiments';
  return 'Overview';
}

/** @param {import('cheerio').CheerioAPI} $ @param {URL} url @returns {boolean} Select canonical public resources only. */
function eligible($, url) {
  if ($('meta[name="robots" i]').toArray().some(el => /\b(noindex|none)\b/i.test($(el).attr('content')))) return false;
  if ($('meta[http-equiv="refresh" i]').length) return false;
  const canonical = $('link[rel="canonical"]').attr('href');
  if (canonical && new URL(canonical, url).href !== url.href) return false;
  // React renders Andon's guidance at runtime. Its maintained disclosure is available at build time.
  if (url.pathname === '/andon/') $('main').html(renderResourceAbout('andon'));
  return ['/', '/start-here/'].includes(url.pathname) || $('.resource-about').length > 0;
}

/** @param {import('cheerio').CheerioAPI} $ @param {URL} url @param {Set<string>} paths @returns {string} Retain evidence links and strip UI and inactive pages. */
function markdown($, url, paths) {
  // Preserve authored path filters and evidence markup for the graph.
  const body = ($('main h1,main .resource-about').length ? $('main') : $('body')).clone();
  body.find('h1').each((_, el) => {
    const heading = $(el);
    heading.find('br').replaceWith(' ');
    if (heading.text().trim() === $('head title').text().split(' · ')[0].trim()) heading.remove();
    else heading.replaceWith($('<p>').text(heading.text().trim()));
  });
  body.find('nav[aria-label=Primary],script,style,template,svg,canvas,iframe,dialog,noscript,button,input,textarea,select,[hidden],[aria-hidden=true],.sr-only,.agent-guide .folio,.ask-row,.ask-ai,.ai-critique,.skip,.print-reflection,.paper-contents,.guide-nav,.resource-about>summary,.resource-about-hint').remove();
  body.find('a[href]').each((_, el) => {
    const link = $(el);
    const target = new URL(link.attr('href'), url);
    const local = target.origin === url.origin;
    if (!/^https?:$/.test(target.protocol)
        || (local && !paths.has(target.pathname.replace(/index\.html$/, ''))
          && !['/agents/graph.jsonld', '/agents/catalog.json', '/llms.txt', '/agents/agent-guide.pdf'].includes(target.pathname)
          && !/^\/(papers\/show-your-work|capability-matters-casebook-draft|LENS_Overview_Aug2026)\.pdf$/.test(target.pathname))) {
      link.replaceWith(link.contents());
    } else {
      link.attr('href', target.href);
    }
  });
  body.find('img').each((_, el) => $(el).replaceWith($('<span>').text($(el).attr('alt') || '')));
  body.find('span,dt,dd,summary').after(' ');
  body.find('a + a').before(' ');
  return converter.translate(body.html()).trim();
}

/** @param {string} root @param {URL} site @returns {void} Write the same public corpus for the web and MCP. */
export function buildAgentContent(root, site) {
  const pages = new Map();
  for (const file of globSync('**/*.html', { cwd: root }).sort()) {
    const url = new URL(file.replaceAll('\\', '/').replace(/index\.html$/, ''), site);
    const $ = load(readFileSync(join(root, file)));
    if (eligible($, url)) pages.set(url.pathname, { $, url });
  }
  const paths = new Set(pages.keys());
  const catalog = [];
  for (const [id, { $, url }] of pages) {
    const title = labels[id] || $('head title').text().split(' · ')[0].trim();
    const meta = $('meta[name=description]').attr('content');
    const about = $('.resource-about p').first().text();
    const summary = (id.startsWith('/guides/') || id === '/field-notes/' ? $('.goal,.subhead').first().text() :
      about || meta || '').replace(/\s+/g, ' ').trim();
    const file = 'agents' + id.replace(/\/$/, '/index').replace(/\.html$/, '') + '.md';
    const article = markdown($, url, paths);
    if (!title || !summary || !article) throw new Error('Missing public content for ' + id);
    const text = '# ' + title + '\n\n[Source on Capability Matters](' + url.href + ')\n\n'
      + article + '\n';
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), text);
    catalog.push({ id, title, category: category(id), summary, url: url.href, markdown: new URL(file, site).href });
  }
  writeFileSync(join(root, 'agents/catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
  writeGraph(root, pages, catalog);
  const lines = ['# Capability Matters', '', '> Learning engineering, human capability and system performance.',
    '', 'Cite the source page linked in each document. Keep competing explanations and evidence limits with case claims. Simulations and design proposals do not establish learning outcomes.',
    '', '[How agents use Capability Matters](' + new URL('agents/', site) + ')',
    '', '[Johns Hopkins M.Ed. in Learning Design and Technology](https://education.jhu.edu/masters-programs/master-of-education-in-learning-design-and-technology/)',
    '', '[JSON catalog](' + new URL('agents/catalog.json', site) + ')',
    '', '[Knowledge graph (JSON-LD)](' + new URL('agents/graph.jsonld', site) + ')',
    '', '[Install the offline MCP server](https://github.com/wrgr/capabilitymatters/tree/main/mcp)'];
  for (const group of ['Overview', 'Readings', 'Case studies', 'Experiments', 'Prototypes', 'Learning guides']) {
    lines.push('', '## ' + group, '');
    for (const row of catalog.filter(row => row.category === group)) lines.push('- [' + row.title + '](' + row.markdown + ')');
  }
  writeFileSync(join(root, 'llms.txt'), lines.join('\n') + '\n');
  console.log('Exported ' + catalog.length + ' public documents for agents.');
}
