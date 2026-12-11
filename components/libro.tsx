"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CAPACIDAD_POR_TURNO,
  DIAS_RESERVABLES,
  MAX_PERSONAS_ONLINE,
  type Reserva,
  diaAbiertoVecino,
  deISO,
  esReservable,
  fechaLarga,
  horarioDe,
  hoyISO,
  libresEn,
  nombreDelDia,
  prepararFecha,
  primerDiaAbierto,
  reservasDe,
  sumarDias,
  turnoVencido,
} from "@/lib/reservas";
import { useAhora, useLibro, useMontado } from "@/lib/use-libro";
import { Numero } from "./numero";
import { FormReserva } from "./form-reserva";
import { Confirmacion } from "./confirmacion";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Libro() {
  return (
    <section id="reservar" aria-label="Libro de reservas" className="tela flex min-h-svh px-2.5 pt-[4.25rem] pb-2.5 sm:px-4 md:px-7 md:pt-20 md:pb-7">
      <div className="relative mx-auto grid w-full max-w-[1400px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <PaginaCasa />
        <PaginaNoche />
        {/* Lomo: la sombra del pliegue entre las dos páginas */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-[48.1%] hidden w-16 -translate-x-1/2 md:block"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgb(0 0 0 / 0.55) 46%, rgb(0 0 0 / 0.85) 50%, rgb(0 0 0 / 0.5) 54%, transparent 100%)",
          }}
        />
      </div>
    </section>
  );
}

/* ---------------- Página izquierda: la casa ---------------- */

function PaginaCasa() {
  const montado = useMontado();
  const ahora = useAhora();
  const horario = horarioDe(ahora.getDay());
  return (
    <div className="hoja canto-izq relative rounded-t-[3px] px-5 pt-5 pb-5 sm:px-8 md:rounded-l-[4px] md:rounded-tr-none md:px-12 md:pt-12 md:pb-11">
      <div className="flex flex-col justify-between gap-4 md:gap-6 md:sticky md:top-24 md:min-h-[calc(100svh-11.5rem)]">
      <div className="flex items-start gap-5 md:gap-8">
        <figure className="pegada w-[38%] max-w-[360px] shrink-0 -rotate-2 md:w-[60%]">
          <span className="esquinero sup-izq" />
          <span className="esquinero sup-der" />
          <span className="esquinero inf-izq" />
          <span className="esquinero inf-der" />
          <Image
            src="/img/salon.webp"
            alt="El salón en penumbra: mesas con manteles blancos, velas encendidas y una pared de ladrillo con un cuadro"
            width={900}
            height={1200}
            sizes="(min-width: 768px) 360px, 38vw"
            className="block aspect-[3/4] w-full object-cover"
          />
        </figure>
        <p className="mt-1 max-w-[16ch] font-mano text-[1rem] leading-[1.75] text-tiza-2 md:mt-10 md:text-[1.35rem]">
          ¿querés la mesa junto al fuego? pedila en la nota
        </p>
      </div>

      <div>
        <h2 className="font-display text-[2.6rem] leading-[0.95] font-normal tracking-[-0.02em] text-tiza text-balance sm:text-[3.6rem] md:text-[4.6rem]">
          Reservá tu mesa
        </h2>
        <p className="mt-3 max-w-[36ch] text-[1.05rem] leading-snug text-tiza-2 italic md:mt-4 md:text-[1.25rem]">
          Elegí el turno en la hoja del día y anotate. La confirmación es al instante.
        </p>
        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 border-t border-[var(--regla)] pt-4 text-[0.95rem] text-tiza-2 md:mt-8">
          <div className="flex gap-2">
            <dt className="versalitas text-oro">Hoy</dt>
            <dd className="cifras">
              {!montado ? " " : horario ? `de ${horario.abre} a ${horario.cierra}` : "cerrado, volvemos el martes"}
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="versalitas text-oro">Lunes</dt>
            <dd>descansamos</dd>
          </div>
        </dl>
      </div>
      </div>
    </div>
  );
}

/* ---------------- Página derecha: la noche ---------------- */

