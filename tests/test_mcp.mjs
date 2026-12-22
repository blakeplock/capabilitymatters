/** Check content boundaries and exercise the distributed archive with the official MCP client. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const root = process.argv[2] || '.mcp-build';
const catalog = JSON.parse(readFileSync('dist/agents/catalog.json', 'utf8'));
const discovery = readFileSync('dist/llms.txt', 'utf8');

test('canonical public pages have discoverable, citable Markdown', () => {
  assert.equal(new Set(catalog.map(d => d.markdown)).size, catalog.length);
  assert.equal(new Set(catalog.map(d => d.url)).size, catalog.length);
  const guides = JSON.parse(readFileSync('src/data/learning-guides.json', 'utf8'));
  for (const guide of guides) assert.ok(catalog.some(d => d.id === '/guides/' + guide.id + '/'));
  for (const doc of catalog) {
    assert.ok(discovery.includes('](' + doc.markdown + ')'));
    assert.equal(doc.url, 'https://capabilitymatters.org' + doc.id);
    const text = readFileSync('dist' + new URL(doc.markdown).pathname, 'utf8');
    assert.ok(text.includes('](' + doc.url + ')'));
    assert.doesNotMatch(text, /<script|claude\.ai\/new|about\/what-you-will-do|candidate\.html|\/replay\/artifacts|localhost:|\/Users\//i);
    if (doc.category === 'Case studies') assert.match(text, /## Sources and evidence/);
  }
  assert.doesNotMatch(discovery, /\/agents\/(about|welcome|motivation|agentic-le\/(index\.md|record|replay|cases|product|paper))\b/);
});

test('installed MCP bundle advertises verified read-only tools and serves only public resources', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'cm-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const registry = JSON.parse(readFileSync(join(root, 'server.json'), 'utf8'));
  const archive = join(root, 'capability-matters.mcpb');
  assert.equal(createHash('sha256').update(readFileSync(archive)).digest('hex'), registry.packages[0].fileSha256);
  execFileSync('unzip', ['-q', archive, '-d', dir]);
  const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
  assert.equal(registry.version, manifest.version);
  assert.ok(registry.description.length <= 100);
  const client = new Client({ name: 'capability-matters-test', version: '1.0.0' });
  const config = manifest.server.mcp_config;
  await client.connect(new StdioClientTransport({
    command: config.command, args: config.args.map(arg => arg.replace('${__dirname}', dir)), cwd: dir,
  }));
  t.after(() => client.close());
  assert.equal(client.getServerVersion().version, registry.version);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(tool => tool.name).sort(), ['fetch', 'search']);
  assert.ok(tools.every(tool => tool.annotations.readOnlyHint && !tool.annotations.openWorldHint));
  const { resources } = await client.listResources();
  assert.deepEqual(resources.map(row => row.uri).sort(), catalog.map(row => row.markdown).sort());
  const search = await client.callTool({ name: 'search', arguments: { query: 'Therac 25', limit: 1 } });
  const [hit] = search.structuredContent.results;
  assert.equal(hit.id, '/case-studies/therac-25/');
  const result = await client.callTool({ name: 'fetch', arguments: { id: hit.id } });
  const doc = JSON.parse(result.content[0].text);
  assert.match(doc.text, /Competing readings[\s\S]*What this case does not show[\s\S]*Leveson/);
  assert.equal(doc.url, hit.url);
  const denied = await client.callTool({ name: 'fetch', arguments: { id: '../../package.json' } });
  assert.equal(denied.isError, true);
  await assert.rejects(client.readResource({ uri: 'file:///etc/hosts' }));
  const guide = await client.callTool({ name: 'search', arguments: { query: 'Andon', category: 'Learning guides' } });
  assert.equal(guide.structuredContent.results[0].id, '/guides/andon/');
  const paper = catalog.find(row => row.id === '/show-your-work/');
  let text = '', offset = 0;
  do {
    const page = await client.callTool({ name: 'fetch', arguments: { id: paper.id, offset } });
    text += page.structuredContent.text;
    offset = page.structuredContent.nextOffset;
    assert.ok(offset === null || offset === text.length);
  } while (offset !== null);
  const resource = await client.readResource({ uri: paper.markdown });
  assert.equal(text, resource.contents[0].text);
  assert.equal(text, readFileSync('dist/agents/show-your-work/index.md', 'utf8'));
});

test('rebuilds reuse identical releases and increment once on a content change', t => {
  const dir = mkdtempSync(join(tmpdir(), 'cm-rebuild-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync('mcp', join(dir, 'mcp'), { recursive: true });
  cpSync('dist/agents', join(dir, 'dist/agents'), { recursive: true });
  symlinkSync(resolve('node_modules'), join(dir, 'node_modules'), 'dir');
  const history = [];
  /** @returns {{version:string,hash:string}} Simulate the release API with prior bundle digests. */
  function rebuild() {
    writeFileSync(join(dir, 'history.json'), JSON.stringify(history));
    execFileSync(process.execPath, ['mcp/package.mjs', 'history.json'], { cwd: dir });
    const record = JSON.parse(readFileSync(join(dir, '.mcp-build/server.json'), 'utf8'));
    const hash = readFileSync(join(dir, '.mcp-build/snapshot.sha256'), 'utf8').trim();
    assert.equal(hash, record.packages[0].fileSha256);
    return { version: record.version, hash };
  }
  const first = rebuild();
  const release = {
    tag_name: 'mcp-v' + first.version,
    assets: [{ name: 'capability-matters.mcpb', digest: 'sha256:' + first.hash }],
  };
  history.push(release, { tag_name: 'mcp-v99.0.0', draft: true }, { tag_name: 'other-v9.0.0' });
  assert.deepEqual(rebuild(), first);
  appendFileSync(join(dir, 'dist/agents/index.md'), '\nA new public claim.\n');
  const next = rebuild();
  assert.equal(next.version, first.version.replace(/\d+$/, n => String(Number(n) + 1)));
  assert.notEqual(next.hash, first.hash);
  history.push({ tag_name: 'mcp-v' + next.version, assets: [{ ...release.assets[0], digest: 'sha256:' + next.hash }] });
  assert.deepEqual(rebuild(), next);
});
