/**
 * GitHub data access.
 *
 * Every function here fails soft: a rate limit, a private repo or a dead
 * network returns null and the page renders from the curated config in
 * `content.ts` instead. Nothing on this site is allowed to 500 because
 * api.github.com had a bad minute.
 *
 * Set GITHUB_TOKEN in the environment to lift the anonymous 60 req/hour
 * ceiling to 5.000 — strongly recommended on Vercel, where the outbound IP is
 * shared with every other project on the platform.
 */

import { dict } from "./dictionary";
import { LANG_META, type Lang } from "./i18n";

const API = "https://api.github.com";

/** Repo metadata moves rarely; READMEs and releases move even less. */
const REVALIDATE_META = 3600;
const REVALIDATE_CONTENT = 21600;

export type RepoMeta = {
  fullName: string;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  watchers: number;
  openIssues: number;
  topics: string[];
  htmlUrl: string;
  homepage: string | null;
  pushedAt: string;
  createdAt: string;
  license: string | null;
  size: number;
  archived: boolean;
};

export type ReleaseAsset = {
  name: string;
  size: number;
  downloadCount: number;
  url: string;
  kind: AssetKind;
};

export type Release = {
  tag: string;
  name: string;
  publishedAt: string | null;
  body: string;
  url: string;
  prerelease: boolean;
  assets: ReleaseAsset[];
};

export type AssetKind =
  | "windows"
  | "mac"
  | "linux"
  | "android"
  | "archive"
  | "source"
  | "other";

function buildHeaders(accept: string): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "tucanoidev-portfolio",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function request(
  path: string,
  accept: string,
  revalidate: number,
): Promise<Response | null> {
  try {
    const res = await fetch(`${API}${path}`, {
      headers: buildHeaders(accept),
      next: { revalidate },
    });
    if (!res.ok) return null;
    return res;
  } catch {
    return null;
  }
}

async function getJson<T>(
  path: string,
  revalidate: number,
): Promise<T | null> {
  const res = await request(path, "application/vnd.github+json", revalidate);
  if (!res) return null;
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

type RawRepo = {
  full_name: string;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  subscribers_count?: number;
  watchers_count: number;
  open_issues_count: number;
  topics?: string[];
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  created_at: string;
  license?: { spdx_id?: string | null } | null;
  size: number;
  archived: boolean;
};

export async function getRepo(fullName: string): Promise<RepoMeta | null> {
  const raw = await getJson<RawRepo>(`/repos/${fullName}`, REVALIDATE_META);
  if (!raw) return null;
  return {
    fullName: raw.full_name,
    name: raw.name,
    description: raw.description,
    language: raw.language,
    stars: raw.stargazers_count ?? 0,
    forks: raw.forks_count ?? 0,
    watchers: raw.subscribers_count ?? raw.watchers_count ?? 0,
    openIssues: raw.open_issues_count ?? 0,
    topics: raw.topics ?? [],
    htmlUrl: raw.html_url,
    homepage: raw.homepage || null,
    pushedAt: raw.pushed_at,
    createdAt: raw.created_at,
    license: raw.license?.spdx_id && raw.license.spdx_id !== "NOASSERTION"
      ? raw.license.spdx_id
      : null,
    size: raw.size ?? 0,
    archived: !!raw.archived,
  };
}

/** Language byte breakdown, normalised to percentages. */
export async function getLanguages(
  fullName: string,
): Promise<{ name: string; pct: number }[]> {
  const raw = await getJson<Record<string, number>>(
    `/repos/${fullName}/languages`,
    REVALIDATE_META,
  );
  if (!raw) return [];
  const total = Object.values(raw).reduce((sum, n) => sum + n, 0);
  if (!total) return [];
  return Object.entries(raw)
    .map(([name, bytes]) => ({ name, pct: (bytes / total) * 100 }))
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 6);
}

