import Image from "next/image";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

/** Small deterministic hash so each project gets its own placeholder pattern. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Placeholder cover (used until public/images/projects/<slug>.jpg exists):
 * a grid of "image patches" with a few highlighted, plus the project initials.
 * Same visual language as the hero, and different for every project.
 */
function PlaceholderCover({ project }: { project: Project }) {
  const cols = 16;
  const rows = 10;
  const h = hash(project.slug);
  // centre of the highlighted region, taken from two bytes of the hash
  const hx = 3 + ((h & 0xff) / 255) * 10;
  const hy = 2 + (((h >>> 8) & 0xff) / 255) * 6;
  const initials = project.title
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const d = Math.hypot(x - hx, (y - hy) * 1.3);
      const a = Math.max(0, 1 - d / 4.5);
      const size = 0.12 + a * 0.38;
      cells.push(
        <rect
          key={`${x}-${y}`}
          x={x + 0.5 - size / 2}
          y={y + 0.5 - size / 2}
          width={size}
          height={size}
          fill="var(--color-accent)"
          opacity={0.12 + a * 0.6}
        />,
      );
      if (a > 0.62) {
        cells.push(
          <rect
            key={`o-${x}-${y}`}
            x={x + 0.08}
            y={y + 0.08}
            width={0.84}
            height={0.84}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={0.03}
            opacity={(a - 0.62) * 1.6}
          />,
        );
      }
    }
  }

  return (
    <div className="relative size-full bg-navy-900">
      <svg viewBox={`0 0 ${cols} ${rows}`} className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {cells}
      </svg>
      <span className="absolute bottom-3 left-4 font-serif text-3xl italic text-slate-200/80" aria-hidden="true">
        {initials}
      </span>
    </div>
  );
}

/**
 * Project cover: the real image when available, otherwise a generated placeholder.
 * - default: fills the box given by `className` (cards crop to their aspect ratio)
 * - `natural`: pass the image's real size to show it uncropped at its own proportions
 *   (used on the project detail page); the placeholder then uses `className`'s box.
 */
export function ProjectCover({
  project,
  available,
  sizes,
  priority,
  className,
  natural,
}: {
  project: Project;
  available: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
  natural?: { width: number; height: number } | null;
}) {
  if (available && natural) {
    return (
      <Image
        src={project.cover}
        alt={`${project.title} cover image`}
        width={natural.width}
        height={natural.height}
        sizes={sizes}
        priority={priority}
        className="mt-10 h-auto w-full border border-line"
      />
    );
  }
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {available ? (
        <Image
          src={project.cover}
          alt={`${project.title} cover image`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <PlaceholderCover project={project} />
      )}
    </div>
  );
}
