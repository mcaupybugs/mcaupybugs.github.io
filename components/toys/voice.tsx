"use client";

import { useRef } from "react";
import { fit, useLoop } from "./use-loop";
import type { ToyProps } from ".";

const TICKS = 96;

export default function Voice({ active, ink }: ToyProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0.7, y: 0.3, energy: 0.35 });

  useLoop(active, (time) => {
    if (!canvas.current) return;
    const { context, width, height } = fit(canvas.current);
    const state = pointer.current;
    state.energy += (0.3 - state.energy) * 0.03;
    const cx = width / 2, cy = height / 2, radius = Math.min(width, height) * 0.27;
    const toward = Math.atan2(state.y * height - cy, state.x * width - cx);
    const pull = (angle: number) => Math.max(0, Math.cos(angle - toward)) ** 4;

    context.clearRect(0, 0, width, height);
    context.fillStyle = context.strokeStyle = ink;
    context.beginPath();
    for (let step = 0; step <= 180; step++) {
      const angle = (step / 180) * Math.PI * 2;
      const wave = Math.sin(angle * 3 + time * 1.3) * 0.05 + Math.sin(angle * 5 - time * 1.9) * 0.035 + Math.sin(angle * 2 + time * 0.7) * 0.05;
      const reach = radius * (0.94 + wave * (0.6 + state.energy * 2) + pull(angle) * 0.2 * (0.4 + state.energy));
      context.lineTo(cx + Math.cos(angle) * reach, cy + Math.sin(angle) * reach);
    }
    context.fill();
    context.lineWidth = 2;
    for (let tick = 0; tick < TICKS; tick++) {
      const angle = (tick / TICKS) * Math.PI * 2;
      const beat = Math.abs(Math.sin(angle * 7 + time * 5) * Math.sin(angle * 3 - time * 3));
      const from = radius * 1.42, to = from + radius * (0.05 + beat * state.energy * 0.22 + pull(angle) * 0.22);
      context.beginPath();
      context.moveTo(cx + Math.cos(angle) * from, cy + Math.sin(angle) * from);
      context.lineTo(cx + Math.cos(angle) * to, cy + Math.sin(angle) * to);
      context.stroke();
    }
  });

  const move = (event: React.PointerEvent) => {
    const box = canvas.current!.getBoundingClientRect(), state = pointer.current;
    state.x = (event.clientX - box.left) / box.width;
    state.y = (event.clientY - box.top) / box.height;
    state.energy = event.type === "pointerdown" ? 1.6 : Math.min(1, state.energy + 0.03);
  };
  return <canvas ref={canvas} className="toy-canvas" onPointerMove={move} onPointerDown={move} aria-label="A dark shape that ripples like a voice" role="img" />;
}
