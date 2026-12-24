import { useEffect, useRef } from "react";

export const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Calls draw with the time in seconds on every frame while active. Reduced motion gets one frame. */
export function useLoop(active: boolean, draw: (time: number) => void) {
  const latest = useRef(draw);
  useEffect(() => { latest.current = draw; });
  useEffect(() => {
    if (!active || still()) {
      latest.current(performance.now() / 1000);
      return;
    }
    let frame = requestAnimationFrame(function tick(now) {
      latest.current(now / 1000);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);
}

/** Fits a canvas to its box at the screen's pixel density and returns its context, scaled to CSS pixels. */
export function fit(canvas: HTMLCanvasElement) {
  const { clientWidth: width, clientHeight: height } = canvas;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const context = canvas.getContext("2d")!;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { context, width, height };
}
