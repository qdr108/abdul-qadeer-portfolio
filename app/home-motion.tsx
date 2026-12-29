"use client";

import { useEffect } from "react";

// Read the server-rendered totals. Only the decorative overlay ever counts up.
function countUp(metrics: Element) {
  const counters = Array.from(metrics.querySelectorAll("strong"), (node) => {
    const text = node.textContent ?? "";
    const end = parseInt(text, 10);
    const overlay = document.createElement("span");
    overlay.setAttribute("aria-hidden", "true");
    node.append(overlay);
    return { overlay, end, suffix: text.slice(String(end).length) };
  });
  let frame: number;
  const start = performance.now();
  function stop() {
    cancelAnimationFrame(frame);
    counters.forEach(({ overlay }) => overlay.remove());
  }
  function tick(now: number) {
    const progress = Math.max(0, (now - start) / 640);
    if (progress >= 1) return stop();
    const eased = 1 - (1 - progress) ** 2;
    for (const { overlay, end, suffix } of counters) {
      const next = Math.round(eased * end) + suffix;
      if (overlay.textContent !== next) overlay.textContent = next;
    }
    frame = requestAnimationFrame(tick);
  }
  tick(start);
  return stop;
}

function trackSections() {
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("header nav a"),
  );
  const visible = new Set<string>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target.id);
        else visible.delete(target.id);
      }
      const current = links.find((link) => visible.has(link.hash.slice(1)));
      for (const link of links) {
        if (link === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-48px 0px -35% 0px" },
  );
  for (const link of links) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) observer.observe(section);
  }
  return () => {
    observer.disconnect();
    links.forEach((link) => link.removeAttribute("aria-current"));
  };
}

// Capture the old positions before native radio selection reflows the CSS grid.
function animateFilters(fieldset: Element) {
  const cards = Array.from(document.querySelectorAll("#projects article"));
  const previous = new Map<Element, DOMRect>();
  function measure() {
    for (const card of cards) previous.set(card, card.getBoundingClientRect());
  }
  function move() {
    const rects = cards.map((card) => card.getBoundingClientRect());
    cards.forEach((card, i) => {
      const rect = rects[i];
      if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight)
        return;
      const old = previous.get(card);
      const dx = old?.width ? old.left - rect.left : 0;
      const dy = old?.width ? old.top - rect.top : 12;
      if (!dx && !dy) return;
      // Keep long jumps between rows local to the destination.
      const nearby = Math.abs(dy) < 60 && Math.abs(dx) < rect.width * 1.25;
      card.animate(
        [
          {
            transform: nearby
              ? `translate(${dx}px,${dy}px)`
              : "translateY(14px)",
            opacity: 0.55,
          },
          { transform: "translate(0,0)", opacity: 1 },
        ],
        { duration: 310, easing: "cubic-bezier(.2,.75,.25,1)" },
      );
    });
    previous.clear();
  }
  fieldset.addEventListener("pointerdown", measure);
  fieldset.addEventListener("keydown", measure);
  fieldset.addEventListener("change", move);
  return () => {
    fieldset.removeEventListener("pointerdown", measure);
    fieldset.removeEventListener("keydown", measure);
    fieldset.removeEventListener("change", move);
    cards.forEach((card) =>
      card.getAnimations().forEach((animation) => animation.cancel()),
    );
  };
}

export default function HomeMotion() {
  useEffect(() => {
    const untrack = trackSections();
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const seen = new WeakSet<Element>();
    let cleanup: (() => void) | undefined;
    function sync() {
      cleanup?.();
      if (!motion.matches) return;
      let stopCounting: (() => void) | undefined;
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          seen.add(target);
          target.classList.add("arrived");
          if (target.matches(".metrics")) stopCounting = countUp(target);
        }
      });
      const elements = document.querySelectorAll(".metrics, .row, .job");
      elements.forEach((el) => {
        if (!seen.has(el)) observer.observe(el);
      });
      const stopFilters = animateFilters(
        document.querySelector("#projects fieldset")!,
      );
      cleanup = () => {
        observer.disconnect();
        stopCounting?.();
        stopFilters();
        elements.forEach((el) => el.classList.remove("arrived"));
      };
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      cleanup?.();
      untrack();
    };
  }, []);
  return null;
}
