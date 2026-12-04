import { gsap } from "gsap";
import { ArrowDown, ArrowUpRight, Bug, Code2, Database, Download, FlaskConical, Mail, MapPin, Phone, Server, Wrench, Workflow, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import devResume from "@/assets/developer_resume.pdf.asset.json";
import qaResume from "@/assets/qa_resume.pdf.asset.json";
import { certifications, experience, profile, projects, skills, trackMeta, type Track } from "@/data/portfolio";
import { prefersReducedMotion, scrollToId, useReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Split } from "./Split";

export const resumes: Record<Track, { label: string; href: string }> = {
  dev: { label: "Download Developer Resume", href: devResume.url },
  qa: { label: "Download QA Engineer Resume", href: qaResume.url },
};

function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span ref={ref} className={cn("inline-block transition-transform duration-300 ease-out", className)}
      onPointerMove={(e) => {
        const el = ref.current; if (!el || prefersReducedMotion()) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
      }}
      onPointerLeave={() => { if (ref.current) ref.current.style.transform = ""; }}>
      {children}
    </span>
  );
}

export function ResumeButton({ track, variant = "solid" }: { track: Track; variant?: "solid" | "line" | "ink" }) {
  return (
    <Magnetic>
      <a href={resumes[track].href} download target="_blank" rel="noreferrer"
        className={cn("group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300",
          variant === "solid" && "bg-primary text-primary-foreground hover:bg-accent",
          variant === "line" && "border border-border text-foreground hover:border-primary hover:text-primary",
          variant === "ink" && "border border-ink/25 text-ink hover:bg-ink hover:text-cream")}>
        <Download className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
        {resumes[track].label}
      </a>
    </Magnetic>
  );
}

function Eyebrow({ n, children, light }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <div data-reveal className={cn("flex items-center gap-4 text-[11px] uppercase tracking-[0.35em]", light ? "text-ink-muted" : "text-muted-foreground")}>
      <span className="text-primary">{n}</span><span className={cn("h-px w-12", light ? "bg-ink/20" : "bg-border")} />{children}
    </div>
  );
}

