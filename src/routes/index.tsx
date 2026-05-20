import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Preloader } from "@/components/site/Preloader";
import { CursorGlow } from "@/components/site/CursorGlow";
import {
  Hero, Stats, Services, WhyUs, Products, Process, Pricing, Testimonials, FAQ, Clients, Contact, Footer,
} from "@/components/site/Sections";
import { TshirtPrinting } from "@/components/site/TshirtPrinting";
import { About } from "@/components/site/About";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UPrint Digital Solutions — Premium Digital Printing Studio" },
      { name: "description", content: "Luxury digital printing, packaging and brand identity. Business cards, brochures, packaging, large format and more — printed with precision." },
      { property: "og:title", content: "UPrint Digital Solutions — Ink Your Ideas Into Reality" },
      { property: "og:description", content: "Premium digital printing studio. From concept to crate — packaging, brand identity, large format and beyond." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.body.style.overflow = loading && mounted ? "hidden" : "";
  }, [loading, mounted]);

  return (
    <main className="relative">
      {mounted && loading && <Preloader onDone={() => setLoading(false)} />}
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Services />
      <WhyUs />
      <Products />
      <TshirtPrinting />
      <Process />
      <Pricing />
      <Testimonials />
      <Clients />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
