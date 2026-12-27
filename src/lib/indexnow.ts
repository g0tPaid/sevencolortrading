/**
 * Tells Bing and the other IndexNow search engines when a public page is
 * added, changed or removed. Google does not use IndexNow.
 *
 * Each check compares the live sitemap with what was last reported, so every
 * way of publishing (News, shop, code changes) is covered without extra steps.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/** Public by design: search engines read it from /<key>.txt to confirm the site is ours. */
export const INDEXNOW_KEY = "2dea14c186f90873c40b4cb24d90023f";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const SITE = "https://sourcing.center";
/** IndexNow accepts at most this many addresses in one message. */
const MAX_URLS = 10_000;
/** A page must be missing this many checks in a row before it is reported as removed. */
const MISSING_CHECKS = 2;

export type SitemapEntry = { url: string; lastmod?: string };
type Seen = { mark: string; missing?: number };
export type IndexNowState = { pages: Record<string, Seen> };

export function parseSitemap(xml: string): SitemapEntry[] {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].flatMap(([, block]) => {
    const url = /<loc>([^<]+)<\/loc>/.exec(block)?.[1]?.trim().replace(/&amp;/g, "&");
    if (!url || new URL(url).origin !== SITE) return [];
    return [{ url, lastmod: /<lastmod>([^<]+)<\/lastmod>/.exec(block)?.[1]?.trim() }];
  });
}

/** Fingerprint of what a visitor reads, so new build file names do not count as a change. */
export function pageMark(html: string): string | undefined {
  const main = /<main[\s\S]*<\/main>/i.exec(html)?.[0];
  if (!main) return undefined;
  const title = /<title>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "";
  const text = main
    .replace(/<(script|style|template)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return "text:" + createHash("sha256").update(`${title}\n${text}`).digest("hex").slice(0, 24);
}

export type Deps = {
  /** Reads a page of this site by path. */
  read: (path: string) => Promise<{ status: number; body: string }>;
  /** Sends addresses to IndexNow and returns the HTTP status. */
  submit: (urls: string[]) => Promise<number>;
  load: () => IndexNowState | null;
  save: (state: IndexNowState) => void;
};

/**
 * One check. The first ever check only records what exists: IndexNow asks sites
 * not to report pages that have not changed.
 * Pages without a date in the sitemap are compared by their text, only when
 * `compareText` is set, because they can only change when the site restarts.
 */
export async function checkIndexNow(deps: Deps, compareText: boolean): Promise<string[]> {
  const sitemap = await deps.read("/sitemap.xml");
  const entries = sitemap.status === 200 ? parseSitemap(sitemap.body) : [];
  if (!entries.length) throw new Error("sitemap unavailable");

  const before = deps.load();
  const next: IndexNowState = { pages: {} };
  const report: string[] = [];

  for (const { url, lastmod } of entries) {
    const known = before?.pages[url];
    let mark = lastmod ? `date:${lastmod}` : known?.mark;
    if (!lastmod && (compareText || !known)) {
      const page = await deps.read(new URL(url).pathname);
      mark = (page.status === 200 ? pageMark(page.body) : undefined) ?? known?.mark;
    }
    // Unreadable and never seen: leave it for the next check.
    if (!mark) continue;
    next.pages[url] = { mark };
    if (before && known?.mark !== mark) report.push(url);
  }

  const listed = new Set(entries.map((entry) => entry.url));
  for (const [url, known] of Object.entries(before?.pages ?? {})) {
    if (listed.has(url)) continue;
    const missing = (known.missing ?? 0) + 1;
    if (missing >= MISSING_CHECKS) {
      // Only report it when the page itself is really gone or moved.
      const { status } = await deps.read(new URL(url).pathname);
      if (status === 404 || status === 410 || (status >= 300 && status < 400)) {
        report.push(url);
        continue;
      }
    }
    next.pages[url] = { mark: known.mark, missing: Math.min(missing, MISSING_CHECKS) };
  }

  const urls = report.slice(0, MAX_URLS);
  if (urls.length) {
    const status = await deps.submit(urls);
    // Not saved, so the same pages are tried again at the next check.
    if (status !== 200 && status !== 202) throw new Error(`IndexNow answered ${status}`);
  }
  deps.save(next);
  return urls;
}

function stateFile(): string {
  return path.join(process.env.ANALYTICS_DATA_DIR || process.env.DATA_DIR || "/data", "indexnow.json");
}

function liveDeps(): Deps {
  const base = `http://127.0.0.1:${process.env.PORT || 3000}`;
  return {
    async read(pathname) {
      const res = await fetch(base + pathname, {
        redirect: "manual",
        cache: "no-store",
        signal: AbortSignal.timeout(20_000),
      });
      return { status: res.status, body: await res.text() };
    },
    async submit(urls) {
      const res = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: new URL(SITE).host, key: INDEXNOW_KEY, urlList: urls }),
        cache: "no-store",
        signal: AbortSignal.timeout(20_000),
      });
      return res.status;
    },
    load() {
      const file = stateFile();
      if (!fs.existsSync(file)) return null;
      return JSON.parse(fs.readFileSync(file, "utf8")) as IndexNowState;
    },
    save(state) {
      const file = stateFile();
      fs.writeFileSync(`${file}.tmp`, JSON.stringify(state), "utf8");
      fs.renameSync(`${file}.tmp`, file);
    },
  };
}

/** Runs only on the live site. Set INDEXNOW=0 to switch it off. */
export function indexNowEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.RAILWAY_ENVIRONMENT_NAME === "production" && env.INDEXNOW !== "0";
}

export function startIndexNow(): void {
  const runtime = globalThis as typeof globalThis & { __scIndexNow?: boolean };
  if (!indexNowEnabled() || runtime.__scIndexNow) return;
  runtime.__scIndexNow = true;

  const deps = liveDeps();
  let textChecked = false;
  let running = false;
  const run = async () => {
    if (running) return;
    running = true;
    try {
      const urls = await checkIndexNow(deps, !textChecked);
      textChecked = true;
      console.warn(`[indexnow] ${urls.length} page(s) reported`);
    } catch (error) {
      console.error(`[indexnow] check failed: ${error instanceof Error ? error.message : "unknown"}`);
    } finally {
      running = false;
    }
  };
  // Wait until a new version is receiving visitors, then check every hour.
  setTimeout(run, 3 * 60_000).unref();
  setInterval(run, 60 * 60_000).unref();
}
