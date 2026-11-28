"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Port of the source's fadeIn/fadeOut helpers: toggles `display` and animates
 * `opacity` over `ms`. Returns `initial` until `open` first changes, so the
 * stylesheet keeps control of the element's starting state.
 */
export function useFade(open: boolean, ms: number, initial: CSSProperties = {}) {
  const [style, setStyle] = useState<CSSProperties>(initial);
  const prev = useRef(open);

  useEffect(() => {
    if (prev.current === open) return;
    prev.current = open;
    const transition = `opacity ${ms}ms`;
    let cancelled = false;
    // Steps run in a fixed order (microtask, then timer) so a throttled
    // background tab can never apply an earlier step after a later one.
    const step = (s: CSSProperties) => {
      if (!cancelled) setStyle(s);
    };
    let timer: number | undefined;

    if (open) {
      void Promise.resolve().then(() => step({ display: "block", opacity: 0, transition }));
      // Give the browser a frame with display:block before starting the fade.
      timer = window.setTimeout(() => step({ display: "block", opacity: 1, transition }), 30);
    } else {
      void Promise.resolve().then(() => step({ display: "block", opacity: 0, transition }));
      timer = window.setTimeout(() => step({ display: "none", opacity: 0 }), ms);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, ms]);

  return style;
}

/** Port of the source's slideDown/slideUp (height animation from/to 0). */
export function slideToggle(el: HTMLElement | null, ms = 700) {
  if (!el) return;
  const hidden = getComputedStyle(el).display === "none";
  const done = (hide: boolean) =>
    window.setTimeout(() => {
      if (hide) el.style.display = "none";
      el.style.removeProperty("height");
      el.style.removeProperty("overflow");
      el.style.removeProperty("transition");
    }, ms);

  if (hidden) {
    el.style.removeProperty("display");
    el.style.display = getComputedStyle(el).display === "none" ? "block" : "";
    const h = el.scrollHeight;
    el.style.overflow = "hidden";
    el.style.height = "0px";
    el.style.transition = `height ${ms}ms`;
    requestAnimationFrame(() => {
      el.style.height = `${h}px`;
    });
    done(false);
  } else {
    el.style.height = `${el.scrollHeight}px`;
    el.style.overflow = "hidden";
    el.style.transition = `height ${ms}ms`;
    requestAnimationFrame(() => {
      el.style.height = "0px";
    });
    done(true);
  }
}

/** Port of the source's smoothScrollTo (700ms ease-in-out quad). */
export function smoothScrollTo(top: number, ms = 700) {
  const start = window.pageYOffset;
  const distance = top - start;
  let t0: number | null = null;
  const ease = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
  const step = (ts: number) => {
    if (t0 === null) t0 = ts;
    const p = Math.min((ts - t0) / ms, 1);
    window.scrollTo(0, start + distance * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
