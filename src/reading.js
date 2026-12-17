import { weeks } from "./yearData.js";
import { field, phrases } from "./field.js";
import { lessons } from "./course.js";
import { prompts } from "./prompts.js";

const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const pair = ([ru, en]) =>
  `<p>${escape(ru)}<br><span lang="en">${escape(en)}</span></p>`;
export function reading() {
  return `<section class="reader">
 <div class="reader-top"><b>Tandem 8/1</b>
 <h1>План курса · Course plan</h1>
 <p>52 недели · 156 встреч · 60 минут<br><span lang="en">52 weeks · 156 sessions · 60 minutes</span></p></div>
 <p>Версия для чтения. Нажмите на тему, чтобы открыть урок. Для таймера, озвучки и тестов откройте ссылку на сайт в браузере с JavaScript.</p>
 <p lang="en">Reading mode. Tap a topic to open a lesson. Open the website in a browser with JavaScript for timers, audio and quizzes.</p>
 <p>Вт / Tue 19:30 · Чт / Thu 19:30 · Вс / Sun 17:00 · Якутск / Yakutsk</p>
 ${weeks
   .map(
     ({ scene, cards, grammar }, i) =>
       "<details><summary>" +
       (i + 1) +
       " · " +
       scene.slice(0, 2).map(escape).join(" / ") +
       "</summary>" +
       [2, 4, 6, 8].map((j) => pair(scene.slice(j, j + 2))).join("") +
       cards.map((c) => pair([c[1], c[0]]) + pair([c[3], c[2]])).join("") +
       grammar
         .map(
           (g) =>
             "<h3>" +
             escape(g[0]) +
             "</h3>" +
             g
               .slice(1, 4)
               .map((x) => "<p>" + escape(x) + "</p>")
               .join(""),
         )
         .join("") +
       "</details>",
   )
   .join("")}
 <h2>Базовые уроки · Basic lessons</h2>
 ${lessons
   .map(
     (x) => `<details ${""}>
 <summary>${String(x.id).padStart(2, "0")} · ${x.title.map(escape).join(" / ")}</summary>
 <h2>Задача · Mission</h2>${pair(field[x.id - 1].goal)}
 <h2>English A2–B1 · Русский A1–A2</h2>${phrases(x.id - 1)
   .map(pair)
   .join("")}
 <h2>Роль A · Role A</h2>${pair(field[x.id - 1].roles[0])}
 <h2>Роль B · Role B</h2>${pair(field[x.id - 1].roles[1])}
 <h2>Новый поворот · Twist</h2>${pair(field[x.id - 1].twist)}
 <h2>На слух · Listening</h2>${field[x.id - 1].audio.map(([a, q, k]) => "<p>" + escape(a) + "</p><p><b>" + escape(q) + "</b></p><p>" + escape(k) + "</p>").join("")}
 <h2>Разминка · Warm-up</h2>${prompts[x.id - 1].map(pair).join("")}
 <h2>Диалог · Conversation</h2>${x.lines.map(pair).join("")}
 <h2>Подсказки · Tips</h2>${pair(x.tip)}
 <h2>К следующей встрече · Homework</h2>${pair(x.home)}
 </details>`,
   )
   .join("")}</section>`;
}
