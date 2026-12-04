import { Award, Briefcase, FolderOpen, Home, Layers, Mail, Menu, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { scrollToId } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const sections = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "expertise", label: "Expertise", icon: Layers },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

function useActive() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    // Scroll-based so remounted track sections are always picked up.
    const f = () => {
      const mid = window.innerHeight * 0.45;
      let cur = "home";
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = sec.id;
      }
      setActive(cur);
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return active;
}

export function SideRail() {
  const active = useActive();
  return (
    <nav aria-label="Sections" className="fixed left-5 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-1 rounded-full border border-border bg-background/70 p-1.5 backdrop-blur-md lg:flex">
      {sections.map(({ id, label, icon: Icon }) => (
        <button key={id} onClick={() => scrollToId(id)} aria-label={label}
          className={cn("group relative grid size-10 place-items-center rounded-full transition-colors duration-300",
            active === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
          <Icon className="size-4 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
          <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-sm border border-border bg-card px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-foreground opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}

export function TopNav() {
  const active = useActive();
  const [open, setOpen] = useState(false);
  const onLight = active === "home";
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-colors duration-500 md:px-10 lg:pl-24",
        onLight && !open ? "text-ink" : "text-foreground", !onLight && "bg-background/60 backdrop-blur-md")}>
        <button onClick={() => go("home")} className="font-serif text-2xl italic">Sakyath<span className="text-primary">.</span></button>
        <nav className="hidden gap-8 text-[11px] uppercase tracking-[0.25em] md:flex">
          {sections.slice(1, 6).filter((s) => s.id !== "certifications").concat(sections[6]).map((s) => (
            <button key={s.id} onClick={() => go(s.id)} className={cn("link-underline pb-0.5", active === s.id && "text-primary")}>{s.label}</button>
          ))}
        </nav>
        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </header>
      <div className={cn("fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-background px-8 transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden",
        open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]")}>
        {sections.map((s, i) => (
          <button key={s.id} onClick={() => go(s.id)} className="flex items-baseline gap-4 text-left font-display text-6xl text-foreground transition-colors hover:text-primary"
            style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}>
            <span className="font-sans text-xs text-primary">0{i + 1}</span>{s.label}
          </button>
        ))}
      </div>
    </>
  );
}

export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => { const h = document.documentElement; setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)); };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <div className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary" style={{ transform: `scaleX(${p})` }} />;
}

export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100, big: false });
  const [fine, setFine] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setFine(true);
    const m = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      setPos({ x: e.clientX, y: e.clientY, big: !!t?.closest("a,button,[data-cursor]") });
    };
    window.addEventListener("pointermove", m);
    return () => window.removeEventListener("pointermove", m);
  }, []);
  if (!fine) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border border-primary mix-blend-difference transition-[width,height,transform] duration-200 ease-out"
      style={{ width: pos.big ? 48 : 12, height: pos.big ? 48 : 12, transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`, background: pos.big ? "transparent" : "var(--primary)" }} />
  );
}
