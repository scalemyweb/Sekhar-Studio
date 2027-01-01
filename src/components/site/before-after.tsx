import { useId, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { SiteImage } from "@/content/images";

export function BeforeAfter({
  before,
  after,
  title,
}: {
  before: SiteImage;
  after: SiteImage;
  title: string;
}) {
  const [position, setPosition] = useState(50);
  const id = useId();
  return (
    <figure className="space-y-3">
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-lg bg-surface-high sm:aspect-[16/9]">
        <img
          src={after.src}
          alt={`After: ${after.alt}`}
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <img
            src={before.src}
            alt={`Before: ${before.alt}`}
            className="absolute inset-0 size-full object-cover"
            loading="lazy"
          />
        </div>
        <span className="text-label absolute left-3 top-3 rounded bg-ink/80 px-2 py-1 text-[0.65rem] text-ink-foreground">
          Before
        </span>
        <span className="text-label absolute right-3 top-3 rounded bg-primary px-2 py-1 text-[0.65rem] text-primary-foreground">
          After
        </span>
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-card shadow-float"
          style={{
            left: `${position}%`,
          }}
          aria-hidden
        >
          <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground shadow-float">
            <MoveHorizontal className="size-5" />
          </span>
        </div>
        <label htmlFor={id} className="sr-only">
          {"Compare before and after for "}
          {title}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
          aria-valuetext={`${position}% before image shown`}
        />
      </div>
      <figcaption className="text-xs text-muted-foreground">
        Drag the handle (or use arrow keys) to compare before and after.
      </figcaption>
    </figure>
  );
}
