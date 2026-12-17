import test from "node:test";
import assert from "node:assert/strict";
import { weeks } from "../src/yearData.js";
import {
  schedule,
  defaults,
  validPlan,
  monthGrid,
  yakut,
  calendarFile,
  historyOf,
  readYear,
  recap,
  completedDates,
} from "../src/plan.js";
test("52 bilingual weeks, 416 flashcards, 104 grammar units with 3 choices each", () => {
  assert.equal(weeks.length, 52);
  const words = weeks.flatMap((x) => x.cards);
  assert.equal(words.length, 416);
  assert.equal(new Set(words.map((c) => c[0])).size, 416);
  for (const x of weeks) {
    assert.equal(x.scene.length, 12);
    assert.equal(x.cards.length, 8);
    for (const a of x.cards) {
      assert.equal(a.length, 4);
      assert.ok(a.every((s) => s.trim()));
    }
    for (let l = 0; l <= 1; l++) {
      assert.equal(x.scene[10 + l].split("~").length, 2);
      let g = x.grammar[l],
        b = x.bonus[l];
      assert.equal(g.length, 14);
      for (const [q, a, z] of [g.slice(4), g.slice(8), b.slice(2)]) {
        assert.ok(q.includes("___"), q);
        assert.notEqual(a, z);
      }
    }
  }
});
test("Yakutsk midnight, Monday-based month, correct 156 one-hour invitations", () => {
  const list = schedule();
  assert.equal(yakut(Date.parse("2026-12-17T15:00:00Z")), "2026-12-18");
  assert.equal(list[0].date, "2026-12-22");
  assert.equal(list[155].date, "2027-12-19");
  assert.equal(new Set(list.map((x) => x.date)).size, 156);
  assert.ok(monthGrid("2028-02-01").includes("2028-02-29"));
  assert.equal(validPlan({ ...defaults, days: [1, 1, 3] }), false);
  assert.equal(
    validPlan({ ...defaults, times: ["24:00", "13:30", "19:30"] }),
    false,
  );
  for (const l of [0, 1]) {
    const out = calendarFile(list, weeks, l);
    assert.equal(out.match(/BEGIN:VEVENT/g).length, 156);
    assert.equal(new Set(out.match(/^UID:.+/gm)).size, 156);
    assert.ok(out.includes("DTSTART:20261222T103000Z"));
    assert.ok(out.includes("DTEND:20261222T113000Z"));
    assert.ok(out.split("\r\n").every((row) => Buffer.byteLength(row) <= 75));
  }
});
test("rescheduling and repeat attendance retain the original date, personal retry never copied", () => {
  const log = { "2026-12-22": { meeting: 1, note: "secret", done: true } };
  const memory = { "1-415": [24000, 3] };
  const plan = { ...defaults, days: [2, 4, 6] };
  global.localStorage = {
    getItem: () => JSON.stringify({ plan, log, memory }),
  };
  const a = readYear();
  assert.deepEqual(a, { plan, log, memory });
  assert.equal(a.log[schedule(plan)[0].date], undefined);
  const entry = a.log["2026-12-22"];
  assert.equal(completedDates(a.log).get(1), "2026-12-22");
  assert.equal(historyOf({ ...a.log, "2026-12-26": entry }).size, 1);
  const summary = recap(
    "2026-12-22",
    true,
    { ...entry, outcome: "public" },
    "club",
    "question",
    0,
  );
  assert.ok(summary.includes("public") && !summary.includes("secret"));
  global.localStorage = { getItem: () => "{broken" };
  assert.equal(readYear().recovered, true);
});
test("supplementary cards have unique headwords and stable review keys", () => {
  const keys = new Set(),
    words = new Set();
  for (const [w, x] of weeks.entries()) {
    for (const [i, pair] of x.extra) {
      assert.ok(
        i >= 0 && i < 8 && pair.length === 2 && pair.every((s) => s.trim()),
      );
      keys.add(416 + w * 8 + i);
      words.add(pair[0].toLowerCase());
    }
  }
  assert.equal(keys.size, weeks.flatMap((w) => w.extra).length);
  assert.equal(keys.size, words.size);
});