/* ---------------- HERO ---------------- */
export function Hero({ ready, onPick }: { ready: boolean; onPick: (t: Track) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ready || !ref.current) return;
    if (prefersReducedMotion()) { gsap.set(ref.current.querySelectorAll(".h-in"), { opacity: 1 }); return; }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".h-char", { yPercent: 115, duration: 1.3, stagger: 0.035 })
        .fromTo(".h-in", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, "-=0.9")
        .from(".h-line", { scaleX: 0, duration: 1.2, ease: "expo.inOut" }, "-=1.1");
      gsap.to(".h-title", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".h-orb", { x: 40, y: -30, duration: 8, yoyo: true, repeat: -1, ease: "sine.inOut" });
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  const word = (w: string) => (
    <span className="flex overflow-hidden" aria-hidden>
      {w.split("").map((c, i) => <span key={i} className="h-char inline-block">{c}</span>)}
    </span>
  );

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cream px-5 pb-8 pt-24 text-ink md:px-10 lg:pl-24">
      <div className="h-orb pointer-events-none absolute -right-40 top-10 size-[38rem] rounded-full bg-primary/25 blur-3xl" />
      <div className="h-in relative flex justify-between text-[10px] uppercase tracking-[0.3em] text-ink-muted opacity-0">
        <span>Portfolio — 2026</span><span className="hidden sm:inline">Based in {profile.location}</span>
      </div>
      <div className="relative flex flex-1 flex-col justify-center py-8">
        <h1 className="h-title font-display leading-[0.8] tracking-tight" aria-label="Sakyath Bonagiri">
          <span className="block text-[23vw] md:text-[17vw] lg:text-[15.5vw]">{word("SAKYATH")}</span>
          <span className="block text-right text-[23vw] md:text-[17vw] lg:text-[15.5vw]">{word("BONAGIRI")}</span>
        </h1>
        <div className="h-line mt-6 h-px origin-left bg-ink/25" />
        <div className="mt-6 grid gap-8 md:grid-cols-[1.1fr_1fr_1fr] md:items-end">
          <p className="h-in max-w-sm text-sm leading-relaxed text-ink-muted opacity-0">
            I build reliable, scalable and user-friendly products — and I test them until they hold. Two disciplines, one standard of quality.
          </p>
          {(["dev", "qa"] as const).map((t) => (
            <button key={t} onClick={() => onPick(t)}
              className="h-in group relative overflow-hidden border-t border-ink/25 pt-4 text-left opacity-0">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />
              <span className="relative flex items-start justify-between gap-4 p-1 transition-colors duration-500 group-hover:text-cream">
                <span>
                  <span className="block text-[10px] tracking-[0.3em] text-primary">{trackMeta[t].index}</span>
                  <span className="mt-1 block font-display text-4xl leading-none md:text-5xl">{trackMeta[t].role}</span>
                  <span className="mt-2 block text-[10px] uppercase tracking-[0.25em] opacity-60">{trackMeta[t].label}</span>
                </span>
                <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="h-in relative flex flex-wrap items-center justify-between gap-4 opacity-0">
        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <button onClick={() => scrollToId("projects")} className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-cream transition-colors hover:bg-primary hover:text-ink">
              View my work <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
            </button>
          </Magnetic>
          <ResumeButton track="dev" variant="ink" />
          <ResumeButton track="qa" variant="ink" />
        </div>
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.2em]">
          <a className="link-underline" href={`mailto:${profile.email}`}>Email</a>
          {profile.linkedin && <a className="link-underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {profile.github && <a className="link-underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          <button onClick={() => scrollToId("about")} className="flex items-center gap-2 text-ink-muted">Scroll <ArrowDown className="size-3.5 animate-bounce" /></button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const facts = [
    ["Location", profile.location], ["Education", "B.Tech – Electronics & Communication Engineering, 2025"],
    ["Focus", "Full Stack Development / Software Testing"], ["Interests", "Web Development / Automation / Technology"],
  ];
  return (
    <section ref={ref} id="about" className="relative px-5 py-28 md:px-10 lg:py-40 lg:pl-24">
      <div className="text-center"><div className="inline-block font-display text-5xl text-primary md:text-7xl" data-split><Split text="ABOUT ME" /></div></div>
      <div className="mx-auto mt-16 grid max-w-7xl gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div data-img className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
          <img src="/profile.jpg" alt="Sakyath Bonagiri" className="absolute inset-0 size-full object-cover object-[center_30%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/80">Sakyath Bonagiri</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white">Hyderabad</span>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <Eyebrow n="(01)">Who I am</Eyebrow>
          <h2 data-split className="mt-8 font-sans text-3xl font-semibold uppercase leading-[1.05] tracking-tight md:text-5xl">
            <Split text="I build digital experiences where" /> <span className="font-serif font-normal normal-case italic text-primary"><Split text="engineering meets creativity." /></span>
          </h2>
          <div data-stagger className="mt-10 grid gap-5 text-sm leading-relaxed text-muted-foreground md:grid-cols-2">
            <p>I am Sakyath Bonagiri, a Full Stack Developer and QA Automation enthusiast based in Hyderabad, India. My interests span building interactive web applications, developing backend systems and ensuring software quality through structured testing and automation.</p>
            <p>I enjoy understanding how applications work from the user interface to the underlying database. My goal is to create digital products that are functional, reliable, accessible and visually engaging.</p>
          </div>
          <dl data-stagger className="mt-12 grid grid-cols-2 gap-px border border-border bg-border">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-background p-5">
                <dt className="text-[10px] uppercase tracking-[0.3em] text-primary">{k}</dt>
                <dd className="mt-2 text-sm text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------------- TRACK SWITCH ---------------- */
export function TrackSwitch({ track, onChange }: { track: Track; onChange: (t: Track) => void }) {
  return (
    <div className="sticky top-16 z-30 mx-auto flex w-full max-w-xl rounded-full border border-border bg-background/80 p-1 backdrop-blur-md" role="tablist" aria-label="Professional track">
      <span className={cn("absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-primary transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]", track === "qa" && "translate-x-full")} />
      {(["dev", "qa"] as const).map((t) => (
        <button key={t} role="tab" aria-selected={track === t} onClick={() => onChange(t)}
          className={cn("relative z-10 flex-1 rounded-full px-3 py-3 text-[10px] uppercase tracking-[0.2em] transition-colors duration-500 md:text-[11px]",
            track === t ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
          <span className="hidden sm:inline">{trackMeta[t].index} · </span>{t === "dev" ? "Development Engineering" : "QA & Automation"}
        </button>
      ))}
    </div>
  );
}

const catIcons: Record<Track, typeof Code2[]> = {
  dev: [MonitorSmartphone, Server, Database, Wrench],
  qa: [FlaskConical, Workflow, Bug, ShieldCheck],
};

/* ---------------- EXPERTISE ---------------- */
export function Expertise({ track }: { track: Track }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  const meta = trackMeta[track];
  return (
    <div ref={ref} id="expertise" className="track-enter mx-auto max-w-7xl scroll-mt-28 pt-20">
      <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
        <div>
          <Eyebrow n="(02)">Expertise · {meta.short}</Eyebrow>
          <h2 data-split className="mt-6 font-display text-7xl leading-[0.85] md:text-9xl">
            <span className="block text-muted-foreground"><Split text="MY" /></span><Split text="EXPERTISE" />
          </h2>
          <p data-reveal className="mt-6 max-w-sm font-serif text-2xl italic leading-snug text-accent">{meta.blurb}</p>
          <div data-reveal className="mt-8"><ResumeButton track={track} /></div>
        </div>
        <div data-stagger className="border-t border-border">
          {skills[track].map((cat, i) => {
            const Icon = catIcons[track][i] ?? Code2;
            return (
              <div key={cat.title} className="group grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-b border-border py-7 transition-colors duration-500 hover:bg-card md:px-4">
                <div className="grid size-12 place-items-center rounded-full border border-border text-primary transition-all duration-500 group-hover:rotate-12 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.4} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-sm uppercase tracking-[0.25em] text-foreground">{cat.title}</h3>
                    <span className="font-display text-2xl text-muted-foreground/50 transition-colors group-hover:text-primary">0{i + 1}</span>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cat.items.map((s) => (
                      <li key={s} className="rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground transition-colors duration-300 hover:border-primary hover:text-primary">{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------- EXPERIENCE ---------------- */
export function Experience({ track }: { track: Track }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <div ref={ref} id="experience" className="track-enter mx-auto max-w-7xl scroll-mt-28 pt-32">
      <Eyebrow n="(03)">Experience · {trackMeta[track].short}</Eyebrow>
      <h2 data-split className="mt-6 font-display text-6xl leading-[0.85] md:text-8xl"><Split text="WHERE I'VE" /> <span className="text-primary"><Split text="WORKED" /></span></h2>
      <ol className="relative mt-16 border-l border-border">
        {experience[track].map((job) => (
          <li key={job.company} data-reveal className="group relative grid gap-6 pb-16 pl-8 md:grid-cols-[1fr_2fr] md:pl-14">
            <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-primary ring-4 ring-background transition-transform duration-500 group-hover:scale-150" />
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-primary">{job.period}</div>
              <h3 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{job.company}</h3>
              <div className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">{job.role}</div>
            </div>
            <ul className="space-y-3 border-t border-border pt-6 md:border-t-0 md:pt-2">
              {job.points.map((p) => (
                <li key={p} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-px w-4 bg-primary" />{p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- PROJECTS ---------------- */
export function Projects({ track }: { track: Track }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <div ref={ref} id="projects" className="track-enter scroll-mt-28 pt-24">
      <div className="relative py-16 text-center">
        <p data-reveal className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">(04) Selected work · {trackMeta[track].short}</p>
        <h2 data-split className="mt-4 font-display text-[26vw] leading-[0.8] text-primary md:text-[19vw]"><Split text="WORK" /></h2>
        <div className="mt-6 overflow-hidden border-y border-border py-3">
          <div className="marquee flex w-max gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
            {Array.from({ length: 2 }).flatMap((_, k) => projects[track].flatMap((p) => p.tech).map((t, i) => <span key={`${k}-${i}`}>{t} <span className="text-primary">✦</span></span>))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl space-y-24">
        {projects[track].map((p, i) => (
          <article key={p.title} className="group grid gap-8 lg:grid-cols-12 lg:items-center">
            <div data-img className={cn("relative aspect-[16/10] overflow-hidden border border-border bg-card lg:col-span-7", i % 2 && "lg:order-2")}>
              <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <div className="grain absolute inset-0" />
                <div className="absolute inset-6 border border-border md:inset-10">
                  <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                    <span className="size-2 rounded-full bg-primary/60" /><span className="size-2 rounded-full bg-accent/40" /><span className="size-2 rounded-full bg-border" />
                  </div>
                  <div className="grid h-[calc(100%-2.5rem)] place-items-center p-6 text-center">
                    <div>
                      <div className="font-display text-6xl text-primary/80 md:text-8xl">0{i + 1}</div>
                      <div className="mt-2 font-serif text-xl italic text-accent md:text-2xl">{p.kicker}</div>
                      <div className="mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Preview coming soon</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5" data-reveal>
              <div className="text-[11px] uppercase tracking-[0.3em] text-primary">Project 0{i + 1} — {p.kicker}</div>
              <h3 className="mt-4 font-display text-5xl leading-[0.9] transition-transform duration-700 group-hover:translate-x-2 md:text-6xl">{p.title}</h3>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <ul className="mt-5 grid gap-2 text-sm text-foreground/85">
                {p.points.map((pt) => <li key={pt} className="flex gap-3"><span className="text-primary">—</span>{pt}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => <span key={t} className="border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{t}</span>)}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group/b inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
                    View {l.label} <ArrowUpRight className="size-3.5 transition-transform group-hover/b:rotate-45" />
                  </a>
                ))}
                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[11px] uppercase tracking-[0.2em] hover:border-primary">GitHub</a>}
                {p.links.length === 0 && !p.github && <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Details available on request</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------------- CERTIFICATIONS ---------------- */
export function Certifications() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="certifications" className="px-5 py-28 md:px-10 lg:pl-24">
      <div className="mx-auto max-w-7xl">
        <Eyebrow n="(05)">Certifications</Eyebrow>
        <h2 data-split className="mt-6 font-display text-6xl leading-[0.85] md:text-8xl"><Split text="CREDENTIALS" /></h2>
        <div data-stagger className="mt-14 grid gap-px border border-border bg-border md:grid-cols-3">
          {certifications.map((c, i) => (
            <div key={c.name} className="group relative overflow-hidden bg-background p-8 transition-colors duration-500 hover:bg-card">
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-700 group-hover:scale-x-100" />
              <div className="font-display text-5xl text-muted-foreground/40 transition-colors group-hover:text-primary">0{i + 1}</div>
              <h3 className="mt-10 font-serif text-2xl leading-snug">{c.name}</h3>
              <div className="mt-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{c.issuer}</div>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" className="link-underline mt-8 inline-flex items-center gap-2 text-xs text-primary">View credential <ArrowUpRight className="size-3" /></a>
              ) : (
                <div className="mt-8 text-xs text-muted-foreground/60">Credential link coming soon</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const body = `${get("message")}\n\n— ${get("name")} (${get("email")})`;
    // Opens the visitor's email app with the message ready to send; nothing is stored or faked.
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(get("subject"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const field = "w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/50 focus:border-primary";
  return (
    <section ref={ref} id="contact" className="relative overflow-hidden px-5 pb-16 pt-28 md:px-10 lg:pl-24">
      <div className="pointer-events-none absolute -bottom-10 left-0 select-none font-display text-[30vw] leading-none text-foreground/[0.03]" data-parallax="0.15">CONTACT</div>
      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        <div>
          <Eyebrow n="(06)">Contact</Eyebrow>
          <h2 data-split className="mt-8 font-serif text-6xl leading-[0.95] md:text-8xl">
            <Split text="Let's create" /> <span className="block italic text-primary"><Split text="something" /></span> <Split text="meaningful." />
          </h2>
          <p data-reveal className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground">Have an interesting project, collaboration or opportunity? I'd love to hear about it.</p>
          <ul data-stagger className="mt-10 border-t border-border">
            {[
              { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
              { icon: MapPin, label: "Based in", value: profile.location, href: "" },
            ].map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <Icon className="size-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span className="min-w-0"><span className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</span><span className="block truncate text-sm">{value}</span></span>
                  {href && <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:rotate-45 group-hover:text-primary" />}
                </>
              );
              const cls = "group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-5";
              return <li key={label}>{href ? <a href={href} className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
            })}
            {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-border py-5 text-sm">LinkedIn <ArrowUpRight className="size-4" /></a></li>}
          </ul>
        </div>
        <form data-reveal onSubmit={submit} className="self-end border border-border bg-card/60 p-6 backdrop-blur-sm md:p-10">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block"><span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Name</span><input required name="name" className={field} placeholder="Your name" /></label>
            <label className="block"><span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Email</span><input required type="email" name="email" className={field} placeholder="you@company.com" /></label>
          </div>
          <label className="mt-6 block"><span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Subject</span><input required name="subject" className={field} placeholder="What is it about?" /></label>
          <label className="mt-6 block"><span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Message</span><textarea required name="message" rows={5} className={cn(field, "resize-none")} placeholder="Tell me a little about it…" /></label>
          <button type="submit" className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-primary-foreground transition-colors hover:bg-accent">
            Send message <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </button>
          <p className="mt-4 text-center text-xs text-muted-foreground" aria-live="polite">
            {sent ? "Your email app should now be open with the message ready — press send there." : "Sending opens your email app with this message filled in."}
          </p>
        </form>
      </div>
      <footer className="relative mx-auto mt-28 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
        <span>© 2026 Sakyath Bonagiri</span>
        <span>Full Stack Developer <span className="text-primary">×</span> QA Automation Engineer</span>
        <button onClick={() => scrollToId("home")} className="link-underline">Back to top ↑</button>
      </footer>
    </section>
  );
}
