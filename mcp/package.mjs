/** Package the public catalog as a portable MCP bundle with matching Registry metadata. */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import manifest from './manifest.json' with { type: 'json' };

const output = '.mcp-build';
mkdirSync(output, { recursive: true });
const catalog = JSON.parse(readFileSync('dist/agents/catalog.json', 'utf8'));
const documents = catalog.map(doc => {
  const url = new URL(doc.markdown);
  if (url.origin !== new URL(manifest.homepage).origin || !url.pathname.startsWith('/agents/') || !url.pathname.endsWith('.md')) {
    throw new Error('Unexpected Markdown location for ' + doc.id);
  }
  return { ...doc, text: readFileSync('dist' + url.pathname, 'utf8') };
});
writeFileSync(output + '/documents.json', JSON.stringify(documents));
const { metafile } = await build({
  entryPoints: ['mcp/server.mjs'], platform: 'node', target: 'node22', format: 'cjs',
  bundle: true, metafile: true, outfile: output + '/server.cjs',
});

// Include the notices for bundled code without shipping node_modules or any site source.
const dependencies = new Set(Object.keys(metafile.inputs).map(file =>
  file.match(/^.*node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0]).filter(Boolean));
const notices = [];
for (const dir of [...dependencies].sort()) {
  const license = readdirSync(dir).find(file => /^licen[sc]e(\.(txt|md))?$/i.test(file));
  if (!license) throw new Error('Check license for ' + dir);
  notices.push(dir + '\n' + readFileSync(dir + '/' + license, 'utf8'));
}
writeFileSync(output + '/THIRD_PARTY.txt', notices.join('\n\n'));
writeFileSync(output + '/manifest.json', JSON.stringify(manifest, null, 2));
const archive = manifest.name + '.mcpb';
// Write a fresh archive to stdout so a previous build cannot leave stale entries.
const bytes = execFileSync('zip', ['-qX', '-', 'manifest.json', 'server.cjs', 'THIRD_PARTY.txt'],
  { cwd: output, maxBuffer: 16 * 1024 * 1024 });
writeFileSync(output + '/' + archive, bytes);
const registry = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
  name: 'io.github.wrgr/capability-matters', title: manifest.display_name,
  description: manifest.description, version: manifest.version, websiteUrl: manifest.homepage,
  repository: { url: manifest.repository.url, source: 'github' },
  packages: [{
    registryType: 'mcpb',
    identifier: manifest.repository.url + '/releases/download/mcp-v' + manifest.version + '/' + archive,
    fileSha256: createHash('sha256').update(bytes).digest('hex'),
    transport: { type: 'stdio' },
  }],
};
writeFileSync(output + '/server.json', JSON.stringify(registry, null, 2) + '\n');
console.log('Packaged ' + documents.length + ' documents in ' + archive);
