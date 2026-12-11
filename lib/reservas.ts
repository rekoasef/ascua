// Libro de reservas de Ascua (demo).
// Todo vive en localStorage: no hay servidor, no se envían mensajes.

export type Estado = "confirmada" | "sentada" | "no-vino" | "cancelada";
export type Origen = "web" | "telefono" | "muestra";
export type Ocasion = "" | "cumpleaños" | "aniversario" | "trabajo";

export type Reserva = {
  id: string;
  codigo: string;
  fecha: string; // YYYY-MM-DD
  hora: string; // HH:MM
  personas: number;
  nombre: string;
  telefono: string;
  email?: string;
  ocasion?: Ocasion;
  nota?: string;
  estado: Estado;
  origen: Origen;
  creada: string; // ISO
};

type Libro = { version: 1; sembradas: string[]; reservas: Reserva[] };

export const CAPACIDAD_POR_TURNO = 16;
export const MAX_PERSONAS_ONLINE = 8;
export const DIAS_RESERVABLES = 45;

const CLAVE = "ascua.libro.v1";

/* ---------- Fechas y turnos ---------- */

export const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
export const DIAS_CORTOS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
export const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

export type Horario = { abre: string; cierra: string; turnos: string[] } | null;

const NOCHE_SEMANA = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30"];
const NOCHE_FINDE = [...NOCHE_SEMANA, "23:00", "23:30"];
const MEDIODIA = ["12:30", "13:00", "13:30", "14:00", "14:30"];

/** Horario por día de la semana (0 = domingo). */
export function horarioDe(dia: number): Horario {
  switch (dia) {
    case 1:
      return null;
    case 2:
    case 3:
    case 4:
      return { abre: "20:00", cierra: "00:30", turnos: NOCHE_SEMANA };
    case 5:
    case 6:
      return { abre: "20:00", cierra: "01:30", turnos: NOCHE_FINDE };
    default:
      return { abre: "12:30", cierra: "16:00", turnos: MEDIODIA };
  }
}

