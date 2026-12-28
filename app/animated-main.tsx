"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function AnimatedMain({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = main.current!;
    const stage = root.querySelector<HTMLElement>(".showcase")!;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const animations = new Set<Animation>();
    let frame = 0;

    function tilt(event: PointerEvent) {
      if (event.pointerType === "touch" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        stage.style.setProperty("--x", String(x * 2));
        stage.style.setProperty("--y", String(y * 2));
      });
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      stage.style.removeProperty("--x");
      stage.style.removeProperty("--y");
    }

    // Only animate on arrival. Content stays visible if scripts are unavailable.
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top < 0 || entry.target.matches(":focus-within")) continue;
        const animation = entry.target.animate(
          [
            { opacity: 0, translate: "0 26px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 540,
            delay: Math.min(order++, 3) * 75,
            easing: "cubic-bezier(.2,.75,.2,1)",
            fill: "backwards",
          },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { rootMargin: "0px 0px -4%" });

    function stop() {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      stage.removeEventListener("pointermove", tilt);
      stage.removeEventListener("pointerleave", reset);
      stage.removeEventListener("pointercancel", reset);
      reset();
    }

    function update() {
      if (!motion.matches) return stop();
      stage.addEventListener("pointermove", tilt);
      stage.addEventListener("pointerleave", reset);
      stage.addEventListener("pointercancel", reset);
      root.querySelectorAll(
        ".proof-strip > div, .section-heading, .project, .experience-layout > div:first-child, .responsibility, .career-entry, .expertise, .contact-layout > div",
      ).forEach((element) => observer.observe(element));
    }

    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      stop();
    };
  }, []);

  return <main id="main" ref={main}>{children}</main>;
}
