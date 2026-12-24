"use client";

import { useRef } from "react";
import { useLoop } from "./use-loop";
import type { ToyProps } from ".";

export default function Lamp({ active }: ToyProps) {
  const box = useRef<HTMLDivElement>(null);
  const lamp = useRef({ x: 0.7, y: 0.4, tx: 0.7, ty: 0.4, steered: -100 });

  useLoop(active, (time) => {
    const state = lamp.current;
    if (time - state.steered > 2.5) {
      state.tx = 0.5 + Math.sin(time * 0.8) * 0.28;
      state.ty = 0.46 + Math.sin(time * 1.3) * 0.05;
    }
    state.x += (state.tx - state.x) * 0.09;
    state.y += (state.ty - state.y) * 0.09;
    box.current?.style.setProperty("--x", `${state.x * 100}%`);
    box.current?.style.setProperty("--y", `${state.y * 100}%`);
  });

  const steer = (event: React.PointerEvent) => {
    const area = box.current!.getBoundingClientRect();
    Object.assign(lamp.current, {
      tx: (event.clientX - area.left) / area.width,
      ty: (event.clientY - area.top) / area.height,
      steered: performance.now() / 1000,
    });
  };
  return (
    <div ref={box} className="lamp" onPointerMove={steer} onPointerDown={steer}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/projects/night-run.jpg" alt="A skier with a headlamp under the Night Run logo" width={1024} height={500} />
      <div className="lamp-dark" />
    </div>
  );
}
