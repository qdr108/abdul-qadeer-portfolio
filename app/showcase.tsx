"use client";
import Screenshot from "./screenshot";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Study } from "./data";
export default function Showcase({
  apps,
}: {
  apps: Pick<Study, "id" | "name" | "slug" | "screens">[];
}) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const current = apps[index];
  function step(n: number) {
    setIndex((i) => (i + n + apps.length) % apps.length);
  }
  return (
    <section
      className="showcase"
      aria-roledescription="carousel"
      aria-label="Featured app previews"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div
        className="stage"
        onPointerDown={(e) => {
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => (start.current = null)}
        onPointerUp={(e) => {
          if (
            start.current !== null &&
            Math.abs(start.current - e.clientX) > 36
          )
            step(start.current > e.clientX ? 1 : -1);
          start.current = null;
        }}
      >
        {[-1, 0, 1].map((n) => {
          const app = apps[(index + n + apps.length) % apps.length];
          return (
            <div
              key={app.id}
              data-slug={app.slug}
              className={"device pos" + (n + 1)}
            >
              <Screenshot
                id={app.id}
                alt={n === 0 ? app.screens[0] + " in " + app.name : ""}
                eager
                priority={n === 0}
              />
            </div>
          );
        })}
      </div>
      <div className="selector">
        <button aria-label="Previous app" onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <a href={"/work/" + current.slug} aria-live="polite">
          {current.name} <ArrowUpRight />
        </a>
        <button aria-label="Next app" onClick={() => step(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
