import React, { useState } from "react";
import {
  BookOpen,
  Users,
  Headphones,
  MessagesSquare,
  RefreshCw,
  Printer,
  Check,
  ChevronDown,
  Volume2,
} from "lucide-react";
import { field, route, phrases } from "./field";
import { shuffled, pad } from "./tools";

export function Guide({ l }) {
  return (
    <section className="guide">
      <div className="guideBar">
        <div>
          <Users />
          <b>{l ? "In person · Dorm 8/1" : "Живые встречи · 8/1"}</b>
        </div>
        <div>
          <span className="level en">English A2–B1</span>
          <span className="level ru">Русский A1–A2</span>
        </div>
      </div>
      <details>
        <summary>
          {l ? "How to run the first meeting" : "Как провести первую встречу"}{" "}
          <ChevronDown />
        </summary>
        <div className="guideGrid">
          <div>
            <h3>{l ? "Before you start" : "До встречи"}</h3>
            <p>
              {l
                ? "Bring a pen, scrap paper and two everyday objects. Split into four pairs, one English learner and one Russian learner per pair where possible. One phone per pair is enough."
                : "Возьмите ручку, бумагу и два предмета из комнаты. Разбейтесь на четыре пары. По возможности в каждой один учит английский, другой русский. Хватит одного телефона на пару."}
            </p>
            <p>
              {l
                ? "One fluent Russian speaker in the room? Start with four pairs anyway. The fluent speaker visits a different pair for each retry. The other pairs check against the model and mark questions for later."
                : "Если свободно говоришь по-русски только ты, всё равно начните в четырёх парах. На каждом повторе подходи к новой паре. Остальные сверяются с образцом и записывают вопросы."}
            </p>
          </div>
          <div>
            <h3>
              {l ? "One meeting · 45 minutes" : "Одна встреча · 45 минут"}
            </h3>
            <p>
              {l
                ? "5 min to warm up, 15 per language, 5 to check and 5 for feedback. The first language alternates. Pick one timekeeper. Share a lesson number, not a timer."
                : "5 минут на разминку, по 15 на каждый язык, 5 на проверку и 5 на итоги. Начальный язык чередуется. Один ведущий следит за временем. Сверяйте номер урока."}
            </p>
            <p>
              {l
                ? "In a trio, change roles every five minutes. The third person listens and repeats the decision. For the retry, swap partners or use the new condition."
                : "В тройке меняйтесь ролями каждые пять минут. Третий слушает и повторяет решение. Для второй попытки смените собеседника или добавьте новое условие."}
            </p>
          </div>
          <div>
            <h3>{l ? "Find your starting point" : "Выберите сложность"}</h3>
            <p>
              {l
                ? "Try a 30-second introduction. Ask a question about the reply. If you need a model, begin with A1 Russian or A2 English. If you can already do this alone, open the second level and add a reason. Repeat at lessons 6, 12, 18 and 24."
                : "За 30 секунд представьтесь и задайте вопрос по ответу. Если нужна опора, начните с А1 для русского или А2 для английского. Если справились сами, откройте второй уровень и объясните причину. Повторите на встречах 6, 12, 18 и 24."}
            </p>
          </div>
          <div>
            <h3>{l ? "How to help" : "Как поправлять"}</h3>
            <p>
              {l
                ? "Listen for meaning. Ask “Did you mean yesterday?” Give your partner a moment to repair the phrase. Model it only if needed. End with a new example using the same pattern."
                : "Сначала поймите смысл. Если услышали «Yesterday I go», спросите «Yesterday?». Дайте время на ответ. Если нужно, подскажите «I went». Попросите привести свой пример про вчера."}
            </p>
            <p>
              {l
                ? "Russian example · “Я живу на Якутск” → “Где?” → “В Якутске”. Try the same pattern with another city."
                : "Пример по-русски. «Я живу на Якутск» → «Где?» → «В Якутске». Затем подставьте другой город."}
            </p>
          </div>
        </div>
      </details>
      <details>
        <summary>
          {l
            ? "12 weeks · two meetings a week"
            : "12 недель · две встречи в неделю"}{" "}
          <ChevronDown />
        </summary>
        <p>
          {l
            ? "Choose RU for English learning goals and EN for Russian. Both rounds are always available. These are practice targets, not a level certificate."
            : "Выбери RU для целей по английскому и EN для целей по русскому. В каждом уроке доступны оба направления. Уровни обозначают сложность заданий."}
        </p>
        {route.map((w, i) => (
          <div key={i} className="week">
            <b>
              {pad(i + 1)} · {w[l]}
            </b>
            <span>{w[2 + l]}</span>
            <div>
              {[1, 2].map((n) => (
                <a key={n} className="pill" href={"#lesson/" + (2 * i + n)}>
                  {l ? "Lesson" : "Урок"} {pad(2 * i + n)}
                </a>
              ))}
            </div>
          </div>
        ))}
      </details>
      <a
        className="printLink"
        href={
          document.getElementById("sheet-data")?.textContent ||
          "./Tandem-81-Cards.pdf"
        }
        download="Tandem-81-Cards.pdf"
        target="_blank"
        rel="noreferrer"
      >
        <Printer />
        {l ? "Print role cards · 12 sheets" : "Карточки для печати · 12 листов"}
      </a>
    </section>
  );
}