function classifyAsset(name: string): AssetKind {
  const lower = name.toLowerCase();
  if (/\.(exe|msi)$/.test(lower)) return "windows";
  if (/\.(dmg|pkg)$/.test(lower)) return "mac";
  if (/\.(appimage|deb|rpm)$/.test(lower)) return "linux";
  if (/\.(apk|aab)$/.test(lower)) return "android";
  if (/(win|windows|win64|win32)/.test(lower)) return "windows";
  if (/(mac|osx|darwin)/.test(lower)) return "mac";
  if (/(linux|ubuntu)/.test(lower)) return "linux";
  if (/(source|src)\.(zip|tar\.gz)$/.test(lower)) return "source";
  if (/\.(zip|7z|rar|tar|gz)$/.test(lower)) return "archive";
  return "other";
}

type RawRelease = {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  body: string | null;
  html_url: string;
  prerelease: boolean;
  draft: boolean;
  assets?: {
    name: string;
    size: number;
    download_count: number;
    browser_download_url: string;
  }[];
};

export async function getReleases(fullName: string): Promise<Release[]> {
  const raw = await getJson<RawRelease[]>(
    `/repos/${fullName}/releases?per_page=10`,
    REVALIDATE_CONTENT,
  );
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((r) => !r.draft)
    .map((r) => ({
      tag: r.tag_name,
      name: r.name || r.tag_name,
      publishedAt: r.published_at,
      body: r.body || "",
      url: r.html_url,
      prerelease: r.prerelease,
      assets: (r.assets ?? []).map((a) => ({
        name: a.name,
        size: a.size,
        downloadCount: a.download_count,
        url: a.browser_download_url,
        kind: classifyAsset(a.name),
      })),
    }));
}

/**
 * README as HTML, rendered by GitHub itself so relative image links and
 * task lists come out right without pulling in a markdown toolchain.
 * GitHub sanitises its own output; `scrubHtml` is a second pass because this
 * string goes through dangerouslySetInnerHTML.
 */
export async function getReadmeHtml(
  fullName: string,
): Promise<string | null> {
  const res = await request(
    `/repos/${fullName}/readme`,
    "application/vnd.github.html+json",
    REVALIDATE_CONTENT,
  );
  if (!res) return null;
  try {
    return scrubHtml(await res.text());
  } catch {
    return null;
  }
}

/** Belt-and-braces removal of anything executable from third-party HTML. */
export function scrubHtml(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|form|link|meta)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|iframe|object|embed|form|link|meta)\b[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "")
    .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');
}

export type UserProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  followers: number;
  publicRepos: number;
  location: string | null;
  htmlUrl: string;
};

export async function getUser(login: string): Promise<UserProfile | null> {
  const raw = await getJson<{
    login: string;
    name: string | null;
    bio: string | null;
    avatar_url: string;
    followers: number;
    public_repos: number;
    location: string | null;
    html_url: string;
  }>(`/users/${login}`, REVALIDATE_META);
  if (!raw) return null;
  return {
    login: raw.login,
    name: raw.name,
    bio: raw.bio,
    avatarUrl: raw.avatar_url,
    followers: raw.followers ?? 0,
    publicRepos: raw.public_repos ?? 0,
    location: raw.location,
    htmlUrl: raw.html_url,
  };
}

/** GitHub's auto-generated social card — a usable cover with zero art assets. */
export function socialCard(fullName: string): string {
  return `https://opengraph.githubassets.com/1/${fullName}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unit]}`;
}

export function formatDate(iso: string | null, lang: Lang): string {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat(LANG_META[lang].intlLocale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

/** Platform names are the same everywhere; only the three generic ones aren't. */
export function assetLabel(kind: AssetKind, lang: Lang): string {
  const t = dict(lang).asset;
  switch (kind) {
    case "archive":
      return t.archive;
    case "source":
      return t.source;
    case "other":
      return t.other;
    case "windows":
      return "Windows";
    case "mac":
      return "macOS";
    case "linux":
      return "Linux";
    case "android":
      return "Android";
  }
}
