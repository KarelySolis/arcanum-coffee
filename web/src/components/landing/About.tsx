export default function About() {
  return (
    <section id="about" className="bg-stone-900 py-24 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-3 font-medium">Nuestra Historia</p>
          <h2 className="text-4xl font-bold text-stone-50 mb-6">Pasión destilada en cada grano</h2>
          <p className="text-stone-400 leading-relaxed mb-4">
            Arcanum Coffee nació de la obsesión por encontrar la taza perfecta. Viajamos a las
            montañas de Huila, Veracruz y Antigua para seleccionar granos que cuentan historias
            de terroir y dedicación.
          </p>
          <p className="text-stone-400 leading-relaxed mb-8">
            Nuestros tostadores artesanales trabajan pequeños lotes con precisión científica y
            sensibilidad de barista, preservando los perfiles de sabor únicos de cada origen.
          </p>
          <div className="grid grid-cols-3 gap-6 text-center">
            {[["10+", "Años"], ["15", "Orígenes"], ["100%", "Artesanal"]].map(([n, l]) => (
              <div key={l}>
                <p className="text-amber-400 text-3xl font-bold">{n}</p>
                <p className="text-stone-500 text-sm mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden h-80 md:h-full min-h-64">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
            alt="Barista preparando café"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
