// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { copyFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import type { PluginOption } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

function normalizeBasePath(raw: string | undefined): string {
  const trimmed = (raw ?? "/").trim();
  if (!trimmed || trimmed === "/") return "/";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}/`;
}

const isGithubPages = process.env["GITHUB_PAGES"] === "true";
const basePath = normalizeBasePath(process.env["VITE_BASE_PATH"]);

function githubPagesPostBuildPlugin(): PluginOption {
  let clientOutDir = "dist/client";
  let root = process.cwd();

  return {
    name: "github-pages-static-output",
    apply: "build",
    enforce: "post",
    configResolved(config) {
      root = config.root;
      clientOutDir = config.environments?.["client"]?.build?.outDir ?? "dist/client";
    },
    buildApp: {
      order: "post",
      async handler() {
        const outDir = resolve(root, clientOutDir);
        const shellHtml = join(outDir, "_shell.html");
        const indexHtml = join(outDir, "index.html");
        const notFoundHtml = join(outDir, "404.html");
        const noJekyll = join(outDir, ".nojekyll");
        await copyFile(shellHtml, indexHtml);
        await copyFile(shellHtml, notFoundHtml);
        await writeFile(noJekyll, "");
      },
    },
  };
}

export default defineConfig({
  nitro: isGithubPages
    ? false
    : {
        preset: "node-server",
      },
  plugins: isGithubPages ? [githubPagesPostBuildPlugin()] : [],
  vite: {
    base: basePath,
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isGithubPages
      ? {
          spa: { enabled: true },
          prerender: { enabled: true, crawlLinks: true },
        }
      : {}),
  },
});
