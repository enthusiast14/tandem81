export const pad = (n) => String(n).padStart(2, "0");
export function shuffled(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export function groups(n, round) {
  const seats = Array.from({ length: n + (n % 2) }, (_, i) => i + 1);
  const left = seats.splice(0, seats.length / 2);
  const right = seats.reverse();
  const offset = round % left.length;
  const out = left.map((a, i) => [a, right[(i + offset) % left.length]]);
  if (n % 2) {
    const [extra] = out.splice(
      out.findIndex((p) => p[1] > n),
      1,
    );
    out[round % out.length].push(extra[0]);
  }
  return out;
}
export function readProgress() {
  try {
    const { done, saved, lang, reviews, scores } = JSON.parse(
      localStorage.getItem("tandem81-v1"),
    );
    const ids = (a) => [
      ...new Set(a.filter((x) => Number.isInteger(x) && x > 0 && x <= 24)),
    ];
    const history = Object.fromEntries(
      Object.entries(reviews || {}).filter(
        ([k, v]) =>
          /^[01]-[0-9]{1,2}-[0-9]$/.test(k) &&
          Array.isArray(v) &&
          v.length === 2 &&
          v.every(Number.isInteger) &&
          v[1] >= 0 &&
          v[1] <= 5,
      ),
    );
    const validScores = Object.fromEntries(
      Object.entries(scores || {}).filter(
        ([k, v]) =>
          /^[01]-[0-9]{1,2}$/.test(k) &&
          Array.isArray(v) &&
          v.length === 3 &&
          v.every((n) => [null, 0, 1, 2].includes(n)),
      ),
    );
    return {
      ...(Object.keys(validScores).length ? { scores: validScores } : {}),
      reviews: history,
      done: ids(done),
      saved: ids(saved),
      lang: lang === 1 ? 1 : 0,
    };
  } catch {
    return { done: [], saved: [], lang: 0, reviews: {} };
  }
}

export function today(date = new Date()) {
  return (
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  );
}
export function reviewQueue(done, history, lang, day = today()) {
  const cards = [];
  for (const id of done) {
    for (const i of [0, 1, 2, 3, 4, 5, ...(lang === 0 ? [8, 9] : [6, 7])]) {
      const key = lang + "-" + id + "-" + i;
      const [due, level] = history[key] || [day, 0];
      cards.push({ id, i, key, due, level });
    }
  }
  return cards.sort((a, b) => a.due - b.due);
}
export function grade(level, recalled, day = today()) {
  const intervals = [1, 3, 7, 14, 30];
  const next = recalled ? Math.min(level + 1, intervals.length) : 0;
  return [day + (intervals[next - 1] || 1), next];
}