export function aISO(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${dd}`;
}

export function deISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function sumarDias(iso: string, n: number): string {
  const d = deISO(iso);
  d.setDate(d.getDate() + n);
  return aISO(d);
}

export function hoyISO(): string {
  return aISO(new Date());
}

export function fechaLarga(iso: string): string {
  const d = deISO(iso);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
}

/** "Esta noche", "Mañana", o el día de la semana. */
export function nombreDelDia(iso: string, hoy: string): string {
  const d = deISO(iso);
  const almuerzo = d.getDay() === 0;
  if (iso === hoy) return almuerzo ? "Hoy al mediodía" : "Esta noche";
  if (iso === sumarDias(hoy, 1)) return almuerzo ? "Mañana al mediodía" : "Mañana";
  const dia = DIAS[d.getDay()];
  return dia.charAt(0).toUpperCase() + dia.slice(1);
}

function minutos(hora: string): number {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

/** Un turno de hoy ya no se puede reservar si empieza en menos de 30 minutos. */
export function turnoVencido(fecha: string, hora: string, ahora = new Date()): boolean {
  const hoy = aISO(ahora);
  if (fecha < hoy) return true;
  if (fecha > hoy) return false;
  return minutos(hora) - (ahora.getHours() * 60 + ahora.getMinutes()) < 30;
}

export function esReservable(fecha: string, ahora = new Date()): boolean {
  const h = horarioDe(deISO(fecha).getDay());
  if (!h) return false;
  const hoy = aISO(ahora);
  if (fecha < hoy || fecha > sumarDias(hoy, DIAS_RESERVABLES)) return false;
  return h.turnos.some((t) => !turnoVencido(fecha, t, ahora));
}

/** Primer día con turnos libres desde hoy. */
export function primerDiaAbierto(ahora = new Date()): string {
  let f = aISO(ahora);
  for (let i = 0; i < 8; i++) {
    if (esReservable(f, ahora)) return f;
    f = sumarDias(f, 1);
  }
  return f;
}

export function diaAbiertoVecino(fecha: string, paso: 1 | -1, ahora = new Date()): string | null {
  let f = fecha;
  for (let i = 0; i < 8; i++) {
    f = sumarDias(f, paso);
    if (esReservable(f, ahora)) return f;
    if (f < aISO(ahora)) return null;
  }
  return null;
}

/* ---------- Datos de muestra ---------- */

const NOMBRES = [
  "Ferraro", "Ibáñez", "Montes", "Quiroga", "Bianchi", "Sosa", "Lucero", "Paredes",
  "Acosta", "Villalba", "Rossi", "Benítez", "Cabral", "Ojeda", "Medina", "Galli",
  "Herrera", "Ponce", "Zárate", "Rinaldi", "Molina", "Ledesma", "Arce", "Vidal",
];
const INICIALES = "ACDEFGJLMNPRSV";

function azar(semilla: string) {
  let h = 2166136261;
  for (let i = 0; i < semilla.length; i++) {
    h ^= semilla.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function codigo(r: () => number): string {
  let c = "";
  for (let i = 0; i < 4; i++) c += ALFABETO[Math.floor(r() * ALFABETO.length)];
  return `ASC-${c}`;
}

function sembrar(fecha: string): Reserva[] {
  const d = deISO(fecha);
  const h = horarioDe(d.getDay());
  if (!h) return [];
  const r = azar(`ascua-${fecha}`);
  const finde = d.getDay() === 5 || d.getDay() === 6;
  const out: Reserva[] = [];
  h.turnos.forEach((hora, i) => {
    // Los turnos centrales se llenan más.
    const centro = 1 - Math.abs(i - (h.turnos.length - 1) / 2) / h.turnos.length;
    const objetivo = Math.round(CAPACIDAD_POR_TURNO * Math.min(1, (finde ? 0.62 : 0.4) * centro + r() * 0.45));
    let ocupados = 0;
    while (ocupados < objetivo) {
      const personas = Math.min(objetivo - ocupados, [2, 2, 2, 3, 4, 4, 5, 6][Math.floor(r() * 8)]);
      if (personas < 1) break;
      const ap = NOMBRES[Math.floor(r() * NOMBRES.length)];
      const ini = INICIALES[Math.floor(r() * INICIALES.length)];
      out.push({
        id: `m-${fecha}-${hora}-${out.length}`,
        codigo: codigo(r),
        fecha,
        hora,
        personas,
        nombre: `${ini}. ${ap}`,
        telefono: `341 ${Math.floor(100 + r() * 899)} ${Math.floor(1000 + r() * 8999)}`,
        ocasion: r() < 0.12 ? "cumpleaños" : r() < 0.06 ? "aniversario" : "",
        estado: "confirmada",
        origen: "muestra",
        creada: new Date(d.getTime() - 86400000 * (1 + Math.floor(r() * 6))).toISOString(),
      });
      ocupados += personas;
    }
  });
  return out;
}

/* ---------- Almacenamiento ---------- */

let cache: Libro | null = null;
const oyentes = new Set<() => void>();

function vacio(): Libro {
  return { version: 1, sembradas: [], reservas: [] };
}

function leer(): Libro {
  if (cache) return cache;
  if (typeof window === "undefined") return vacio();
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    const datos = crudo ? (JSON.parse(crudo) as Libro) : null;
    cache = datos && datos.version === 1 ? datos : vacio();
  } catch {
    cache = vacio();
  }
  return cache;
}

function guardar(libro: Libro) {
  cache = libro;
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(libro));
  } catch {
    // Sin espacio o modo privado: la demo sigue funcionando en memoria.
  }
  oyentes.forEach((fn) => fn());
}

export function suscribir(fn: () => void): () => void {
  oyentes.add(fn);
  const alCambiarOtraPestana = (e: StorageEvent) => {
    if (e.key === CLAVE) {
      cache = null;
      fn();
    }
  };
  window.addEventListener("storage", alCambiarOtraPestana);
  return () => {
    oyentes.delete(fn);
    window.removeEventListener("storage", alCambiarOtraPestana);
  };
}

export function instantanea(): Libro {
  return leer();
}

const LIBRO_SERVIDOR = vacio();
export function instantaneaServidor(): Libro {
  return LIBRO_SERVIDOR;
}

/** Asegura que la fecha tenga sus reservas de muestra cargadas. */
export function prepararFecha(fecha: string) {
  const libro = leer();
  if (libro.sembradas.includes(fecha)) return;
  guardar({
    ...libro,
    sembradas: [...libro.sembradas, fecha],
    reservas: [...libro.reservas, ...sembrar(fecha)],
  });
}

export function reservasDe(libro: Libro, fecha: string): Reserva[] {
  return libro.reservas.filter((r) => r.fecha === fecha);
}

export function ocupadosEn(libro: Libro, fecha: string, hora: string): number {
  return libro.reservas
    .filter((r) => r.fecha === fecha && r.hora === hora && r.estado !== "cancelada" && r.estado !== "no-vino")
    .reduce((s, r) => s + r.personas, 0);
}

export function libresEn(libro: Libro, fecha: string, hora: string): number {
  return Math.max(0, CAPACIDAD_POR_TURNO - ocupadosEn(libro, fecha, hora));
}

export type NuevaReserva = Pick<Reserva, "fecha" | "hora" | "personas" | "nombre" | "telefono"> &
  Partial<Pick<Reserva, "email" | "ocasion" | "nota">> & { origen?: Origen };

export class SinLugar extends Error {
  constructor(public libres: number) {
    super("sin-lugar");
  }
}

export function crearReserva(datos: NuevaReserva): Reserva {
  prepararFecha(datos.fecha);
  const libro = leer();
  const libres = libresEn(libro, datos.fecha, datos.hora);
  if (datos.personas > libres) throw new SinLugar(libres);
  const usados = new Set(libro.reservas.map((r) => r.codigo));
  let cod = "";
  do cod = codigo(Math.random); while (usados.has(cod));
  const reserva: Reserva = {
    id: `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    codigo: cod,
    fecha: datos.fecha,
    hora: datos.hora,
    personas: datos.personas,
    nombre: datos.nombre.trim(),
    telefono: datos.telefono.trim(),
    email: datos.email?.trim() || undefined,
    ocasion: datos.ocasion || "",
    nota: datos.nota?.trim() || undefined,
    estado: "confirmada",
    origen: datos.origen ?? "web",
    creada: new Date().toISOString(),
  };
  guardar({ ...libro, reservas: [...libro.reservas, reserva] });
  return reserva;
}

