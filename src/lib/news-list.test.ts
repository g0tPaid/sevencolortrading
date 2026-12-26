import assert from "node:assert/strict";
import test from "node:test";
import { NEWS_PAGE_SIZE, newsListPage, newsListPath, newsPageNumbers, type NewsPost } from "./news";

const posts = Array.from({ length: 45 }, (_, i) => ({ slug: `s${i}`, bodyEn: ["long"], tags: [] }) as unknown as NewsPost);

test("every story appears on exactly one page", () => {
  const seen = [1, 2, 3].flatMap((n) => newsListPage(posts, n)!.posts.map((p) => p.slug));
  assert.deepEqual(seen, posts.map((p) => p.slug));
  assert.equal(newsListPage(posts, 1)!.posts.length, NEWS_PAGE_SIZE);
});

test("story text is not sent with the list", () => {
  assert.equal("bodyEn" in newsListPage(posts, 1)!.posts[0], false);
});

test("missing pages return null and an empty list still has page 1", () => {
  for (const n of [0, -1, 4, 1.5, Number.NaN]) assert.equal(newsListPage(posts, n), null);
  assert.equal(newsListPage([], 1)!.pageCount, 1);
});

test("page links", () => {
  assert.equal(newsListPath(1), "/news");
  assert.equal(newsListPath(2), "/news/page/2");
  assert.deepEqual(newsPageNumbers(1, 18), [1, 2, 0, 18]);
  assert.deepEqual(newsPageNumbers(9, 18), [1, 0, 8, 9, 10, 0, 18]);
  assert.deepEqual(newsPageNumbers(4, 6), [1, 2, 3, 4, 5, 6]);
});
