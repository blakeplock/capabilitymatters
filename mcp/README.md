# Capability Matters for agents

The read-only MCP server lets agents search and cite an offline snapshot of public Capability Matters material. Its Registry name is `io.github.wrgr/capability-matters`.

## Install

Download [capability-matters.mcpb](https://github.com/wrgr/capabilitymatters/releases/latest/download/capability-matters.mcpb) from the [GitHub release](https://github.com/wrgr/capabilitymatters/releases/latest) and open it in a client that supports MCP bundles. The bundle uses Node.js 22.12 or newer. It includes its dependencies and needs no API key.

For Codex, run these commands from the download directory on macOS or Linux with Node and Codex on your path.

```sh
unzip capability-matters.mcpb -d capability-matters
codex mcp add capability-matters -- node "$PWD/capability-matters/server.cjs"
codex mcp get capability-matters
```

Keep the extracted folder in place. In a new session, try “Find the I-PASS case in Capability Matters. What does its evidence establish, what remains uncertain, and where can I read the sources?”

Other stdio clients can run `node` with the absolute path to `server.cjs` as the only argument. To remove the registration from Codex, run `codex mcp remove capability-matters`.

## What agents can read

- `search` takes a short keyword query and returns ranked titles, summaries, IDs, categories and source URLs. Optional `category` and `limit` narrow results.
- `fetch` takes a result ID such as `/case-studies/therac-25/`. For long documents pass the returned `nextOffset` as `offset` until it is null.
- MCP resources provide the full Markdown by URI. Cite the original HTML URL in the document. Keep evidence limits and alternative explanations with the claims.

The server has no tools to run labs, write files, read notebooks or fetch arbitrary URLs. Interactive resources include authored instructions and static text. Use the original website for live controls. The production build regenerates [llms.txt](https://capabilitymatters.org/llms.txt) and the [catalog](https://capabilitymatters.org/agents/catalog.json). The exporter skips redirects, aliases, noindex pages and standalone research artifacts. Each bundle is an offline snapshot. New releases appear automatically. Installed clients keep their existing snapshot until you install an update.

## Build and publish

From the repository root with Node 22.12+, Python 3, zip and unzip installed, run the following.

```sh
npm ci
npm run build
npm run build:mcp
npm run test:mcp
```

The build uses Cheerio and node-html-markdown to extract the rendered pages. esbuild packages the MCP TypeScript SDK, Zod and the public documents into `.mcp-build/server.cjs`. The test starts the extracted archive with the SDK client and checks its content and access boundaries.

## Automatic releases

A push to `main` runs **Deploy Astro site to gh-pages**. The workflow builds the site once, packages those same documents and tests the archive before deploying. It waits for [the public bundle checksum](https://capabilitymatters.org/agents/snapshot.sha256) to match, then publishes the archive and Registry metadata through GitHub OIDC. Deployments run one at a time.

The version in `mcp/manifest.json` is the minimum release version. The packager compares the archive at the last released version with the GitHub asset digest. A change increments the patch number. Identical archives reuse the existing release and verify its Registry entry. Raise the minimum explicitly for a new major or minor release.

To retry a Registry failure, rerun the failed job. For a full reconciliation, manually dispatch the deployment on the current `main`. The publication workflow verifies existing bytes before retrying registration and stops on conflicting hashes. To reproduce automatic version selection locally, provide the public release history.

```sh
gh api --paginate 'repos/wrgr/capabilitymatters/releases?per_page=100' | jq -s 'add // []' > /tmp/capability-matters-releases.json
npm run build:mcp -- /tmp/capability-matters-releases.json
npm run test:mcp
```
