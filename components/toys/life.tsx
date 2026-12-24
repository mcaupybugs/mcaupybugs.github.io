"use client";

import { useRef } from "react";
import { fit, useLoop } from "./use-loop";
import type { ToyProps } from ".";

// Gosper's glider gun: it keeps sending gliders, so the board never dies out.
const GUN = [
  [0, 4], [0, 5], [1, 4], [1, 5], [10, 4], [10, 5], [10, 6], [11, 3], [11, 7], [12, 2], [12, 8], [13, 2], [13, 8],
  [14, 5], [15, 3], [15, 7], [16, 4], [16, 5], [16, 6], [17, 5], [20, 2], [20, 3], [20, 4], [21, 2], [21, 3], [21, 4],
  [22, 1], [22, 5], [24, 0], [24, 1], [24, 5], [24, 6], [34, 2], [34, 3], [35, 2], [35, 3],
];

export default function Life({ active, ink }: ToyProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const board = useRef({ cell: 20, columns: 0, rows: 0, cells: new Uint8Array(), last: 0 });

  useLoop(active, (time) => {
    if (!canvas.current) return;
    const { context, width, height } = fit(canvas.current);
    const state = board.current;
    // Small enough for the whole gun to fit.
    const cell = (state.cell = Math.max(8, Math.min(20, Math.floor(width / 40))));
    const columns = Math.max(1, Math.ceil(width / cell)), rows = Math.max(1, Math.ceil(height / cell));
    if (columns !== state.columns || rows !== state.rows) {
      Object.assign(state, { columns, rows, cells: new Uint8Array(columns * rows) });
      const left = Math.max(1, Math.floor((columns - 36) / 2)), top = Math.floor(rows * 0.2);
      for (const [x, y] of GUN) if (x + left < columns && y + top < rows) state.cells[(y + top) * columns + x + left] = 1;
    }
    if (time - state.last > 0.11) {
      state.last = time;
      state.cells = state.cells.map((alive, at) => {
        const x = at % columns, y = (at - x) / columns;
        let near = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++)
            if ((dx || dy) && x + dx >= 0 && x + dx < columns && y + dy >= 0 && y + dy < rows)
              near += state.cells[(y + dy) * columns + x + dx];
        return near === 3 || (alive && near === 2) ? 1 : 0;
      });
    }
    context.clearRect(0, 0, width, height);
    context.fillStyle = ink;
    state.cells.forEach((alive, at) => {
      const x = at % columns, y = (at - x) / columns;
      context.globalAlpha = alive ? 1 : 0.1;
      const size = alive ? cell * 0.85 : 2, inset = (cell - size) / 2;
      context.fillRect(x * cell + inset, y * cell + inset, size, size);
    });
    context.globalAlpha = 1;
  });

  const paint = (event: React.PointerEvent) => {
    if (event.type === "pointermove" && event.pointerType !== "mouse" && !event.buttons) return;
    const box = canvas.current!.getBoundingClientRect();
    const { cell, columns, rows, cells } = board.current;
    const x = Math.floor((event.clientX - box.left) / cell), y = Math.floor((event.clientY - box.top) / cell);
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [-1, 0]])
      if (x + dx >= 0 && x + dx < columns && y + dy >= 0 && y + dy < rows) cells[(y + dy) * columns + x + dx] = 1;
  };
  return <canvas ref={canvas} className="toy-canvas" onPointerMove={paint} onPointerDown={paint} aria-label="Conway's Game of Life, running" role="img" />;
}
