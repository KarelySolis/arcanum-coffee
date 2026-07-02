const items = [
  { name: "Espresso Arcanum", desc: "Blend exclusivo de tres orígenes. Notas de chocolate oscuro y especias.", price: "$45", img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400" },
  { name: "Cold Brew Reserve", desc: "24 horas de extracción en frío. Suave, dulce y sin acidez.", price: "$65", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" },
  { name: "Pour Over Ethiopia", desc: "Yirgacheffe natural. Jazmín, durazno y miel en cada sorbo.", price: "$80", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400" },
  { name: "Latte de Temporada", desc: "Espresso con leche vaporizada y syrup artesanal de la estación.", price: "$55", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400" },
  { name: "Café de Olla", desc: "Tradición mexicana: canela, piloncillo y café de altura.", price: "$40", img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400" },
  { name: "Nitro Coffee", desc: "Cold brew infusionado con nitrógeno. Cremoso sin lácteos.", price: "$70", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400" },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-stone-950 py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-3 font-medium">Nuestra Oferta</p>
          <h2 className="text-4xl font-bold text-stone-50">Menú Arcanum</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map(item => (
            <div key={item.name} className="bg-stone-900 rounded-2xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition group">
              <div className="h-48 overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-stone-100 font-semibold text-lg">{item.name}</h3>
                  <span className="text-amber-400 font-bold">{item.price}</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
