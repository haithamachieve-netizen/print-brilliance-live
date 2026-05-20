import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import {
  ArrowRight, Printer, Layers, Package, Palette, Maximize, Shirt, Megaphone, Mail,
  Zap, Award, Cpu, Users, Tag, PenTool, Truck, Check, Star, ChevronDown,
  MapPin, Phone, MessageCircle, Instagram, Facebook, Linkedin, Twitter, Send,
} from "lucide-react";
import { FadeIn, SectionLabel } from "./Section";
import heroImg from "@/assets/hero-press.jpg";
import whyImg from "@/assets/why-choose.jpg";
import logoBlackOnWhite from "@/assets/logo-black-on-white.png";
import logoYellowOnBlack from "@/assets/logo-yellow-on-black.png";
import pCards from "@/assets/product-cards.jpg";
import pFlyers from "@/assets/product-flyers.jpg";
import pBrochures from "@/assets/product-brochures.jpg";
import pStickers from "@/assets/product-stickers.jpg";
import pPackaging from "@/assets/product-packaging.jpg";
import pRollup from "@/assets/product-rollup.jpg";
import pMenus from "@/assets/product-menus.jpg";
import pInvitations from "@/assets/product-invitations.jpg";

/* ---------------- HERO ---------------- */
function MagneticButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: x * 0.3, y: y * 0.4, duration: 0.5, ease: "power3.out" });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);
  const cls =
    variant === "primary"
      ? "group inline-flex items-center gap-2 rounded-full bg-yellow px-7 py-3.5 font-semibold text-black glow-yellow"
      : "inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-foreground hover:bg-white/5 transition-colors";
  return (
    <a ref={ref} href={href} className={cls}>
      {children}
    </a>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const bgImg = useRef<HTMLImageElement>(null);
  const orb = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-hero-split]").forEach((el) => {
        const text = el.textContent || "";
        el.innerHTML = text
          .split(" ")
          .map(
            (w) =>
              `<span class="inline-block overflow-hidden align-bottom pb-[0.12em]"><span class="inline-block">${w
                .split("")
                .map((c) => `<span class="inline-block" data-hero-c>${c === " " ? "&nbsp;" : c}</span>`)
                .join("")}</span></span>`,
          )
          .join(" ");
      });

      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
      tl.from(bgImg.current, { scale: 1.15, opacity: 0, duration: 1.6, ease: "expo.out" })
        .from("[data-hero-label]", { y: 20, opacity: 0, duration: 0.8 }, "-=1.1")
        .from("[data-hero-c]", { yPercent: 110, opacity: 0, duration: 1, stagger: 0.018 }, "-=0.7")
        .from("[data-hero-sub]", { y: 24, opacity: 0, duration: 0.9 }, "-=0.7")
        .from("[data-hero-cta]", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.6")
        .from("[data-hero-trust]", { y: 16, opacity: 0, duration: 0.7 }, "-=0.5");

      gsap.to(orb.current, { x: 60, y: -40, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut" });

      // Subtle parallax
      const onMove = (e: MouseEvent) => {
        const px = (e.clientX / window.innerWidth - 0.5) * 2;
        const py = (e.clientY / window.innerHeight - 0.5) * 2;
        gsap.to(bgImg.current, { x: px * -20, y: py * -12, duration: 1.2, ease: "power3.out" });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-black">
        <img
          ref={bgImg}
          src={heroImg}
          alt="Industrial digital printing press"
          className="h-full w-full scale-105 object-cover will-change-transform"
        />
        {/* Dark + left-to-right gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        {/* Yellow ambient glow */}
        <div
          ref={orb}
          className="absolute right-[-10%] top-1/3 h-[60vh] w-[60vh] rounded-full bg-yellow/20 blur-[160px]"
        />
        {/* Vignette */}
        <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 200px 60px rgba(0,0,0,0.85)" }} />
        {/* Light streaks */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
          <div className="streak streak-1" />
          <div className="streak streak-2" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-2xl">
          <div data-hero-label>
            <SectionLabel>Premium Digital Print Studio</SectionLabel>
          </div>
          <h1 className="mt-6 font-display text-[2.5rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            <span data-hero-split className="block">Premium Printing That</span>
            <span data-hero-split className="block">
              Builds Powerful <span className="italic text-yellow">Brands.</span>
            </span>
          </h1>
          <p
            data-hero-sub
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
          >
            Your trusted partner for every printing need. We blend creativity, innovation, and
            advanced technology to transform ideas into vibrant realities — from small-scale
            projects to bold large-scale campaigns. Part of the Achieve Media House family.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span data-hero-cta>
              <MagneticButton href="#contact" variant="primary">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </span>
            <span data-hero-cta>
              <MagneticButton href="#services" variant="ghost">
                Explore Services
              </MagneticButton>
            </span>
          </div>

          <div data-hero-trust className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-9 w-9 rounded-full border-2 border-background bg-gradient-to-br from-yellow to-yellow/40"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow" />
                ))}
              </div>
              <p className="mt-1 text-xs text-white/60">Trusted by 2,400+ brands</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STATS ---------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

const stats = [
  { n: 18, s: "+", l: "Years Experience" },
  { n: 24000, s: "+", l: "Completed Orders" },
  { n: 2400, s: "+", l: "Happy Clients" },
  { n: 32, s: "", l: "Printing Machines" },
];

export function Stats() {
  return (
    <section className="relative border-y border-white/10 bg-yellow text-black">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-16 md:grid-cols-4">
        {stats.map((s, i) => (
          <FadeIn key={s.l} delay={i * 0.08} className="text-center">
            <div className="font-display text-5xl md:text-6xl"><Counter to={s.n} suffix={s.s} /></div>
            <p className="mt-2 text-sm font-semibold uppercase tracking-widest">{s.l}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
const services = [
  { i: Printer, t: "Digital Printing", d: "Fast, high-quality results across every scale and surface — ideal for small runs and photo-quality output." },
  { i: Maximize, t: "Outdoor Printing", d: "Mega boards, fence signage and large-format visuals built to last in any environment." },
  { i: Megaphone, t: "Print Advertising", d: "Office materials, signs, banners, posters and menus that command attention." },
  { i: Package, t: "Labels & Packaging", d: "Custom labels, stickers and packaging that elevate every unboxing." },
  { i: Shirt, t: "Branded Clothing", d: "Print on apparel and fabrics — uniforms, merch and event wear." },
  { i: Tag, t: "Promotional Products", d: "Giveaways and branded swag that keep your name in hand." },
  { i: Mail, t: "Invitations & Gifts", d: "Premium invitations and personalised gifts for every occasion." },
  { i: Palette, t: "Design & Branding", d: "Logo creation, corporate identity, event branding, vinyls and more." },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <FadeIn><SectionLabel>What we do</SectionLabel></FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="mt-5 max-w-2xl font-display text-4xl md:text-6xl">
                Services tailored for <span className="italic text-yellow">brands that print bold.</span>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <p className="max-w-md text-muted-foreground">
              Eight studio-grade services under one roof — from concept to crate.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <FadeIn key={s.t} delay={i * 0.05}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card p-7 transition hover:border-yellow/50">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow/10 blur-2xl transition group-hover:bg-yellow/30" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yellow text-black transition group-hover:scale-110">
                    <s.i className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{s.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-yellow opacity-0 transition group-hover:opacity-100">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY US ---------------- */
const whys = [
  { i: Truck, t: "Fast Delivery", d: "Same-day proofs, 48-hr nationwide dispatch." },
  { i: Award, t: "Premium Quality", d: "ISO-grade ink and substrates as standard." },
  { i: Cpu, t: "Advanced Machines", d: "32 machines spanning offset, digital and large format." },
  { i: Users, t: "Expert Team", d: "Pressmen, designers and project leads on every job." },
  { i: Tag, t: "Competitive Pricing", d: "Direct-from-press pricing without the middleman." },
  { i: PenTool, t: "Creative Support", d: "In-house design partners from sketch to file." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
        <FadeIn>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <img src={whyImg} alt="Premium branded stationery flat lay" loading="lazy" width={1280} height={1280} className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 hidden h-48 w-48 rounded-3xl bg-yellow p-6 sm:block">
              <p className="font-display text-5xl text-black">98%</p>
              <p className="mt-2 text-sm font-semibold text-black">Repeat client rate across 18 industries.</p>
            </div>
          </div>
        </FadeIn>
        <div>
          <FadeIn><SectionLabel>Our Pillars</SectionLabel></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mt-5 font-display text-4xl md:text-6xl">
              Mission-driven. <br />
              <span className="italic text-yellow">Committed to excellence.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="mt-5 max-w-xl text-muted-foreground">
              We deliver top-quality printing that makes every project shine — combining
              state-of-the-art equipment with the latest technology, plus a skilled team
              bringing precision and creativity to every job, big or small.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {whys.map((w, i) => (
              <FadeIn key={w.t} delay={i * 0.05}>
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-card/50 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-yellow/10 text-yellow">
                    <w.i className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{w.t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{w.d}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PRODUCTS ---------------- */
const products = [
  { img: pCards, t: "Business Cards" },
  { img: pFlyers, t: "Flyers" },
  { img: pBrochures, t: "Brochures" },
  { img: pStickers, t: "Stickers" },
  { img: pPackaging, t: "Packaging" },
  { img: pRollup, t: "Roll-Up Banners" },
  { img: pMenus, t: "Menus" },
  { img: pInvitations, t: "Wedding Invitations" },
];

export function Products() {
  return (
    <section id="products" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <FadeIn><SectionLabel>Showcase</SectionLabel></FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="mt-5 max-w-2xl font-display text-4xl md:text-6xl">
                A catalog built for <span className="italic text-yellow">every story.</span>
              </h2>
            </FadeIn>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <FadeIn key={p.t} delay={i * 0.04}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
                <img src={p.img} alt={p.t} loading="lazy" width={800} height={1000} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-xl">{p.t}</h3>
                  <div className="mt-2 flex items-center gap-2 text-xs text-yellow opacity-0 transition group-hover:opacity-100">
                    View options <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROCESS ---------------- */
const steps = [
  { n: "01", t: "Choose Product", d: "Browse our catalog and select your specs — paper, finish, quantity." },
  { n: "02", t: "Upload Design", d: "Send artwork or collaborate with our in-house design team." },
  { n: "03", t: "Print & Delivery", d: "We press, package and dispatch — door to door, on schedule." },
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <FadeIn><SectionLabel>How it works</SectionLabel></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl md:text-6xl">
              Three steps. <span className="italic text-yellow">Zero friction.</span>
            </h2>
          </FadeIn>
        </div>

        <div className="relative mt-20 grid gap-8 md:grid-cols-3">
          <div className="absolute inset-x-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-yellow/40 to-transparent md:block" />
          {steps.map((s, i) => (
            <FadeIn key={s.n} delay={i * 0.12}>
              <div className="relative text-center">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-yellow/40 bg-background font-display text-3xl text-yellow glow-yellow">
                  {s.n}
                </div>
                <h3 className="mt-6 font-display text-2xl">{s.t}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm text-muted-foreground">{s.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PRICING ---------------- */
const tiers = [
  {
    n: "Basic", p: "49", d: "For small jobs and startup runs.",
    f: ["Up to 250 prints", "Standard paper stock", "48-hr turnaround", "Email support"],
  },
  {
    n: "Professional", p: "149", d: "Most popular for growing brands.", featured: true,
    f: ["Up to 2,000 prints", "Premium stocks & finishes", "24-hr turnaround", "Free design review", "Priority dispatch"],
  },
  {
    n: "Enterprise", p: "Custom", d: "Volume runs and bespoke production.",
    f: ["Unlimited volume", "Dedicated press time", "Pantone matching", "Account manager", "Logistics included"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <FadeIn><SectionLabel>Pricing</SectionLabel></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl md:text-6xl">
              Simple plans, <span className="italic text-yellow">premium output.</span>
            </h2>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <FadeIn key={t.n} delay={i * 0.1}>
              <div className={`relative h-full overflow-hidden rounded-3xl border p-8 ${t.featured ? "border-yellow bg-yellow text-black glow-yellow" : "border-white/10 bg-card"}`}>
                {t.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-black px-3 py-1 text-xs font-semibold text-yellow">Popular</span>
                )}
                <p className="text-sm font-semibold uppercase tracking-widest opacity-70">{t.n}</p>
                <div className="mt-4 flex items-baseline gap-2">
                  {t.p === "Custom" ? (
                    <span className="font-display text-5xl">Custom</span>
                  ) : (
                    <>
                      <span className="text-2xl font-semibold">$</span>
                      <span className="font-display text-6xl">{t.p}</span>
                      <span className="opacity-70">/order</span>
                    </>
                  )}
                </div>
                <p className={`mt-3 text-sm ${t.featured ? "text-black/70" : "text-muted-foreground"}`}>{t.d}</p>
                <ul className="mt-8 space-y-3">
                  {t.f.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <Check className={`h-4 w-4 ${t.featured ? "text-black" : "text-yellow"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition ${t.featured ? "bg-black text-yellow hover:scale-[1.02]" : "border border-white/20 hover:bg-white/5"}`}>
                  Choose {t.n} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
const quotes = [
  { q: "UPrint turned our packaging into a category benchmark. Production was effortless.", n: "Amelia Hart", r: "Founder, Noir Atelier" },
  { q: "The level of finish on our event suite blew our clients away. We won three pitches off the back of it.", n: "Marcus Lee", r: "Creative Director, Field Studio" },
  { q: "Reliable, fast, and always on-brand. They feel like an extension of our team.", n: "Sofia Romero", r: "Brand Lead, Lumen Co." },
  { q: "From sample to delivery in 72 hours. The print quality is genuinely studio-grade.", n: "Daniel Park", r: "CMO, Kestrel Apparel" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % quotes.length), 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-card/40 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <FadeIn><SectionLabel>Testimonials</SectionLabel></FadeIn>
        <div className="relative mt-10 min-h-[260px]">
          {quotes.map((q, idx) => (
            <motion.div
              key={idx}
              initial={false}
              animate={{ opacity: idx === i ? 1 : 0, y: idx === i ? 0 : 20 }}
              transition={{ duration: 0.6 }}
              className={`absolute inset-0 ${idx === i ? "" : "pointer-events-none"}`}
            >
              <div className="flex justify-center gap-1 text-yellow">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-5 w-5 fill-yellow" />)}
              </div>
              <p className="mt-8 font-display text-2xl leading-snug md:text-4xl">"{q.q}"</p>
              <div className="mt-8">
                <p className="font-semibold">{q.n}</p>
                <p className="text-sm text-muted-foreground">{q.r}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {quotes.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-yellow" : "w-2 bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const faqs = [
  { q: "What file formats do you accept?", a: "We accept print-ready PDF, AI, EPS, PSD and TIFF files at 300 DPI minimum with bleed." },
  { q: "How fast is your turnaround?", a: "Most digital jobs ship within 24–48 hours. Offset and packaging runs ship within 5–7 business days." },
  { q: "Do you offer design services?", a: "Yes — our in-house team handles everything from logo creation to full brand systems and print-ready artwork." },
  { q: "Can I order samples before printing?", a: "Absolutely. We provide physical proofs and material samples before any large run." },
  { q: "Do you ship internationally?", a: "We ship worldwide via DHL and FedEx, with full tracking and customs handling." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <FadeIn><SectionLabel>FAQ</SectionLabel></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mt-5 font-display text-4xl md:text-6xl">
              Questions, <span className="italic text-yellow">answered.</span>
            </h2>
          </FadeIn>
        </div>
        <div className="mt-14 space-y-3">
          {faqs.map((f, idx) => (
            <FadeIn key={f.q} delay={idx * 0.04}>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-card">
                <button
                  onClick={() => setOpen(open === idx ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg md:text-xl">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-yellow transition ${open === idx ? "rotate-180" : ""}`} />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: open === idx ? "auto" : 0, opacity: open === idx ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-muted-foreground">{f.a}</p>
                </motion.div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute -top-40 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-yellow/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <FadeIn><SectionLabel>Get in touch</SectionLabel></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl md:text-6xl">
              Let's print something <span className="italic text-yellow">extraordinary.</span>
            </h2>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <FadeIn className="lg:col-span-3">
            <form
              onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll be in touch shortly."); }}
              className="rounded-3xl border border-white/10 bg-card p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" type="text" name="name" />
                <Field label="Email" type="email" name="email" />
                <Field label="Phone" type="tel" name="phone" />
                <Field label="Service" name="service" />
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">Project details</label>
                <textarea rows={4} className="w-full rounded-xl border border-white/10 bg-background/50 px-4 py-3 text-sm outline-none transition focus:border-yellow" />
              </div>
              <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-full bg-yellow px-7 py-3.5 font-semibold text-black transition hover:scale-105 glow-yellow">
                Send Message <Send className="h-4 w-4" />
              </button>
            </form>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-2">
            <div className="space-y-4">
              <InfoCard icon={MapPin} title="Studio">13 Moqately Ramadan — Shop #3, Hasan Al Mam'oun (behind Al Ahly Club), Nasr City, Cairo, Egypt</InfoCard>
              <InfoCard icon={Phone} title="Call">010 2735 6607 · 015 5653 5368</InfoCard>
              <InfoCard icon={Mail} title="Email">uprint.dps@gmail.com</InfoCard>
              <a
                href="https://wa.me/201027356607"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-yellow px-5 py-4 font-semibold text-black transition hover:scale-[1.02]"
              >
                <span className="flex items-center gap-3"><MessageCircle className="h-5 w-5" /> Chat on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://maps.google.com/?q=Hasan+Al+Mamoun+Nasr+City+Cairo"
                target="_blank" rel="noopener noreferrer"
                className="block overflow-hidden rounded-2xl border border-white/10"
              >
                <div className="relative h-48 grid-bg">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow/20 to-transparent" />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <MapPin className="mx-auto h-8 w-8 text-yellow" />
                    <p className="mt-2 text-sm font-semibold">Nasr City, Cairo</p>
                  </div>
                </div>
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Field({ label, type = "text", name }: { label: string; type?: string; name: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
      <input id={name} name={name} type={type} className="w-full rounded-xl border border-white/10 bg-background/50 px-4 py-3 text-sm outline-none transition focus:border-yellow" />
    </div>
  );
}
function InfoCard({ icon: Icon, title, children }: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-card p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow/10 text-yellow">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</p>
        <p className="mt-1 text-sm">{children}</p>
      </div>
    </div>
  );
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  return (
    <footer className="relative bg-white text-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <img src={logoBlackOnWhite} alt="UPrint Digital Solutions" className="h-12 w-auto" />
            <p className="mt-5 max-w-sm text-sm text-black/70">
              UPrint Digital Solutions — your trusted partner for every printing need. Part of the
              Achieve Media House family.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Linkedin, Twitter].map((I, i) => (
                <a key={i} href="#" aria-label="Social link" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:bg-black hover:text-yellow">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-display text-lg">Navigation</p>
            <ul className="mt-4 space-y-2 text-sm text-black/70">
              {["Services", "Why Us", "Products", "Process", "Pricing", "Contact"].map((x) => (
                <li key={x}><a href={`#${x.toLowerCase().replace(" ", "")}`} className="hover:text-black">{x}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-lg">Reach Us</p>
            <p className="mt-3 text-sm text-black/70">Press releases, new products and seasonal offers.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex overflow-hidden rounded-full border border-black/20">
              <input type="email" placeholder="Your email" className="flex-1 bg-transparent px-4 py-3 text-sm outline-none" />
              <button className="bg-black px-5 text-yellow transition hover:bg-black/90"><Send className="h-4 w-4" /></button>
            </form>
            <div className="mt-6 space-y-1 text-sm text-black/70">
              <p>13 Moqately Ramadan — Shop #3</p>
              <p>Hasan Al Mam'oun, Nasr City, Cairo</p>
              <p>010 2735 6607 · 015 5653 5368</p>
              <p>uprint.dps@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs text-black/60 md:flex-row">
          <p>© {new Date().getFullYear()} UPrint Digital Solutions. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <img src={logoYellowOnBlack} alt="" className="h-5 w-auto" />
            <span>Crafted with precision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- CLIENTS ---------------- */
const clients = [
  "Delta Capital", "Elkeram Construction", "Organi Group", "Arabella",
  "Abnaa Sinai", "Dreams Medical", "Goned Dental Clinics", "A Clinic",
  "SMG Academy", "YourShield", "Aboria Group", "Al Ahly Club",
  "Millennium uPVC", "Pro Plus", "Prince Sport", "Fith-U3",
  "by.nourkhabab", "Egypt Gold", "Manilotti", "Vision Studio",
  "Platinum Education", "Hometown Developments", "Afendi Manufacturing", "Achieve Media House",
];

export function Clients() {
  return (
    <section id="clients" className="relative overflow-hidden border-y border-white/10 bg-black py-24 md:py-32">
      <div className="absolute left-1/2 top-0 -z-10 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-yellow/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <FadeIn><SectionLabel>Trusted Partners</SectionLabel></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl md:text-6xl">
              The brands we <span className="italic text-yellow">print for.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              From construction giants to clinics, academies and lifestyle brands — proud
              partners across every industry.
            </p>
          </FadeIn>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {clients.map((c, i) => (
            <FadeIn key={c} delay={i * 0.02}>
              <div className="flex h-20 items-center justify-center rounded-xl border border-white/10 bg-card/50 px-3 text-center text-xs font-semibold uppercase tracking-wider text-white/70 transition hover:border-yellow/50 hover:text-yellow">
                {c}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
