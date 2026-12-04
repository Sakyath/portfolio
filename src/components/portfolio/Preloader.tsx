import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** iPhone-style boot: monogram + thin bar 0→100% (~5.5s), then a handwritten "hello", then wipe into the site. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) { onDone(); return; }
    const root = ref.current;
    if (!root) return;
    const counter = { v: 0 };
    const upd = () => setPct(Math.round(counter.v));
    const ctx = gsap.context(() => {
      const text = root.querySelector<SVGTextElement>(".pl-hello-text");
      const len = 2600;
      if (text) gsap.set(text, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
      const tl = gsap.timeline();
      tl.from(".pl-logo", { opacity: 0, scale: 0.85, duration: 0.9, ease: "power2.out" })
        .from(".pl-track", { opacity: 0, duration: 0.5 }, "-=0.3")
        // Uneven chunks feel like a real boot rather than a linear timer.
        .to(counter, { v: 23, duration: 1.1, ease: "power1.inOut", onUpdate: upd })
        .to(counter, { v: 41, duration: 0.9, ease: "power2.out", onUpdate: upd })
        .to(counter, { v: 68, duration: 1.4, ease: "power1.inOut", onUpdate: upd })
        .to(counter, { v: 87, duration: 0.8, ease: "power2.out", onUpdate: upd })
        .to(counter, { v: 100, duration: 1.0, ease: "power2.inOut", onUpdate: upd })
        .to(".pl-boot", { opacity: 0, scale: 0.96, filter: "blur(6px)", duration: 0.7, ease: "power2.in", delay: 0.2 })
        .set(".pl-hello", { display: "block" })
        .to(".pl-hello-text", { strokeDashoffset: 0, duration: 2.4, ease: "power1.inOut" })
        .to(".pl-hello-text", { fillOpacity: 1, duration: 0.6, ease: "power1.out" }, "-=0.5")
        .from(".pl-sub", { opacity: 0, y: 12, duration: 0.6, ease: "power2.out" }, "-=0.3")
        .to(root, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut", delay: 0.6, onStart: onDone });
    }, root);
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div ref={ref} className="fixed inset-0 z-[100] flex items-center justify-center bg-background" style={{ clipPath: "inset(0 0 0 0)" }} aria-hidden>
      <div className="pl-boot flex flex-col items-center">
        <div className="pl-logo font-serif text-7xl italic leading-none text-foreground md:text-8xl">S<span className="text-primary">B</span></div>
        <div className="pl-track mt-12 flex flex-col items-center">
          <div className="h-[3px] w-48 overflow-hidden rounded-full bg-foreground/15 md:w-56">
            <div className="h-full rounded-full bg-foreground shadow-[0_0_12px_var(--primary)]" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-4 font-sans text-[11px] tabular-nums tracking-[0.4em] text-muted-foreground">{pct}%</div>
        </div>
      </div>
      <div className="pl-hello absolute inset-0 hidden">
        <div className="flex h-full flex-col items-center justify-center px-6">
          <svg viewBox="0 0 900 320" className="w-full max-w-3xl overflow-visible">
            <defs>
              <linearGradient id="hello-grad" x1="0" x2="1">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="55%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--foreground)" />
              </linearGradient>
            </defs>
            <text x="50%" y="62%" textAnchor="middle" className="pl-hello-text"
              style={{ fontFamily: "'Dancing Script', cursive", fontSize: 260, fontWeight: 600 }}
              fill="url(#hello-grad)" stroke="url(#hello-grad)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              hello
            </text>
          </svg>
          <div className="pl-sub mt-2 text-[11px] uppercase tracking-[0.5em] text-muted-foreground">Sakyath Bonagiri</div>
        </div>
      </div>
    </div>
  );
}
