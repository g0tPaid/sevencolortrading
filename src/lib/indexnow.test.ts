import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { INDEXNOW_KEY, checkIndexNow, indexNowEnabled, pageMark, parseSitemap, type IndexNowState } from "./indexnow";

const S = "https://sourcing.center";
const html = (text: string, build = "a") =>
  `<title>T</title><script src="/${build}.js"></script><main class="${build}"><p>${text}</p></main>`;

function site() {
  const world = {
    dated: { "/news/a": "2026-12-01" } as Record<string, string>,
    pages: { "/pricing": html("5%") } as Record<string, string>,
    status: {} as Record<string, number>,
    sitemapStatus: 200,
    answer: 200,
    state: null as IndexNowState | null,
    sent: [] as string[][],
  };
  const run = (text = true) =>
    checkIndexNow(
      {
        read: async (p) => {
          if (p === "/sitemap.xml") {
            const rows = [
              ...Object.entries(world.dated).map(([u, d]) => `<url><loc>${S}${u}</loc><lastmod>${d}</lastmod></url>`),
              ...Object.keys(world.pages).map((u) => `<url><loc>${S}${u}</loc></url>`),
            ];
            return { status: world.sitemapStatus, body: rows.join("") };
          }
          return { status: world.status[p] ?? (world.pages[p] ? 200 : 404), body: world.pages[p] ?? "" };
        },
        submit: async (urls) => (world.sent.push(urls), world.answer),
        load: () => world.state,
        save: (s) => void (world.state = structuredClone(s)),
      },
      text,
    );
  return { world, run };
}

test("the first check only records, and an unchanged site is never reported", async () => {
  const { world, run } = site();
  assert.deepEqual(await run(), []);
  assert.deepEqual(await run(), []);
  assert.equal(world.sent.length, 0);
});

test("new, updated and rewritten pages are reported once", async () => {
  const { world, run } = site();
  await run();
  world.dated["/news/b"] = "2026-12-02";
  world.dated["/news/a"] = "2026-12-03";
  world.pages["/pricing"] = html("6%");
  assert.deepEqual((await run()).sort(), [`${S}/news/a`, `${S}/news/b`, `${S}/pricing`]);
  assert.deepEqual(await run(), []);
});

test("a new build with the same words is not a change", () => {
  assert.equal(pageMark(html("5%", "a")), pageMark(html("5%", "b")));
  assert.notEqual(pageMark(html("5%")), pageMark(html("6%")));
  assert.equal(pageMark("<p>no main</p>"), undefined);
});

test("a refused message is tried again", async () => {
  const { world, run } = site();
  await run();
  world.dated["/news/b"] = "2026-12-02";
  world.answer = 429;
  await assert.rejects(run(), /429/);
  world.answer = 202;
  assert.deepEqual(await run(), [`${S}/news/b`]);
});

test("a removed page is reported only when it is really gone", async () => {
  const { world, run } = site();
  world.dated["/shop/p"] = "2026-12-01";
  await run();
  delete world.dated["/shop/p"];
  delete world.dated["/news/a"];
  world.status["/shop/p"] = 200;
  assert.deepEqual(await run(), []);
  assert.deepEqual(await run(), [`${S}/news/a`]);
  assert.deepEqual(await run(), []);
});

test("a broken or empty sitemap changes nothing", async () => {
  const { world, run } = site();
  await run();
  const saved = structuredClone(world.state);
  world.sitemapStatus = 500;
  await assert.rejects(run(), /sitemap/);
  assert.deepEqual(world.state, saved);
  assert.equal(world.sent.length, 0);
});

test("an unreadable page is not reported as changed", async () => {
  const { world, run } = site();
  await run();
  world.status["/pricing"] = 500;
  assert.deepEqual(await run(), []);
});

test("only our own addresses are read from the sitemap", () => {
  assert.deepEqual(parseSitemap(`<url><loc>https://example.com/x</loc></url><url><loc>${S}</loc></url>`), [
    { url: S, lastmod: undefined },
  ]);
});

test("it runs only on the live site and can be switched off", () => {
  assert.equal(indexNowEnabled({}), false);
  assert.equal(indexNowEnabled({ RAILWAY_ENVIRONMENT_NAME: "pr-1" }), false);
  assert.equal(indexNowEnabled({ RAILWAY_ENVIRONMENT_NAME: "production" }), true);
  assert.equal(indexNowEnabled({ RAILWAY_ENVIRONMENT_NAME: "production", INDEXNOW: "0" }), false);
});

test("the public key file matches the key", () => {
  assert.equal(readFileSync(`public/${INDEXNOW_KEY}.txt`, "utf8"), INDEXNOW_KEY);
});
