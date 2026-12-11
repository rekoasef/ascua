"use client";

import { useId, useState } from "react";
import { type Ocasion, type Reserva, SinLugar, crearReserva, fechaLarga } from "@/lib/reservas";

const OCASIONES: { valor: Ocasion; texto: string }[] = [
  { valor: "", texto: "Ninguna en especial" },
  { valor: "cumpleaños", texto: "Cumpleaños" },
  { valor: "aniversario", texto: "Aniversario" },
  { valor: "trabajo", texto: "Cena de trabajo" },
];

type Errores = Partial<Record<"nombre" | "telefono" | "email" | "general", string>>;

export function FormReserva({
  fecha,
  hora,
  personas,
  onCancelar,
  onListo,
}: {
  fecha: string;
  hora: string;
  personas: number;
  onCancelar: () => void;
  onListo: (r: Reserva) => void;
}) {
  const id = useId();
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [ocasion, setOcasion] = useState<Ocasion>("");
  const [nota, setNota] = useState("");
  const [errores, setErrores] = useState<Errores>({});
  const [enviando, setEnviando] = useState(false);

  function validar(): Errores {
    const e: Errores = {};
    if (nombre.trim().length < 2) e.nombre = "Escribí tu nombre para anotarte.";
    const digitos = telefono.replace(/\D/g, "");
    if (digitos.length < 8) e.telefono = "Necesitamos un teléfono para avisarte si algo cambia (al menos 8 números).";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Ese email no parece completo. Podés dejarlo vacío.";
    return e;
  }

  function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) {
      const primero = (["nombre", "telefono", "email"] as const).find((k) => e[k]);
      if (primero) document.getElementById(`${id}-${primero}`)?.focus();
      return;
    }
    setEnviando(true);
    // Un respiro breve: que se sienta que se escribe en el libro.
    window.setTimeout(() => {
      try {
        const r = crearReserva({ fecha, hora, personas, nombre, telefono, email, ocasion, nota });
        onListo(r);
      } catch (err) {
        setEnviando(false);
        if (err instanceof SinLugar) {
          setErrores({
            general:
              err.libres === 0
                ? "Se acaba de llenar este turno. Probá con otro horario."
                : `Ahora quedan ${err.libres} lugares en este turno. Bajá la cantidad o elegí otro horario.`,
          });
        } else {
          setErrores({ general: "No pudimos anotar la reserva. Probá de nuevo." });
        }
      }
    }, 450);
  }

  return (
    <form onSubmit={enviar} noValidate className="pt-2 pb-7 md:pl-[6.25rem]">
      <p className="text-[1.05rem] text-tiza-2 italic first-letter:uppercase">
        {fechaLarga(fecha)}, <span className="cifras not-italic">{hora}</span>, mesa para {personas}.
      </p>

      <div className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <Campo id={`${id}-nombre`} etiqueta="Nombre y apellido" error={errores.nombre}>
          <input
            id={`${id}-nombre`}
            autoFocus
            autoComplete="name"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            aria-invalid={!!errores.nombre}
            aria-describedby={errores.nombre ? `${id}-nombre-error` : undefined}
            className={claseInput}
            placeholder="Como figura en el libro"
          />
        </Campo>
        <Campo id={`${id}-telefono`} etiqueta="Teléfono" error={errores.telefono}>
          <input
            id={`${id}-telefono`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            aria-invalid={!!errores.telefono}
            aria-describedby={errores.telefono ? `${id}-telefono-error` : undefined}
            className={`${claseInput} cifras`}
            placeholder="341 555 1234"
          />
        </Campo>
        <Campo id={`${id}-email`} etiqueta="Email (opcional)" error={errores.email}>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errores.email}
            aria-describedby={errores.email ? `${id}-email-error` : undefined}
            className={claseInput}
          />
        </Campo>
        <Campo id={`${id}-nota`} etiqueta="Algo que debamos saber">
          <input
            id={`${id}-nota`}
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            className={claseInput}
            placeholder="Alergias, silla para bebé…"
          />
        </Campo>
      </div>

      <fieldset className="mt-6">
        <legend className="versalitas text-[0.85rem] text-oro">Ocasión</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {OCASIONES.map((o) => (
            <label
              key={o.valor || "ninguna"}
              className="cursor-pointer rounded-[3px] border border-[var(--regla)] px-3.5 py-1.5 text-[0.95rem] text-tiza-2 transition-colors duration-300 hover:border-oro has-checked:border-oro has-checked:bg-oro has-checked:text-hoja has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-oro-claro"
            >
              <input
                type="radio"
                name={`${id}-ocasion`}
                value={o.valor}
                checked={ocasion === o.valor}
                onChange={() => setOcasion(o.valor)}
                className="sr-only"
              />
              {o.texto}
            </label>
          ))}
        </div>
      </fieldset>

      {errores.general && (
        <p role="alert" className="mt-5 text-[1rem] text-brasa-claro">
          {errores.general}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={enviando}
          className="rounded-[3px] bg-oro px-6 py-3 text-[1.05rem] font-medium text-hoja transition-[background-color,transform] duration-300 ease-[var(--ease-tinta)] hover:bg-oro-claro active:scale-[0.98] disabled:cursor-progress disabled:bg-oro-oscuro"
        >
          {enviando ? "Anotando…" : "Anotar en el libro"}
        </button>
        <button
          type="button"
          onClick={onCancelar}
          className="text-[1rem] text-tiza-2 underline decoration-[var(--regla-fuerte)] hover:text-tiza"
        >
          Elegir otro turno
        </button>
      </div>
    </form>
  );
}

const claseInput =
  "w-full border-0 border-b border-[var(--regla-fuerte)] bg-transparent px-0 pt-1 pb-2 text-[1.1rem] text-tiza outline-none transition-colors duration-300 focus:border-oro-claro focus:shadow-[0_1px_0_var(--color-oro-claro)] aria-invalid:border-brasa-claro focus-visible:outline-none";

function Campo({
  id,
  etiqueta,
  error,
  children,
}: {
  id: string;
  etiqueta: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="versalitas block text-[0.85rem] text-oro">
        {etiqueta}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.95rem] leading-snug text-brasa-claro">
          {error}
        </p>
      )}
    </div>
  );
}
