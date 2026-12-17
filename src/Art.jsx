import React from "react";
import {
  ShoppingBasket,
  CookingPot,
  CloudSun,
  Headphones,
  CalendarDays,
  Pizza,
  MapPinned,
  BusFront,
  Utensils,
  Bike,
  Backpack,
  Camera,
  Music2,
  Gift,
  BookOpen,
  MessagesSquare,
  Lightbulb,
  Trophy,
} from "lucide-react";

const ink = "#191914",
  blue = "#4965fb",
  red = "#ff6946",
  white = "#fffef6";
const stroke = {
  stroke: ink,
  strokeWidth: 3.3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
export function Mark() {
  return (
    <svg viewBox="0 0 64 54" width="56" aria-hidden="true" {...stroke}>
      <path
        fill={blue}
        d="M37 18q24-2 24 15 0 8-7 12l2 7-11-4q-22 2-23-14t15-16Z"
      />
      <path
        fill="#ffcc47"
        d="M8 32C-5 17 7 2 24 2c13 0 23 7 23 17s-10 18-25 17l-15 7Z"
      />
      <path d="M16 16v4m13-4v4" strokeWidth="4.8" />
    </svg>
  );
}
function Star({ x, y, s = 1, color = ink }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={color}
      stroke="none"
      d="M0-20Q2-2 15 0Q2 2 0 20Q-2 2-15 0Q-2-2 0-20"
    />
  );
}
function Face({ x, y, flip = false, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g className="eyes" fill={white}>
        {[0, 23].map((a) => (
          <g key={a}>
            <ellipse cx={a} rx="12" ry="21" />
            <ellipse
              cx={a + 4}
              cy="3"
              rx="6.8"
              ry="13.8"
              stroke="none"
              fill={ink}
            />
          </g>
        ))}
      </g>
      <path d="M-17 22q16 34 46 8m-50-5 8-6" fill="none" strokeWidth="4" />
    </g>
  );
}
function Shoe({ x, y, flip = false, r = 0 }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -1 : 1} 1)`}
      fill={white}
    >
      <path d="M-15-6Q-8-10 4-5l11 8C32-1 45 12 41 23Q38 30-16 25Q-23 17-15-6Z" />
      <path d="M-18 17q41 6 59 0M3 5l7-6m0 10 7-6" fill="none" />
      <path d="M-17 24q24 5 56 1" strokeWidth="5" />
    </g>
  );
}
export function Friends() {
  return (
    <svg
      viewBox="0 0 552 338"
      aria-hidden="true"
      className="friends"
      {...stroke}
      fill="none"
    >
      <Star x={40} y={115} s={1.12} />
      <Star x={475} y={43} s={0.67} />
      <Star x={521} y={217} />
      <Star x={247} y={257} s={0.66} />
      <g fill={ink} stroke="none">
        <ellipse cx="153" cy="311" rx="98" ry="6" />
        <ellipse cx="392" cy="311" rx="93" ry="6" />
      </g>
      <g strokeWidth="10">
        <path d="M120 226Q107 271 80 282M164 232Q158 260 195 288M362 223Q373 265 333 287M410 222Q424 275 454 283" />
        <path d="M89 183Q34 175 47 227M448 177Q493 187 488 143M205 176Q251 182 264 143M342 179Q306 187 287 142" />
      </g>
      <Shoe x={83} y={282} flip r={-4} />
      <Shoe x={190} y={284} />
      <Shoe x={338} y={284} flip />
      <Shoe x={448} y={283} r={3} />
      <g fill={white}>
        <path d="M32 217q12-8 26-1l-1 9q13 4 10 12-1 4-10 2 5 14-4 14-5 6-12 0-13 0-9-24Z" />
        <path d="m33 225 23-1m-13 29-1-8m12 7-2-9" />
        <path d="M476 148l-2-9q-12-10-10-21 1-7 11 0l-2-19q2-9 9 0l4 10 3-17q5-7 9 1l-1 18 9-12q10-2 6 8l-11 20-2 15Z" />
        <path d="M475 139l24-5m-24-16q9 3 8 10" />
        <path d="M246 149l6-9q-6-21 1-24 5-2 9 8l5-22q5-10 10-1l-1 36-10 21Z" />
        <path d="M306 149l-6-9q6-21-1-24-5-2-9 8l-5-22q-5-10-10-1l1 36 10 21Z" />
        <path d="m252 139 18 9m30-9-18 9m-20-24 2 7m26-7-2 7" />
      </g>
      <g strokeWidth="4">
        <path d="m252 87-10-11m30 3-2-19m21 25 10-15" />
      </g>
      <g transform="rotate(-10 150 178)">
        <path
          fill={blue}
          strokeWidth="4"
          d="M77 213C59 193 68 158 85 134Q111 96 157 100C205 101 225 137 224 181Q224 226 180 240C141 255 96 238 77 213Z"
        />
        <Face x={159} y={154} s={1.1} />
        <path
          d="M90 164q4-18 18-28m-15 42 1-4"
          stroke="#90a5ff"
          strokeWidth="5"
        />
      </g>
      <g transform="rotate(8 389 180)">
        <path
          fill={red}
          strokeWidth="4"
          d="m387 83 21 32 29-20 1 36 39-2-19 33 33 18-36 14 15 34-39-5-1 36-28-24-21 32-13-34-33 20 4-38-39 1 23-30-32-21 37-9-13-36 37 10 7-37 18 25Z"
        />
        <Face x={373} y={153} flip s={1.02} />
      </g>
      <g className="speech" fill={white} transform="rotate(-8 134 50)">
        <path d="M131 76C57 77 54 11 138 10c81-1 86 55 24 64l6 19Z" />
        <text
          x="135"
          y="58"
          fontSize="39"
          textAnchor="middle"
          fill={ink}
          stroke="none"
        >
          Hey!
        </text>
      </g>
      <g className="speech" fill={white} transform="rotate(7 390 45)">
        <path d="M368 72c-77-7-64-63 20-63 88 0 100 59 6 64l-32 19Z" />
        <text
          x="389"
          y="53"
          fontSize="31"
          textAnchor="middle"
          fill={ink}
          stroke="none"
        >
          Привет!
        </text>
      </g>
      <path d="m496 73 9-11m1 20 16-3M35 263l-7 13m0-23-13 6" strokeWidth="4" />
    </svg>
  );
}
const icons = [
  ShoppingBasket,
  CookingPot,
  CloudSun,
  Headphones,
  CalendarDays,
  Pizza,
  MapPinned,
  BusFront,
  Utensils,
  Bike,
  Backpack,
  Camera,
  Music2,
  Gift,
  BookOpen,
  MessagesSquare,
  Lightbulb,
  Trophy,
];
export const pastel = [
  "#dcd3ff",
  "#bde9cf",
  "#ffccb8",
  "#c5defd",
  "#ffe398",
  "#f7cce3",
];
export function Sticker({ id }) {
  const Icon = icons[id - 7];
  return (
    <svg
      width="200"
      viewBox="0 0 200 146"
      aria-hidden="true"
      {...stroke}
      fill="none"
    >
      <Star x={28} y={85} s={0.72} />
      <Star x={158} y={39} s={0.63} />
      <Star x={164} y={105} s={0.43} />
      {id === 1 ? (
        <g transform="rotate(-18 100 80)">
          <path
            fill="#ffca42"
            d="M73 122q-22-17-23-56 2-11 11-2l9 15-3-41q0-13 11-8l9 37 1-46q4-13 13-4l1 47 7-41q7-11 13-1l-5 46 9-27q9-10 13 1l-5 48q-3 21-24 32Z"
          />
          <path d="M69 118q23 7 46-1l-1 14q-15 6-43 0Z" fill={white} />
          <Face x={92} y={84} s={0.57} />
          <path d="M45 45q-6 7-4 15M35 37q-8 10-7 19M140 86l-2 14m13-15-4 19" />
        </g>
      ) : id === 2 ? (
        <g transform="rotate(6 100 80)">
          <path d="M54 120V29l66-9 25 15v86Z" fill="#7092ff" />
          <path d="M54 29l66-9v101l-66-1Z" fill="#fffbed" />
          <path d="M50 35v-9l71-10 28 16v9l-29-15Z" fill={red} />
          {[0, 1, 2].map((j) => (
            <g key={j} transform={`translate(0 ${j * 22})`} fill="#91abff">
              <path d="M64 44l12-1v11H64Zm28-3 14-1v12l-14 1Z" />
              <path d="M129 41l8 3v11l-8-2Z" fill={white} />
            </g>
          ))}
          <path d="M78 120v-15h20v15" fill={red} />
          <path d="M42 121h116" />
        </g>
      ) : id === 3 ? (
        <g transform="rotate(-9 96 83)">
          <path d="M91 39c-16-14 10-13 0-28m17 29c-15-10 11-15 3-24" />
          <ellipse cx="95" cy="114" rx="59" ry="12" fill={white} />
          <path d="M129 61q33-11 24 17-4 15-31 13" strokeWidth="14" />
          <path
            d="M129 61q33-11 24 17-4 15-31 13"
            stroke={white}
            strokeWidth="7"
          />
          <path d="M47 57q3 58 45 58t45-58Z" fill={red} />
          <ellipse cx="92" cy="57" rx="45" ry="10" fill={white} />
          <ellipse
            cx="92"
            cy="60"
            rx="34"
            ry="5"
            fill="#4a2719"
            strokeWidth="2"
          />
          <Face x={84} y={84} s={0.57} />
        </g>
      ) : id === 4 ? (
        <g transform="rotate(10 100 76)">
          <path d="m76 109-10 18m61-18 8 18" strokeWidth="7" />
          <path d="M48 54Q32 17 81 21ZM120 22q46-5 32 32Z" fill={red} />
          <circle cx="100" cy="75" r="48" fill="#ffce46" />
          <circle cx="100" cy="75" r="39" fill={white} />
          <path d="M100 48v27l17 12" strokeWidth="6" />
        </g>
      ) : id === 5 ? (
        <g transform="rotate(-7 100 72)">
          <path
            d="M48 37v77q27-8 52 6 26-14 52-6V37q-25-10-52 4-28-14-52-4Z"
            fill={white}
          />
          <path d="M100 41v79m-43-65h24m-23 15h30m23-12h25m-24 14h21m-17 14h20" />
        </g>
      ) : id === 6 ? (
        <g transform="rotate(-15 100 80)">
          <path d="M81 86h57v14h-14v15h-15V99H81" fill="#ffc638" />
          <circle cx="71" cy="91" r="30" fill="#ffc638" />
          <circle cx="64" cy="91" r="9" fill={white} />
          <path d="M62 65q5-27 21-28" />
          <rect x="77" y="21" width="57" height="44" rx="8" fill={red} />
          <text
            x="105"
            y="51"
            textAnchor="middle"
            fill={ink}
            fontSize="23"
            stroke="none"
            fontWeight="900"
          >
            8/1
          </text>
        </g>
      ) : (
        <g transform={`rotate(${id % 2 ? 9 : -9} 100 75)`}>
          <Icon
            x={51}
            y={26}
            size={98}
            strokeWidth={1}
            fill={id % 3 === 0 ? white : id % 3 === 1 ? "#ffc746" : "#ff845f"}
          />
        </g>
      )}
    </svg>
  );
}
