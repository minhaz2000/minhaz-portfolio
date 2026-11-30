import type { Scene } from "./useCanvasScene";

/**
 * Hero background: a stylised axial brain-MRI slice (at the level of the
 * lateral ventricles), drawn as faint contours. A slow scan line sweeps
 * top → bottom and brightens the contours it passes. On desktop the mouse
 * acts as a small "lens" that reveals the contours under it.
 *
 * Anatomy (image convention: anterior/front at the top):
 * - skull: outer and inner table
 * - two hemispheres with a gyrated cortical surface
 * - sulci: short folds running inward from the surface
 * - interhemispheric fissure in front of and behind the corpus callosum
 * - lateral ventricles: "butterfly" shape — frontal horns close to the
 *   midline, bodies running back, atria/occipital horns curving outward
 *
 * All geometry is built once per resize as Path2D (cheap to redraw).
 */

const ACCENT = "45, 212, 191";
const BASE = "148, 163, 184"; // slate-400
const SCAN_PERIOD = 9000; // ms per sweep, incl. a short pause at the end
const LENS_RADIUS = 70; // px

type Pt = [number, number];

/** Deterministic pseudo-random numbers so the shape is identical on every visit. */
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

/** Smooth curve through points (Catmull-Rom → cubic Bézier). */
function smoothPath(points: Pt[], closed: boolean, path = new Path2D()) {
  const n = points.length;
  const at = (i: number) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  path.moveTo(...points[0]);
  const segments = closed ? n : n - 1;
  for (let i = 0; i < segments; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    path.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
      p2[0],
      p2[1],
    );
  }
  if (closed) path.closePath();
  return path;
}