function PaginaNoche() {
  const libro = useLibro();
  const montado = useMontado();
  const ahora = useAhora();
  const quieto = useReducedMotion();
  const [fechaElegida, setFecha] = useState<string | null>(null);
  const [personas, setPersonas] = useState(2);
  const [abierta, setAbierta] = useState<string | null>(null);
  const [confirmada, setConfirmada] = useState<Reserva | null>(null);
  const [recien, setRecien] = useState<string | null>(null);
  const selectorFecha = useRef<HTMLInputElement>(null);

  const fecha = fechaElegida ?? (montado ? primerDiaAbierto(ahora) : null);

  useEffect(() => {
    if (fecha) prepararFecha(fecha);
  }, [fecha]);

  const hoy = montado ? hoyISO() : "";
  const horario = fecha ? horarioDe(deISO(fecha).getDay()) : null;
  const reservas = useMemo(
    () => (fecha ? reservasDe(libro, fecha).filter((r) => r.estado !== "cancelada") : []),
    [libro, fecha],
  );

  const anterior = fecha ? diaAbiertoVecino(fecha, -1, ahora) : null;
  const siguiente = fecha ? diaAbiertoVecino(fecha, 1, ahora) : null;
  const limite = hoy ? sumarDias(hoy, DIAS_RESERVABLES) : "";

  function irA(f: string | null) {
    if (!f) return;
    setFecha(f);
    setAbierta(null);
    setConfirmada(null);
  }

  function alElegirFecha(valor: string) {
    if (!valor) return;
    if (esReservable(valor, ahora)) return irA(valor);
    // Si eligen un lunes o un día cerrado, saltamos al próximo día abierto.
    irA(diaAbiertoVecino(valor, 1, ahora));
  }

  return (
    <div
      className="hoja canto-der relative rounded-b-[3px] px-4 pt-6 pb-7 sm:px-8 md:rounded-r-[4px] md:rounded-bl-none md:px-12 md:pt-12 md:pb-10"
    >
      {/* Encabezado del día */}
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-[2.4rem] leading-none font-normal tracking-[-0.01em] text-tiza md:text-[3.25rem]">
            {fecha && hoy ? nombreDelDia(fecha, hoy) : " "}
          </h2>
          <p className="mt-2 text-[1.05rem] text-tiza-2 italic first-letter:uppercase">
            {fecha ? fechaLarga(fecha) : " "}
            {horario && <span className="cifras not-italic text-tiza-3"> · {horario.abre} a {horario.cierra}</span>}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1 pb-1">
          <BotonRedondo etiqueta="Día anterior" onClick={() => irA(anterior)} deshabilitado={!anterior}>
            <ChevronLeft size={18} strokeWidth={1.5} />
          </BotonRedondo>
          <BotonRedondo
            etiqueta="Elegir otra fecha"
            onClick={() => {
              const el = selectorFecha.current;
              if (!el) return;
              if (typeof el.showPicker === "function") el.showPicker();
              else el.focus();
            }}
          >
            <CalendarDays size={17} strokeWidth={1.5} />
          </BotonRedondo>
          <BotonRedondo etiqueta="Día siguiente" onClick={() => irA(siguiente)} deshabilitado={!siguiente}>
            <ChevronRight size={18} strokeWidth={1.5} />
          </BotonRedondo>
          <input
            ref={selectorFecha}
            type="date"
            aria-label="Fecha de la reserva"
            tabIndex={-1}
            className="pointer-events-none absolute h-0 w-0 opacity-0"
            min={hoy}
            max={limite}
            value={fecha ?? ""}
            onChange={(e) => alElegirFecha(e.target.value)}
          />
        </div>
      </div>

      {/* Cuántos son */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[1.15rem] text-tiza md:mt-8">
        <span id="etiqueta-personas">Somos</span>
        <div className="flex items-center gap-3" role="group" aria-labelledby="etiqueta-personas">
          <BotonRedondo etiqueta="Una persona menos" onClick={() => setPersonas((p) => Math.max(1, p - 1))} deshabilitado={personas <= 1}>
            <Minus size={16} strokeWidth={1.5} />
          </BotonRedondo>
          <output aria-live="polite" className="w-[1.6ch] text-center text-[1.9rem] leading-none text-oro-claro">
            <Numero valor={personas} />
          </output>
          <BotonRedondo
            etiqueta="Una persona más"
            onClick={() => setPersonas((p) => Math.min(MAX_PERSONAS_ONLINE, p + 1))}
            deshabilitado={personas >= MAX_PERSONAS_ONLINE}
          >
            <Plus size={16} strokeWidth={1.5} />
          </BotonRedondo>
        </div>
        <span>{personas === 1 ? "persona" : "personas"}</span>
        {personas >= MAX_PERSONAS_ONLINE && (
          <span className="text-[0.95rem] text-tiza-3 italic">¿Más de {MAX_PERSONAS_ONLINE}? Escribinos.</span>
        )}
      </div>

      {/* Columnas del libro */}
      <div className="mt-5 grid grid-cols-[4.2rem_minmax(0,1fr)_4.5rem] items-end gap-3 border-b-[3px] border-double border-[var(--regla-fuerte)] pb-2 text-[0.85rem] text-oro md:mt-8 md:grid-cols-[5.5rem_minmax(0,1fr)_6.5rem]">
        <span className="versalitas">Turno</span>
        <span className="versalitas">Anotados</span>
        <span className="versalitas text-right">Lugares</span>
      </div>

      {!montado || !horario || !fecha ? (
        <ul aria-hidden>
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="h-[3.4rem] border-b border-[var(--regla)]" />
          ))}
        </ul>
      ) : (
        <ul>
          {horario.turnos.map((hora) => {
            const libres = libresEn(libro, fecha, hora);
            const anotados = reservas.filter((r) => r.hora === hora && r.estado !== "no-vino");
            const vencido = turnoVencido(fecha, hora, ahora);
            const entra = !vencido && libres >= personas;
            const estaAbierta = abierta === hora;
            return (
              <li key={hora} className="border-b border-[var(--regla)]">
                <Linea
                  hora={hora}
                  libres={libres}
                  anotados={anotados}
                  recien={recien}
                  vencido={vencido}
                  entra={entra}
                  personas={personas}
                  abierta={estaAbierta}
                  onAbrir={() => {
                    setConfirmada(null);
                    setAbierta(estaAbierta ? null : hora);
                  }}
                />
                <AnimatePresence initial={false}>
                  {estaAbierta && (
                    <motion.div
                      key="form"
                      initial={quieto ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={quieto ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={quieto ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      {confirmada ? (
                        <Confirmacion
                          reserva={confirmada}
                          onOtra={() => {
                            setConfirmada(null);
                            setAbierta(null);
                          }}
                          onCancelada={() => {
                            setConfirmada(null);
                            setAbierta(null);
                            setRecien(null);
                          }}
                        />
                      ) : (
                        <FormReserva
                          fecha={fecha}
                          hora={hora}
                          personas={personas}
                          onCancelar={() => setAbierta(null)}
                          onListo={(r) => {
                            setRecien(r.id);
                            setConfirmada(r);
                          }}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-5 text-[0.95rem] leading-relaxed text-tiza-3">
        La mesa es tuya por dos horas. Te esperamos quince minutos. {CAPACIDAD_POR_TURNO} lugares por turno.
      </p>
    </div>
  );
}

/* ---------------- Una línea del libro ---------------- */

function Linea({
  hora,
  libres,
  anotados,
  recien,
  vencido,
  entra,
  personas,
  abierta,
  onAbrir,
}: {
  hora: string;
  libres: number;
  anotados: Reserva[];
  recien: string | null;
  vencido: boolean;
  entra: boolean;
  personas: number;
  abierta: boolean;
  onAbrir: () => void;
}) {
  // Las reservas hechas desde la web (las tuyas) van primero: tu nombre siempre se ve.
  const ordenados = [...anotados].sort((a, b) => Number(b.origen === "web") - Number(a.origen === "web"));
  const visibles = ordenados.slice(0, 3);
  const restoMovil = Math.max(0, anotados.length - 2);
  const resto = anotados.length - visibles.length;
  const lleno = libres === 0;

  let estado: string;
  if (vencido) estado = "ya pasó";
  else if (lleno) estado = "completo";
  else if (!entra) estado = `no entran ${personas}`;
  else estado = abierta ? "anotándote" : "anotarme";

  const contenido = (
    <>
      <span
        className={`cifras font-display text-[1.5rem] leading-none md:text-[1.7rem] ${
          abierta ? "text-brasa-claro" : entra ? "text-tiza" : "text-tiza-3"
        }`}
      >
        {hora}
      </span>
      <span className="relative flex min-w-0 items-baseline gap-x-3 overflow-hidden whitespace-nowrap md:gap-x-4">
        {visibles.map((r, i) => (
          <NombreEscrito key={r.id} reserva={r} animar={r.id === recien} soloAncho={i === 2} />
        ))}
        {restoMovil > 0 && <span className="shrink-0 text-[0.9rem] text-tiza-3 italic sm:hidden">+{restoMovil}</span>}
        {resto > 0 && <span className="hidden shrink-0 text-[0.9rem] text-tiza-3 italic sm:inline">y {resto} más</span>}
        {lleno && (
          <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-[var(--regla-fuerte)]" />
        )}
      </span>
      <span className="flex flex-col items-end leading-none">
        <span className={`text-[1.45rem] md:text-[1.6rem] ${entra ? "text-oro-claro" : "text-tiza-3"}`}>
          <Numero valor={libres} />
        </span>
        <span
          className={`mt-1 flex items-center gap-1 text-[0.8rem] italic ${
            abierta ? "text-brasa-claro" : entra ? "text-tiza-2 group-hover:text-oro-claro" : "text-tiza-3"
          }`}
        >
          {estado}
          {entra && !abierta && (
            <ArrowRight size={12} strokeWidth={1.5} className="transition-transform duration-300 ease-[var(--ease-tinta)] group-hover:translate-x-0.5" />
          )}
        </span>
      </span>
    </>
  );

  const clases =
    "grid min-h-[3.6rem] w-full grid-cols-[4.2rem_minmax(0,1fr)_4.5rem] items-center gap-3 py-2 text-left md:min-h-[3.9rem] md:grid-cols-[5.5rem_minmax(0,1fr)_6.5rem]";

  if (!entra && !abierta) {
    return (
      <div className={clases} aria-label={`${hora}, ${estado}`}>
        {contenido}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onAbrir}
      aria-expanded={abierta}
      aria-label={`${hora}, ${libres} lugares libres. ${abierta ? "Cerrar" : "Reservar para " + personas}`}
      className={`group ${clases} cursor-pointer transition-colors duration-300 hover:bg-[color-mix(in_oklab,var(--color-oro)_6%,transparent)] ${
        abierta ? "bg-[color-mix(in_oklab,var(--color-brasa)_9%,transparent)]" : ""
      }`}
    >
      {contenido}
    </button>
  );
}

function NombreEscrito({ reserva, animar, soloAncho }: { reserva: Reserva; animar: boolean; soloAncho?: boolean }) {
  const quieto = useReducedMotion();
  const propia = reserva.origen === "web";
  const nombre = propia ? reserva.nombre.split(" ")[0] : reserva.nombre.split(" ").slice(-1)[0];
  return (
    <motion.span
      className={`shrink-0 font-mano text-[1.1rem] leading-none md:text-[1.3rem] ${propia ? "text-tiza" : "text-tiza-2"} ${soloAncho ? "max-sm:hidden" : ""}`}
      initial={animar && !quieto ? { clipPath: "inset(-20% 100% -20% 0)" } : false}
      animate={{ clipPath: "inset(-20% 0% -20% 0)" }}
      transition={{ duration: 1.4, ease: [0.45, 0.05, 0.35, 1], delay: 0.35 }}
    >
      {nombre}
      <span className="ml-1.5 font-texto text-[0.85rem] text-tiza-3 not-italic cifras">{reserva.personas}</span>
    </motion.span>
  );
}

function BotonRedondo({
  etiqueta,
  onClick,
  deshabilitado,
  children,
}: {
  etiqueta: string;
  onClick: () => void;
  deshabilitado?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={etiqueta}
      title={etiqueta}
      onClick={onClick}
      disabled={deshabilitado}
      className="grid size-10 place-items-center rounded-full border border-[var(--regla-fuerte)] text-oro-claro transition-[background-color,color,border-color] duration-300 hover:border-oro hover:bg-oro hover:text-hoja disabled:cursor-not-allowed disabled:border-[var(--regla)] disabled:text-tiza-3 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}
