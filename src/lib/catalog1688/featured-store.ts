import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import type { CatalogResult } from "./model";

export const featuredCategories = ["运动鞋", "服装", "包包", "配饰", "耳机", "家居用品", "美妆工具", "办公用品", "运动用品", "玩具"] as const;
const refreshInterval = 23 * 60 * 60_000;
const retryInterval = 12 * 60 * 60_000;

export function openFeaturedStore(file: string) {
  if (file !== ":memory:") mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS featured_categories (
      category TEXT PRIMARY KEY, payload TEXT, saved_at INTEGER NOT NULL DEFAULT 0,
      attempted_at INTEGER NOT NULL DEFAULT 0
    )`);
  // One-time migration: retry failed initial seeds after diagnostic upgrade, preserving saved listings.
  db.exec("BEGIN IMMEDIATE");
  try {
    const version = Number(db.prepare("PRAGMA user_version").get()?.user_version ?? 0);
    if (version < 1) {
      db.exec("UPDATE featured_categories SET attempted_at=0 WHERE payload IS NULL; PRAGMA user_version=1;");
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    db.close();
    throw error;
  }
  return {
    close: () => db.close(),
    // Persist the claim before contacting the provider, including across restarts.
    claim(category: string, now = Date.now()) {
      return Number(db.prepare(`INSERT INTO featured_categories (category, attempted_at)
        VALUES (?, ?) ON CONFLICT(category) DO UPDATE SET attempted_at=excluded.attempted_at
        WHERE featured_categories.saved_at <= ?
          AND featured_categories.attempted_at <= ?`).run(category, now, now - refreshInterval, now - retryInterval).changes) === 1;
    },
    save(category: string, result: CatalogResult, now = Date.now()) {
      if (!result.offers.length) throw new Error("Empty supplier result");
      db.prepare(`INSERT INTO featured_categories (category,payload,saved_at,attempted_at)
        VALUES (?,?,?,?) ON CONFLICT(category) DO UPDATE SET
        payload=excluded.payload,saved_at=excluded.saved_at,attempted_at=excluded.attempted_at`)
        .run(category, JSON.stringify(result), now, now);
    },
    snapshot() {
      const groups: Record<string, CatalogResult> = {};
      const rows = db.prepare("SELECT category,payload FROM featured_categories WHERE payload IS NOT NULL").all();
      for (const row of rows) {
        if (!featuredCategories.includes(String(row.category) as typeof featuredCategories[number])) continue;
        try {
          const result = JSON.parse(String(row.payload)) as CatalogResult;
          if (Array.isArray(result.offers) && result.offers.length) groups[String(row.category)] = result;
        } catch { /* Ignore damaged individual snapshots. */ }
      }
      const ordered = featuredCategories.flatMap(category => groups[category] ? [groups[category]] : []);
      if (!ordered.length) return null;
      const offers: CatalogResult["offers"] = [];
      const seen = new Set<string>();
      const max = Math.max(...ordered.map(row => row.offers.length));
      for (let i = 0; i < max; i++) for (const row of ordered) {
        const offer = row.offers[i];
        if (offer && !seen.has(offer.id)) { seen.add(offer.id); offers.push(offer); }
      }
      const latest = [...ordered].sort((a,b) => b.fetchedAt.localeCompare(a.fetchedAt));
      return { offers, groups, rates: latest.find(row => Object.keys(row.rates).length)?.rates ?? {}, fetchedAt: latest[0].fetchedAt, page: 1, hasMore: false };
    }
  };
}

let store: ReturnType<typeof openFeaturedStore> | undefined;
export function featuredStore() {
  return store ??= openFeaturedStore(process.env.BUY_CATALOG_DB_PATH || path.join(process.env.DATA_DIR || "/data", "buy-catalog.sqlite"));
}
