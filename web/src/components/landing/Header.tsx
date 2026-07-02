"use client";

import { useState } from "react";
import api from "@/lib/axios";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ Nombre: "", Email: "", Mensaje: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await api.post("/api/v1/contactos/", form);
      setStatus("success");
      setForm({ Nombre: "", Email: "", Mensaje: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-stone-950/90 backdrop-blur border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-amber-400 font-bold text-xl tracking-wider">☕ Arcanum Coffee</span>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-stone-300">
            <button onClick={() => scrollTo("hero")} className="hover:text-amber-400 transition">Inicio</button>
            <button onClick={() => scrollTo("about")} className="hover:text-amber-400 transition">Nosotros</button>
            <button onClick={() => scrollTo("menu")} className="hover:text-amber-400 transition">Menú</button>
            <button
              onClick={() => setFormOpen(true)}
              className="px-4 py-1.5 rounded-full bg-amber-500 text-stone-950 font-semibold hover:bg-amber-400 transition"
            >
              Contacto
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-stone-300"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span className="text-2xl">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-stone-950 border-t border-stone-800 px-4 py-4 flex flex-col gap-4 text-stone-300">
            <button onClick={() => scrollTo("hero")} className="text-left hover:text-amber-400">Inicio</button>
            <button onClick={() => scrollTo("about")} className="text-left hover:text-amber-400">Nosotros</button>
            <button onClick={() => scrollTo("menu")} className="text-left hover:text-amber-400">Menú</button>
            <button
              onClick={() => { setFormOpen(true); setMenuOpen(false); }}
              className="text-left text-amber-400 font-semibold"
            >
              Contacto
            </button>
          </div>
        )}
      </header>

      {/* Contact form modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-stone-900 border border-stone-700 rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-amber-400 text-xl font-bold">Contáctanos</h2>
              <button onClick={() => { setFormOpen(false); setStatus("idle"); }} className="text-stone-400 hover:text-stone-200 text-xl">✕</button>
            </div>

            {status === "success" ? (
              <div className="text-center py-6">
                <p className="text-green-400 text-lg mb-2">¡Mensaje enviado!</p>
                <p className="text-stone-400 text-sm">Nos pondremos en contacto contigo pronto.</p>
                <button onClick={() => { setFormOpen(false); setStatus("idle"); }} className="mt-4 px-4 py-2 bg-amber-500 text-stone-950 rounded-lg font-semibold">Cerrar</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text" placeholder="Tu nombre" required value={form.Nombre}
                  onChange={e => setForm({ ...form, Nombre: e.target.value })}
                  className="bg-stone-800 border border-stone-600 rounded-lg px-4 py-3 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
                <input
                  type="email" placeholder="Tu correo" required value={form.Email}
                  onChange={e => setForm({ ...form, Email: e.target.value })}
                  className="bg-stone-800 border border-stone-600 rounded-lg px-4 py-3 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
                <textarea
                  placeholder="Tu mensaje" required rows={4} value={form.Mensaje}
                  onChange={e => setForm({ ...form, Mensaje: e.target.value })}
                  className="bg-stone-800 border border-stone-600 rounded-lg px-4 py-3 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 resize-none"
                />
                {status === "error" && <p className="text-red-400 text-sm">Error al enviar. Intenta de nuevo.</p>}
                <button
                  type="submit" disabled={status === "loading"}
                  className="px-6 py-3 bg-amber-500 text-stone-950 rounded-lg font-semibold hover:bg-amber-400 transition disabled:opacity-50"
                >
                  {status === "loading" ? "Enviando..." : "Enviar mensaje"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
