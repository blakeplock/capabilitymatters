# Capability Matters for agents

The read-only MCP server lets agents search and cite an offline snapshot of public Capability Matters material. Its Registry name is `io.github.wrgr/capability-matters`.

[Walk through the Andon example](https://capabilitymatters.org/agents/) · [Download the two-page PDF](https://capabilitymatters.org/agents/agent-guide.pdf) · [Official MCP Registry record](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.wrgr%2Fcapability-matters/versions/latest)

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
- `connections` accepts a resource ID, a graph node URL or a competency code such as `D3`. Filter by `relation` or use the returned `nextOffset` to continue. Each result includes the direction, neighboring node and public source page.
- MCP resources provide the full Markdown by URI. Cite the original HTML URL in the document. Keep evidence limits and alternative explanations with the claims.

The server has no tools to run labs, write files, read notebooks or fetch arbitrary URLs. Interactive resources include authored instructions and static text. Use the original website for live controls. The production build regenerates [llms.txt](https://capabilitymatters.org/llms.txt) and the [catalog](https://capabilitymatters.org/agents/catalog.json). The exporter skips redirects, aliases, noindex pages and standalone research artifacts. Each bundle is an offline snapshot. New releases appear automatically. Installed clients keep their existing snapshot until you install an update.

## Knowledge graph

The [JSON-LD graph](https://capabilitymatters.org/agents/graph.jsonld) is a downloadable release asset and an offline MCP resource at the same URI. The inline context maps each relationship to an IRI. A document’s `resourceId` works with `fetch`. Its canonical URL identifies the graph node. For example, look up `/case-studies/toyota-production-system-andon-cord/`, inspect its citations, then follow the incoming link from `/andon/` to its learning guide.

The Learning Map provides path membership. Each guide supplies its suggested next guides. Cases identify primary and secondary competencies, comparisons, subjects and linked sources. Briefs identify relevant exercises and evidence anchors. These motivate a design without establishing its effectiveness. The exporter preserves public disclosures and scope limits and omits targets excluded from the public catalog. The graph uses authored relationships and does not infer similarity or crawl referenced sites.

For program details see the Johns Hopkins [M.Ed. in Learning Design and Technology](https://education.jhu.edu/masters-programs/master-of-education-in-learning-design-and-technology/) and [LENS concentration](https://education.jhu.edu/masters-programs/master-of-education-in-learning-design-and-technology/learning-engineering-next-generation-systems-concentration/).

## Proposal for linking case studies from external knowledge graphs

**Draft for discussion.** This proposal grants no permissions and changes no
existing license, identifier or export format.

A reader looking up [feedback loop](https://id.i2idl.org/concepts/feedback-loop)
in the I2IDL Glossary of Digital Learning could follow a link to the
[Andon case](https://capabilitymatters.org/case-studies/toyota-production-system-andon-cord/).
The glossary would explain why its editors chose the case. Readers would go
to Capability Matters for the narrative, competing interpretations, sources
and limits of the evidence.

### What a consuming glossary needs

- **Identity.** Use the canonical HTML URL as the graph identifier and keep
  the catalog ID for MCP retrieval. Document how long these identifiers persist.
  When a case moves, redirect its old URL and identify its replacement. Mark
  withdrawn cases as retired and avoid reusing their identifiers.
- **Updates.** Associate the catalog and graph with the same release tag and
  publication date. Include a case revision date or revision identifier so
  consumers can flag changed cases for review. A matching catalog snapshot
  alongside the existing graph release asset would allow offline comparisons.
- **Credit.** Supply a preferred credit line, source URL, applicable license
  URI and any required notices. Keep rights metadata attached to the exported
  record or dataset it describes, with explicit exceptions for individual
  records and fields. Make those terms available in offline releases too.

### A limited licensing option

Would the rights holders consider [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
for a designated set of original metadata? A first release could cover titles,
short descriptions, categories and identifiers. Where rights allow, it could
also include authored relationships, competency associations and scope notes.

Please identify which fields consumers may cache, index, translate, transform
into RDF or JSON-LD and redistribute through websites, APIs, MCP tools and
offline datasets, including commercial applications. Consumers would carry
forward attribution, source and license links, preserve required notices and
identify changes such as translations.

The proposal excludes case narratives, software, media, quotations and
third-party works. A license on a metadata record would apply only to its
designated fields. If coverage is unclear, the pilot would use a link and
an independently written editorial note and omit imported descriptions.

### Who asserts the relationship?

The glossary would publish and maintain its own mapping. For example, this
illustrative JSON-LD uses a proposed I2IDL predicate.

```json
{
  "@context": { "i2idl": "https://id.i2idl.org/relations/" },
  "@id": "https://id.i2idl.org/concepts/feedback-loop",
  "i2idl:illustratedBy": {
    "@id": "https://capabilitymatters.org/case-studies/toyota-production-system-andon-cord/"
  }
}
```

The glossary would record the mapping publisher, rationale, source release
and review date. The link expresses an editorial judgment about an example.
It implies neither endorsement by Capability Matters nor proof that an
intervention works. Any reciprocal link would require independent review
by Capability Matters. No partner-specific API is needed.

### Suggested pilot

| Case | Potential concepts for editorial review |
| --- | --- |
| Toyota Andon | Feedback loop, continuous improvement, systems thinking |
| Therac-25 | Systems thinking, control theory, design decision-making |
| I-PASS | Decision support, cross-domain collaboration, evidence-based practice |

For each mapping, check that the catalog and graph resolve to the same case,
that the reader can reach its evidence and limitations, and that the credit
and mapping author remain visible in both web and machine-readable outputs.
Compare two snapshots to verify that changed cases prompt review and retired
links disappear from active recommendations.

## Build and publish

From the repository root with Node 22.12+, Python 3, zip and unzip installed, run the following.

```sh
npm ci
npm run build
npm run build:mcp
npm run test:mcp
```

Run `node scripts/print-agent-guide.mjs` after the site build to print the walkthrough. Use Playwright Chromium or set `CHROME_BINARY` to an installed Chrome executable. The deployment runs this check automatically and publishes the PDF and graph alongside the bundle.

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
