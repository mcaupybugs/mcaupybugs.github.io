"use client";

import { useEffect, useState } from "react";
import type { ToyProps } from ".";

type Step = { screen: string; name: string; box: [number, number, number, number] };

// What the app itself picked on these screens, in the window's 740 by 625 points.
const ASKS: { label: string; words: string; steps: Step[] }[] = [
  { label: "Light mode", words: "How do I switch to light mode?", steps: [
    { screen: "displays", name: "Appearance", box: [17, 398, 102, 24] },
    { screen: "appearance", name: "Light", box: [472, 74, 74, 66] },
  ] },
  { label: "Hide the Dock", words: "How do I hide the Dock?", steps: [
    { screen: "displays", name: "Desktop & Dock", box: [17, 430, 127, 24] },
    { screen: "dock", name: "hide and show the Dock", box: [674, 341, 36, 16] },
  ] },
  { label: "Sideways", words: "How do I turn my screen sideways?", steps: [
    { screen: "displays", name: "Rotation", box: [260, 497, 54, 12] },
  ] },
];
const [W, H] = [740, 625];
const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

/** The curve and its head. It comes from the side with more room and stops just short of the target. */
function aim([x, y, w, h]: Step["box"]) {
  const left = x + w / 2 > W / 2 ? -1 : 1;
  const up = y > H * 0.7 ? -1 : 1;
  const tip = [left < 0 ? x - 14 : x + w + 14, y + h / 2];
  const tail = [tip[0] + left * 120, tip[1] + up * 84];
  const bend = [tail[0] - left * 18, tip[1] + up * 8];
  const back = Math.atan2(bend[1] - tip[1], bend[0] - tip[0]);
  const side = (turn: number) => `${(tip[0] + 17 * Math.cos(back + turn)).toFixed(1)} ${(tip[1] + 17 * Math.sin(back + turn)).toFixed(1)}`;
  return { tail, up: up < 0, path: `M${tail}Q${bend} ${tip}M${side(0.6)}L${tip}L${side(-0.6)}` };
}

export default function Wherezit({ active }: ToyProps) {
  const [at, setAt] = useState(0);
  const [count, setCount] = useState(0);
  const { words, steps } = ASKS[at];
  const step = steps[Math.min(count, steps.length - 1)];
  const done = count === steps.length;
  const { tail, up, path } = aim(step.box);
  const [x, y, w, h] = step.box;
  const ask = (next: number) => { setAt(next); setCount(0); };

  // Fetch the other screens before they are needed.
  useEffect(() => {
    if (active) for (const screen of ["dock", "appearance"]) new Image().src = `/projects/wherezit/${screen}.png`;
  }, [active]);

  return (
    <div className="where">
      <p className="where-words" aria-live="polite">{done ? "That’s it." : words}</p>
      <div className="where-window">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/projects/wherezit/${step.screen}.png`} alt="System Settings on a Mac" width={W} height={H} />
        {!done && (
          <div key={`${at}-${count}`}>
            <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
              {[["#fff", 5, 11], ["#ff541f", 2.5, 6]].map(([color, ring, arrow]) => (
                <g key={color} stroke={color as string}>
                  <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={7} pathLength={1} strokeWidth={ring} />
                  <path d={path} pathLength={1} strokeWidth={arrow} />
                </g>
              ))}
            </svg>
            <span aria-hidden style={{ left: percent(tail[0], W), ...(up ? { bottom: percent(H - tail[1] + 10, H) } : { top: percent(tail[1] + 10, H) }) }}>
              Click {step.name}
            </span>
            <button
              type="button"
              aria-label={`Click ${step.name}`}
              onClick={() => setCount(count + 1)}
              style={{ left: percent(x - 6, W), top: percent(y - 6, H), width: percent(w + 12, W), height: percent(h + 12, H) }}
            />
          </div>
        )}
      </div>
      <div className="where-picks" role="group" aria-label="Ask about">
        {ASKS.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === at} onClick={() => ask(index)}>{label}</button>
        ))}
      </div>
    </div>
  );
}
