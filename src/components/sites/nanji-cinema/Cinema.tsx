"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { TooltipProvider } from "@/components/ui/tooltip";
import { THEATERS_URL } from "../nanji/content";
import { SCENES, SCENE_BODIES, TRAILERS, type SceneCtx } from "./scenes";
import { FloatingSong } from "./FloatingSong";
import "./cinema.css";

/** How long a cut takes; input is ignored meanwhile so one gesture = one cut. */
const CUT_MS = 1000;
/** Wheel distance at a scene's edge that counts as "go to the next scene". */
const WHEEL_THRESHOLD = 90;

export function Cinema() {
  const [scene, setScene] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [cut, setCut] = useState(0);
  const lockRef = useRef(false);
  const sceneRef = useRef<HTMLElement>(null);

  const [trailer, setTrailer] = useState(TRAILERS[0].id);
  const [playing, setPlaying] = useState(false);
  const ctx: SceneCtx = { trailer, setTrailer, playing, setPlaying };

  const go = useCallback(
    (to: number) => {
      if (lockRef.current || to < 0 || to >= SCENES.length || to === scene) return;
      lockRef.current = true;
      needQuiet.current = true;
      setDir(to > scene ? 1 : -1);
      setLeaving(scene);
      setScene(to);
      setCut((c) => c + 1);
      setPlaying(false);
      window.setTimeout(() => {
        setLeaving(null);
        lockRef.current = false;
      }, CUT_MS);
    },
    [scene],
  );

  /* A scene taller than the screen (phones) scrolls first; the cut happens at its edge. */
  const atEdge = useCallback((step: 1 | -1) => {
    const el = sceneRef.current;
    if (!el) return true;
    return step === 1
      ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2
      : el.scrollTop <= 1;
  }, []);

  // wheel
  const wheelAcc = useRef(0);
  const wheelTimer = useRef<number | undefined>(undefined);
  const lastWheel = useRef(0);
  const needQuiet = useRef(false);
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const quiet = now - lastWheel.current > 250;
      lastWheel.current = now;
      // Trackpad momentum keeps firing after a cut: re-arm only after a quiet gap.
      if (lockRef.current) {
        needQuiet.current = true;
        return;
      }
      if (needQuiet.current) {
        if (!quiet) return;
        needQuiet.current = false;
      }
      const step: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      if (!atEdge(step)) {
        wheelAcc.current = 0;
        return;
      }
      wheelAcc.current += e.deltaY;
      window.clearTimeout(wheelTimer.current);
      wheelTimer.current = window.setTimeout(() => (wheelAcc.current = 0), 220);
      if (Math.abs(wheelAcc.current) > WHEEL_THRESHOLD) {
        wheelAcc.current = 0;
        go(scene + step);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [go, scene, atEdge]);

  // touch swipe
  const touchY = useRef<number | null>(null);
  const touchEdge = useRef<{ down: boolean; up: boolean }>({ down: false, up: false });
  useEffect(() => {
    const onStart = (e: TouchEvent) => {
      touchY.current = e.touches[0].clientY;
      touchEdge.current = { down: atEdge(1), up: atEdge(-1) };
    };
    const onEnd = (e: TouchEvent) => {
      if (touchY.current === null) return;
      const dy = touchY.current - e.changedTouches[0].clientY;
      touchY.current = null;
      if (dy > 70 && touchEdge.current.down) go(scene + 1);
      else if (dy < -70 && touchEdge.current.up) go(scene - 1);
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [go, scene, atEdge]);

  // keys
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, [role='tablist']")) return;
      const map: Record<string, number> = {
        ArrowDown: scene + 1,
        PageDown: scene + 1,
        ArrowUp: scene - 1,
        PageUp: scene - 1,
        Home: 0,
        End: SCENES.length - 1,
      };
      if (!(e.key in map)) return;
      const step: 1 | -1 = map[e.key] > scene ? 1 : -1;
      e.preventDefault();
      // A scene taller than the screen scrolls first; the cut waits for its edge.
      if (e.key !== "Home" && e.key !== "End" && !atEdge(step)) {
        const el = sceneRef.current;
        el?.scrollBy({ top: step * el.clientHeight * 0.8, behavior: "smooth" });
        return;
      }
      go(map[e.key]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, scene, atEdge]);

  // a new scene starts at its top and takes focus for screen readers
  useEffect(() => {
    sceneRef.current?.scrollTo({ top: 0 });
  }, [scene]);

  const night = SCENES[scene].night;
  const render = (i: number, state: "in" | "out" | "still") => {
    const Body = SCENE_BODIES[i];
    return (
      <section
        // One stable key per scene: the outgoing scene is the same element,
        // so it dissolves from where the visitor scrolled it, not from its top.
        key={i}
        ref={state === "out" ? undefined : sceneRef}
        className={`nj-scene ${SCENES[i].night ? "nj-scene--night" : ""}`}
        data-state={state}
        aria-label={SCENES[i].label}
        aria-hidden={state === "out" || undefined}
        inert={state === "out" || undefined}
      >
        <Body ctx={ctx} />
      </section>
    );
  };

  return (
    <TooltipProvider>
      <div className="nj-root" data-night={night} style={{ "--nj-dir": dir } as CSSProperties}>
        <header className="nj-bar">
          <p className="nj-wordmark">汝、星のごとく</p>
          <nav className="nj-scenes-nav" aria-label="Scenes" lang="en">
            {SCENES.map((s, i) => (
              <button key={s.id} type="button" aria-current={scene === i} onClick={() => go(i)}>
                {s.en}
              </button>
            ))}
          </nav>
          <Button
            asChild
            size="sm"
            className={`rounded-none px-4 tracking-[0.14em] [font-family:var(--font-nj-mincho)] ${
              night ? "bg-white text-[color:var(--nj-night)] hover:bg-[var(--nj-sky)]" : ""
            }`}
          >
            <a href={THEATERS_URL} target="_blank" rel="noopener noreferrer">
              上映劇場
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
        </header>

        <main className="nj-stage">
          {leaving !== null && render(leaving, "out")}
          {render(scene, cut === 0 ? "still" : "in")}
          <div className="nj-veil" data-on={leaving !== null} key={`veil-${cut}`} aria-hidden />
          <p className="nj-sr" aria-live="polite">
            {SCENES[scene].label}（{scene + 1} / {SCENES.length}）
          </p>
        </main>

        <footer className="nj-bar">
          <div className="nj-progress" aria-hidden>
            {SCENES.map((s, i) => (
              <span key={s.id} data-on={i === scene} />
            ))}
          </div>
          <div className="nj-hints">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            <span>またはスクロールで次のシーンへ</span>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            <Button
              variant="ghost"
              size="icon-sm"
              className={`rounded-none ${night ? "text-white hover:bg-white/10" : ""}`}
              onClick={() => go(scene - 1)}
              disabled={scene === 0}
              aria-label="前のシーンへ"
            >
              <ChevronUp />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className={`rounded-none ${night ? "text-white hover:bg-white/10" : ""}`}
              onClick={() => go(scene + 1)}
              disabled={scene === SCENES.length - 1}
              aria-label="次のシーンへ"
            >
              <ChevronDown />
            </Button>
          </div>
        </footer>

        {/* The theme song pauses itself while a trailer is playing. */}
        <FloatingSong hold={playing} />
      </div>
    </TooltipProvider>
  );
}
