import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronLeft,
  Check,
  RotateCcw,
  BookOpen,
  Shuffle,
  Layers,
} from "lucide-react";
import { weeks } from "./yearData";
import { grade, shuffled } from "./tools";
import { yakut } from "./plan";
const words = weeks.flatMap(({ cards }, w) =>
  cards.map((pair, i) => ({ pair, w, i, id: w * 8 + i })),
);
const additional = weeks.flatMap(({ extra }, w) =>
  extra.map(([i, pair]) => ({ w, i, pair, id: 416 + w * 8 + i })),
);
const allCards = [...words, ...additional];
const levels = [
  ["B1", "B2"],
  ["A2–B1", "B1–B2"],
];
function WeekPicker({ w, l, all = false, route }) {
  return (
    <select
      aria-label={l ? "Topic" : "Тема"}
      value={w}
      onChange={(e) =>
        (location.hash = "#" + route + "/" + (+e.target.value + 1))
      }
    >
      {all && <option value={-1}>{l ? "All topics" : "Все темы"}</option>}
      {weeks.map(({ scene }, i) => (
        <option key={i} value={i}>
          {i + 1} · {scene[l]}
        </option>
      ))}
    </select>
  );
}
function Choice({ row, l }) {
  const [q, a, b, ex] = row;
  const [opts] = useState(() => shuffled([a, b]));
  const [answer, set] = useState(null);
  return (
    <div className="choice">
      <h3>{q.replace("___", answer ?? "___")}</h3>
      <div className="yline">
        {opts.map((x) => (
          <button
            key={x}
            className="flat"
            aria-pressed={x === answer}
            onClick={() => set(x)}
          >
            {x}
          </button>
        ))}
      </div>
      {answer && (
        <p role="status" className={answer === a ? "good" : "oops"}>
          <b>
            {answer === a
              ? l
                ? "Correct. "
                : "Верно. "
              : l
                ? "Try again. "
                : "Попробуй ещё. "}
          </b>
          {ex}
        </p>
      )}
    </div>
  );
}
export function Grammar({ l, w, Audio, notify }) {
  const g = weeks[w].grammar[l],
    b = weeks[w].bonus[l];
  return (
    <div className="y">
      <div className="yhead">
        <div>
          <div className="eyebrow">
            {l ? "Русский · A2 / B1 / B2" : "English · B1 / B2"}
          </div>
          <h1>{l ? "Grammar" : "Грамматика"}</h1>
        </div>
        <WeekPicker {...{ l, w }} route="grammar" />
      </div>
      <div className="ysplit">
        <section className="ybox lavender">
          <div className="eyebrow">
            {l ? "Week" : "Неделя"} {w + 1} · {weeks[w].scene[l]}
          </div>
          <h2>{g[0]}</h2>
          <p>{g[1]}</p>
          <div className="model">
            <div className="row">
              <strong lang={l ? "ru" : "en"}>{g[2]}</strong>
              <Audio {...{ l, notify }} text={g[2]} lang={1 - l} />
            </div>
            <p>{g[3]}</p>
          </div>
          <h3>{l ? "Say it differently" : "Скажи по-другому"}</h3>
          <p>{g[12]}</p>
          <details>
            <summary>{l ? "Possible answer" : "Вариант ответа"}</summary>
            <div className="row">
              <p>{g[13]}</p>
              <Audio {...{ l, notify }} text={g[13]} lang={1 - l} />
            </div>
          </details>
        </section>
        <section className="ybox">
          <h3>
            {l
              ? "Say the full line, then check"
              : "Произнеси всю фразу и проверь себя"}
          </h3>
          <Choice row={g.slice(4, 8)} l={l} />
          <Choice row={g.slice(8, 12)} l={l} />
          <p>
            {l
              ? "Make up a third example about your room. Ask your partner to change one detail and say it back."
              : "Придумай третий пример про свою комнату. Попроси соседа изменить одну деталь и повторить фразу."}
          </p>
          <a className="flat" href={"#year/" + (w + 1)}>
            {l ? "Practise in conversation" : "Применить в разговоре"}
          </a>
        </section>
      </div>
      <section className="ybox">
        <div className="eyebrow">
          {l ? "Extra practice" : "Дополнительная практика"}
        </div>
        <h3>{b[0]}</h3>
        <p>{b[1]}</p>
        <Choice row={[b[2], b[3], b[4], b[2].replace("___", b[3])]} l={l} />
      </section>
      <h2>{l ? "All grammar lessons" : "Все темы грамматики"}</h2>
      {weeks.map((a, i) => (
        <a className="ylink" key={i} href={"#grammar/" + (i + 1)}>
          <b>
            {i + 1} · {a.grammar[l][0]}
          </b>
          <span>{a.scene[l]}</span>
          <BookOpen />
        </a>
      ))}
    </div>
  );
}
function Deck({ queue, year, save, l, Audio, notify, reverse, restart }) {
  const [pos, change] = useState(0),
    [shown, reveal] = useState(false),
    [again, retry] = useState([]);
  const item = queue[pos];
  const day = Date.parse(yakut()) / 86400000;
  if (!item)
    return (
      <div className="ybox mint">
        <h2>{l ? "Round complete" : "Раунд завершён"}</h2>
        <p>
          {l ? "Recalled" : "Вспомнил"} · {queue.length - again.length} /{" "}
          {queue.length}
        </p>
        {again.length > 0 && (
          <button className="btn" onClick={() => restart(again)}>
            {l ? "Retry difficult cards" : "Ещё раз сложные"} · {again.length}
          </button>
        )}{" "}
        <button className="flat" onClick={() => restart([])}>
          {l ? "Back to deck" : "К колоде"}
        </button>
      </div>
    );
  const { pair, id, w, i } = item,
    key = l + "-" + id;
  function rate(ok) {
    const level = (year.memory[key] || [0, 0])[1];
    save({ memory: { ...year.memory, [key]: grade(level, ok, day) } });
    if (!ok) retry([...again, item]);
    change(pos + 1);
    reveal(false);
  }
  const front = reverse ? l : 1 - l,
    back = 1 - front;
  return (
    <motion.div
      key={pos}
      initial={{ opacity: 0.6, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="ybox flash"
    >
      <div className="row">
        <b>
          {levels[l][+(i > 3)]} · {weeks[w].scene[l]}
        </b>
        <b>
          {pos + 1} / {queue.length}
        </b>
      </div>
      <div className="meter">
        <i style={{ width: (100 * (pos + 1)) / queue.length + "%" }} />
      </div>
      <p>
        {l
          ? "Say it aloud. Use it in your own sentence."
          : "Вспомни вслух. Составь свой пример."}
      </p>
      <h2>{pair[front]}</h2>
      {!shown ? (
        <button className="btn" onClick={() => reveal(true)}>
          {l ? "Show answer" : "Показать ответ"}
        </button>
      ) : (
        <>
          <div className="model">
            <div className="yline">
              <strong>{pair[back]}</strong>
              <Audio
                {...{ l, notify }}
                lang={1 - l}
                text={pair[l].replaceAll("́", "")}
              />
            </div>
            {pair[2] && (
              <>
                <div className="yline">
                  <b>{pair[l + 2]}</b>
                  <Audio {...{ l, notify }} lang={1 - l} text={pair[l + 2]} />
                </div>
                <p>{pair[3 - l]}</p>
              </>
            )}
          </div>
          <div className="yline">
            <button className="flat" onClick={() => rate(false)}>
              <RotateCcw />
              {l ? "Again" : "Повторить"}
            </button>
            <button className="btn" onClick={() => rate(true)}>
              <Check />
              {l ? "Recalled" : "Вспомнил"}
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
}
export function Cards(props) {
  const { w, l, year, Audio, notify } = props;
  const [q, search] = useState(""),
    [tier, setTier] = useState(-1),
    [queue, setQueue] = useState([]),
    [reverse, flip] = useState(false),
    [round, setRound] = useState(0);
  const day = Date.parse(yakut()) / 86400000;
  const norm = (s) => s.toLowerCase().replaceAll("́", "").replaceAll("ё", "е");
  const [extended, extend] = useState(false);
  const pool = (extended ? allCards : words).filter(
    (c) =>
      (w === -1 || w === c.w) &&
      (tier === -1 || tier === +(c.i > 3)) &&
      (!q.trim() || norm(c.pair.join(" ")).includes(norm(q.trim()))),
  );
  const due = allCards.filter((c) => year.memory[l + "-" + c.id]?.[0] <= day);
  const start = (arr) => {
    setQueue(arr);
    setRound(round + 1);
    window.scrollTo(0, 0);
  };
  return (
    <div className="y">
      <div className="yhead">
        <div>
          <div className="eyebrow">
            {l ? "Русский · A2 / B1 / B2" : "English · B1 / B2"}
          </div>
          <h1>{l ? "Flashcards" : "Карточки"}</h1>
        </div>
        {queue.length ? (
          <button className="flat" onClick={() => start([])}>
            <ChevronLeft />
            {l ? "To deck" : "К колоде"}
          </button>
        ) : (
          <WeekPicker {...{ l, w }} route="cards" all />
        )}
      </div>
      {queue.length ? (
        <Deck key={round} {...props} {...{ queue, reverse }} restart={start} />
      ) : (
        <>
          <div className="ybox mint">
            <div className="yline">
              <button
                className="flat"
                aria-pressed={!extended}
                onClick={() => extend(false)}
              >
                {l ? "Core deck" : "Основные"} · 416
              </button>
              <button
                className="flat"
                aria-pressed={extended}
                onClick={() => extend(true)}
              >
                {l ? "Include extra cards" : "С дополнительными"} ·{" "}
                {allCards.length}
              </button>
            </div>
            <div className="yline">
              <select
                aria-label={l ? "Level" : "Уровень"}
                value={tier}
                onChange={(e) => setTier(+e.target.value)}
              >
                <option value="-1">{l ? "All levels" : "Все уровни"}</option>
                {levels[l].map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
              <button
                className="flat"
                aria-pressed={reverse}
                onClick={() => flip(!reverse)}
              >
                {reverse
                  ? l
                    ? "RU → EN"
                    : "EN → RU"
                  : l
                    ? "EN → RU"
                    : "RU → EN"}{" "}
                · {l ? "Swap" : "Сменить"}
              </button>
              <input
                type="search"
                aria-label={l ? "Search" : "Поиск"}
                placeholder={
                  l ? "Search either language" : "Поиск на двух языках"
                }
                value={q}
                onChange={(e) => search(e.target.value)}
              />
            </div>
            <div className="yline">
              <button
                className="btn"
                disabled={!pool.length}
                onClick={() => start(shuffled(pool).slice(0, 12))}
              >
                <Shuffle />
                {l ? "Practise" : "Учить"} · {Math.min(pool.length, 12)}
              </button>
              <button
                className="flat"
                disabled={!due.length}
                onClick={() => start(shuffled(due).slice(0, 20))}
              >
                <Layers />
                {l
                  ? "Due across all topics"
                  : "К повторению по всем темам"} · {due.length}
              </button>
            </div>
            <p>
              {l
                ? "Start with 8 phrases a week. Recall from English into Russian. Switch direction to check understanding. Reviews after 1, 3, 7, 14 and 30 days."
                : "Начни с 8 выражений за неделю. Вспоминай с русского на английский. Смени направление для проверки понимания. Повторы через 1, 3, 7, 14 и 30 дней."}
            </p>
          </div>
          <div className="yhead">
            <h2>
              {l ? "Words and phrases" : "Слова и выражения"} · {pool.length}
            </h2>
            <a href="#words" className="flat">
              {l ? "Basic phrasebook" : "Базовый словарь"}
            </a>
          </div>
          {!pool.length && (
            <p>
              {l
                ? "Try a shorter search or another level."
                : "Сократи запрос или смени уровень."}
            </p>
          )}
          <div className="wordlist">
            {pool.map(({ id, pair, w: week, i }) => (
              <details key={id} className="ybox">
                <summary>
                  <small>
                    {levels[l][+(i > 3)]} · {week + 1}
                  </small>{" "}
                  {pair[l]}
                </summary>
                <div className="row">
                  <b>{pair[1 - l]}</b>
                  <Audio
                    {...{ l, notify }}
                    lang={1 - l}
                    text={pair[l].replaceAll("́", "")}
                  />
                </div>
                {pair[2] && (
                  <>
                    <div className="row">
                      <p>{pair[l + 2]}</p>
                      <Audio
                        {...{ l, notify }}
                        lang={1 - l}
                        text={pair[l + 2]}
                      />
                    </div>
                    <p>{pair[3 - l]}</p>
                  </>
                )}
                <button
                  className="flat"
                  onClick={() => start([allCards.find((c) => c.id === id)])}
                >
                  {l ? "Test this card" : "Проверить себя"}
                </button>
              </details>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
