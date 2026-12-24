"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { still } from "./use-loop";
import type { ToyProps } from ".";

// What the app itself found in these clips: the best second, and how well each second matches.
const SEARCHES = [
  { clip: "turtle", label: "Turtle", words: "a sea turtle swimming", second: 1, trace: [0.94, 1, 0.97, 0.97, 0.98, 0.97, 1] },
  { clip: "arch", label: "Stone arch", words: "stone arch over turquoise water", second: 3, trace: [0.7, 0.75, 0.68, 1, 0.97] },
  { clip: "palm", label: "Palm tree", words: "palm tree at sunset", second: 7, trace: [0.87, 0.92, 0.9, 0.91, 0.71, 0.78, 0.82, 1] },
  { clip: "pizza", label: "Pizza", words: "pizza on a wooden table", second: 1, trace: [0.9, 1, 0.87] },
];

export default function ThatClip({ active }: ToyProps) {
  const [at, setAt] = useState(0);
  const [typed, setTyped] = useState(SEARCHES[0].words.length);
  const timer = useRef(0);
  const played = useRef(false);
  const video = useRef<HTMLVideoElement>(null);
  const head = useRef<HTMLElement>(null);
  const { words, second, trace } = SEARCHES[at];
  const found = typed === words.length;

  const search = useCallback((next: number) => {
    clearInterval(timer.current);
    played.current = true;
    setAt(next);
    const length = SEARCHES[next].words.length;
    if (still()) return setTyped(length);
    let count = 0;
    setTyped(0);
    timer.current = window.setInterval(() => {
      setTyped(++count);
      if (count === length) clearInterval(timer.current);
    }, 38);
  }, []);

  useEffect(() => {
    if (!active || played.current || still()) return;
    const wait = setTimeout(() => search(0), 350);
    return () => clearTimeout(wait);
  }, [active, search]);
  useEffect(() => () => clearInterval(timer.current), []);

  useEffect(() => {
    if (!found || !video.current) return;
    if (active && !still()) video.current.play().catch(() => {});
    else video.current.pause();
  }, [active, found, at]);

  // Start on the matching second. At the end, go back to just before it.
  const jump = (to: number) => { if (video.current) video.current.currentTime = Math.max(0, to); };
  const follow = () => {
    if (video.current && head.current) head.current.style.left = `${Math.min(100, (video.current.currentTime / trace.length) * 100)}%`;
  };

  return (
    <div className="clip">
      <p className="clip-words">{words.slice(0, typed)}<i aria-hidden /></p>
      <div className="clip-strips" aria-hidden>
        {SEARCHES.map(({ clip }, index) => (
          <div key={clip} className={found && index === at ? "on" : ""}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/projects/thatclip/${clip}.jpg`} alt="" />
            {found && index === at && (
              <video
                ref={video}
                src={`/projects/thatclip/${clip}.mp4`}
                poster={`/projects/thatclip/${clip}.jpg`}
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={() => jump(second)}
                onTimeUpdate={follow}
                onEnded={() => { jump(second - 1.5); video.current?.play().catch(() => {}); }}
              />
            )}
          </div>
        ))}
      </div>
      <div className={`clip-found ${found ? "on" : ""}`}>
        <div aria-hidden>
          {trace.map((match, index) => <span key={index} style={{ opacity: Math.max(0.12, (match - 0.6) / 0.4) }} />)}
          <i ref={head} key={at} style={{ left: `${(second / trace.length) * 100}%` }} />
        </div>
        <p aria-live="polite">{found && `Found at 0:0${second}`}</p>
      </div>
      <div className="clip-picks" role="group" aria-label="Search for">
        {SEARCHES.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === at} onClick={() => search(index)}>{label}</button>
        ))}
      </div>
    </div>
  );
}
