"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { still } from "./use-loop";
import type { ToyProps } from ".";

// [text, dropped?]. The clean sentence is what is left.
const LINES: [string, boolean][][] = [
  [["Um,", true], ["let’s", false], ["meet", false], ["at", false], ["5,", true], ["no", true], ["wait,", true], ["6", false], ["and", false], ["bring", false], ["the", true], ["the", false], ["report.", false]],
  [["I", true], ["will", true], ["come", true], ["by", true], ["car,", true], ["scratch", true], ["that,", true], ["I", false], ["will", false], ["take", false], ["the", false], ["train.", false]],
  [["Send", false], ["the", false], ["parcel", false], ["to", true], ["Karan,", true], ["no", true], ["sorry,", true], ["to", false], ["Meena.", false]],
];

type Phase = "talking" | "striking" | "clean";

export default function Tazyy({ active }: ToyProps) {
  const [line, setLine] = useState(0);
  const [shown, setShown] = useState(LINES[0].length);
  const [phase, setPhase] = useState<Phase>("clean");
  const timers = useRef<number[]>([]);
  const holding = useRef(false);

  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const later = (run: () => void, after: number) => timers.current.push(window.setTimeout(run, after));

  const finish = useCallback((at: number) => {
    stop();
    setShown(LINES[at].length);
    setPhase("striking");
    later(() => setPhase("clean"), still() ? 0 : 750);
  }, []);

  const talk = useCallback((at: number, hold: boolean) => {
    stop();
    setLine(at);
    setShown(0);
    setPhase("talking");
    LINES[at].forEach((_, word) => later(() => setShown(word + 1), 160 * (word + 1)));
    if (!hold) later(() => finish(at), 160 * LINES[at].length + 500);
  }, [finish]);

  useEffect(() => {
    if (active && !still()) later(() => talk(0, false), 350);
    return stop;
  }, [active, talk]);

  const press = () => {
    if (holding.current) return;
    holding.current = true;
    talk((line + 1) % LINES.length, true);
  };
  const release = () => {
    if (!holding.current) return;
    holding.current = false;
    finish(line);
  };

  const start = LINES[line].findIndex(([, dropped]) => !dropped);
  return (
    <div className="tazyy">
      <div className={`tazyy-tab ${phase === "talking" ? "on" : ""}`} aria-hidden>
        <svg viewBox="0 0 16 16"><rect x="5.6" y="1.4" width="4.8" height="8" rx="2.4" /><path d="M3 7.6a5 5 0 0 0 10 0M8 12.6v2" /></svg>
        <span><i /><i /><i /><i /><i /></span>
      </div>
      <p className={`tazyy-line ${phase}`} aria-live="off">
        {LINES[line].slice(0, shown).map(([word, dropped], at) => (
          <span key={`${line}-${at}`} className={dropped ? "dropped" : ""}><span>{phase === "clean" && at === start ? word[0].toUpperCase() + word.slice(1) : word}&nbsp;</span></span>
        ))}
      </p>
      <button
        type="button"
        className="tazyy-key"
        onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); press(); }}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(event) => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); press(); } }}
        onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") release(); }}
        onBlur={release}
        onContextMenu={(event) => event.preventDefault()}
      >
        <b aria-hidden>⌥</b>hold
      </button>
    </div>
  );
}
