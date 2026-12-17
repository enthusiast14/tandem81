export const defaults = {
  start: "2026-12-21",
  days: [1, 3, 6],
  times: ["19:30", "19:30", "17:00"],
};
export const dayNames = [
  ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
];
export const kinds = [
  ["Разговор в парах", "Pair work"],
  ["Смена условий", "New challenge"],
  ["Клуб без подсказок", "Unscripted club"],
];
export const dateKey = (d) => d.toISOString().slice(0, 10);
export const plus = (s, n) => dateKey(new Date(Date.parse(s) + n * 86400000));
export const yakut = (ms = Date.now()) => dateKey(new Date(ms + 9 * 3600000));
export const dayIndex = (s) => (new Date(s).getUTCDay() + 6) % 7;
export const dateLabel = (s, l, full = false) =>
  new Date(s).toLocaleDateString(l ? "en-GB" : "ru-RU", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: full ? "long" : "short",
    year: full ? "numeric" : undefined,
  });
export const validDate = (s) =>
  typeof s === "string" &&
  /^20\d\d-\d\d-\d\d$/.test(s) &&
  Number.isFinite(Date.parse(s)) &&
  plus(s, 0) === s;
export function validPlan(p) {
  return (
    p &&
    validDate(p.start) &&
    dayIndex(p.start) === 0 &&
    Array.isArray(p.days) &&
    p.days.length === 3 &&
    p.days.every(
      (d, i) =>
        Number.isInteger(d) && d >= 0 && d <= 6 && (!i || d > p.days[i - 1]),
    ) &&
    Array.isArray(p.times) &&
    p.times.length === 3 &&
    p.times.every((t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t))
  );
}
export function schedule(p = defaults) {
  return Array.from({ length: 156 }, (_, i) => {
    const slot = i % 3,
      week = Math.floor(i / 3);
    return {
      id: i + 1,
      week,
      slot,
      date: plus(p.start, week * 7 + p.days[slot]),
      time: p.times[slot],
    };
  });
}
export function monthGrid(s) {
  const first = s.slice(0, 7) + "-01",
    start = plus(first, -dayIndex(first));
  return Array.from({ length: 42 }, (_, i) => plus(start, i)).filter(
    (d, i) => i < 35 || plus(start, 35).slice(0, 7) === first.slice(0, 7),
  );
}
export function historyOf(log) {
  return new Set(
    Object.values(log)
      .filter((v) => v.done && v.meeting)
      .map((v) => v.meeting),
  );
}
export function readYear() {
  try {
    const raw = localStorage.getItem("tandem81-year-v1");
    if (raw === null) return { plan: defaults, log: {}, memory: {} };
    const obj = JSON.parse(raw);
    const log = Object.fromEntries(
      Object.entries(obj.log || {}).filter(
        ([k, v]) =>
          validDate(k) &&
          v &&
          typeof v.note === "string" &&
          (v.outcome === undefined || typeof v.outcome === "string") &&
          typeof v.done === "boolean" &&
          Number.isInteger(v.meeting) &&
          v.meeting >= 0 &&
          v.meeting <= 156,
      ),
    );
    const memory = Object.fromEntries(
      Object.entries(obj.memory || {}).filter(
        ([k, v]) =>
          /^[01]-\d{1,3}$/.test(k) &&
          Array.isArray(v) &&
          v.length === 2 &&
          v.every(Number.isInteger) &&
          v[1] >= 0 &&
          v[1] <= 5,
      ),
    );
    const recovered =
      !validPlan(obj.plan) ||
      Object.keys(log).length !== Object.keys(obj.log || {}).length ||
      Object.keys(memory).length !== Object.keys(obj.memory || {}).length;
    return {
      plan: validPlan(obj.plan) ? obj.plan : defaults,
      log,
      memory,
      ...(recovered ? { recovered: true } : {}),
    };
  } catch {
    return { plan: defaults, log: {}, memory: {}, recovered: true };
  }
}
const icsDate = (ms) =>
  new Date(ms).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
function icsLine(s) {
  let line = "",
    bytes = 0;
  for (const c of s
    .replaceAll("\\", "\\\\")
    .replace(/[,;]/g, "\\$&")
    .replace(/\r?\n/g, "\\n")) {
    const len = new TextEncoder().encode(c).length;
    if (bytes + len > 72) {
      line += "\r\n ";
      bytes = 1;
    }
    line += c;
    bytes += len;
  }
  return line;
}
export function calendarFile(list, weeks, l, now = Date.now()) {
  const rows = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tandem 8-1//Year 3//EN",
    "CALSCALE:GREGORIAN",
  ];
  for (const m of list) {
    const start = Date.parse(m.date + "T" + m.time + ":00+09:00");
    rows.push(
      "BEGIN:VEVENT",
      "UID:tandem81-" + m.id + "-" + m.date + "@tandem-81-yakutsk.chatgpt.site",
      "DTSTAMP:" + icsDate(now),
      "DTSTART:" + icsDate(start),
      "DTEND:" + icsDate(start + 3600000),
      icsLine("SUMMARY:Tandem 8/1 · " + weeks[m.week].scene[l]),
      icsLine("LOCATION:" + (l ? "Dorm 8/1" : "Общежитие 8/1")),
      icsLine(
        "DESCRIPTION:" +
          (l ? "Week " : "Неделя ") +
          (m.week + 1) +
          " · " +
          kinds[m.slot][l] +
          " · " +
          weeks[m.week].scene[2 + m.slot * 2 + l],
      ),
      "END:VEVENT",
    );
  }
  return [...rows, "END:VCALENDAR", ""].join("\r\n");
}
export function completedDates(log) {
  const map = new Map();
  for (const date of Object.keys(log).sort()) {
    const entry = log[date];
    if (entry.done && entry.meeting) map.set(entry.meeting, date);
  }
  return map;
}
export function recap(date, item, record, k, t, l) {
  return [
    "Tandem 8/1 · " + date,
    item && t + " · " + k,
    record.done && (l ? "We did it!" : "Справились!"),
    record.outcome,
  ]
    .filter(Boolean)
    .join("\n");
}
