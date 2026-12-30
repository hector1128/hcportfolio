"use client";

import { useEffect, useRef } from "react";

const DRAW_MS = 9000;
const FADE_MS = 8000;

export default function BackgroundDecor() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let revision = 0;
    let dispose: (() => void) | undefined;
    let resizeTimer: ReturnType<typeof setTimeout>;

    async function play(current: number) {
      const [{ default: p5 }, { default: topology }] = await Promise.all([
        import("p5/lib/p5.min"),
        import("vanta/dist/vanta.topology.min"),
      ]);
      if (!host || current !== revision) return;

      const effect = topology({
        el: host, p5, color: 0xdecd83, backgroundColor: 0x220000,
        mouseControls: true, touchControls: true, gyroControls: false,
        minHeight: 200, minWidth: 200, scale: 1, scaleMobile: 1,
      });
      // Recreate the flow field on resize instead of stretching the old one.
      window.removeEventListener("resize", effect.resize);
      const fade = host.animate([{ opacity: .78 }, { opacity: 0 }], {
        delay: DRAW_MS, duration: FADE_MS, easing: "ease-in-out", fill: "both",
      });
      dispose = () => {
        fade.onfinish = null;
        effect.destroy();
        fade.cancel();
      };
      fade.onfinish = refresh;
    }

    function refresh() {
      const current = ++revision;
      dispose?.();
      dispose = undefined;
      if (!document.hidden && !reducedMotion.matches) {
        void play(current).catch(() => { /* Keep the static backdrop if loading fails. */ });
      }
    }

    function resize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refresh, 200);
    }
    refresh();
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      revision++;
      clearTimeout(resizeTimer);
      dispose?.();
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <div aria-hidden className="portfolio-backdrop"><div ref={hostRef} className="topology-host" /></div>;
}
