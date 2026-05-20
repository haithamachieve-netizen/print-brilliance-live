import machine from "@/assets/hero-press.jpg";

export function About() {
  const features = [
    { title: "Digital Printing", desc: "Fast, high-quality printing for every scale and surface with vibrant precision output." },
    { title: "Outdoor Printing", desc: "Mega boards, signage, banners, and outdoor branding with maximum durability." },
    { title: "Custom Apparel", desc: "Luxury t-shirt printing, fabric branding, and premium clothing customization." },
    { title: "Brand Identity", desc: "Creative branding, logo creation, packaging, and corporate identity systems." },
  ];

  const services = [
    "Business Cards", "Flyers & Brochures", "Banners & Posters", "Packaging Design",
    "Custom Stickers", "Corporate Identity", "T-Shirts & Branding", "Event Branding",
  ];

  const stats: [string, string][] = [
    ["5000+", "Completed Projects"],
    ["98%", "Client Satisfaction"],
    ["24H", "Fast Delivery"],
    ["100+", "Business Partners"],
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-black py-32">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute left-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-yellow/10 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[450px] w-[450px] rounded-full bg-yellow/10 blur-[120px]" />
        <div className="absolute inset-0 shadow-[inset_0_0_250px_rgba(0,0,0,0.95)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-yellow/20 bg-yellow/10 px-5 py-3 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-yellow" />
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow">
            About UPrint Digital Solutions
          </span>
        </div>

        <h2 className="max-w-4xl font-display text-5xl font-semibold leading-tight text-white md:text-6xl xl:text-7xl">
          Discover The<br />Future Of<br />
          <span className="italic text-yellow">Premium Printing.</span>
        </h2>

        <p className="mt-10 max-w-4xl text-xl leading-relaxed text-muted-foreground">
          UPrint Digital Printing Solutions blends creativity, innovation, and advanced technology to
          transform ideas into powerful visual experiences. From luxury branding and packaging to
          large-scale printing and apparel customization, we deliver premium-quality solutions
          designed to elevate modern businesses.
        </p>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-[30px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition duration-500 hover:border-yellow/30 hover:bg-yellow/[0.03]"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow text-3xl font-bold text-ink transition duration-500 group-hover:scale-110">
                +
              </div>
              <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-28 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="rounded-[40px] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-xl">
            <h3 className="font-display text-4xl font-semibold text-white">Our Services</h3>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 px-5 py-4 transition duration-300 hover:border-yellow/30"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow text-ink">✓</div>
                  <span className="font-medium text-white">{service}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-black min-h-[500px]">
            <img
              src={machine}
              alt="UPrint precision printing machine"
              loading="lazy"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-10">
              <span className="rounded-full border border-yellow/20 bg-yellow/10 px-4 py-2 text-sm uppercase tracking-[0.2em] text-yellow backdrop-blur-md">
                Ink Your Ideas
              </span>
              <h3 className="mt-6 max-w-xl font-display text-4xl font-semibold leading-tight text-white">
                Precision Printing<br />Built For Modern<br />Brands.
              </h3>
              <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
                Whether indoors or outdoors, UPrint provides complete printing solutions with premium
                finishing, cutting-edge equipment, and unmatched craftsmanship.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-8 border-t border-white/10 pt-12 md:grid-cols-4">
          {stats.map(([number, text]) => (
            <div key={text}>
              <h4 className="text-5xl font-bold text-yellow">{number}</h4>
              <p className="mt-3 text-sm uppercase tracking-[0.25em] text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
