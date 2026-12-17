import test from "node:test";
import assert from "node:assert/strict";
import { lessons, stages } from "../src/course.js";
import { prompts } from "../src/prompts.js";
import {
  groups,
  grade,
  reviewQueue,
  today,
  readProgress,
} from "../src/tools.js";
test("12 weeks, 24 complete bilingual lessons, 144 phrase pairs and 72 prompts", () => {
  assert.equal(lessons.length, 24);
  assert.equal(stages.length, 4);
  assert.equal(prompts.length, 24);
  for (const x of lessons) {
    assert.equal(x.lines.length, 6);
    assert.equal(prompts[x.id - 1].length, 3);
    for (const row of [
      x.title,
      x.task,
      x.home,
      x.tip,
      ...x.lines,
      ...prompts[x.id - 1],
    ]) {
      assert.equal(row.length, 2);
      assert.match(row[0], /[а-яё]/i);
      assert.match(row[1], /[a-z]/i);
    }
    for (const i of [0, 1]) {
      assert.equal(new Set(x.lines.map((a) => a[i])).size, 6);
      assert.ok(prompts[x.id - 1].every((a) => a[i].endsWith("?")));
    }
  }
});
test("2 to 8 seats, no missing or duplicated seats, four different partners for eight people", () => {
  for (let n = 2; n <= 8; n++)
    for (let r = 0; r < 4; r++) {
      const g = groups(n, r);
      assert.deepEqual(
        g.flat().sort(),
        Array.from({ length: n }, (_, i) => i + 1),
      );
      assert.equal(g.filter((a) => a.length === 3).length, n % 2);
    }
  for (let i = 0; i < 4; i++)
    assert.equal(new Set([0, 1, 2, 3].map((r) => groups(8, r)[i][1])).size, 4);
});
test("review by local calendar day, hints shorten the interval, languages have separate queues", () => {
  assert.equal(
    today(new Date(2026, 0, 1, 0, 1)) - today(new Date(2025, 11, 31, 23, 59)),
    1,
  );
  assert.deepEqual(grade(1, true, 1), [4, 2]);
  assert.deepEqual(grade(4, false, 1), [2, 0]);
  assert.deepEqual(grade(5, true, 1), [31, 5]);
  const state = { "0-1-0": [10, 1] };
  assert.equal(
    reviewQueue([1], state, 0, 2).filter((a) => a.due <= 2).length,
    7,
  );
  assert.equal(
    reviewQueue([1], state, 1, 2).filter((a) => a.due <= 2).length,
    8,
  );
});
test("missing, old and malformed data", () => {
  assert.deepEqual(readProgress().done, []);
  globalThis.localStorage = {
    getItem: () =>
      JSON.stringify({ done: [2, 2, 55, "3"], saved: [], lang: 1 }),
  };
  assert.deepEqual(readProgress(), {
    done: [2],
    saved: [],
    lang: 1,
    reviews: {},
  });
  globalThis.localStorage = { getItem: () => "{" };
  assert.deepEqual(readProgress().saved, []);
});
import { field, route, phrases } from "../src/field.js";
test("Each meeting has a decision, private roles, level prompts, listening tasks and a twist", () => {
  assert.equal(field.length, 24);
  assert.equal(route.length, 12);
  for (const [i, x] of field.entries()) {
    assert.equal(x.roles.length, 2);
    assert.equal(x.audio.length, 2);
    for (const [text, question, key] of x.audio) {
      assert.ok(text.length > 20 && question.endsWith("?") && key.length > 2);
    }
    for (const pair of [...x.roles, x.goal, x.twist, ...phrases(i)]) {
      assert.match(pair[0], /[а-я]/i);
      assert.match(pair[1], /[a-z]/i);
      assert.ok(!pair.join(" ").includes("["));
    }
    for (const n of [0, 1]) assert.match(x.examples[2 * n][n], /\[.+\/.+\]/);
  }
});
test("Personal review adds two relevant examples without changing earlier phrase IDs", () => {
  assert.deepEqual(
    reviewQueue([1], {}, 0).map((c) => c.i),
    [0, 1, 2, 3, 4, 5, 8, 9],
  );
  assert.deepEqual(
    reviewQueue([1], {}, 1).map((c) => c.i),
    [0, 1, 2, 3, 4, 5, 6, 7],
  );
});