export function cambiarEstado(id: string, estado: Estado) {
  const libro = leer();
  guardar({
    ...libro,
    reservas: libro.reservas.map((r) => (r.id === id ? { ...r, estado } : r)),
  });
}

export function restablecerDemo() {
  guardar(vacio());
}

/* ---------- Calendario (.ics) ---------- */

export function archivoICS(r: Reserva): string {
  const [y, m, d] = r.fecha.split("-");
  const [hh, mm] = r.hora.split(":");
  const inicio = `${y}${m}${d}T${hh}${mm}00`;
  const fin = new Date(Number(y), Number(m) - 1, Number(d), Number(hh) + 2, Number(mm));
  const f2 = `${aISO(fin).replaceAll("-", "")}T${String(fin.getHours()).padStart(2, "0")}${String(fin.getMinutes()).padStart(2, "0")}00`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ascua//Reservas demo//ES",
    "BEGIN:VEVENT",
    `UID:${r.codigo}@ascua.example`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART;TZID=America/Argentina/Buenos_Aires:${inicio}`,
    `DTEND;TZID=America/Argentina/Buenos_Aires:${f2}`,
    `SUMMARY:Cena en Ascua (${r.personas} ${r.personas === 1 ? "persona" : "personas"})`,
    `DESCRIPTION:Reserva ${r.codigo}. La mesa es tuya por 2 horas.`,
    "LOCATION:Ascua · Pichincha\\, Rosario",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
