import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import logoYellowOnBlack from "@/assets/logo-yellow-on-black.png";

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const obj = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(root.current, {
            yPercent: -100,
            duration: 1,
            ease: "expo.inOut",
            onComplete: () => {
              setHidden(true);
              onDone();
            },
          });
        },
      });
      tl.from(logo.current, { opacity: 0, scale: 0.85, duration: 0.9, ease: "expo.out" })
        .to(
          obj,
          {
            v: 100,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              const v = Math.round(obj.v);
              if (num.current) num.current.textContent = String(v).padStart(3, "0");
              if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
            },
          },
          "-=0.4",
        )
        .to([num.current, logo.current], { opacity: 0, y: -10, duration: 0.5, ease: "power2.in" }, "+=0.15");
    }, root);
    return () => ctx.revert();
  }, [onDone]);

  if (hidden) return null;
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
      aria-hidden
    >
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute h-[500px] w-[500px] rounded-full bg-yellow/15 blur-[140px]" />
      <img ref={logo} src={logoYellowOnBlack} alt="" className="relative z-10 h-20 w-auto" />
      <div className="relative z-10 mt-10 h-px w-64 overflow-hidden bg-white/10">
        <span ref={bar} className="block h-full origin-left scale-x-0 bg-yellow" />
      </div>
      <span
        ref={num}
        className="relative z-10 mt-4 font-display text-sm tracking-[0.4em] text-yellow"
      >
        000
      </span>
    </div>
  );
}
