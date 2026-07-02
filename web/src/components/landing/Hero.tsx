"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center bg-stone-950"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(12,10,9,0.7) 0%, rgba(12,10,9,0.85) 100%), url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="px-4 max-w-3xl">
        <p className="text-amber-400 uppercase tracking-[0.3em] text-sm mb-4 font-medium">
          Experiencia Premium
        </p>
        <h1 className="text-5xl md:text-7xl font-bold text-stone-50 mb-6 leading-tight">
          Arcanum<br />
          <span className="text-amber-400">Coffee</span>
        </h1>
        <p className="text-stone-300 text-lg md:text-xl mb-10 leading-relaxed">
          Donde cada taza es una obra de arte. Granos seleccionados,<br className="hidden md:block" />
          tostados con maestría para despertar tus sentidos.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#menu"
            onClick={e => { e.preventDefault(); document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3 bg-amber-500 text-stone-950 rounded-full font-semibold hover:bg-amber-400 transition text-lg"
          >
            Ver Menú
          </a>
          <a
            href="#about"
            onClick={e => { e.preventDefault(); document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3 border border-amber-500 text-amber-400 rounded-full font-semibold hover:bg-amber-500/10 transition text-lg"
          >
            Nuestra Historia
          </a>
        </div>
      </div>
    </section>
  );
}