function Gap({ text, target, l, note }) {
  const [answer, set] = useState("");
  const [left, correct, other, right] = text.split(/\[([^/]+)\/([^\]]+)\]/);
  const [options] = useState(() => shuffled([correct, other]));
  return (
    <div className="gap">
      <small>
        {l ? "Choose the missing word or phrase" : "Вставь пропуск"}
      </small>
      <p>
        {left}
        <b>{answer === correct ? correct : "____"}</b>
        {right}
      </p>
      <div className="choices">
        {options.map((a) => (
          <button
            key={a}
            className={
              "pill " + (answer === a ? (a === correct ? "yes" : "no") : "")
            }
            onClick={() => set(a)}
          >
            {a}
          </button>
        ))}
      </div>
      {answer && (
        <p role="status">
          {answer === correct
            ? l
              ? "Correct."
              : "Верно."
            : l
              ? "Try the other option."
              : "Попробуй другой вариант."}{" "}
          {note}
        </p>
      )}
    </div>
  );
}
const steps = [
  ["На слух", "Listen", Headphones, 3],
  ["Фразы", "Language", BookOpen, 3],
  ["В паре", "Pair up", Users, 6],
  ["Повтор", "Retry", RefreshCw, 3],
];
export function Round({ x, l, target, Audio, Line, notify, step }) {
  const [part, go] = useState(0);
  const [hard, stretch] = useState(false);
  const [role, reveal] = useState(-1);
  const [hide, setHide] = useState(false);
  const f = field[x.id - 1],
    base = target * 2,
    levels = target ? ["A2", "B1"] : ["A1", "A2"];
  const [script, q, key] = f.audio[target];
  const sample = phrases(x.id - 1);
  const easier = target
    ? l
      ? "Ask two questions. Confirm one detail and agree on a decision."
      : "Задай два вопроса. Уточни деталь и договорись с партнёром."
    : l
      ? "Use two short sentences. Ask one question. It is OK to point or ask for a repeat."
      : "Скажи две короткие фразы и задай вопрос. Можно показать предмет или попросить повторить.";
  const harder = target
    ? l
      ? "Explain your choice, restate your partner’s view and negotiate an alternative without reading."
      : "Объясни выбор, перескажи позицию партнёра и согласуй замену без текста."
    : l
      ? "Link three sentences with и, но or потому что. Ask a follow-up question and confirm the result."
      : "Свяжи три фразы через «и», «но» или «потому что». Переспроси и подтверди решение.";
  return (
    <div className="round">
      <div className="target">
        <div className="choices">
          {levels.map((a, i) => (
            <button
              key={a}
              className={"pill " + (hard === !!i ? "on" : "")}
              aria-pressed={hard === !!i}
              onClick={() => stretch(!!i)}
            >
              {a} · {i ? (l ? "Challenge" : "Сложнее") : l ? "Core" : "База"}
            </button>
          ))}
        </div>
        <p>
          {step === 2 &&
            (l ? "Switch languages and roles. " : "Смените язык и роли. ")}
          {target
            ? l
              ? "The English learner starts. "
              : "Начинает тот, кто учит английский. "
            : l
              ? "The Russian learner starts. "
              : "Начинает тот, кто учит русский. "}
          {hard ? harder : easier}
        </p>
      </div>
      <div className="roundSteps">
        {steps.map(([ru, en, Icon, time], i) => (
          <button
            key={ru}
            aria-pressed={i === part}
            onClick={() => {
              go(i);
              reveal(-1);
            }}
          >
            <Icon />
            <b>{l ? en : ru}</b>
            <small>
              {time} {l ? "min" : "мин"}
            </small>
          </button>
        ))}
      </div>
      {part === 0 ? (
        <>
          <h3>{l ? "Listen without the text" : "Сначала послушай"}</h3>
          <p>
            {l
              ? "Give your partner the phone. They read the passage twice or play it aloud. Listen for the main idea first, then answer the questions."
              : "Передай телефон партнёру. Он читает отрывок дважды или включает озвучку. Сначала улови смысл, затем ответь на вопросы."}
          </p>
          <div className="listen">
            <Audio
              text={script}
              lang={target}
              label={l ? "Play the passage" : "Послушать отрывок"}
              {...{ l, notify }}
            />
            <b>{q}</b>
          </div>
          <details className="fold">
            <summary>
              {l ? "Text for the reader" : "Текст для читающего"}
            </summary>
            <p>{script}</p>
          </details>
          <details className="fold">
            <summary>
              {l
                ? "Check after answering aloud"
                : "Свериться после ответа вслух"}
            </summary>
            <p>{key}</p>
          </details>
        </>
      ) : part === 1 ? (
        <>
          <h3>{l ? "Build a sentence" : "Собери фразу"}</h3>
          <Gap
            text={f.examples[base][target]}
            note={f.notes[1 - target]}
            {...{ l, target }}
          />
          <Line pair={sample[base + Number(hard)]} {...{ l, target, notify }} />
          <div className="soundBox">
            <b>{f.sounds[target]}</b>
            <p>
              {l
                ? "Stress the marked syllables. Echo your partner once, then substitute one detail."
                : "Выдели ударные слоги голосом. Повтори за другом, затем подставь свою деталь."}
            </p>
          </div>
          <details className="fold">
            <summary>
              {l
                ? "Grammar and an extra model"
                : "Грамматика и ещё один пример"}
            </summary>
            <p>{x.tip[1 - target]}</p>
            <Line
              pair={sample[base + Number(!hard)]}
              {...{ l, target, notify }}
            />
          </details>
          <details className="fold">
            <summary>{l ? "Model conversation" : "Пример диалога"}</summary>
            <button className="pill" onClick={() => setHide(!hide)}>
              {hide
                ? l
                  ? "Show translation"
                  : "Показать перевод"
                : l
                  ? "Hide translation"
                  : "Скрыть перевод"}
            </button>
            {x.lines.map((pair, i) => (
              <Line key={i} {...{ pair, l, target, notify, hide }} />
            ))}
          </details>
        </>
      ) : part === 2 ? (
        <>
          <h3>{l ? "Two roles, one decision" : "Две роли, одно решение"}</h3>
          <p>
            <b>{f.goal[l]}</b>
          </p>
          <p>
            {l
              ? "A reads their card in private, closes it and passes the phone to B. Keep your details secret until asked. Put the phone down. Speak for three minutes, then swap speaker and listener."
              : "Участник А читает свою карточку, закрывает её и передаёт телефон Б. Не сообщайте свои условия, пока вас не спросят. Отложите телефон. Через три минуты пусть второй участник начнёт разговор."}
          </p>
          {role === -1 ? (
            <div className="roleChoice">
              {["A", "B"].map((a, i) => (
                <button key={a} onClick={() => reveal(i)}>
                  {l ? "Card" : "Карточка"} {a}
                </button>
              ))}
            </div>
          ) : (
            <div className={"roleCard r" + role}>
              <b>
                {l ? "Only for" : "Только для"} {role ? "B" : "A"}
              </b>
              <p>{f.roles[role][l]}</p>
              <details>
                <summary>{l ? "Русский" : "English"}</summary>
                {f.roles[role][1 - l]}
              </details>
              <button className="btn" onClick={() => reveal(-1)}>
                {l ? "Hide card" : "Скрыть карточку"}
              </button>
            </div>
          )}
          {role === -1 && (
            <details className="fold">
              <summary>
                {l ? "Need a starting line?" : "Как начать разговор?"}
              </summary>
              <Line
                pair={sample[base + Number(hard)]}
                {...{ target, l, notify }}
              />
              <p>
                {target
                  ? "Sorry, do you mean…?"
                  : "Я правильно понял? / Я правильно поняла?"}
              </p>
            </details>
          )}
        </>
      ) : (
        <>
          <h3>{l ? "Now change one thing" : "Теперь измените условие"}</h3>
          <div className="roleCard r1">
            <b>{f.twist[l]}</b>
          </div>
          <p>
            {l
              ? "Put both cards away. Try again with a new partner or reverse roles. The listener repeats the result and gives one hint. Say the improved sentence in a new situation."
              : "Уберите карточки. Поменяйтесь партнёрами или ролями. Слушатель повторяет решение и даёт одну подсказку. Скажи исправленную фразу в новой ситуации."}
          </p>
          <p>
            {target
              ? "So, just to check, we agreed that…"
              : "Итак, мы договорились…"}
          </p>
        </>
      )}
      {part < 3 && (
        <button
          className="btn advance"
          onClick={() => {
            go(part + 1);
            reveal(-1);
          }}
        >
          {l ? "Next" : "Дальше"} · {steps[part + 1][l]}
        </button>
      )}
      {part === 3 && (
        <p className="lessonNote">
          {l
            ? "Use the next lesson tab to continue."
            : "Переходи к следующей части встречи."}
        </p>
      )}
    </div>
  );
}

