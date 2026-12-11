"use client";

import { DIAS_CORTOS, horarioDe } from "@/lib/reservas";
import { useMontado } from "@/lib/use-libro";

// Orden de la semana empezando el lunes.
const ORDEN = [1, 2, 3, 4, 5, 6, 0];

export function DiasSemana() {
  const montado = useMontado();
  const hoy = montado ? new Date().getDay() : -1;
  return (
    <ol className="grid grid-cols-2 border-t border-[var(--regla-fuerte)] sm:grid-cols-4 lg:grid-cols-7">
      {ORDEN.map((d) => {
        const h = horarioDe(d);
        const esHoy = d === hoy;
        return (
          <li
            key={d}
            className={`border-b border-[var(--regla)] px-1 pt-4 pb-5 lg:border-r lg:border-b-0 lg:px-4 lg:last:border-r-0 ${
              esHoy ? "bg-[color-mix(in_oklab,var(--color-brasa)_10%,transparent)]" : ""
            }`}
          >
            <p className={`font-display text-[1.35rem] ${esHoy ? "text-brasa-claro" : "text-oro-claro"}`}>
              {DIAS_CORTOS[d]}
              {esHoy && <span className="ml-2 font-texto text-[0.85rem] text-brasa-claro italic">hoy</span>}
            </p>
            <p className={`cifras mt-1 text-[1.05rem] ${h ? "text-tiza" : "text-tiza-3 italic"}`}>
              {h ? `${h.abre} a ${h.cierra}` : "Cerrado"}
            </p>
            <p className="mt-0.5 text-[0.9rem] text-tiza-3 italic">{h ? (d === 0 ? "mediodía" : "noche") : "descanso"}</p>
          </li>
        );
      })}
    </ol>
  );
}
