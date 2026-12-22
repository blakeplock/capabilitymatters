/** Serve an offline snapshot of public Capability Matters documents over read-only MCP stdio. */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import manifest from '../.mcp-build/manifest.json' with { type: 'json' };
import graph from '../dist/agents/graph.jsonld';
import documents from '../.mcp-build/documents.json' with { type: 'json' };

const server = new McpServer({ name: manifest.name, version: manifest.version }, {
  instructions: 'Search Capability Matters, then fetch a document by id. Use connections to trace citations and related resources. Cite the canonical source URL. Preserve evidence limits and distinguish simulations from observed outcomes.',
});
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const byId = new Map(documents.map(doc => [doc.id, doc]));

/** @param {string} text @returns {string} Normalize punctuation in names such as I-PASS. */
function normalize(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const index = documents.map(({ id, title, url, summary, category, text }) => ({
  result: { id, title, url, category, summary },
  title: normalize(title), summary: normalize(summary + ' ' + category),
  body: normalize(text.replace(/\]\(https?:\/\/[^)]+\)/g, ']')),
}));

/** @param {object} payload @returns {{content:object[],structuredContent:object}} Support both text and structured clients. */
function response(payload) {
  return { content: [{ type: 'text', text: JSON.stringify(payload) }], structuredContent: payload };
}

server.registerTool('search', {
  description: manifest.tools[0].description + ' Use short keywords. Returns IDs for fetch and canonical citation URLs.',
  annotations,
  inputSchema: {
    query: z.string().trim().min(1).max(256),
    category: z.enum([...new Set(documents.map(doc => doc.category))]).optional(),
    limit: z.number().int().min(1).max(20).default(8),
  },
}, ({ query, category, limit }) => {
  const phrase = normalize(query);
  if (!phrase) return response({ results: [] });
  const keywords = phrase.split(' ').filter(term => !/^(a|an|the|to|for|in|of|and|on|with|about)$/.test(term));
  const terms = [...new Set(keywords.length ? keywords : [phrase])];
  const ranked = [];
  for (const row of index) {
    if (category && row.result.category !== category) continue;
    // Boost exact phrases and titles so a case outranks directories linking to it.
    let score = row.title === phrase ? 100 : row.title.includes(phrase) ? 40 : row.body.includes(phrase) ? 10 : 0;
    for (const term of terms) {
      const match = new RegExp('(?:^| )' + term + '(?: |$)');
      score += match.test(row.title) ? 8 : match.test(row.summary) ? 4 : match.test(row.body) ? 1 : 0;
    }
    if (score) ranked.push({ score, result: row.result });
  }
  return response({ results: ranked.sort((a, b) => b.score - a.score).slice(0, limit).map(row => row.result) });
});

server.registerTool('fetch', {
  description: manifest.tools[1].description + ' Use the exact id from search. For long documents, pass nextOffset as offset to continue.',
  annotations,
  inputSchema: {
    id: z.string().min(1).max(512),
    offset: z.number().int().nonnegative().default(0),
  },
}, ({ id, offset }) => {
  const doc = byId.get(id);
  if (!doc) return { isError: true, content: [{ type: 'text', text: 'Unknown document. Use an id from search.' }] };
  if (offset >= doc.text.length) return { isError: true, content: [{ type: 'text', text: 'Offset outside document.' }] };
  const limit = offset + 16000;
  const paragraph = doc.text.lastIndexOf('\n\n', limit);
  const end = doc.text.length <= limit ? doc.text.length : paragraph > offset ? paragraph : limit;
  return response({
    id, title: doc.title, url: doc.url, text: doc.text.slice(offset, end), metadata: { category: doc.category },
    nextOffset: end < doc.text.length ? end : null,
  });
});

for (const doc of documents) {
  const mimeType = 'text/markdown';
  server.registerResource(doc.id, doc.markdown, { title: doc.title, description: doc.summary, mimeType },
    () => ({ contents: [{ uri: doc.markdown, text: doc.text, mimeType }] }));
}

const graphUri = graph['@context']['@vocab'].slice(0, -1);
const graphType = 'application/ld+json';
server.registerResource('knowledge-graph', graphUri, {
  title: 'Capability Matters knowledge graph', mimeType: graphType,
  description: 'Teaching paths, public resources, design briefs, case competencies and references.',
}, () => ({ contents: [{ uri: graphUri, mimeType: graphType, text: JSON.stringify(graph) }] }));

const nodes = new Map(graph['@graph'].map(node => [node['@id'], node]));
const predicates = Object.keys(graph['@context']).filter(key => graph['@context'][key]['@container'] === '@set');

/** @param {object} node @returns {object} Keep document IDs usable by fetch and graph-only identifiers usable by connections. */
function describe(node) {
  return { id: node.resourceId || node['@id'], type: node['@type'], name: node.name, url: node['@id'] };
}

server.registerTool('connections', {
  description: manifest.tools[2].description + ' Pass a search id, a graph URL or a competency code such as D3. Evidence anchors motivate a design and do not validate it.',
  annotations,
  inputSchema: {
    id: z.string().min(1).max(2048),
    relation: z.enum(predicates).optional(),
    offset: z.number().int().nonnegative().default(0),
  },
}, ({ id, relation, offset }) => {
  const node = nodes.get(byId.get(id)?.url || id) || nodes.get(graphUri + '#' + id);
  if (!node) return { isError: true, content: [{ type: 'text', text: 'Unknown graph node. Use an id from search or connections.' }] };
  const results = [];
  for (const source of nodes.values()) {
    for (const key of relation ? [relation] : predicates) {
      for (const target of source[key] || []) {
        if (source !== node && target !== node['@id']) continue;
        results.push({
          relation: key, direction: source === node ? 'outgoing' : 'incoming',
          neighbor: describe(source === node ? nodes.get(target) : source),
          sourcePage: source.sourcePage || source['@id'],
        });
      }
    }
  }
  results.sort((a, b) => a.direction === b.direction ? 0 : a.direction === 'outgoing' ? -1 : 1);
  return response({
    node: describe(node), scopeLimit: node.scopeLimit, disclosures: node.disclosures,
    competingReadings: node.competingReadings, connections: results.slice(offset, offset + 20),
    nextOffset: offset + 20 < results.length ? offset + 20 : null,
  });
});

server.connect(new StdioServerTransport()).catch(error => {
  console.error('Capability Matters failed to start', error);
  process.exitCode = 1;
});
