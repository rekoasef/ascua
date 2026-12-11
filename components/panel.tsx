"use client";

import { Check, ChevronLeft, ChevronRight, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  CAPACIDAD_POR_TURNO,
  type Estado,
  type Reserva,
  SinLugar,
  cambiarEstado,
  crearReserva,
  deISO,
  fechaLarga,
  horarioDe,
  hoyISO,
  libresEn,
  prepararFecha,
  reservasDe,
  restablecerDemo,
  sumarDias,
} from "@/lib/reservas";
import { useLibro, useMontado } from "@/lib/use-libro";

type Filtro = "todas" | "confirmada" | "sentada" | "no-vino" | "cancelada";

const FILTROS: { valor: Filtro; texto: string }[] = [
  { valor: "todas", texto: "Todas" },
  { valor: "confirmada", texto: "Por llegar" },
  { valor: "sentada", texto: "Sentadas" },
  { valor: "no-vino", texto: "No vinieron" },
  { valor: "cancelada", texto: "Canceladas" },
];

const ETIQUETA_ESTADO: Record<Estado, string> = {
  confirmada: "Por llegar",
  sentada: "Sentada",
  "no-vino": "No vino",
  cancelada: "Cancelada",
};

const ORIGEN: Record<Reserva["origen"], string> = { web: "web", telefono: "teléfono", muestra: "web" };

