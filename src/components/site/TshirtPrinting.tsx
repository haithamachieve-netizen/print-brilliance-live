import tshirt from "@/assets/tshirt-print.png";

export function TshirtPrinting() {
  const features = [
    "DTF & Sublimation Printing",
    "Premium Fabric Quality",
    "Luxury Finishing & Packaging",
    "Long-Lasting Vibrant Colors",
  ];
  const stats: [string, string][] = [
    ["5K+", "Printed Shirts"],
    ["98%", "Client Satisfaction"],
    ["24H", "Fast Delivery"],
  ];

  return (
    <section id="apparel" className="relative overflow-hidden bg-black py-32">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute left-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-yellow/20 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[450px] w-[450px] rounded-full bg-yellow/10 blur-[120px]" />
        <div className="absolute inset-0 shadow-[inset_0_0_250px_rgba(0,0,0,0.95)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 px-6 lg:grid-cols-2">
        {/* Left visual */}
        <div className="relative flex items-center justify-center">
          <div className="absolute h-[550px] w-[550px] rounded-full bg-yellow/20 blur-[120px]" />
          <div className="absolute left-10 top-10 h-3 w-3 animate-pulse rounded-full bg-yellow" />
          <div className="absolute right-20 top-32 h-2 w-2 animate-ping rounded-full bg-yellow/70" />
          <div className="absolute bottom-24 left-20 h-4 w-4 animate-pulse rounded-full bg-yellow/70" />

          <div className="group relative">
            <div className="absolute -inset-2 rounded-[40px] bg-gradient-to-r from-yellow/40 via-yellow/20 to-transparent opacity-60 blur-2xl transition duration-700 group-hover:opacity-100" />
            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
              <img
                src={tshirt}
                alt="Premium custom t-shirt printing by UPrint Digital Solutions"
                width={1024}
                height={1280}
                loading="lazy"
                className="relative z-10 max-h-[750px] object-contain transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </div>

          <div className="absolute bottom-10 left-0 rounded-3xl border border-yellow/20 bg-black/60 px-7 py-6 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-yellow">UPRINT STUDIO</p>
            <h4 className="mt-2 text-3xl font-bold leading-tight text-white">
              Luxury<br />Apparel Printing
            </h4>
          </div>
        </div>

        {/* Right content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-yellow/20 bg-yellow/10 px-5 py-3 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-yellow" />
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow">
              Custom T-Shirt Design
            </span>
          </div>

          <h2 className="font-display text-5xl font-semibold leading-[1] text-white md:text-6xl xl:text-7xl">
            Premium<br />
            T-Shirt Printing<br />
            <span className="italic text-yellow">That Elevates<br />Your Brand.</span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            From fashion brands and streetwear collections to corporate uniforms and promotional
            apparel, UPrint delivers premium-quality t-shirt printing with vibrant colors, luxury
            finishes, and precision craftsmanship designed to make your brand stand out.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {features.map((item) => (
              <div
                key={item}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 backdrop-blur-xl transition duration-300 hover:border-yellow/40 hover:bg-yellow/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow text-xl font-bold text-ink transition duration-300 group-hover:scale-110">
                  ✓
                </div>
                <span className="font-medium text-white">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-5">
            <button className="group relative overflow-hidden rounded-full bg-yellow px-10 py-5 text-lg font-semibold text-ink transition duration-300 hover:scale-105">
              <span className="relative z-10">Start Your Design</span>
              <div className="absolute inset-0 translate-y-full bg-white/20 transition duration-500 group-hover:translate-y-0" />
            </button>
            <button className="rounded-full border border-white/10 bg-white/[0.03] px-10 py-5 text-lg font-medium text-white backdrop-blur-xl transition duration-300 hover:border-yellow/40 hover:bg-yellow/5">
              View Portfolio
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
            {stats.map(([number, text]) => (
              <div key={text}>
                <h3 className="text-4xl font-bold text-yellow">{number}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
