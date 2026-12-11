"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

const EASE = [0.16, 1, 0.3, 1] as const;

const HORARIOS = [
  { dias: "Mar a Jue", horas: "20:00 – 00:30" },
  { dias: "Vie y Sáb", horas: "20:00 – 01:30" },
  { dias: "Domingo", horas: "12:30 – 16:00" },
  { dias: "Lunes", horas: "cerrado" },
];

export function Portada() {
  const quieto = useReducedMotion();

  return (
    <section id="inicio" aria-label="Ascua" className="tela relative isolate overflow-hidden">
      <div className="mx-auto grid min-h-svh max-w-[1320px] grid-rows-[1fr_auto] px-5 pt-24 pb-6 md:px-10 md:pt-28 md:pb-8">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-6 lg:gap-12">
          {/* Texto */}
          <div className="order-2 text-center md:order-1 md:text-left">
            <p className="versalitas text-oro">Pichincha · Rosario</p>
            <motion.h1
              initial={quieto ? false : { opacity: 0.3, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: EASE }}
              className="mt-4 font-display text-[5rem] leading-[0.85] font-normal tracking-[-0.03em] text-tiza sm:text-[6.5rem] lg:text-[9rem]"
            >
              Ascua
            </motion.h1>
            <p className="mt-4 font-mano text-[1.6rem] leading-tight text-oro-claro lg:text-[2rem]">fuegos y barra de autor</p>
            <p className="mx-auto mt-6 max-w-[34ch] text-[1.1rem] leading-relaxed text-tiza-2 md:mx-0 lg:text-[1.2rem]">
              Todo lo que sale de la cocina pasa por la brasa o el horno de barro. La barra acompaña con cócteles hechos para esa comida.
            </p>
            <div className="mt-9 flex flex-col items-center gap-5 sm:flex-row sm:justify-center md:justify-start md:gap-8">
              <a
                href="#reservar"
                className="rounded-[3px] bg-oro px-8 py-3.5 text-[1.05rem] text-hoja no-underline transition-colors duration-300 hover:bg-oro-claro"
              >
                Reservar una mesa
              </a>
              <a href="#carta" className="text-[1.05rem] text-tiza-2 underline decoration-[var(--regla-fuerte)] underline-offset-4 hover:text-tiza">
                Ver la carta
              </a>
            </div>
          </div>

          {/* Plato */}
          <div className="relative order-1 mx-auto w-[min(76vw,340px)] md:order-2 md:w-full md:max-w-[560px]">
            <svg aria-hidden viewBox="0 0 100 100" className="absolute -inset-[5%] size-[110%] -rotate-90 text-oro">
              <motion.circle
                cx="50"
                cy="50"
                r="49.6"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.25"
                initial={quieto ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
              />
            </svg>
            <motion.div
              initial={quieto ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: EASE }}
              className="relative aspect-square overflow-hidden rounded-full shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
            >
              <motion.div
                className="absolute inset-0"
                animate={quieto ? undefined : { rotate: 360 }}
                transition={{ duration: 240, ease: "linear", repeat: Infinity }}
              >
                <Image
                  src="/img/portada-plato.webp"
                  alt="Un plato negro visto desde arriba, con frutillas envueltas, hojas verdes y salsa de chocolate en rayos"
                  fill
                  priority
                  sizes="(min-width: 768px) 560px, 76vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Horarios */}
        <dl className="mt-14 grid grid-cols-2 border-t border-[var(--regla)] pt-5 md:mt-10 md:grid-cols-4">
          {HORARIOS.map((h) => (
            <div key={h.dias} className="py-1.5 text-center md:border-l md:border-[var(--regla)] md:first:border-l-0">
              <dt className="versalitas text-oro">{h.dias}</dt>
              <dd className="cifras mt-1 text-[1rem] text-tiza-2">{h.horas}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
