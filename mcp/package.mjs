/** Package the public catalog as a portable MCP bundle with matching Registry metadata. */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, utimesSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import template from './manifest.json' with { type: 'json' };

const output = '.mcp-build';
mkdirSync(output, { recursive: true });
const catalog = JSON.parse(readFileSync('dist/agents/catalog.json', 'utf8'));
const documents = catalog.map(doc => {
  const url = new URL(doc.markdown);
  if (url.origin !== new URL(template.homepage).origin || !url.pathname.startsWith('/agents/') || !url.pathname.endsWith('.md')) {
    throw new Error('Unexpected Markdown location for ' + doc.id);
  }
  return { ...doc, text: readFileSync('dist' + url.pathname, 'utf8') };
});
writeFileSync(output + '/documents.json', JSON.stringify(documents));
const releases = process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : [];
const previous = releases.filter(r => /^mcp-v\d+\.\d+\.\d+$/.test(r.tag_name) && !r.draft && !r.prerelease)
  .sort((a, b) => b.tag_name.localeCompare(a.tag_name, 'en', { numeric: true }))[0];
const baseline = previous?.tag_name.slice('mcp-v'.length);
let version = baseline && baseline.localeCompare(template.version, 'en', { numeric: true }) > 0 ? baseline : template.version;
const archive = template.name + '.mcpb';
let bytes = await bundle(version);
// Compare at the previously released version before incrementing, including on retries.
if (baseline === version && previous.assets.find(asset => asset.name === archive)?.digest !== 'sha256:' + digest(bytes)) {
  version = version.replace(/\d+$/, patch => String(Number(patch) + 1));
  bytes = await bundle(version);
}
writeFileSync(output + '/' + archive, bytes);
writeFileSync(output + '/snapshot.sha256', digest(bytes) + '\n');

/** @param {Buffer} data @returns {string} Match GitHub release asset digests. */
function digest(data) {
  return createHash('sha256').update(data).digest('hex');
}

/** @param {string} version @returns {Promise<Buffer>} Bundle exactly the same version into the client manifest and server. */
async function bundle(version) {
  writeFileSync(output + '/manifest.json', JSON.stringify({ ...template, version }, null, 2));
  const { metafile } = await build({
    entryPoints: ['mcp/server.mjs'], platform: 'node', target: 'node22', format: 'cjs',
    bundle: true, metafile: true, loader: { '.jsonld': 'json' }, outfile: output + '/server.cjs',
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
  // Normalize ZIP metadata so identical builds have the same digest across runs.
  const files = ['manifest.json', 'server.cjs', 'THIRD_PARTY.txt'];
  for (const file of files) {
    chmodSync(output + '/' + file, 0o644);
    utimesSync(output + '/' + file, 946684800, 946684800);
  }
  return execFileSync('zip', ['-qX', '-', ...files],
    { cwd: output, env: { ...process.env, TZ: 'UTC' }, maxBuffer: 16 * 1024 * 1024 });
}

const registry = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
  name: 'io.github.wrgr/capability-matters', title: template.display_name,
  description: template.description, version, websiteUrl: template.homepage,
  repository: { url: template.repository.url, source: 'github' },
  packages: [{
    registryType: 'mcpb',
    identifier: template.repository.url + '/releases/download/mcp-v' + version + '/' + archive,
    fileSha256: digest(bytes),
    transport: { type: 'stdio' },
  }],
};
writeFileSync(output + '/server.json', JSON.stringify(registry, null, 2) + '\n');
console.log('Packaged ' + documents.length + ' documents in ' + archive);