export function Panel() {
  const montado = useMontado();
  const libro = useLibro();
  const [fechaElegida, setFecha] = useState<string | null>(null);
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [busqueda, setBusqueda] = useState("");
  const [anotando, setAnotando] = useState(false);

  const fecha = fechaElegida ?? (montado ? hoyISO() : null);

  useEffect(() => {
    if (fecha) prepararFecha(fecha);
  }, [fecha]);

  const horario = fecha ? horarioDe(deISO(fecha).getDay()) : null;
  const delDia = useMemo(() => (fecha ? reservasDe(libro, fecha) : []), [libro, fecha]);

  const activas = delDia.filter((r) => r.estado !== "cancelada");
  const cubiertos = activas.filter((r) => r.estado !== "no-vino").reduce((s, r) => s + r.personas, 0);
  const sentados = delDia.filter((r) => r.estado === "sentada").reduce((s, r) => s + r.personas, 0);
  const porLlegar = delDia.filter((r) => r.estado === "confirmada").length;
  const capacidad = horario ? horario.turnos.length * CAPACIDAD_POR_TURNO : 0;

  const q = busqueda.trim().toLowerCase();
  const visibles = delDia
    .filter((r) => filtro === "todas" || r.estado === filtro)
    .filter(
      (r) =>
        !q ||
        r.nombre.toLowerCase().includes(q) ||
        r.codigo.toLowerCase().includes(q) ||
        r.telefono.replace(/\D/g, "").includes(q.replace(/\D/g, "") || "\u0000"),
    );

  return (
    <div className="min-h-svh hoja">
      <header className="tela border-b border-[var(--regla-fuerte)]">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 md:px-8">
          <p className="flex items-baseline gap-3">
            <span className="font-display text-[1.6rem] leading-none text-tiza">Ascua</span>
            <span className="text-[1rem] text-tiza-2 italic">libro de la casa</span>
          </p>
          <Link href="/" className="text-[1rem] text-tiza-2 underline decoration-[var(--regla-fuerte)] hover:text-tiza">
            Volver al sitio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 pt-8 pb-20 md:px-8 md:pt-12">
        {/* Día */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex items-center gap-3">
            <BotonDia etiqueta="Día anterior" onClick={() => fecha && setFecha(sumarDias(fecha, -1))}>
              <ChevronLeft size={18} strokeWidth={1.5} />
            </BotonDia>
            <div className="min-w-[13ch]">
              <h1 className="cifras text-[1.8rem] leading-tight font-normal text-tiza first-letter:uppercase md:text-[2.5rem]">
                {fecha ? fechaLarga(fecha) : " "}
              </h1>
            </div>
            <BotonDia etiqueta="Día siguiente" onClick={() => fecha && setFecha(sumarDias(fecha, 1))}>
              <ChevronRight size={18} strokeWidth={1.5} />
            </BotonDia>
            {montado && fecha !== hoyISO() && (
              <button
                type="button"
                onClick={() => setFecha(hoyISO())}
                className="ml-1 min-h-10 rounded-[3px] border border-[var(--regla-fuerte)] px-3 py-1 text-[0.95rem] text-oro-claro hover:border-oro"
              >
                Hoy
              </button>
            )}
          </div>
          {horario && (
            <p className="cifras text-[1.05rem] text-tiza-2">
              <span className="text-tiza">{activas.length}</span> reservas ·{" "}
              <span className="text-tiza">{cubiertos}</span> de {capacidad} cubiertos ·{" "}
              <span className="text-tiza">{sentados}</span> sentados · <span className="text-tiza">{porLlegar}</span> por llegar
            </p>
          )}
        </div>

        {!montado || !fecha ? null : !horario ? (
          <p className="mt-16 border-t border-[var(--regla)] pt-8 text-[1.2rem] text-tiza-2 italic">
            Lunes: la casa descansa. No hay turnos para este día.
          </p>
        ) : (
          <>
            {/* Herramientas */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-[var(--regla)] py-4">
              <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-1.5">
                {FILTROS.map((f) => (
                  <button
                    key={f.valor}
                    type="button"
                    aria-pressed={filtro === f.valor}
                    onClick={() => setFiltro(f.valor)}
                    className="min-h-11 rounded-[3px] border border-[var(--regla)] px-3.5 py-1 text-[0.95rem] text-tiza-2 md:min-h-9 transition-colors hover:border-oro aria-pressed:border-oro aria-pressed:bg-oro aria-pressed:text-hoja"
                  >
                    {f.texto}
                  </button>
                ))}
              </div>
              <label className="flex min-w-[220px] flex-1 items-center gap-2 border-b border-[var(--regla-fuerte)] pb-1 focus-within:border-oro-claro">
                <Search size={16} strokeWidth={1.5} className="text-tiza-3" aria-hidden />
                <span className="sr-only">Buscar por nombre, código o teléfono</span>
                <input
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar nombre, código o teléfono"
                  className="w-full bg-transparent text-[1rem] text-tiza outline-none focus-visible:outline-none"
                />
              </label>
              <button
                type="button"
                onClick={() => setAnotando((a) => !a)}
                aria-expanded={anotando}
                className="flex min-h-11 items-center gap-2 rounded-[3px] bg-oro px-4 py-2 text-[1rem] font-medium text-hoja hover:bg-oro-claro"
              >
                {anotando ? <X size={16} strokeWidth={1.75} /> : <Plus size={16} strokeWidth={1.75} />}
                {anotando ? "Cerrar" : "Anotar por teléfono"}
              </button>
            </div>

            {anotando && (
              <AnotarTelefono
                fecha={fecha}
                turnos={horario.turnos}
                libres={(h) => libresEn(libro, fecha, h)}
                onListo={() => setAnotando(false)}
              />
            )}

            {/* Turnos */}
            <div className="mt-6">
              {horario.turnos.map((hora) => {
                const filas = visibles.filter((r) => r.hora === hora);
                const ocupados = CAPACIDAD_POR_TURNO - libresEn(libro, fecha, hora);
                return (
                  <section key={hora} aria-label={`Turno ${hora}`} className="mt-8">
                    <div className="flex items-baseline justify-between border-b-[3px] border-double border-[var(--regla-fuerte)] pb-2">
                      <h2 className="cifras font-display text-[1.6rem] font-normal text-oro-claro">{hora}</h2>
                      <p className="cifras text-[0.98rem] text-tiza-2">
                        {ocupados} de {CAPACIDAD_POR_TURNO} lugares
                        {ocupados >= CAPACIDAD_POR_TURNO && <span className="ml-2 text-brasa-claro italic">completo</span>}
                      </p>
                    </div>
                    {filas.length === 0 ? (
                      <p className="border-b border-[var(--regla)] py-3 text-[0.98rem] text-tiza-3 italic">
                        {q || filtro !== "todas" ? "Nada coincide en este turno." : "Sin reservas en este turno."}
                      </p>
                    ) : (
                      <ul>
                        {filas.map((r) => (
                          <FilaReserva key={r.id} r={r} />
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-20 border-t border-[var(--regla)] pt-6 text-[0.95rem] leading-relaxed text-tiza-3">
          <p>
            Panel de demostración. Las reservas se guardan solo en este navegador; las que tienen inicial y apellido son de muestra.
          </p>
          <ReiniciarDemo />
        </div>
      </main>
    </div>
  );
}

function FilaReserva({ r }: { r: Reserva }) {
  const apagada = r.estado === "cancelada" || r.estado === "no-vino";
  return (
    <li
      className={`grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 border-b border-[var(--regla)] py-3.5 md:grid-cols-[6.5rem_minmax(0,1.3fr)_3.5rem_9rem_minmax(0,1fr)_auto] md:items-center ${
        apagada ? "opacity-55" : ""
      }`}
    >
      <span className="cifras order-3 text-[0.95rem] text-tiza-3 md:order-none">{r.codigo}</span>
      <span className="order-1 min-w-0 md:order-none">
        <span className={`block truncate text-[1.1rem] ${apagada ? "text-tiza-2 line-through decoration-tiza-3" : "text-tiza"}`}>
          {r.estado === "sentada" && <Check size={16} strokeWidth={2} aria-hidden className="mr-1.5 inline -translate-y-px text-oro-claro" />}
          {r.nombre}
        </span>
        <span className="text-[0.85rem] text-tiza-3 italic">{ORIGEN[r.origen]}</span>
      </span>
      <span className="cifras order-2 text-right text-[1.35rem] text-oro-claro md:order-none md:text-left">
        {r.personas}
        <span className="sr-only"> personas</span>
      </span>
      <a href={`tel:${r.telefono.replace(/\s/g, "")}`} className="cifras order-4 text-[0.98rem] text-tiza-2 no-underline hover:text-tiza md:order-none">
        {r.telefono}
      </a>
      <span className="order-5 col-span-2 min-w-0 text-[0.98rem] text-tiza-2 italic md:order-none md:col-span-1">
        {[r.ocasion, r.nota].filter(Boolean).join(" · ") || <span className="hidden text-tiza-3 md:inline">—</span>}
      </span>
      <Acciones r={r} />
    </li>
  );
}

function Acciones({ r }: { r: Reserva }) {
  const base = "min-h-11 rounded-[3px] border px-3.5 py-1 text-[0.95rem] transition-colors md:min-h-9";
  return (
    <span className="order-6 col-span-2 flex flex-wrap items-center gap-1.5 md:order-none md:col-span-1 md:justify-end">
      <span className="mr-1 text-[0.9rem] text-tiza-2 italic">{ETIQUETA_ESTADO[r.estado]}</span>
      {r.estado === "confirmada" ? (
        <>
          <button type="button" onClick={() => cambiarEstado(r.id, "sentada")} className={`${base} border-oro text-oro-claro hover:bg-oro hover:text-hoja`}>
            Sentar
          </button>
          <button type="button" onClick={() => cambiarEstado(r.id, "no-vino")} className={`${base} border-[var(--regla-fuerte)] text-tiza-2 hover:border-oro hover:text-tiza`}>
            No vino
          </button>
          <button type="button" onClick={() => cambiarEstado(r.id, "cancelada")} className={`${base} border-[var(--regla)] text-tiza-3 hover:border-brasa hover:text-brasa-claro`}>
            Cancelar
          </button>
        </>
      ) : (
        <button type="button" onClick={() => cambiarEstado(r.id, "confirmada")} className={`${base} border-[var(--regla-fuerte)] text-tiza-2 hover:border-oro hover:text-tiza`}>
          Deshacer
        </button>
      )}
    </span>
  );
}

function AnotarTelefono({
  fecha,
  turnos,
  libres,
  onListo,
}: {
  fecha: string;
  turnos: string[];
  libres: (hora: string) => number;
  onListo: () => void;
}) {
  const [hora, setHora] = useState(turnos[0]);
  const [personas, setPersonas] = useState(2);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [nota, setNota] = useState("");
  const [error, setError] = useState("");

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (nombre.trim().length < 2) return setError("Falta el nombre.");
    if (telefono.replace(/\D/g, "").length < 8) return setError("Falta un teléfono de al menos 8 números.");
    try {
      crearReserva({ fecha, hora, personas, nombre, telefono, nota, origen: "telefono" });
      onListo();
    } catch (err) {
      setError(err instanceof SinLugar ? `En ese turno quedan ${err.libres} lugares.` : "No se pudo anotar.");
    }
  }

  const campo = "w-full border-0 border-b border-[var(--regla-fuerte)] bg-transparent pb-1.5 text-[1.05rem] text-tiza outline-none focus:border-oro-claro focus-visible:outline-none";
  const etiqueta = "versalitas block text-[0.82rem] text-oro";

  return (
    <form onSubmit={enviar} className="mt-6 grid gap-x-6 gap-y-5 rounded-[4px] bg-hoja-2 p-5 sm:grid-cols-2 lg:grid-cols-[8rem_6rem_1fr_1fr_1fr_auto] lg:items-end">
      <label>
        <span className={etiqueta}>Turno</span>
        <select value={hora} onChange={(e) => setHora(e.target.value)} className={`${campo} cifras`}>
          {turnos.map((t) => (
            <option key={t} value={t} className="bg-hoja">
              {t} ({libres(t)} libres)
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className={etiqueta}>Personas</span>
        <input type="number" min={1} max={CAPACIDAD_POR_TURNO} value={personas} onChange={(e) => setPersonas(Math.max(1, Number(e.target.value) || 1))} className={`${campo} cifras`} />
      </label>
      <label>
        <span className={etiqueta}>Nombre</span>
        <input autoFocus value={nombre} onChange={(e) => setNombre(e.target.value)} className={campo} />
      </label>
      <label>
        <span className={etiqueta}>Teléfono</span>
        <input type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} className={`${campo} cifras`} />
      </label>
      <label>
        <span className={etiqueta}>Nota</span>
        <input value={nota} onChange={(e) => setNota(e.target.value)} className={campo} />
      </label>
      <button type="submit" className="min-h-11 rounded-[3px] bg-oro px-5 py-2 text-[1rem] font-medium text-hoja hover:bg-oro-claro">
        Anotar
      </button>
      {error && (
        <p role="alert" className="text-[0.98rem] text-brasa-claro sm:col-span-2 lg:col-span-6">
          {error}
        </p>
      )}
    </form>
  );
}

function ReiniciarDemo() {
  const [seguro, setSeguro] = useState(false);
  return seguro ? (
    <p className="mt-3 flex flex-wrap items-center gap-3">
      Se borran todas las reservas guardadas en este navegador.
      <button type="button" onClick={() => { restablecerDemo(); setSeguro(false); }} className="text-brasa-claro underline">
        Borrar y empezar de nuevo
      </button>
      <button type="button" onClick={() => setSeguro(false)} className="underline">
        No
      </button>
    </p>
  ) : (
    <button type="button" onClick={() => setSeguro(true)} className="mt-3 underline decoration-[var(--regla)] hover:text-tiza-2">
      Reiniciar la demo
    </button>
  );
}

function BotonDia({ etiqueta, onClick, children }: { etiqueta: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={etiqueta}
      title={etiqueta}
      onClick={onClick}
      className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--regla-fuerte)] text-oro-claro transition-colors hover:border-oro hover:bg-oro hover:text-hoja"
    >
      {children}
    </button>
  );
}
