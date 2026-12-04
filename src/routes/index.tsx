import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useCallback, useEffect, useRef, useState } from "react";
import { Cursor, ScrollProgress, SideRail, TopNav } from "@/components/portfolio/Chrome";
import { Preloader } from "@/components/portfolio/Preloader";
import { About, Certifications, Contact, Experience, Expertise, Hero, Projects, TrackSwitch } from "@/components/portfolio/Sections";
import { trackMeta, type Track } from "@/data/portfolio";
import { prefersReducedMotion, scrollToId, setLenis } from "@/lib/motion";

const title = "Sakyath Bonagiri — Full Stack Developer & QA Automation Engineer";
const description = "Portfolio of Sakyath Bonagiri, Hyderabad: full stack development with Java, Spring Boot and React, and quality assurance with manual testing, Selenium and Playwright.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { track?: Track } => (search["track"] === "qa" ? { track: "qa" } : {}),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { track: searchTrack } = Route.useSearch();
  const track: Track = searchTrack ?? "dev";
  const navigate = useNavigate({ from: "/" });
  const [ready, setReady] = useState(false);
  const wipe = useRef<HTMLDivElement>(null);
  const [wipeLabel, setWipeLabel] = useState("");
  const onDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); setLenis(null); };
  }, []);

  const setTrack = (t: Track, scroll = false) => {
    const apply = () => {
      void navigate({ search: t === "qa" ? { track: "qa" } : {}, replace: true, resetScroll: false });
      if (scroll) requestAnimationFrame(() => scrollToId("tracks"));
    };
    if (t === track) { if (scroll) scrollToId("tracks"); return; }
    if (prefersReducedMotion() || !wipe.current) { apply(); return; }
    setWipeLabel(trackMeta[t].label);
    gsap.timeline()
      .set(wipe.current, { display: "flex", clipPath: "inset(100% 0 0 0)" })
      .to(wipe.current, { clipPath: "inset(0% 0 0 0)", duration: 0.65, ease: "expo.inOut" })
      .from(".wipe-text", { yPercent: 100, duration: 0.5, ease: "expo.out" }, "-=0.2")
      .add(apply)
      .to(wipe.current, { clipPath: "inset(0 0 100% 0)", duration: 0.75, ease: "expo.inOut", delay: 0.15 })
      .set(wipe.current, { display: "none" })
      .add(() => ScrollTrigger.refresh());
  };

  return (
    <>
      {!ready && <Preloader onDone={onDone} />}
      <ScrollProgress />
      <Cursor />
      <TopNav />
      <SideRail />
      <div ref={wipe} className="fixed inset-0 z-[80] hidden items-center justify-center bg-primary text-primary-foreground" aria-hidden>
        <div className="overflow-hidden"><div className="wipe-text font-display text-6xl md:text-9xl">{wipeLabel}</div></div>
      </div>
      <main>
        <Hero ready={ready} onPick={(t) => setTrack(t, true)} />
        <About />
        <section id="tracks" className="relative scroll-mt-16 border-t border-border bg-secondary/40 px-5 py-24 md:px-10 lg:pl-24">
          <div className="mx-auto mb-4 max-w-7xl text-center">
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Two disciplines · one standard</p>
          </div>
          <TrackSwitch track={track} onChange={(t) => setTrack(t)} />
          <div key={track}>
            <Expertise track={track} />
            <Experience track={track} />
            <Projects track={track} />
          </div>
        </section>
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
