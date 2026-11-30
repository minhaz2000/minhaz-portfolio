"use client";

import { useEffect, type RefObject } from "react";

/**
 * Shared animation loop for the hero background canvases.
 *
 * Handles the boring-but-important parts once:
 * - devicePixelRatio scaling (capped at 2) and resizing
 * - pausing when the tab is hidden or the canvas is off-screen
 * - prefers-reduced-motion: draws ONE static frame, no loop, no pointer effects
 * - mouse tracking (fine pointers only; touch devices get no interaction)
 */

export type SceneContext = {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** true on small screens; scenes should draw less */
  compact: boolean;
};

export type Scene = {
  /** called on mount and on every resize */
  resize(s: SceneContext): void;
  /** draw one frame; `t` is elapsed ms, `dt` ms since last frame */
  draw(s: SceneContext, t: number, dt: number): void;
  /** pointer position in canvas pixels, or null when the mouse leaves */
  pointer?(x: number | null, y: number | null): void;
};

/** Elapsed time used for the single static frame in reduced-motion mode. */
const STATIC_FRAME_T = 4200;
/** Frame budget: 30 fps (24 on phones) is plenty for slow ambient motion. */
const FRAME_MS = 1000 / 30;
const FRAME_MS_COMPACT = 1000 / 24;

export function useCanvasScene(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  createScene: () => Scene,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const scene = createScene();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    const state: SceneContext = { ctx, width: 0, height: 0, compact: false };

    let raf = 0;
    let onScreen = true;
    let last = 0;
    let elapsed = 0;
    // the animation starts only once the browser is idle after page load,
    // so it never competes with the first paint / hydration
    let ready = false;

    const running = () => ready && !reduceMotion.matches && !document.hidden && onScreen;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = canvas!.clientWidth;
      state.height = canvas!.clientHeight;
      state.compact = state.width < 768;
      canvas!.width = Math.round(state.width * dpr);
      canvas!.height = Math.round(state.height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.resize(state);
      // always paint something immediately (also the reduced-motion frame)
      scene.draw(state, running() ? elapsed : STATIC_FRAME_T, 16);
    }

    function loop(now: number) {
      raf = requestAnimationFrame(loop);
      const dt = now - last;
      if (dt < (state.compact ? FRAME_MS_COMPACT : FRAME_MS) - 1) return; // frame cap
      last = now;
      elapsed += Math.min(dt, 50); // clamp after tab switches
      scene.draw(state, elapsed, Math.min(dt, 50));
    }

    function update() {
      cancelAnimationFrame(raf);
      if (running()) {
        if (elapsed === 0) elapsed = STATIC_FRAME_T; // continue from the static frame
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (reduceMotion.matches) {
        scene.draw(state, STATIC_FRAME_T, 16);
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (!scene.pointer || e.pointerType !== "mouse" || reduceMotion.matches) return;
      const rect = canvas!.getBoundingClientRect();
      const inside = e.clientY >= rect.top && e.clientY <= rect.bottom;
      scene.pointer(inside ? e.clientX - rect.left : null, inside ? e.clientY - rect.top : null);
    }
    const onPointerLeave = () => scene.pointer?.(null, null);

    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    const resizer = new ResizeObserver(resize);
    visibility.observe(canvas);
    resizer.observe(canvas);
    document.addEventListener("visibilitychange", update);
    reduceMotion.addEventListener("change", update);
    if (finePointer.matches) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

    resize();
    update();

    // start after load + idle (setTimeout fallback for Safari, which lacks requestIdleCallback)
    const idle = window.requestIdleCallback as typeof window.requestIdleCallback | undefined;
    let idleId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const begin = () => {
      ready = true;
      update();
    };
    const scheduleStart = () => {
      if (idle) idleId = idle(begin, { timeout: 2500 });
      else timeoutId = setTimeout(begin, 1200);
    };
    if (document.readyState === "complete") scheduleStart();
    else window.addEventListener("load", scheduleStart, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      if (idle) window.cancelIdleCallback(idleId);
      clearTimeout(timeoutId);
      window.removeEventListener("load", scheduleStart);
      visibility.disconnect();
      resizer.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduceMotion.removeEventListener("change", update);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
    // createScene is a stable module-level factory
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