export function createMriScene(): Scene {
  let paths: Path2D[] = [];
  let frame = new Path2D();
  let labels: { text: string; x: number; y: number; align: CanvasTextAlign }[] = [];
  let cx = 0;
  let cy = 0;
  let R = 0;
  let baseAlpha = 0.16;
  let mouse: { x: number; y: number } | null = null;

  /**
   * Normalised brain coordinates → pixels.
   * u: -1 (patient's right, image left) … 1;  v: -1 (front) … 1 (back).
   * The brain is ~0.8 as wide as it is long and slightly wider at the back.
   */
  const P = (u: number, v: number): Pt => [cx + u * R * 0.8 * (1 + 0.06 * v), cy + v * R];

  function buildGeometry() {
    const rand = seeded(42);
    const out: Path2D[] = [];

    // --- skull (outer + inner table): smooth ellipses around the brain
    for (const s of [1.12, 1.06]) {
      const p = new Path2D();
      for (let i = 0; i <= 120; i++) {
        const t = (i / 120) * Math.PI * 2;
        const [x, y] = P(Math.cos(t) * s, Math.sin(t) * s);
        if (i === 0) p.moveTo(x, y);
        else p.lineTo(x, y);
      }
      p.closePath();
      out.push(p);
    }

    // angle range of the lateral convexity: -π/2 (front pole) → π/2 (back pole)
    const T0 = -Math.PI / 2 + 0.04;
    const T1 = Math.PI / 2 - 0.04;
    const STEPS = 360;
    const tAt = (i: number) => T0 + (i / STEPS) * (T1 - T0);

    for (const side of [-1, 1]) {
      // sulcus positions along the surface (angle, depth, sideways bend)
      // irregular spacing and depth: a few deep sulci among shallower ones
      const sulci: { t: number; depth: number; bend: number; width: number }[] = [];
      for (let t = T0 + 0.1; t < T1 - 0.08; t += 0.1 + rand() * 0.11) {
        const deep = rand() < 0.3;
        sulci.push({
          t,
          depth: deep ? 0.17 + rand() * 0.06 : 0.06 + rand() * 0.08,
          bend: (rand() - 0.5) * 0.1,
          width: 0.022 + rand() * 0.014,
        });
      }
      const bump = (t: number, centre: number, width: number) => Math.exp(-(((t - centre) / width) ** 2));

      // pial (outer) surface: small notch where each sulcus opens
      const surfaceR = (t: number) =>
        1 + 0.006 * Math.sin(53 * t + side) - sulci.reduce((sum, s) => sum + 0.022 * bump(t, s.t, 0.016), 0);

      // grey/white-matter boundary: ~cortex thickness inside the surface,
      // dipping deep around every sulcus (grey matter lines both banks)
      const whiteR = (t: number) =>
        surfaceR(t) - 0.065 - sulci.reduce((sum, s) => sum + s.depth * 0.9 * bump(t, s.t, s.width), 0);

      const polarPath = (radius: (t: number) => number, closeToMidline: boolean) => {
        const p = new Path2D();
        if (closeToMidline) p.moveTo(...P(side * 0.018, -0.93));
        for (let i = 0; i <= STEPS; i++) {
          const t = tAt(i);
          const r = radius(t);
          const pt = P(side * Math.cos(t) * r, Math.sin(t) * r);
          if (i === 0 && !closeToMidline) p.moveTo(...pt);
          else p.lineTo(...pt);
        }
        if (closeToMidline) p.lineTo(...P(side * 0.018, 0.95));
        return p;
      };

      out.push(polarPath(surfaceR, true));
      out.push(polarPath(whiteR, false));

      // sulcus lines: from the surface notch inward, gently curving
      for (const s of sulci) {
        const pts: Pt[] = [];
        for (let k = 0; k <= 3; k++) {
          const f = k / 3;
          const r = surfaceR(s.t) - s.depth * f;
          const tt = s.t + s.bend * f * f;
          pts.push(P(side * Math.cos(tt) * r, Math.sin(tt) * r));
        }
        out.push(smoothPath(pts, false));
      }

      // interhemispheric fissure: medial surfaces in front of the genu and behind the splenium
      out.push(
        smoothPath([P(side * 0.018, -0.93), P(side * 0.022, -0.72), P(side * 0.016, -0.56), P(side * 0.028, -0.47)], false),
      );
      out.push(
        smoothPath([P(side * 0.028, 0.52), P(side * 0.016, 0.66), P(side * 0.022, 0.8), P(side * 0.018, 0.95)], false),
      );

      // lateral ventricle, clockwise from the frontal-horn tip.
      // Frontal horn points forward-outward, the caudate head indents its
      // lateral wall, the narrow body runs back beside the septum, and the
      // atrium/occipital horn spreads outward behind it.
      const ventricle: Pt[] = [
        [0.16, -0.38], // frontal horn tip (antero-lateral)
        [0.19, -0.32],
        [0.145, -0.25], // caudate head indentation
        [0.13, -0.14],
        [0.15, -0.02], // body, lateral wall
        [0.2, 0.1],
        [0.27, 0.2], // atrium
        [0.28, 0.3],
        [0.23, 0.38], // occipital horn (rounded tip)
        [0.19, 0.3],
        [0.13, 0.18],
        [0.065, 0.07], // body, medial wall (beside the septum)
        [0.045, -0.06],
        [0.045, -0.22],
        [0.08, -0.35],
      ];
      out.push(smoothPath(ventricle.map(([u, v]) => P(side * u, v)), true));
    }

    return out;
  }

  function strokeAll(ctx: CanvasRenderingContext2D) {
    for (const p of paths) ctx.stroke(p);
  }

  return {
    resize({ width, height, compact }) {
      if (compact) {
        R = Math.min(width * 0.5, height * 0.3);
        cx = width * 0.58;
        cy = height * 0.42;
        baseAlpha = 0.1;
      } else {
        R = Math.min(height * 0.33, width * 0.22);
        cx = width * 0.75;
        cy = height * 0.54;
        baseAlpha = 0.17;
      }

      paths = buildGeometry();

      // corner registration marks around the slice (like a scanner viewport)
      frame = new Path2D();
      const w = R * 1.05;
      const h = R * 1.3;
      const m = R * 0.1;
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
        const x = cx + sx * w;
        const y = cy + sy * h;
        frame.moveTo(x - sx * m, y);
        frame.lineTo(x, y);
        frame.lineTo(x, y - sy * m);
      }
      labels = compact
        ? []
        : [
            { text: "AXIAL · T1", x: cx - w, y: cy - h - 10, align: "left" },
            { text: "A", x: cx, y: cy - h - 10, align: "center" },
            { text: "SLICE 064 / 128", x: cx + w, y: cy + h + 18, align: "right" },
          ];
    },

    pointer(x, y) {
      mouse = x === null || y === null ? null : { x, y };
    },

    draw({ ctx, width, height }, t) {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      // 1. faint base contours, viewport marks and labels
      ctx.strokeStyle = `rgba(${BASE}, ${baseAlpha})`;
      strokeAll(ctx);
      ctx.strokeStyle = `rgba(${BASE}, ${baseAlpha * 1.6})`;
      ctx.stroke(frame);
      ctx.font = "10px ui-monospace, monospace";
      ctx.fillStyle = `rgba(${BASE}, ${baseAlpha * 2.5})`;
      for (const l of labels) {
        ctx.textAlign = l.align;
        ctx.fillText(l.text, l.x, l.y);
      }

      // 2. scan line; contours glow in a band trailing behind it
      const top = cy - R * 1.3;
      const bottom = cy + R * 1.3;
      const phase = (t % SCAN_PERIOD) / (SCAN_PERIOD * 0.85); // last 15% = pause
      if (phase <= 1) {
        const y = top + (bottom - top) * phase;
        const band = R * 0.35;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y - band, width, band);
        ctx.clip();
        const fade = ctx.createLinearGradient(0, y - band, 0, y);
        fade.addColorStop(0, `rgba(${ACCENT}, 0)`);
        fade.addColorStop(1, `rgba(${ACCENT}, 0.75)`);
        ctx.strokeStyle = fade;
        ctx.lineWidth = 1.2;
        strokeAll(ctx);
        ctx.restore();

        const x0 = cx - R * 1.05;
        const x1 = cx + R * 1.05;
        const line = ctx.createLinearGradient(x0, 0, x1, 0);
        line.addColorStop(0, `rgba(${ACCENT}, 0)`);
        line.addColorStop(0.5, `rgba(${ACCENT}, 0.55)`);
        line.addColorStop(1, `rgba(${ACCENT}, 0)`);
        ctx.strokeStyle = line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y);
        ctx.stroke();
      }

      // 3. mouse lens: reveal the contours in a small circle
      if (mouse) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, LENS_RADIUS, 0, Math.PI * 2);
        ctx.clip();
        ctx.strokeStyle = `rgba(${ACCENT}, 0.6)`;
        ctx.lineWidth = 1.2;
        strokeAll(ctx);
        ctx.restore();
        ctx.strokeStyle = `rgba(${ACCENT}, 0.18)`;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, LENS_RADIUS, 0, Math.PI * 2);
        ctx.stroke();
      }
    },
  };
}
