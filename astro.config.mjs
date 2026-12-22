// @ts-check
import { defineConfig } from "astro/config";
import { buildAgentContent } from "./scripts/build-agent-content.mjs";
import mdx from "@astrojs/mdx";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Deployed to https://capabilitymatters.org via the gh-pages workflow. `site` + `base`
// keep canonical URLs and agent exports rooted at the custom domain.
const site = "https://capabilitymatters.org";
export default defineConfig({
  site,
  base: "/",
  redirects: { "/prototypes": "/problems-to-prototypes/?workingPrototype=true" },
  integrations: [mdx(), {
    name: "required-resource-guidance",
    hooks: {
      // Check the actual output, including standalone HTML and newly added routes.
      "astro:build:done": ({dir}) => {
        execFileSync("python3", [fileURLToPath(new URL("./scripts/check-resource-guidance.py", import.meta.url)),
          "--root", fileURLToPath(dir)], {stdio: "inherit"});
        buildAgentContent(fileURLToPath(dir), new URL(site));
      },
    },
  }],
});