export function Checkpoint({ x, l, scores = {}, update }) {
  const key = l + "-" + x.id;
  const [draft, setDraft] = useState(scores[key] || [null, null, null]);
  const checks = l
    ? [
        "I understood the main detail after listening.",
        "I completed the task in Russian.",
        "I asked a question and confirmed the answer.",
      ]
    : [
        "Понял ключевую деталь на слух.",
        "Решил задачу на английском.",
        "Сам задал вопрос и уточнил ответ.",
      ];
  return (
    <section className="self">
      <h3>{l ? "My Russian · A1–A2" : "Мой английский · A2–B1"}</h3>
      <p>
        {l
          ? "Let your partner comment first. Tap a result for each skill. These are personal observations, not a CEFR test."
          : "Сначала спроси мнение партнёра. Отметь три результата. Это личная оценка за встречу, не экзамен на уровень."}
      </p>
      {checks.map((c, i) => (
        <div key={i}>
          <p>{c}</p>
          <div className="choices">
            {(l
              ? ["Not yet", "With help", "Alone"]
              : ["Пока нет", "С опорой", "Сам"]
            ).map((v, n) => (
              <button
                key={v}
                className={"pill " + (draft[i] === n ? "on" : "")}
                aria-pressed={draft[i] === n}
                onClick={() => {
                  const next = draft.map((d, k) => (k === i ? n : d));
                  setDraft(next);
                  update({ scores: { ...scores, [key]: next } });
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      ))}
      {draft.every((n) => n !== null) && (
        <div className="tip" role="status">
          {draft.reduce((a, b) => a + b, 0)}/6 ·{" "}
          {draft[0] < 2
            ? l
              ? "Play the passage again and tell your partner two details."
              : "Прослушай отрывок ещё раз и передай две детали."
            : draft[1] < 2
              ? l
                ? "Try the core level again using only the first three words as a hint."
                : "Повтори базовое задание с подсказкой из первых трёх слов."
              : draft[2] < 2
                ? l
                  ? "Turn a detail into a question. Try «В шесть или в семь?»"
                  : "Переспроси о детали. Например, “Do you mean six or seven?”"
                : l
                  ? "Try the challenge with a different partner."
                  : "Попробуй сложный вариант с новым собеседником."}
        </div>
      )}
    </section>
  );
}
export function Scores({ l, scores = {} }) {
  const ids = Array.from({ length: 24 }, (_, i) => i + 1).filter((id) =>
    scores[l + "-" + id]?.every((n) => n !== null),
  );
  return (
    <section className="panel">
      <h2>{l ? "My Russian · A1–A2" : "Мой английский · A2–B1"}</h2>
      <p>
        {l
          ? "Listening, completing the task and asking a follow-up. Score each from 0 to 2 in Feedback. Compare lessons 1, 6, 12, 18 and 24."
          : "Понимание на слух, решение задачи и уточняющий вопрос. Оцени каждое умение от 0 до 2 в «Итогах». Сравни уроки 1, 6, 12, 18 и 24."}
      </p>
      {ids.map((id) => (
        <a key={id} href={"#lesson/" + id + "/4"} className="scoreLine">
          <b>
            {l ? "Lesson" : "Урок"} {pad(id)}
          </b>
          <span>{scores[l + "-" + id].join(" · ")}</span>
          <b>{scores[l + "-" + id].reduce((a, b) => a + b, 0)}/6</b>
        </a>
      ))}
      {!ids.length && (
        <a href="#lesson/1/4" className="pill">
          {l ? "First self-check" : "Первая самооценка"}
        </a>
      )}
    </section>
  );
}
