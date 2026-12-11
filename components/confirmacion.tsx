"use client";

import { motion, useReducedMotion } from "motion/react";
import { CalendarPlus } from "lucide-react";
import { useState } from "react";
import { type Reserva, archivoICS, cambiarEstado, fechaLarga } from "@/lib/reservas";

export function Confirmacion({
  reserva,
  onOtra,
  onCancelada,
}: {
  reserva: Reserva;
  onOtra: () => void;
  onCancelada: () => void;
}) {
  const quieto = useReducedMotion();
  const [confirmarCancelacion, setConfirmarCancelacion] = useState(false);
  const nombre = reserva.nombre.split(" ")[0];

  function descargarICS() {
    const blob = new Blob([archivoICS(reserva)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ascua-${reserva.codigo}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div role="status" className="flex flex-col gap-6 pt-3 pb-8 sm:flex-row sm:items-start sm:justify-between md:pl-[6.25rem]">
      <div className="max-w-[40ch]">
        <p className="font-display text-[1.75rem] leading-tight text-tiza">Listo, {nombre}.</p>
        <p className="mt-2 text-[1.1rem] leading-relaxed text-tiza-2">
          Te esperamos el {fechaLarga(reserva.fecha)} a las <span className="cifras">{reserva.hora}</span>, mesa para{" "}
          {reserva.personas}. Si se demoran, avisanos: guardamos la mesa quince minutos.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={descargarICS}
            className="flex items-center gap-2 rounded-[3px] border border-oro px-4 py-2 text-[1rem] text-oro-claro transition-colors duration-300 hover:bg-oro hover:text-hoja"
          >
            <CalendarPlus size={17} strokeWidth={1.5} />
            Agregar al calendario
          </button>
          <button type="button" onClick={onOtra} className="text-[1rem] text-tiza-2 underline decoration-[var(--regla-fuerte)] hover:text-tiza">
            Hacer otra reserva
          </button>
          {!confirmarCancelacion ? (
            <button
              type="button"
              onClick={() => setConfirmarCancelacion(true)}
              className="text-[1rem] text-tiza-3 underline decoration-[var(--regla)] hover:text-tiza-2"
            >
              Cancelar esta reserva
            </button>
          ) : (
            <span className="flex items-center gap-3 text-[1rem] text-tiza-2">
              ¿Seguro?
              <button
                type="button"
                onClick={() => {
                  cambiarEstado(reserva.id, "cancelada");
                  onCancelada();
                }}
                className="text-brasa-claro underline decoration-brasa/60"
              >
                Sí, cancelar
              </button>
              <button type="button" onClick={() => setConfirmarCancelacion(false)} className="underline decoration-[var(--regla)]">
                No
              </button>
            </span>
          )}
        </div>
        <p className="mt-6 text-[0.9rem] leading-relaxed text-tiza-3">
          Reserva de muestra: Ascua es un restaurante ficticio y no se envía ningún mensaje.
        </p>
      </div>

      {/* El sello del maître */}
      <motion.div
        className="shrink-0 self-start rounded-[3px] border-2 border-oro px-5 py-3 text-center text-oro-claro"
        style={{ rotate: -4 }}
        initial={quieto ? false : { opacity: 0, scale: 1.35, filter: "blur(4px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
      >
        <span className="versalitas block text-[0.8rem]">Reserva</span>
        <span className="cifras mt-1 block text-[1.45rem] leading-none font-medium tracking-[0.06em]">{reserva.codigo}</span>
      </motion.div>
    </div>
  );
}
