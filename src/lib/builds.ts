/**
 * Unity WebGL build discovery. Server-only — this touches the filesystem.
 *
 * Drop an unmodified Unity WebGL export into `public/builds/<name>/` and point
 * a project's `webgl` field at `<name>`. Unity's exporter names every payload
 * after the build, and compresses them depending on the Publishing Settings,
 * so the loader path is discovered rather than hardcoded:
 *
 *   public/builds/neverland/
 *     Build/neverland.loader.js
 *     Build/neverland.data.br
 *     Build/neverland.framework.js.br
 *     Build/neverland.wasm.br
 *     TemplateData/...
 *     index.html
 *
 * If the Build/ folder cannot be read but an index.html is present, the player
 * falls back to embedding Unity's own template in an iframe.
 */

import fs from "node:fs";
import path from "node:path";

export type UnityBuild = {
  slug: string;
  /** Absolute public paths handed straight to createUnityInstance(). */
  loaderUrl: string;
  dataUrl: string;
  frameworkUrl: string;
  codeUrl: string;
  /** Present only when the export includes a streaming assets folder. */
  streamingAssetsUrl?: string;
  companyName: string;
  productName: string;
  productVersion: string;
};

export type EmbeddedBuild =
  | { mode: "unity"; build: UnityBuild }
  | { mode: "iframe"; src: string }
  | null;

const BUILDS_ROOT = path.join(process.cwd(), "public", "builds");

function safeReadDir(dir: string): string[] {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
}

function exists(target: string): boolean {
  try {
    return fs.existsSync(target);
  } catch {
    return false;
  }
}

/**
 * Finds `<prefix><suffix>` allowing for Unity's optional .br / .gz variants.
 * Returns the public URL, or null when that payload is missing.
 */
function findPayload(
  files: string[],
  slug: string,
  prefix: string,
  suffix: string,
): string | null {
  const candidates = [suffix, `${suffix}.br`, `${suffix}.gz`, `${suffix}.unityweb`];
  for (const candidate of candidates) {
    const target = `${prefix}${candidate}`;
    const hit = files.find((f) => f === target);
    if (hit) return `/builds/${slug}/Build/${hit}`;
  }
  return null;
}

export function getUnityBuild(slug: string | undefined): EmbeddedBuild {
  if (!slug) return null;
  // Never let a config value walk out of public/builds.
  if (!/^[a-z0-9._-]+$/i.test(slug)) return null;

  const root = path.join(BUILDS_ROOT, slug);
  if (!exists(root)) return null;

  const buildDir = path.join(root, "Build");
  const files = safeReadDir(buildDir);
  const loader = files.find((f) => f.endsWith(".loader.js"));

  if (loader) {
    const prefix = loader.slice(0, -".loader.js".length);
    const dataUrl = findPayload(files, slug, prefix, ".data");
    const frameworkUrl = findPayload(files, slug, prefix, ".framework.js");
    const codeUrl = findPayload(files, slug, prefix, ".wasm");

    if (dataUrl && frameworkUrl && codeUrl) {
      const hasStreaming = exists(path.join(root, "StreamingAssets"));
      return {
        mode: "unity",
        build: {
          slug,
          loaderUrl: `/builds/${slug}/Build/${loader}`,
          dataUrl,
          frameworkUrl,
          codeUrl,
          ...(hasStreaming
            ? { streamingAssetsUrl: `/builds/${slug}/StreamingAssets` }
            : {}),
          companyName: "By The Sword",
          productName: prefix,
          productVersion: "1.0",
        },
      };
    }
  }

  if (exists(path.join(root, "index.html"))) {
    return { mode: "iframe", src: `/builds/${slug}/index.html` };
  }

  return null;
}

/** Every build folder currently deployed — used to badge cards as playable. */
export function listAvailableBuilds(): Set<string> {
  return new Set(
    safeReadDir(BUILDS_ROOT).filter((entry) => {
      try {
        return fs.statSync(path.join(BUILDS_ROOT, entry)).isDirectory();
      } catch {
        return false;
      }
    }),
  );
}
