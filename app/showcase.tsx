"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";

type App = { name: string; id: string; appStore: string };

export default function Showcase({ apps }: { apps: App[] }) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const app = apps[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + apps.length) % apps.length);
  }

  return (
    <section
      className="showcase"
      data-app={app.id}
      aria-label="Featured apps"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      <svg className="waves" viewBox="0 0 1000 600" fill="none" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} d={`M0 ${390+i*4} C245 ${460-i*11} 360 ${70+i*13} 585 ${300+i*4} S850 ${455-i*12} 1000 ${65+i*8}`} />
        ))}
      </svg>
      <div
        className="turntable"
        onPointerDown={(event) => {
          start.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={(event) => {
          if (start.current === null) return;
          const delta = event.clientX - start.current;
          if (Math.abs(delta) > 36) step(delta < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <div className="handset" key={app.id}>
          <div className="display-crop">
            <Image
              src={`/projects/${app.id}-screen.jpg`}
              alt={`${app.name} app preview`}
              width={640} height={683} unoptimized loading="eager" draggable={false}
            />
          </div>
        </div>
      </div>
      <div className="selector">
        <button type="button" aria-label="Previous app" onClick={() => step(-1)}><ArrowLeft /></button>
        <div aria-live="polite" aria-atomic="true">
          <small>Featured app &nbsp; 0{index + 1} / 0{apps.length}</small>
          <a href={app.appStore} target="_blank" rel="noopener noreferrer" aria-label={`${app.name} on the App Store`}>
            {app.name} <ArrowUpRight size={16} />
          </a>
        </div>
        <button type="button" aria-label="Next app" onClick={() => step(1)}><ArrowRight /></button>
      </div>
    </section>
  );
}
