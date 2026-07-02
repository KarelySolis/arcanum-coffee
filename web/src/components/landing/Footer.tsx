export default function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-stone-800 py-12 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-stone-400">
        <div>
          <p className="text-amber-400 font-bold text-lg mb-3">☕ Arcanum Coffee</p>
          <p className="text-sm leading-relaxed">Café de especialidad con alma artesanal.<br />Cada taza, una experiencia.</p>
        </div>
        <div>
          <p className="text-stone-200 font-semibold mb-3">Contacto</p>
          <p className="text-sm">📍 Av. Reforma 123, CDMX</p>
          <p className="text-sm mt-1">📞 +52 55 1234 5678</p>
          <p className="text-sm mt-1">✉️ hola@arcanumcoffee.mx</p>
        </div>
        <div>
          <p className="text-stone-200 font-semibold mb-3">Síguenos</p>
          <div className="flex gap-4 text-xl">
            <a href="#" aria-label="Instagram" className="hover:text-amber-400 transition">📷</a>
            <a href="#" aria-label="Facebook" className="hover:text-amber-400 transition">📘</a>
            <a href="#" aria-label="Twitter" className="hover:text-amber-400 transition">🐦</a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-stone-800 text-center text-stone-600 text-sm">
        © 2024 Arcanum Coffee. Todos los derechos reservados.
      </div>
    </footer>
  );
}
