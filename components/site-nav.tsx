"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const ENLACES = [
  { href: "#la-casa", texto: "La casa" },
  { href: "#carta", texto: "Carta" },
  { href: "#barra", texto: "Barra" },
  { href: "#horarios", texto: "Horarios" },
  { href: "#llegar", texto: "Cómo llegar" },
];

export function SiteNav() {
  const [bajo, setBajo] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const alScroll = () => setBajo(window.scrollY > window.innerHeight * 0.75);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const alTecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alTecla);
    return () => window.removeEventListener("keydown", alTecla);
  }, [abierto]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        bajo || abierto ? "bg-hoja/95 shadow-[0_1px_0_var(--regla)] backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 md:h-16 md:px-7">
        <a href="#inicio" className="font-display text-[1.6rem] leading-none text-tiza no-underline">
          Ascua
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {ENLACES.map((e) => (
            <li key={e.href}>
              <a href={e.href} className="text-[1.02rem] text-tiza-2 no-underline transition-colors duration-300 hover:text-oro-claro">
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="#reservar"
            className="rounded-[3px] border border-oro px-4 py-1.5 text-[1rem] text-oro-claro no-underline transition-colors duration-300 hover:bg-oro hover:text-hoja"
          >
            Reservar
          </a>
          <button
            type="button"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((a) => !a)}
            className="grid size-10 place-items-center text-tiza lg:hidden"
          >
            {abierto ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>
      {abierto && (
        <ul id="menu-movil" className="border-t border-[var(--regla)] px-4 pt-2 pb-5 lg:hidden">
          {ENLACES.map((e) => (
            <li key={e.href} className="border-b border-[var(--regla)]">
              <a
                href={e.href}
                onClick={() => setAbierto(false)}
                className="block py-3 font-display text-[1.5rem] text-tiza no-underline"
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
