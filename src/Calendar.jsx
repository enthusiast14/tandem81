import React, { useState } from "react";
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  Check,
  Copy,
  SlidersHorizontal,
} from "lucide-react";
import {
  dateLabel,
  dayNames,
  plus,
  completedDates,
  recap,
  dayIndex,
  monthGrid,
  yakut,
  validPlan,
  kinds,
  calendarFile,
  historyOf,
} from "./plan";
import { weeks } from "./yearData";

function download(text) {
  const href = URL.createObjectURL(
    new Blob([text], { type: "text/calendar;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = href;
  a.download = "Tandem-81.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
}
export function Journal({
  l,
  date,
  year,
  save,
  list,
  notify,
  meeting,
  yearFail,
}) {
  const entry = year.log[date];
  const planned = list.find((m) => m.date === date)?.id || 0;
  const record = entry || {
    done: false,
    note: "",
    meeting: meeting || planned,
  };
  const saveEntry = (delta) =>
    save({ log: { ...year.log, [date]: { ...record, ...delta } } });
  const item = list.find((m) => m.id === record.meeting);
  const [manual, setManual] = useState(false);
  const summary = recap(
    date,
    item,
    record,
    item && kinds[item.slot][l],
    item && weeks[item.week].scene[l],
    l,
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      notify(l ? "Copied" : "Скопировано");
    } catch {
      setManual(true);
    }
  }
  return (
    <div className="journal">
      <h3>{l ? "Our log" : "Дневник встреч"}</h3>
      <p>{dateLabel(date, l, true)}</p>
      <label>
        {l ? "What did you work on?" : "Чем занимались?"}
        <select
          value={record.meeting}
          onChange={(e) => saveEntry({ meeting: +e.target.value })}
        >
          <option value={0}>
            {l ? "Independent practice" : "Своя практика"}
          </option>
          {list.map((m) => (
            <option key={m.id} value={m.id}>
              {m.week + 1}.{m.slot + 1} · {weeks[m.week].scene[l]} ·{" "}
              {kinds[m.slot][l]}
            </option>
          ))}
        </select>
      </label>
      <label>
        {l ? "Group outcome" : "Итог для группы"}
        <textarea
          rows={2}
          maxLength={1500}
          value={record.outcome || ""}
          onChange={(e) => saveEntry({ outcome: e.target.value })}
          placeholder={l ? "What did you agree on?" : "О чём договорились?"}
        />
      </label>
      <label>
        {l
          ? "Private note · excluded from recap"
          : "Личная заметка · не копируется в итог"}
        <textarea
          rows={4}
          maxLength={4000}
          value={record.note}
          onChange={(e) => saveEntry({ note: e.target.value })}
          placeholder={
            l
              ? "One phrase I used. One mistake to retry."
              : "Что получилось сказать? Какую ошибку исправить в следующий раз?"
          }
        />
      </label>
      <div className="yline">
        <button
          className="btn tick"
          aria-pressed={record.done}
          onClick={() => saveEntry({ done: !record.done })}
        >
          <Check />
          {record.done
            ? l
              ? "Done!"
              : "Справились!"
            : l
              ? "Mark as done"
              : "Мы справились"}
        </button>
      </div>
      <details>
        <summary>
          {l ? "Preview group recap" : "Посмотреть итог для группы"}
        </summary>
        <p className="previewNote">{summary}</p>
        <button className="flat" onClick={copy}>
          <Copy />
          {l ? "Copy recap" : "Скопировать итог"}
        </button>
      </details>
      {manual && (
        <textarea
          readOnly
          value={summary}
          onFocus={(e) => e.target.select()}
          aria-label={l ? "Copy recap" : "Скопировать итог"}
        />
      )}
      <small>
        {yearFail
          ? l
            ? "Session only"
            : "Запись только до закрытия вкладки"
          : l
            ? "Auto-saved in this browser only. Copy the recap to share it."
            : "Автосохранение в этом браузере. Чтобы поделиться с группой, скопируй итог."}
      </small>
      {entry && (
        <button
          className="flat"
          onClick={() => {
            if (
              window.confirm(
                l
                  ? "Clear this day’s note and check mark?"
                  : "Удалить заметку и отметку за этот день?",
              )
            ) {
              const log = { ...year.log };
              delete log[date];
              save({ log });
            }
          }}
        >
          {l ? "Clear day" : "Очистить день"}
        </button>
      )}
    </div>
  );
}
function Settings({ l, year, save, notify, list, pick }) {
  const [p, set] = useState(year.plan);
  function change(k, i, v) {
    set({ ...p, [k]: p[k].map((x, j) => (j === i ? v : x)) });
  }
  return (
    <details className="ybox">
      <summary>
        <SlidersHorizontal />{" "}
        {l
          ? "Edit schedule and export"
          : "Настроить расписание и скачать календарь"}
      </summary>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!validPlan(p)) return;
          save({ plan: p });
          pick(plus(p.start, p.days[0]));
          notify(l ? "Schedule updated" : "Расписание обновлено");
        }}
      >
        <p>
          {l
            ? "Pick the Monday of week one and three different days in order. All times are Yakutsk time. Your past entries stay on their original dates."
            : "Укажи понедельник первой недели и три разных дня по порядку. Время якутское. Записи в дневнике останутся на прежних датах."}
        </p>
        <label>
          {l ? "First Monday" : "Первый понедельник"}
          <input
            type="date"
            min="2020-01-06"
            max="2098-12-29"
            required
            value={p.start}
            onChange={(e) => set({ ...p, start: e.target.value })}
          />
        </label>
        {p.days.map((d, i) => (
          <div className="timeRow" key={i}>
            <b>{kinds[i][l]}</b>
            <select
              aria-label={kinds[i][l]}
              value={d}
              onChange={(e) => change("days", i, +e.target.value)}
            >
              {dayNames[l].map((x, j) => (
                <option key={x} value={j}>
                  {x}
                </option>
              ))}
            </select>
            <input
              aria-label={kinds[i][l] + " · " + (l ? "Time" : "Время")}
              type="time"
              required
              value={p.times[i]}
              onChange={(e) => change("times", i, e.target.value)}
            />
          </div>
        ))}
        {!validPlan(p) && (
          <p role="alert">
            {l
              ? "Check Monday, day order and times."
              : "Проверь понедельник, порядок дней и время."}
          </p>
        )}
        <div className="yline">
          <button className="btn" disabled={!validPlan(p)}>
            {l ? "Apply schedule" : "Сохранить график"}
          </button>
          <button
            className="flat"
            type="button"
            disabled={JSON.stringify(p) !== JSON.stringify(year.plan)}
            onClick={() => {
              try {
                download(calendarFile(list, weeks, l));
              } catch {
                notify(
                  l ? "Export failed" : "Не удалось создать файл календаря",
                );
              }
            }}
          >
            <Download />
            {l ? "Export 156 events (.ics)" : "Скачать 156 встреч (.ics)"}
          </button>
        </div>
        {validPlan(p) && JSON.stringify(p) !== JSON.stringify(year.plan) && (
          <p>
            {l
              ? "Apply changes before exporting."
              : "Сохрани изменения перед скачиванием."}
          </p>
        )}
        <small>
          {l
            ? "Import once into a separate calendar. Changes here do not sync."
            : "Импортируйте один раз в отдельный календарь. Изменения на сайте не синхронизируются с ним."}
        </small>
      </form>
    </details>
  );
}
export function CalendarPage(props) {
  const { l, year, list } = props;
  const today = yakut(),
    [date, pick] = useState(props.date || today);
  const month = date.slice(0, 7);
  const m = list.find((x) => x.date === date);
  const log = year.log,
    done = historyOf(log);
  const dates = completedDates(log);
  const monthList = list.filter((x) => x.date.startsWith(month));
  const byDay = new Map(list.map((x) => [x.date, x]));
  const shift = (n) =>
    pick(plus(month + "-01", n > 0 ? 32 : -1).slice(0, 7) + "-01");
  return (
    <div className="y">
      <div className="yhead">
        <div>
          <div className="eyebrow">
            8/1 · {l ? "Yakutsk" : "Якутск"} · UTC+9
          </div>
          <h1>{l ? "Calendar" : "Календарь"}</h1>
        </div>
        <b>
          {done.size} / 156 · {l ? "meetings" : "встреч"}
        </b>
      </div>
      <Settings {...props} pick={pick} />
      <div className="ysplit">
        <section className="ybox">
          <div className="row">
            <button
              className="circle"
              aria-label={l ? "Previous month" : "Предыдущий месяц"}
              onClick={() => shift(-1)}
            >
              <ChevronLeft />
            </button>
            <h3>
              {new Date(date).toLocaleDateString(l ? "en-GB" : "ru-RU", {
                timeZone: "UTC",
                year: "numeric",
                month: "long",
              })}
            </h3>
            <button
              className="circle"
              aria-label={l ? "Next month" : "Следующий месяц"}
              onClick={() => shift(1)}
            >
              <ChevronRight />
            </button>
          </div>
          <div className="days">
            {dayNames[l].map((x) => (
              <b key={x}>{x}</b>
            ))}
            {monthGrid(date).map((s) => {
              const v = log[s],
                scheduled = byDay.get(s),
                checked = v?.done;
              return (
                <button
                  key={s}
                  onClick={() => pick(s)}
                  aria-pressed={s === date}
                  aria-label={[
                    dateLabel(s, l, true),
                    scheduled?.time,
                    checked && (l ? "done" : "готово"),
                    v?.note && (l ? "note" : "заметка"),
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  className={[
                    !s.startsWith(month) && "outside",
                    scheduled && "scheduled",
                    checked && "checked",
                    s === today && "now",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {+s.slice(-2)}
                  {(v?.note.trim() || v?.outcome?.trim()) && <i />}
                  {checked && <Check />}
                </button>
              );
            })}
          </div>
          <div className="legend">
            <span>{l ? "Meeting" : "Встреча"}</span>
            <span>{l ? "Done" : "Готово"}</span>
            <span>{l ? "Note" : "Заметка"}</span>
          </div>
          <div className="yline">
            <button className="flat" onClick={() => pick(today)}>
              {l ? "Today" : "Сегодня"}
            </button>
            <button className="flat" onClick={() => pick(list[0].date)}>
              {l ? "First meeting" : "Старт курса"}
            </button>
          </div>
        </section>
        <section className="ybox" id="entry">
          {m && dates.has(m.id) && dates.get(m.id) !== date && (
            <p>
              {l ? "Completed on " : "Пройдено "}
              {dateLabel(dates.get(m.id), l, true)}
            </p>
          )}
          {m && (
            <a
              className="banner"
              href={"#year/" + (m.week + 1) + "/" + (m.slot + 1)}
            >
              <CalendarCheck /> {m.time} · {weeks[m.week].scene[l]} ·{" "}
              {kinds[m.slot][l]}
            </a>
          )}
          <Journal {...props} key={date} date={date} />
        </section>
      </div>
      <h2>{l ? "This month" : "В этом месяце"}</h2>
      {monthList.length === 0 && (
        <p>{l ? "No meetings planned." : "Встреч по плану нет."}</p>
      )}
      {monthList.map((x) => (
        <button
          key={x.id}
          className="ylink"
          onClick={() => {
            pick(x.date);
            document.getElementById("entry").scrollIntoView();
          }}
        >
          <b>
            {dateLabel(x.date, l)} · {x.time}
          </b>
          <span>
            {weeks[x.week].scene[l]} · {kinds[x.slot][l]}
          </span>
          {done.has(x.id) ? <Check /> : <ChevronRight />}
        </button>
      ))}
    </div>
  );
}
