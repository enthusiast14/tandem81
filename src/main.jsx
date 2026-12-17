import { Year, Session } from "./Year";
import { CalendarPage } from "./Calendar";
import { Cards, Grammar } from "./Labs";
import { readYear, schedule, validDate, yakut } from "./plan";
import { CalendarDays, Layers, NotebookPen } from "lucide-react";
import { Guide, Round, Checkpoint, Scores } from "./Meet";
import { field, route, phrases } from "./field";
import React, { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig, motion } from "motion/react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Users,
  Clock3,
  Bookmark,
  BookOpen,
  MessagesSquare,
  BookMarked,
  ChartNoAxesColumn,
  Check,
  LayoutGrid,
  List,
  ChevronRight,
  ChevronLeft,
  Volume2,
  Search,
  Play,
  Pause,
  RotateCcw,
  RefreshCw,
  Shuffle,
  Link2,
  GraduationCap,
  Eye,
  EyeOff,
} from "lucide-react";
import { lessons, stages } from "./course";
import { Mark, Friends, Sticker, pastel } from "./Art";
import { pad, readProgress, groups, shuffled } from "./tools";
import { Starter, Review } from "./Study";
import { reviewQueue, today } from "./tools";
import { prompts } from "./prompts";
import "./style.css";

import "./year.css";
const yearly = [
  ["year", "Курс", "Course", BookOpen],
  ["calendar", "Календарь", "Calendar", CalendarDays],
  ["cards", "Карточки", "Cards", Layers],
  ["grammar", "Грамматика", "Grammar", NotebookPen],
];
const pages = [
  ...yearly,
  ["course", "Базовые уроки", "Basic lessons", BookOpen],
  ["practice", "Практика", "Practice", MessagesSquare],
  ["words", "Словарь", "Phrases", BookMarked],
  ["progress", "Прогресс", "Progress", ChartNoAxesColumn],
];
function IconBtn({ label, children, ...rest }) {
  return (
    <button className="circle" aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}
function Header({ l, setLang, page }) {
  return (
    <header>
      <div className="wrap head">
        <a href="#year" className="brand">
          <Mark />
          <span>
            Tandem<small>{l ? "Dorm" : "Общежитие"} 8/1</small>
          </span>
        </a>
        <nav aria-label={l ? "Main menu" : "Главное меню"}>
          {[...yearly, pages[5]].map(([key, ru, en, Icon]) => (
            <a
              key={key}
              href={"#" + key}
              aria-current={page === key ? "page" : undefined}
            >
              <Icon />
              {l ? en : ru}
            </a>
          ))}
        </nav>
        <div
          className="switch"
          aria-label={l ? "Interface language" : "Язык интерфейса"}
        >
          {["RU", "EN"].map((name, i) => (
            <button
              key={i}
              lang={i ? "en" : "ru"}
              aria-pressed={i === l}
              onClick={() => setLang(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
function Save({ l, saved, toggle, id }) {
  const active = saved.includes(id);
  return (
    <IconBtn
      label={
        active
          ? l
            ? "Remove bookmark"
            : "Убрать закладку"
          : l
            ? "Bookmark lesson"
            : "В закладки"
      }
      aria-pressed={active}
      onClick={() => toggle("saved", id)}
    >
      <Bookmark fill={active ? "currentColor" : "none"} />
    </IconBtn>
  );
}
function Label({ l, id }) {
  return (
    <>
      {l ? "Lesson" : "Урок"} {pad(id)}
    </>
  );
}
function Home(props) {
  const { l, done, saved, filter, view, setView } = props;
  const due = reviewQueue(done, props.reviews, l).filter(
    (a) => a.due <= today(),
  ).length;
  const next = lessons.find((x) => !done.includes(x.id)) || lessons[0];
  const data = lessons.filter((x) =>
    filter === "saved"
      ? saved.includes(x.id)
      : filter
        ? x.unit === +filter - 1
        : true,
  );
  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">
            <span className="dot" /> {l ? "Week" : "Неделя"} {pad(next.week)}{" "}
            <i /> <Label l={l} id={next.id} />
          </div>
          <h1 className={next.title[l].length > 19 ? "long" : ""}>
            {next.title[l]}
          </h1>
          <p lang={l ? "ru" : "en"}>{next.title[1 - l]}</p>
          <div className="call">
            <a className="btn" href={"#lesson/" + next.id}>
              {done.length === 24
                ? l
                  ? "Review course"
                  : "Повторить курс"
                : l
                  ? "Start lesson"
                  : "Начать урок"}
              <ArrowRight />
            </a>
            <span>
              <Clock3 />
              45 {l ? "min" : "мин"}
            </span>
            <span>
              <Users />
              {l ? "In pairs" : "В парах"}
            </span>
          </div>
        </div>
        <Friends />
      </section>
      <Guide l={l} />
      {due > 0 && (
        <a href="#practice/review" className="reviewLink">
          {l ? "Recall aloud · Due today" : "Вспомни вслух · На сегодня"} {due}
          <ArrowRight />
        </a>
      )}
      <div className="sectionTitle">
        <h2>{l ? "Course plan" : "План курса"}</h2>
        <a className="count" href="#progress">
          <span>
            {done.length} {l ? "of 24 completed" : "из 24 пройдено"}
          </span>
          <div className="track">
            <div style={{ width: (done.length / 24) * 100 + "%" }} />
          </div>
        </a>
      </div>
      <div className="filters">
        <div className="chips">
          {[
            [l ? "All lessons" : "Все уроки", ""],
            ...stages.map((s, i) => [s[l], String(i + 1)]),
            [l ? "Saved" : "Закладки", "saved"],
          ].map(([title, k]) => (
            <a
              key={k}
              href={k ? "#course/" + k : "#course"}
              aria-current={filter === k ? "true" : undefined}
            >
              {k === "saved" && <Bookmark />}
              {title}
            </a>
          ))}
        </div>
        <div className="views">
          {[LayoutGrid, List].map((Icon, i) => (
            <IconBtn
              key={i}
              label={(l ? ["Grid", "List"] : ["Сетка", "Список"])[i]}
              aria-pressed={view === i}
              onClick={() => setView(i)}
            >
              <Icon />
            </IconBtn>
          ))}
        </div>
      </div>
      {data.length === 0 && (
        <div className="panel">
          {l
            ? "Use the bookmark on a lesson to save it here."
            : "Нажми на закладку на карточке урока, чтобы сохранить его здесь."}
        </div>
      )}
      <div className={view ? "grid rows" : "grid"} key={filter}>
        {data.map((x) => (
          <motion.article
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: ((x.id - 1) % 3) * 0.045 }}
            key={x.id}
            className="card"
          >
            <a href={"#lesson/" + x.id}>
              <div
                className="cover"
                style={{ background: pastel[(x.id - 1) % 6] }}
              >
                <span className="badge">
                  {done.includes(x.id) && <Check />}
                  <Label id={x.id} l={l} />
                </span>
                <Sticker id={x.id} />
              </div>
              <div className="cardText">
                <div>
                  {view === 1 && (
                    <small>
                      {done.includes(x.id) && "✓ "}
                      <Label id={x.id} l={l} />
                    </small>
                  )}
                  <h3>{x.title[l]}</h3>
                  <p>{x.title[1 - l]}</p>
                  <small className="goalText">{field[x.id - 1].goal[l]}</small>
                </div>
                <ArrowUpRight />
              </div>
            </a>
            <Save {...props} id={x.id} />
          </motion.article>
        ))}
      </div>
    </>
  );
}
function Timer({ mins, l }) {
  const [secs, setSecs] = useState(mins * 60);
  const [end, setEnd] = useState(0);
  useEffect(() => {
    if (!end) return;
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSecs(left);
      if (!left) setEnd(0);
    }, 250);
    return () => clearInterval(id);
  }, [end]);
  return (
    <div className="timer">
      <b role="timer">
        {pad(Math.floor(secs / 60))}:{pad(secs % 60)}
      </b>
      <IconBtn
        label={
          end ? (l ? "Pause" : "Пауза") : l ? "Start timer" : "Запустить таймер"
        }
        onClick={() => {
          if (!secs) setSecs(mins * 60);
          setEnd(end ? 0 : Date.now() + (secs || mins * 60) * 1000);
        }}
      >
        {end ? <Pause /> : <Play />}
      </IconBtn>
      <IconBtn
        label={l ? "Reset timer" : "Сбросить таймер"}
        onClick={() => {
          setEnd(0);
          setSecs(mins * 60);
        }}
      >
        <RotateCcw />
      </IconBtn>
      <span role="status">{secs === 0 && (l ? "Time!" : "Время!")}</span>
    </div>
  );
}
function Audio({ text, lang, l, notify, label }) {
  function speak() {
    const fail = () =>
      notify(
        l
          ? "Voice unavailable. Ask your partner to read aloud."
          : "Нет голоса для озвучки. Попроси партнёра прочитать вслух.",
      );
    if (!window.speechSynthesis) return fail();
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang ? "en-US" : "ru-RU";
    u.rate = 0.88;
    u.onerror = (e) => {
      if (!["interrupted", "canceled"].includes(e.error)) fail();
    };
    synth.speak(u);
  }
  return (
    <IconBtn
      label={label || (l ? "Listen · " : "Слушать · ") + text}
      onClick={speak}
    >
      <Volume2 />
    </IconBtn>
  );
}
function Line({ pair, target, l, notify, hide = false }) {
  return (
    <div className="line">
      {[target, 1 - target].map((n, i) =>
        hide && i ? null : (
          <div key={n} lang={n ? "en" : "ru"}>
            <Audio text={pair[n]} lang={n} l={l} notify={notify} />
            {pair[n]}
          </div>
        ),
      )}
    </div>
  );
}
function Quiz({ x, l }) {
  const [questions] = useState(() =>
    shuffled(
      x.lines.map((line, i) => ({
        line,
        n: i % 2,
        options: shuffled([
          line,
          ...shuffled(x.lines.filter((a) => a !== line)).slice(0, 2),
        ]),
      })),
    ),
  );
  const [answers, setAnswers] = useState([]);
  const [i, setI] = useState(0);
  const q = questions[i];
  if (!q)
    return (
      <div className="notice" role="status">
        {l ? "Correct answers" : "Верных ответов"} ·{" "}
        {answers.filter((a, j) => a === questions[j].line).length}/6{" "}
        <button
          className="pill"
          onClick={() => {
            setAnswers([]);
            setI(0);
          }}
        >
          <RotateCcw />
          {l ? "Try again" : "Ещё раз"}
        </button>
      </div>
    );
  return (
    <div className="quiz">
      <small>
        {l ? "Choose the translation" : "Выбери перевод"} · {i + 1}/6
      </small>
      <h3>{q.line[q.n]}</h3>
      {q.options.map((a) => (
        <button
          key={a[0]}
          disabled={!!answers[i]}
          className={
            answers[i]
              ? a === q.line
                ? "right"
                : a === answers[i]
                  ? "wrong"
                  : ""
              : ""
          }
          onClick={() => setAnswers([...answers, a])}
        >
          {a[1 - q.n]}
          {answers[i] && a === q.line && <Check />}
        </button>
      ))}
      {answers[i] && (
        <div className="notice">
          <span role="status">
            {answers[i] === q.line
              ? l
                ? "Correct!"
                : "Верно!"
              : l
                ? "See the answer marked ✓"
                : "Ответ отмечен галочкой"}
          </span>
          <button className="pill" onClick={() => setI(i + 1)}>
            {l ? "Next" : "Дальше"}
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}
function Share({ x, l, notify }) {
  const [link, setLink] = useState("");
  async function share() {
    const url = location.href.split("#")[0] + "#lesson/" + x.id;
    if (location.protocol === "file:")
      return notify(
        l
          ? "Offline copy. Share the HTML file and lesson number."
          : "Локальная копия. Отправь друзьям HTML-файл и номер урока.",
      );
    try {
      await navigator.clipboard.writeText(url);
      notify(l ? "Lesson link copied" : "Ссылка на урок скопирована");
    } catch {
      setLink(url);
    }
  }
  return (
    <div>
      {link ? (
        <input
          aria-label={l ? "Lesson URL" : "Ссылка на урок"}
          readOnly
          value={link}
          onFocus={(e) => e.target.select()}
        />
      ) : (
        <button className="pill" onClick={share}>
          <Link2 />
          {l ? "Copy lesson link" : "Ссылка на урок"}
        </button>
      )}
    </div>
  );
}
function Lesson(props) {
  const { l, x, done, toggle, notify, step } = props;
  const f = field[x.id - 1];
  const langs = x.id % 2 ? [1, 0] : [0, 1];
  const target = langs[step - 1];
  const parts = [
    l ? "Warm-up" : "Разминка",
    ...langs.map((n) => (n ? "English" : "Русский")),
    l ? "Quiz" : "Проверка",
    l ? "Feedback" : "Итоги",
  ];
  const finished = done.includes(x.id);
  const to = (n) => "#lesson/" + x.id + "/" + n;
  return (
    <>
      <div className="row">
        <a href="#course" className="back">
          <ArrowLeft />
          {l ? "Course plan" : "План курса"}
        </a>
        <Share {...props} />
      </div>
      <div className="jump">
        <select
          aria-label={l ? "Go to lesson" : "Перейти к уроку"}
          value={x.id}
          onChange={(e) => (location.hash = "lesson/" + e.target.value)}
        >
          {lessons.map((a) => (
            <option key={a.id} value={a.id}>
              {pad(a.id)} · {a.title[l]}
            </option>
          ))}
        </select>
        <small>
          {location.protocol === "file:"
            ? l
              ? "Offline file"
              : "Локальный файл"
            : "Tandem"}{" "}
          · v3.0
        </small>
      </div>
      <div
        className="lessonHead"
        style={{ background: pastel[(x.id - 1) % 6] }}
      >
        <div>
          <small>
            {l ? "Week" : "Неделя"} {x.week} · <Label l={l} id={x.id} /> · 45{" "}
            {l ? "min" : "мин"}
          </small>
          <h1>{x.title[l]}</h1>
          <p>{x.title[1 - l]}</p>
        </div>
        <Sticker id={x.id} />
        <Save {...props} id={x.id} />
      </div>
      <div className="tabs">
        {parts.map((p, j) => (
          <a
            key={p}
            href={to(j)}
            aria-current={step === j ? "step" : undefined}
          >
            {j + 1}. {p}
          </a>
        ))}
      </div>
      <section className="panel">
        <div className="row">
          <h2>{parts[step]}</h2>
          <Timer key={step} l={l} mins={target == null ? 5 : 15} />
        </div>
        {step === 0 ? (
          <>
            <h3>{l ? "Your mission" : "Задача встречи"}</h3>
            <p>
              <b>{f.goal[l]}</b>
            </p>
            <div className="target">
              <b>
                {l
                  ? "This week · Russian A1–A2"
                  : "На этой неделе · English A2–B1"}
              </b>
              <p>{route[x.week - 1][2 + l]}</p>
            </div>
            {x.id % 6 === 0 && (
              <div className="notice">
                {l
                  ? "Checkpoint · Start without a script. First try the task for 90 seconds. Then compare with the model and try again with a new condition."
                  : "Контрольная встреча · Начните без текста. За 90 секунд попробуйте выполнить задание, затем сравните с образцом и повторите с новым условием."}
              </div>
            )}

            <div className="tip">
              <Users />
              {l
                ? "Pair up with someone who knows your target language. In a group of three, rotate speaker, partner and coach every five minutes."
                : "Сядь в пару с тем, кто знает твой изучаемый язык. В тройке каждые пять минут меняйте роли говорящего, собеседника и помощника."}
            </div>
            <Starter {...{ l, Audio, notify }} />
            {x.id > 1 && (
              <details className="starter">
                <summary>
                  {l
                    ? "Recall from an earlier lesson"
                    : "Повторение из прошлых уроков"}
                </summary>
                <p>
                  {l
                    ? "Say the phrase in Russian first. Then reveal and compare."
                    : "Сначала скажи фразу по-английски. Затем открой ответ и сравни."}
                </p>
                {[1, 3, 6]
                  .filter((gap) => x.id > gap)
                  .map((gap, i) => {
                    const previous = lessons[x.id - gap - 1];
                    const pair = previous.lines[(x.id + i) % 6];
                    return (
                      <details key={gap} className="soundRecall">
                        <summary>{pair[l]}</summary>
                        <div>
                          {pair[1 - l]}{" "}
                          <Audio
                            text={pair[1 - l]}
                            lang={1 - l}
                            {...{ l, notify }}
                          />
                        </div>
                      </details>
                    );
                  })}
              </details>
            )}
            <p>
              {l
                ? "Choose one question. At A1, answer with a word or a short phrase. At A2, add a reason and ask back."
                : "Выберите один вопрос. На A2 ответь двумя предложениями. На B1 добавь пример и уточни мнение собеседника."}
            </p>
            {prompts[x.id - 1].map((pair, i) => (
              <Line key={i} pair={pair} target={1 - l} l={l} notify={notify} />
            ))}
            <a className="back" href="#practice">
              {l ? "Set up pairs" : "Распределить пары"}
              <ArrowRight />
            </a>
          </>
        ) : step < 3 ? (
          <Round key={step} {...{ x, l, target, Audio, Line, notify, step }} />
        ) : step === 3 ? (
          <Quiz x={x} l={l} />
        ) : (
          <>
            <div className="tip">
              {l
                ? "Try a cue such as “Yesterday or today?” Wait for a second attempt before offering your version."
                : "Подскажи вопросом, например «Это было вчера или сегодня?». Дай другу ещё одну попытку перед тем, как предложить свой вариант."}
            </div>
            <p>
              {l
                ? "Each partner names one phrase that worked and one thing to change. Repeat the corrected sentence and try the mission again without reading."
                : "Каждый называет одну удачную фразу и одну поправку. Повторите исправленную фразу и ещё раз выполните задание без текста."}
            </p>
            <div className="tip">{f.goal[l]}</div>
            <Checkpoint key={l} {...props} />
            <h3>{l ? "Before the next meeting" : "К следующей встрече"}</h3>
            <div className="prep">
              <p>
                <b>{l ? "Today · 5 min" : "Сегодня · 5 мин"}</b>
                <br />
                {x.home[l]}
              </p>
              <p>
                <b>{l ? "Tomorrow · 5 min" : "Завтра · 5 мин"}</b>
                <br />
                {l
                  ? "Use Practice for spoken recall. Then write two short lines in Russian and read them aloud."
                  : "В «Практике» вспомни фразы вслух. Затем напиши 4–5 предложений по-английски о решении вашей пары."}
              </p>
              <p>
                <b>
                  {l ? "Before you meet · 3 min" : "Перед встречей · 3 мин"}
                </b>
                <br />
                {l
                  ? "Read your note to a neighbour. Ask them to change one detail, then respond without looking."
                  : "Прочитай записку соседу, попроси изменить одну деталь и ответь без текста."}
              </p>
              <details className="fold">
                <summary>
                  {l ? "Extra activity" : "Дополнительная задача"}
                </summary>
                <p>{x.task[l]}</p>
              </details>
            </div>
            <button
              className={finished ? "pill" : "btn"}
              onClick={() => {
                toggle("done", x.id);
                notify(
                  finished
                    ? l
                      ? "Mark removed"
                      : "Отметка снята"
                    : l
                      ? "Lesson complete!"
                      : "Урок пройден!",
                );
              }}
            >
              <Check />
              {finished
                ? l
                  ? "Completed · Undo"
                  : "Пройдено · Отменить"
                : l
                  ? "Mark complete"
                  : "Отметить пройденным"}
            </button>
          </>
        )}
        <div className="row bottom">
          <a href={step ? to(step - 1) : "#course"} className="back">
            <ChevronLeft />
            {l ? "Back" : "Назад"}
          </a>
          {step === 4 ? (
            <a
              className="btn"
              href={x.id === 24 ? "#progress" : "#lesson/" + (x.id + 1)}
            >
              {x.id === 24
                ? l
                  ? "Progress"
                  : "Прогресс"
                : l
                  ? "Next lesson"
                  : "Следующий урок"}
              <ArrowRight />
            </a>
          ) : (
            <a className="btn" href={to(step + 1)}>
              {parts[step + 1]}
              <ArrowRight />
            </a>
          )}
        </div>
      </section>
    </>
  );
}
function Practice(props) {
  const { l, notify } = props;
  const [n, setN] = useState(8);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [lang, setLang] = useState(1 - l);
  const [q, setQ] = useState(0);
  const x = lessons[index];
  const prompt = prompts[index][q];
  return (
    <>
      <h1>{l ? "Speaking practice" : "Разговорная практика"}</h1>
      <Review key={l} {...props} Audio={Audio} />
      <div className="duo">
        <section className="panel yellow">
          <div className="row">
            <small>{l ? "Conversation starter" : "Вопрос для разговора"}</small>
            <Timer key={index + "-" + q + "-" + lang} mins={2} l={l} />
          </div>
          <div className="row">
            <select
              aria-label={l ? "Topic" : "Тема"}
              value={index}
              onChange={(e) => {
                setIndex(+e.target.value);
                setQ(0);
              }}
            >
              {lessons.map((a, i) => (
                <option key={i} value={i}>
                  {pad(i + 1)} · {a.title[l]}
                </option>
              ))}
            </select>
            <button className="pill" onClick={() => setLang(1 - lang)}>
              <RefreshCw />
              {lang ? "EN" : "RU"}
            </button>
          </div>
          <div className="question">
            <h2>
              {prompt[lang]}{" "}
              <Audio text={prompt[lang]} lang={lang} l={l} notify={notify} />
            </h2>
            <p>{prompt[1 - lang]}</p>
          </div>
          <p>
            {l
              ? "Answer in two minutes. Your partner asks one follow-up question. Then switch languages."
              : "Ответь за две минуты. Партнёр задаёт один уточняющий вопрос. Затем смените язык."}
          </p>
          <div className="row">
            <button
              className="btn"
              onClick={() => {
                setQ((q + 1) % 3);
                if (q === 2) setIndex((index + 1) % 24);
              }}
            >
              {l ? "Next question" : "Ещё вопрос"}
              <ArrowRight />
            </button>
            <button
              className="pill"
              onClick={() => {
                setIndex((index + 1 + Math.floor(Math.random() * 23)) % 24);
                setQ(Math.floor(Math.random() * 3));
              }}
            >
              <Shuffle />
              {l ? "Random" : "Случайно"}
            </button>
          </div>
          <a className="back" href={"#lesson/" + x.id}>
            {l ? "Open lesson" : "Открыть урок"} {pad(x.id)}
            <ChevronRight />
          </a>
        </section>
        <section className="panel">
          <div className="row">
            <h2>{l ? "Find a partner" : "Разбивка на пары"}</h2>
            <select
              value={n}
              aria-label={l ? "Group size" : "Число участников"}
              onChange={(e) => {
                setN(+e.target.value);
                setRound(0);
              }}
            >
              {[2, 3, 4, 5, 6, 7, 8].map((a) => (
                <option key={a} value={a}>
                  {a} {l ? "people" : "чел."}
                </option>
              ))}
            </select>
          </div>
          <p>
            {l
              ? "Number students in two lines. English learners take the first numbers, Russian learners the rest. Open this on one phone."
              : "Встаньте в два ряда и пронумеруйтесь. Первые номера у тех, кто учит английский, остальные у тех, кто учит русский. Смотрите пары на одном телефоне."}
          </p>
          <details className="starter">
            <summary>{l ? "How to rotate" : "Как сменять друг друга"}</summary>
            <p>
              {l
                ? "In a trio, start in the order shown. The first speaks, the second replies and the third listens. Every five minutes, the listener becomes the speaker and the speaker becomes the partner. If neither knows the language well, listen to the sample and check the meaning together."
                : "В тройке начинайте по порядку номеров в строке. Первый говорит, второй отвечает, третий слушает. Через пять минут слушатель начинает разговор, говорящий отвечает, а второй слушает. Если оба только учатся, включите образец и вместе проверьте смысл."}
            </p>
          </details>
          <small>
            {l ? "Round" : "Раунд"} {round + 1}
          </small>
          {groups(n, round).map((team, i) => (
            <div className="team" key={i}>
              <Users />
              {team.map((a) => (
                <b key={a}>№ {a}</b>
              ))}
            </div>
          ))}
          {n % 2 === 1 && (
            <p>
              {l
                ? "In a trio, change roles every five minutes."
                : "В тройке меняйтесь ролями каждые пять минут."}
            </p>
          )}
          {n > 3 && (
            <button
              className="pill"
              onClick={() => setRound((round + 1) % Math.ceil(n / 2))}
            >
              <RefreshCw />
              {l ? "Rotate partners" : "Сменить пары"}
            </button>
          )}
        </section>
      </div>
    </>
  );
}
function Words({ l, notify, saved }) {
  const [search, find] = useState("");
  const [filter, pick] = useState(0);
  const query = search.trim().toLowerCase().replaceAll("ё", "е");
  const found = lessons
    .filter(
      (x) =>
        filter === 0 ||
        x.id === filter ||
        (filter === -1 && saved.includes(x.id)),
    )
    .map((x) => ({
      ...x,
      lines: [...x.lines, ...phrases(x.id - 1)].filter((p) =>
        p.join(" ").toLowerCase().replaceAll("ё", "е").includes(query),
      ),
    }))
    .filter((x) => x.lines.length);
  return (
    <>
      <h1>{l ? "Phrasebook" : "Словарь фраз"}</h1>
      <div className="wordTools">
        <label>
          <Search />
          <input
            type="search"
            aria-label={l ? "Search" : "Поиск"}
            name="phrase"
            autoComplete="off"
            placeholder={
              l
                ? "Search in Russian or English…"
                : "Поиск на русском или английском…"
            }
            value={search}
            onChange={(e) => find(e.target.value)}
          />
        </label>
        <select
          aria-label={l ? "Lesson" : "Урок"}
          value={filter}
          onChange={(e) => pick(+e.target.value)}
        >
          <option value="0">{l ? "All lessons" : "Все уроки"} · 240</option>
          <option value="-1">
            {l ? "Bookmarked lessons" : "Уроки из закладок"}
          </option>
          {lessons.map((x) => (
            <option value={x.id} key={x.id}>
              {pad(x.id)} · {x.title[l]}
            </option>
          ))}
        </select>
      </div>
      {!found.length && (
        <p>
          {l
            ? "No matches. Try another word or lesson."
            : "Ничего не найдено. Попробуй другое слово или урок."}
        </p>
      )}
      {found.map((x) => (
        <section className="panel phrases" key={x.id}>
          <a href={"#lesson/" + x.id}>
            <h3>
              {pad(x.id)} · {x.title[l]} <ArrowUpRight />
            </h3>
          </a>
          {x.lines.map((pair) => (
            <Line key={pair[0]} {...{ pair, target: 1 - l, l, notify }} />
          ))}
        </section>
      ))}
    </>
  );
}
function Progress({ l, done, scores }) {
  return (
    <>
      <h1>{l ? "My progress" : "Мой прогресс"}</h1>
      <div className="panel yellow">
        <h2>
          {done.length} {l ? "of 24 lessons" : "из 24 уроков"} ·{" "}
          {Math.round((done.length / 24) * 100)}%
        </h2>
        <div className="track">
          <div style={{ width: (done.length / 24) * 100 + "%" }} />
        </div>
        <p>
          {l
            ? "Mark lessons complete in Feedback. Your progress and bookmarks stay in this browser on this device. Clearing site data removes them. The file and the website have separate histories."
            : "Отмечай занятия в разделе «Итоги» каждого урока. Прогресс и закладки хранятся в этом браузере на этом устройстве. После очистки данных сайта они исчезнут. У файла и сайта отдельные истории."}
        </p>
      </div>
      <Scores {...{ l, scores }} />
      <div className="duo">
        {stages.map((s, i) => (
          <div className="panel" key={i}>
            <h3>{s[l]}</h3>
            {lessons
              .filter((x) => x.unit === i)
              .map((x) => (
                <a href={"#lesson/" + x.id} key={x.id} className="progressRow">
                  <span className={done.includes(x.id) ? "complete" : ""}>
                    {done.includes(x.id) ? (
                      <Check aria-label={l ? "Completed" : "Пройдено"} />
                    ) : (
                      pad(x.id)
                    )}
                  </span>
                  {x.title[l]}
                  <ChevronRight />
                </a>
              ))}
          </div>
        ))}
      </div>
    </>
  );
}
function App() {
  const [year, setYear] = useState(readYear);
  const [yearFail, setYearFail] = useState(year.recovered);
  function save(changes) {
    const next = { ...year, ...changes };
    setYear(next);
    if (year.recovered) return;
    try {
      localStorage.setItem("tandem81-year-v1", JSON.stringify(next));
      setYearFail(false);
    } catch {
      setYearFail(true);
    }
  }
  const [hash, setHash] = useState(location.hash);
  const [state, setState] = useState(readProgress);
  const [temporary, setTemporary] = useState(false);
  const [view, setView] = useState(0);
  const [message, setMessage] = useState("");
  const timeout = useRef();
  const l = state.lang;
  function notify(t) {
    setMessage(t);
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setMessage(""), 4000);
  }
  function update(delta) {
    const data = { ...state, ...delta };
    setState(data);
    try {
      localStorage.setItem("tandem81-v1", JSON.stringify(data));
    } catch {
      setTemporary(true);
    }
  }
  function toggle(key, id) {
    const a = state[key];
    const delta = {
      [key]: a.includes(id) ? a.filter((t) => t !== id) : [...a, id],
    };
    if (key === "done" && !a.includes(id)) {
      const reviews = { ...state.reviews };
      for (const lang of [0, 1])
        for (const card of reviewQueue([id], {}, lang))
          reviews[card.key] ??= [today() + 1, 1];
      delta.reviews = reviews;
    }
    update(delta);
  }
  useEffect(() => {
    function route() {
      setHash(location.hash);
      window.speechSynthesis?.cancel();
    }
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  const [pageName, value, slide] = hash.substring(1).split("/");
  const page = [...pages.map((p) => p[0]), "lesson"].includes(pageName)
    ? pageName
    : "year";
  const annual = yearly.some((p) => p[0] === page);
  const list = React.useMemo(() => schedule(year.plan), [year.plan]);
  const active = Math.max(
    0,
    Math.min(
      51,
      Math.floor(
        (Date.parse(yakut()) - Date.parse(year.plan.start)) / 604800000,
      ),
    ),
  );
  const w =
    value === "0" && page === "cards"
      ? -1
      : Number.isInteger(+value) && +value >= 1 && +value <= 52
        ? +value - 1
        : active;
  const slot = ["1", "2", "3"].includes(slide) ? +slide - 1 : null;
  const date = validDate(value) ? value : undefined;
  const yearProps = {
    year,
    save,
    list,
    w,
    slot,
    date,
    l,
    notify,
    Timer,
    Audio,
    yearFail,
  };
  const x = lessons.find((a) => a.id === Number(value));
  const step = ["1", "2", "3", "4"].includes(slide) ? +slide : 0;
  const filter = ["1", "2", "3", "4", "saved"].includes(value) ? value : "";
  useEffect(() => {
    document.documentElement.lang = l ? "en" : "ru";
    document.title =
      (page === "lesson"
        ? x?.title[l] || "Tandem"
        : pages.find((p) => p[0] === page)[1 + l]) + " · Tandem 8/1";
  }, [page, l, x]);
  const lessonId = page === "lesson" ? x?.id : 0;
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector("main").focus({ preventScroll: true });
  }, [page, step, lessonId, hash]);
  const props = {
    ...state,
    l,
    update,
    toggle,
    notify,
    view,
    setView,
    filter,
    x,
    step,
  };
  return (
    <MotionConfig reducedMotion="user">
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main").focus();
        }}
      >
        {l ? "Skip to content" : "К содержанию"}
      </a>
      <Header
        {...{
          l,
          page: annual ? page : "practice",
          setLang: (lang) => update({ lang }),
        }}
      />
      <main className={"wrap " + page} tabIndex={-1} id="main">
        {temporary && (
          <div className="notice" role="status">
            {l
              ? "Storage unavailable. Changes last until reload."
              : "Хранилище недоступно. Изменения действуют до перезагрузки."}
          </div>
        )}
        {annual && yearFail && (
          <p role="alert" className="notice">
            {l
              ? "Saving unavailable. Changes last only in this tab. Copy important entries before closing."
              : "Не удалось сохранить данные. Изменения действуют в этой вкладке. Скопируй важные записи перед закрытием."}
          </p>
        )}
        {!annual && (
          <div className="yline archiveBar">
            {pages.slice(4).map(([id, ru, en, Icon]) => (
              <a
                href={"#" + id}
                className="flat"
                key={id}
                aria-current={
                  (page === "lesson" ? "course" : page) === id
                    ? "page"
                    : undefined
                }
              >
                <Icon />
                {l ? en : ru}
              </a>
            ))}
          </div>
        )}
        {page === "year" ? (
          slot === null ? (
            <Year key={w} {...yearProps} />
          ) : (
            <Session key={w + "-" + slot} {...yearProps} />
          )
        ) : page === "calendar" ? (
          <CalendarPage key={date} {...yearProps} />
        ) : page === "cards" ? (
          <Cards key={w + "-" + l} {...yearProps} />
        ) : page === "grammar" ? (
          <Grammar key={w + "-" + l} {...yearProps} />
        ) : page === "course" ? (
          <Home {...props} />
        ) : page === "lesson" ? (
          x ? (
            <Lesson key={x.id} {...props} />
          ) : (
            <div className="panel">
              <p>
                {l
                  ? "Lesson not found. Check the number."
                  : "Урок не найден. Проверь номер."}
              </p>
              <a className="btn" href="#course">
                {l ? "Course plan" : "План курса"}
              </a>
            </div>
          )
        ) : page === "practice" ? (
          <Practice {...props} />
        ) : page === "words" ? (
          <Words {...props} />
        ) : (
          <Progress {...props} />
        )}
      </main>
      <footer className="wrap">
        <b>Tandem 8/1 · v3.0</b>
        <span>English / Русский · {l ? "Yakutsk" : "Якутск"}</span>
      </footer>
      <div role="status" className={message ? "toast" : ""}>
        {message}
      </div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
