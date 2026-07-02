"use client";

import { useState } from "react";
import api from "@/lib/axios";

export default function ContactoSection() {
  const [form, setForm] = useState({ Nombre: "", Email: "", Mensaje: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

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
    <section id="contacto" className="bg-stone-900 py-24 px-4">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-amber-400 uppercase tracking-widest text-sm mb-3 font-medium">Escríbenos</p>
        <h2 className="text-4xl font-bold text-stone-50 mb-4">¿Quieres saber más?</h2>
        <p className="text-stone-400 mb-10">Déjanos tus datos y un barista se pondrá en contacto contigo.</p>

        {status === "success" ? (
          <div className="bg-stone-800 rounded-2xl p-10 border border-green-500/30">
            <p className="text-green-400 text-2xl mb-2">¡Mensaje recibido!</p>
            <p className="text-stone-400">Nos pondremos en contacto contigo muy pronto.</p>
            <button onClick={() => setStatus("idle")} className="mt-6 px-6 py-2 bg-amber-500 text-stone-950 rounded-full font-semibold hover:bg-amber-400 transition">
              Enviar otro
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-stone-800 rounded-2xl p-8 flex flex-col gap-4 text-left border border-stone-700">
            <div>
              <label className="text-stone-400 text-sm mb-1 block">Nombre</label>
              <input type="text" required value={form.Nombre}
                onChange={e => setForm({ ...form, Nombre: e.target.value })}
                className="w-full bg-stone-900 border border-stone-600 rounded-lg px-4 py-3 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
                placeholder="Tu nombre completo"
              />
            </div>
            <div>
              <label className="text-stone-400 text-sm mb-1 block">Correo</label>
              <input type="email" required value={form.Email}
                onChange={e => setForm({ ...form, Email: e.target.value })}
                className="w-full bg-stone-900 border border-stone-600 rounded-lg px-4 py-3 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
                placeholder="tu@correo.com"
              />
            </div>
            <div>
              <label className="text-stone-400 text-sm mb-1 block">Mensaje</label>
              <textarea required rows={4} value={form.Mensaje}
                onChange={e => setForm({ ...form, Mensaje: e.target.value })}
                className="w-full bg-stone-900 border border-stone-600 rounded-lg px-4 py-3 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 resize-none"
                placeholder="¿En qué podemos ayudarte?"
              />
            </div>
            {status === "error" && <p className="text-red-400 text-sm">Error al enviar. Por favor intenta de nuevo.</p>}
            <button type="submit" disabled={status === "loading"}
              className="px-6 py-3 bg-amber-500 text-stone-950 rounded-lg font-semibold hover:bg-amber-400 transition disabled:opacity-50 text-center"
            >
              {status === "loading" ? "Enviando..." : "Enviar mensaje"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
