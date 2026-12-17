import React, { useState } from "react";
import {
  BookOpen,
  AudioLines,
  ArrowRight,
  Check,
  RotateCcw,
} from "lucide-react";
import { phrases } from "./field";
import { lessons } from "./course";
import { reviewQueue, grade, today } from "./tools";

const phonics = [
  [
    ["А К М О Т", "a, k, m, o, t", "кот", "cat"],
    ["В Н Р С У Х", "v, n, r, s, oo, kh", "вкус", "taste"],
    ["Б Г Д З Л П Ф", "b, g, d, z, l, p, f", "дом", "home"],
    ["Ж Ч Ш Щ Ц", "zh, ch, sh, soft long sh, ts", "чай", "tea"],
    ["Е Ё И Й Э Ю Я", "ye, yo, ee, y, e, yu, ya", "ёлка", "fir tree"],
    ["Ы", "Move your tongue back from “ee”.", "мы", "we"],
    [
      "Ь Ъ",
      "No vowel of their own. Ь often softens the previous sound. Ъ separates sounds.",
      "день, подъезд",
      "day, building entrance",
    ],
  ],
  [
    [
      "i / ee",
      "В sit гласный короче и расслабленнее, чем в seat.",
      "sit, seat",
      "сидеть, место",
    ],
    [
      "w / v",
      "Для w округли губы. Для v коснись нижней губы верхними зубами.",
      "west, vest",
      "запад, жилет",
    ],
    [
      "th",
      "Слегка высунь кончик языка. В think голос выключен, в this включён.",
      "think, this",
      "думать, это",
    ],
    [
      "a / e",
      "Для bad открой рот шире, чем для bed.",
      "bad, bed",
      "плохой, кровать",
    ],
    [
      "-ed",
      "Послушай три окончания прошедшего времени. Только в последнем примере появляется дополнительный слог.",
      "helped, played, wanted",
      "помог, играл, хотел",
    ],
    [
      "I’m / you’re",
      "Соедини два слова в один слог и повтори без паузы.",
      "I am, I’m. You are, you’re.",
      "я, ты",
    ],
  ],
];
const rescue = [
  ["Можно помедленнее?", "Could you slow down?"],
  ["Повтори, пожалуйста.", "Could you say that again?"],
  ["Что это значит?", "What does that mean?"],
  ["Можешь привести пример?", "Can you give me an example?"],
  ["Дай подумать.", "Let me think."],
  ["Я правильно понимаю?", "Am I getting this right?"],
];
export function Starter({ l, Audio, notify }) {
  return (
    <details className="starter">
      <summary>
        <BookOpen />{" "}
        {l
          ? "First steps · Cyrillic and useful phrases"
          : "Первые шаги · звуки и полезные фразы"}
      </summary>
      <p>
        {l
          ? "Listen to each word, repeat and ask your partner to point to a sound. These rough guides are for reading aloud. Vowels can change with stress. Try при-ВЕТ, ме-НЯ, зо-ВУТ."
          : "Сначала послушай пример, затем повтори за партнёром. Закрой текст и попробуй на слух отличить первое слово от второго."}
      </p>
      {phonics[1 - l].map(([letters, desc, sample, meaning]) => (
        <div className="sound" key={letters}>
          <div>
            <strong>{letters}</strong> · {desc}
            <p>
              {sample} · {meaning}
            </p>
          </div>
          <Audio text={sample} lang={1 - l} {...{ l, notify }} />
        </div>
      ))}
      <h3>{l ? "When you get stuck" : "Если трудно продолжить"}</h3>
      {rescue.map((pair) => (
        <div className="sound" key={pair[0]}>
          <div>
            <b>{pair[1 - l]}</b>
            <p>{pair[l]}</p>
          </div>
          <Audio text={pair[1 - l]} lang={1 - l} {...{ l, notify }} />
        </div>
      ))}
    </details>
  );
}
export function Review({ l, done, reviews, update, notify, Audio }) {
  const day = today();
  const cards = reviewQueue(done, reviews, l, day);
  const [show, reveal] = useState(false);
  const due = cards.filter((a) => a.due <= day);
  const card = due[0];
  const pair =
    card && [...lessons[card.id - 1].lines, ...phrases(card.id - 1)][card.i];
  function rate(ok) {
    const next = grade(card.level, ok);
    update({ reviews: { ...reviews, [card.key]: next } });
    reveal(false);
    const when = new Date(next[0] * 86400000).toLocaleDateString(
      l ? "en-GB" : "ru-RU",
      { day: "numeric", month: "short", timeZone: "UTC" },
    );
    notify((l ? "Next review · " : "Следующий повтор · ") + when);
  }
  return (
    <section className="panel review" id="review">
      <div className="row">
        <h2>
          <AudioLines /> {l ? "Recall aloud" : "Вспомни вслух"}
        </h2>
        <small>
          {l ? "Due today" : "На сегодня"} · {due.length}
        </small>
      </div>
      {!cards.length ? (
        <p>
          {l
            ? "Mark your first lesson complete to practise its eight phrases here tomorrow."
            : "Отметь первый пройденный урок. Завтра здесь появятся восемь фраз для повторения."}
        </p>
      ) : !card ? (
        <p>
          {l
            ? "No reviews due. Next session · "
            : "На сегодня всё. Следующий повтор · "}
          {new Date(cards[0].due * 86400000).toLocaleDateString(
            l ? "en-GB" : "ru-RU",
            { timeZone: "UTC" },
          )}
        </p>
      ) : (
        <>
          <p>
            {l
              ? "Say it in Russian before checking. Then change one detail and use it in a new sentence."
              : "Скажи по-английски по памяти, затем проверь себя. Измени одну деталь и используй фразу в новом предложении."}
          </p>
          <h3>{pair[l]}</h3>
          {show ? (
            <>
              <div className="tip">
                <Audio text={pair[1 - l]} lang={1 - l} {...{ l, notify }} />
                <b>{pair[1 - l]}</b>
              </div>
              <div className="row">
                <button onClick={() => rate(false)} className="pill">
                  <RotateCcw />
                  {l ? "Needed help" : "С подсказкой"}
                </button>
                <button onClick={() => rate(true)} className="btn">
                  <Check />
                  {l ? "Recalled it" : "Вспомнил сам"}
                </button>
              </div>
            </>
          ) : (
            <button className="btn" onClick={() => reveal(true)}>
              {l ? "Check answer" : "Проверить себя"}
              <ArrowRight />
            </button>
          )}
        </>
      )}
    </section>
  );
}
