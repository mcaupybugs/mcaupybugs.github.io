"use client";

import { useEffect, useState } from "react";
import type { ToyProps } from ".";

const ROWS = [
  ["Cache the hot endpoints", "Low", "High"],
  ["Batch database queries", "Medium", "High"],
  ["Move internal calls to gRPC", "High", "Medium"],
  ["Rewrite the API in Rust", "Very high", "Unclear"],
];
type Mark = "yes" | "no" | undefined;

export default function Perch({ active }: ToyProps) {
  const [open, setOpen] = useState(false);
  const [marks, setMarks] = useState<Mark[]>(["yes", undefined, undefined, "no"]);
  const mark = (row: number, value: Mark) => setMarks((all) => all.map((old, at) => (at === row ? (old === value ? undefined : value) : old)));

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div className={`perch ${open ? "open" : ""}`}>
      <button type="button" className="perch-notch" onClick={() => setOpen((is) => !is)} aria-expanded={open}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/perch-bird.png" alt="" width={34} height={34} />
        {open ? "Tuck it away" : "1 saved"}
      </button>
      <div className="perch-card" inert={!open}>
        <table>
          <thead><tr><th>Idea</th><th>Effort</th><th>Impact</th><th><span className="sr-only">Decide</span></th></tr></thead>
          <tbody>
            {ROWS.map(([idea, effort, impact], row) => (
              <tr key={idea} data-mark={marks[row]}>
                <td>{idea}</td><td>{effort}</td><td>{impact}</td>
                <td>
                  <button type="button" aria-pressed={marks[row] === "yes"} aria-label={`Keep: ${idea}`} onClick={() => mark(row, "yes")}>✓</button>
                  <button type="button" aria-pressed={marks[row] === "no"} aria-label={`Drop: ${idea}`} onClick={() => mark(row, "no")}>✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
