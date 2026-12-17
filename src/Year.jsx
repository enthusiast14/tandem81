import React, { useState } from "react";
import { motion } from "motion/react";
import {
  CalendarDays,
  BookOpen,
  Layers,
  Check,
  Clock3,
  Mic,
  Users,
  ChevronRight,
  ChevronLeft,
  MessagesSquare,
  Headphones,
  NotebookPen,
  Volume2,
  Play,
} from "lucide-react";
import { Friends } from "./Art";
import { weeks } from "./yearData";
import { dateLabel, historyOf, kinds, yakut, dayNames } from "./plan";
import { pad, groups } from "./tools";
import { Journal } from "./Calendar";
const milestones = [
  [
    "Быт и быстрые ответы",
    "Everyday replies",
    "Назови причину, приведи пример и задай встречный вопрос.",
    "Give a reason, an example and a follow-up question.",
  ],
  [
    "Учёба и отношения",
    "Study and relationships",
    "Перескажи мысль собеседника и предложи два решения.",
    "Paraphrase your partner and offer two solutions.",
  ],
  [
    "Работа и решения",
    "Work and decisions",
    "Возрази, признай сильный аргумент и договорись об одном решении.",
    "Disagree, recognise a good point and reach a decision.",
  ],
  [
    "Дискуссии и выступления",
    "Debates and presentations",
    "Защити свою позицию. Поменяйтесь ролями и опровергни собственный аргумент.",
    "Defend your opinion. Swap roles and challenge your own argument.",
  ],
];
const weekLink = (w) => "#year/" + (w + 1);
const meetLink = (m) => weekLink(m.week) + "/" + (m.slot + 1);
function Schedule({ list, w, l, done, slot }) {
  return (
    <div className="tri">
      {list.slice(3 * w, 3 * w + 3).map((m, i) => {
        const Icon = [Users, MessagesSquare, Mic][i];
        return (
          <a
            key={i}
            href={meetLink(m)}
            className={"meetTile tone" + i}
            aria-current={i === slot ? "step" : undefined}
          >
            <div className="row">
              <span className="tileicon">
                {done.has(m.id) ? <Check /> : <Icon />}
              </span>
              <b>
                {dateLabel(m.date, l)} · {m.time}
              </b>
            </div>
            <div className="row">
              <h3>{kinds[i][l]}</h3>
              <ChevronRight />
            </div>
          </a>
        );
      })}
    </div>
  );
}
export function Year(props) {
  const { w, l, list, year } = props,
    done = historyOf(year.log),
    a = weeks[w];
  const ms = list.slice(w * 3, w * 3 + 3),
    next =
      ms.find((m) => !done.has(m.id) && m.date >= yakut()) ||
      ms.find((m) => !done.has(m.id)) ||
      ms[0];
  const [part, setPart] = useState(Math.floor(w / 13));
  const day = Date.parse(yakut()) / 86400000;
  const due = Object.entries(year.memory).filter(
    ([id, v]) => id.startsWith(l + "-") && v[0] <= day,
  ).length;
  return (
    <div className="y">
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">
            <span className="dot" />
            {l ? "Year course" : "Годовой курс"}
            <i />
            {l ? "Week" : "Неделя"} {w + 1} / 52
          </div>
          <h1 className={a.scene[l].length > 19 ? "long" : ""}>{a.scene[l]}</h1>
          <p lang={l ? "ru" : "en"}>{a.scene[1 - l]}</p>
          <div className="call">
            <a className="btn" href={meetLink(next)}>
              <Play />
              {l ? "Open session" : "Открыть встречу"}
            </a>
            <span>
              <Clock3 />
              60 {l ? "min" : "мин"}
            </span>
            <span>
              <Users />
              8/1
            </span>
          </div>
        </div>
        <Friends />
      </section>
      <div className="yhead">
        <h2>{l ? "This week" : "На этой неделе"}</h2>
        <div className="yline">
          {w > 0 && (
            <a
              className="circle"
              aria-label={l ? "Previous week" : "Предыдущая неделя"}
              href={weekLink(w - 1)}
            >
              <ChevronLeft />
            </a>
          )}
          <select
            aria-label={l ? "Choose week" : "Выбрать неделю"}
            value={w}
            onChange={(e) => (location.hash = weekLink(+e.target.value))}
          >
            {weeks.map((x, i) => (
              <option key={i} value={i}>
                {l ? "Week" : "Неделя"} {i + 1} · {x.scene[l]}
              </option>
            ))}
          </select>
          {w < 51 && (
            <a
              className="circle"
              aria-label={l ? "Next week" : "Следующая неделя"}
              href={weekLink(w + 1)}
            >
              <ChevronRight />
            </a>
          )}
        </div>
      </div>
      <Schedule {...{ list, w, l, done }} />
      <div className="yline">
        <a href={"#calendar/" + next.date} className="flat">
          <CalendarDays />
          {l ? "Yakutsk · Calendar & notes" : "Якутск · Календарь и заметки"}
        </a>
        <a href={"#cards/" + (w + 1)} className="flat">
          <Layers />
          {l ? "8 expressions" : "8 выражений"}
        </a>
        <a href={"#grammar/" + (w + 1)} className="flat">
          <BookOpen />
          {a.grammar[l][0]}
        </a>
        {due > 0 && (
          <a href="#cards/0" className="flat mint">
            {l ? "Due for review" : "К повторению"} · {due}
          </a>
        )}
      </div>
      <div className="yhead">
        <h2>{l ? "A year together" : "План на год"}</h2>
        <a href="#calendar" className="count">
          {done.size} / 156 {l ? "meetings" : "встреч"}
          <div className="track">
            <div style={{ width: (100 * done.size) / 156 + "%" }} />
          </div>
        </a>
      </div>
      <div className="yline">
        {milestones.map((x, i) => (
          <button
            key={i}
            className="flat"
            aria-pressed={i === part}
            onClick={() => setPart(i)}
          >
            {1 + i * 13}–{(i + 1) * 13} · {x[l]}
          </button>
        ))}
      </div>
      <p>{milestones[part][l + 2]}</p>
      <div className="ybox routeList">
        {weeks.slice(part * 13, part * 13 + 13).map(({ scene }, j) => {
          const i = j + part * 13,
            completed = [1, 2, 3].filter((k) => done.has(3 * i + k)).length;
          return (
            <a
              key={i}
              href={weekLink(i)}
              className="ylink"
              aria-current={w === i ? "step" : undefined}
            >
              <b>
                {pad(i + 1)} · {scene[l]}
              </b>
              <span>{scene[1 - l]}</span>
              <strong>{completed}/3</strong>
              <ChevronRight />
            </a>
          );
        })}
      </div>
      <div className="ysplit">
        <section className="ybox lavender">
          <h3>{l ? "Between meetings" : "В остальные дни"}</h3>
          <p>
            {l
              ? "Spend 15 minutes a day. Recall three phrases, listen to the story, close the text and record a one-minute reply on your phone. Listen back, fix one sentence and try again."
              : "Выдели 15 минут. Вспомни три фразы, послушай историю, закрой текст и запиши минутный ответ на телефон. Переслушай, исправь одно предложение и повтори."}
          </p>
          <p>
            {l
              ? "Every fourth week, repeat the first task. Compare your time to start, how often you needed help and whether you reached a decision."
              : "Каждую четвёртую неделю повторяйте первое задание. Сравните, за сколько секунд начали говорить, сколько раз просили подсказку и удалось ли договориться."}
          </p>
        </section>
        <section className="ybox">
          <h3>{l ? "Choose your language" : "Выбор языка"}</h3>
          <p>
            {l
              ? "Choose EN for Russian A2–B2, RU for English B1–B2. Levels indicate practice difficulty."
              : "Выбери RU для английского B1–B2 или EN для русского A2–B2. Уровни обозначают сложность заданий."}
          </p>
          <p>
            {l
              ? "The original 24 lessons, dialogues, saved work and role cards are under Practice."
              : "В «Практике» остались 24 базовых урока, диалоги, сохранённый прогресс и карточки ролей."}
          </p>
          <a className="flat" href="#course">
            <BookOpen />
            {l ? "Basic lessons" : "Базовые уроки"}
          </a>
        </section>
      </div>
    </div>
  );
}
function Sprint({ l, Timer }) {
  const [seconds, set] = useState(90);
  return (
    <section className="ybox lavender">
      <div className="eyebrow">
        <Mic />
        {l ? "Fluency" : "Беглость речи"}
      </div>
      <h2>{l ? "One idea, three tries" : "Одна мысль, три попытки"}</h2>
      <p>
        {l
          ? "Tell the story in 90 seconds. Give a reason and an example. Let your partner ask a question and offer one correction. Tell someone else in 60 seconds, then in 45. Keep the point, cut the pauses."
          : "За 90 секунд расскажи о своём решении. Назови причину и пример. Пусть партнёр задаст вопрос и предложит одну правку. Повтори для другого слушателя за 60 секунд, затем за 45. Сохрани смысл и сократи паузы."}
      </p>
      <div className="yline">
        {[90, 60, 45].map((n) => (
          <button
            className="flat"
            key={n}
            aria-pressed={seconds === n}
            onClick={() => set(n)}
          >
            {n} {l ? "sec" : "сек"}
          </button>
        ))}
      </div>
      <Timer key={seconds} mins={seconds / 60} l={l} />
      <details>
        <summary>{l ? "Stuck?" : "Как начать, если запнулся"}</summary>
        <p>
          {l
            ? "Дай подумать. Для меня главное… Например… А ты как думаешь?"
            : "Let me think. The main reason is… For instance… What would you do?"}
        </p>
      </details>
    </section>
  );
}
function Listening({ w, l, Audio, notify }) {
  const { scene } = weeks[w],
    target = 1 - l,
    text = scene[8 + target],
    [q, a] = scene[10 + target].split("~");
  return (
    <section className="ybox mint">
      <div className="eyebrow">
        <Headphones />
        {l ? "Listening · Русский" : "На слух · English"}
      </div>
      <h3>{q}</h3>
      <div className="yline">
        <Audio
          text={text}
          lang={target}
          l={l}
          notify={notify}
          label={l ? "Listen to the story" : "Послушать историю"}
        />
        {l ? "Listen twice and retell it." : "Послушай дважды и перескажи."}
      </div>
      <details>
        <summary>{l ? "Read to a partner" : "Прочитать партнёру"}</summary>
        <p>{text}</p>
      </details>
      <details>
        <summary>{l ? "Check and translate" : "Ответ и перевод"}</summary>
        <b>{a}</b>
        <p>{scene[8 + l]}</p>
      </details>
    </section>
  );
}
export function Session(props) {
  const { w, l, list, slot, year } = props,
    m = list[3 * w + slot],
    { scene, more, cards, grammar } = weeks[w],
    done = historyOf(year.log);
  const [size, resize] = useState(8);
  const [date, pick] = useState(
    () =>
      Object.keys(year.log).find(
        (s) => year.log[s].meeting === m.id && year.log[s].done,
      ) || m.date,
  );
  const target = 1 - l,
    first = m.id % 2 ? "English" : "Русский",
    second = m.id % 2 ? "Русский" : "English";
  const task = slot === 2 ? scene[6 + target] : scene[2 + l];
  return (
    <div className="y">
      <div className="yline">
        <a href={weekLink(w)} className="flat">
          <ChevronLeft />
          {l ? "Year course" : "Годовой курс"}
        </a>
        <b>
          {l ? "Week" : "Неделя"} {w + 1} · {m.time} ·{" "}
          {l ? "Yakutsk" : "Якутск"}
        </b>
      </div>
      <h1>{scene[l]}</h1>
      <Schedule {...{ list, w, l, done, slot }} />
      <section className="ybox yellowTask">
        <div className="eyebrow">
          {kinds[slot][l]} · {pad(m.id)} / 156
        </div>
        <h2>{task}</h2>
        {slot === 1 && <h3>{scene[4 + l]}</h3>}
        <p>
          {slot === 2
            ? l
              ? "Speak from memory. Challenge the answer and ask two unexpected questions."
              : "Ответь по памяти. Партнёр оспаривает ответ и задаёт два неожиданных вопроса."
            : milestones[Math.floor(w / 13)][l + 2]}
        </p>
        <details>
          <summary>
            {l ? "Другой язык · Switch language" : "На другом языке"}
          </summary>
          <p>{slot === 2 ? scene[6 + l] : scene[2 + target]}</p>
          {slot === 1 && <p>{scene[4 + target]}</p>}
        </details>
        {more.length > 0 && (
          <details>
            <summary>{l ? "Extra challenge" : "Дополнительная задача"}</summary>
            <p>{more[slot * 2 + l]}</p>
            <p>{more[slot * 2 + target]}</p>
          </details>
        )}
        <div className="yline">
          <a href={"#cards/" + (w + 1)} className="flat">
            <Layers />
            {l ? "8 expressions" : "8 выражений"}
          </a>
          <a href={"#grammar/" + (w + 1)} className="flat">
            <BookOpen />
            {grammar[l][0]}
          </a>
          <a href={"#calendar/" + date} className="flat">
            <NotebookPen />
            {l ? "Log session" : "Дневник"}
          </a>
        </div>
      </section>
      <div className="ysplit">
        <section className="ybox">
          <h3>{l ? "One hour in the dorm" : "Час в общежитии"}</h3>
          <b>00–05 · {l ? "Warm up" : "Разминка"}</b>
          <p>
            {l
              ? "Recall three phrases from the last meeting. At the first one, explain why you joined."
              : "Вспомните три прошлые фразы. На первой встрече расскажите, зачем пришли."}
          </p>
          <b>
            05–30 · {first}　 30–55 · {second}
          </b>
          <p>
            {l
              ? "Per language, spend 5 min listening, 5 on vocabulary and a grammar pattern, 10 negotiating, and 5 retelling with feedback. Both speakers must ask a question. On club day replace the study time with unprepared replies."
              : "На каждый язык выделите 5 минут на аудирование, 5 на фразы и правило, 10 на диалог, 5 на пересказ и одну правку. Каждый задаёт вопрос. В день клуба вместо разбора говорите без подготовки."}
          </p>
          <b>
            55–60 ·{" "}
            {l ? "Log one win and one retry" : "Запишите успех и одну ошибку"}
          </b>
        </section>
        <section className="ybox">
          <div className="row">
            <h3>{l ? "Find your partner" : "Разбивка на пары"}</h3>
            <select
              aria-label={l ? "People" : "Участники"}
              value={size}
              onChange={(e) => resize(+e.target.value)}
            >
              {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <p>
            {l
              ? "Number your seats. Mix speakers of both languages where possible. If just one person speaks Russian fluently, rotate them between pairs."
              : "Пронумеруйте места. По возможности объедините носителей разных языков. Если свободно по-русски говорит один человек, пусть по очереди помогает каждой паре."}
          </p>
          {[0, 1].map((i) => (
            <div key={i}>
              <b>{i ? second : first}</b>
              <div className="yline">
                {groups(size, m.id - 1 + i).map((g, j) => (
                  <span className="seat" key={j}>
                    {g.join(" + ")}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <small>
            {l
              ? "In a trio, rotate the listener, speaker and coach every five minutes."
              : "В тройке каждые пять минут меняйте роли говорящего, слушателя и помощника."}
          </small>
        </section>
      </div>
      <div className="ysplit">
        <Sprint {...props} />
        <Listening {...props} />
      </div>
      <section className="ybox">
        <h3>{l ? "Challenge yourself" : "Усложни ответ"}</h3>
        <p>
          {l
            ? "Work two of these expressions and the weekly pattern into a new sentence. Ask a partner to retell it without looking."
            : "Используй два выражения и правило недели в своей реплике. Попроси партнёра пересказать её по памяти."}
        </p>
        <div className="yline">
          {cards
            .slice(slot === 0 ? 0 : 4, slot === 0 ? 4 : 8)
            .map(([en, ru]) => (
              <span className="seat" key={en}>
                {l ? ru : en}
              </span>
            ))}
        </div>
        <details>
          <summary>{l ? "Model" : "Пример"}</summary>
          <p>{grammar[l][2]}</p>
          <p>{grammar[l][3]}</p>
        </details>
      </section>
      <section className="ybox">
        <div className="yline">
          <button
            className="flat"
            aria-pressed={date === m.date}
            onClick={() => pick(m.date)}
          >
            {l ? "As planned" : "По плану"} · {dateLabel(m.date, l)}
          </button>
          {m.date !== yakut() && (
            <button
              className="flat"
              aria-pressed={date === yakut()}
              onClick={() => pick(yakut())}
            >
              {l ? "Met today" : "Встретились сегодня"}
            </button>
          )}
        </div>
        {year.log[date] && year.log[date].meeting !== m.id ? (
          <p>
            {l
              ? "This date already has a different entry. To edit it, open the calendar."
              : "У этой даты уже есть другая запись. Изменить её можно в календаре."}{" "}
            <a className="flat" href={"#calendar/" + date}>
              {l ? "Calendar" : "Календарь"}
            </a>
          </p>
        ) : (
          <Journal key={date} {...props} date={date} meeting={m.id} />
        )}
      </section>
      <div className="yline">
        <a className="flat" href={weekLink(w)}>
          {l ? "Year course" : "План на год"}
        </a>
        {m.id < 156 && (
          <a className="btn" href={meetLink(list[m.id])}>
            {l ? "Next session" : "Следующая встреча"}
          </a>
        )}
      </div>
    </div>
  );
}
