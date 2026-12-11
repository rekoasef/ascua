"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { instantanea, instantaneaServidor, suscribir } from "./reservas";

/** El libro de reservas, sincronizado entre componentes y pestañas. */
export function useLibro() {
  return useSyncExternalStore(suscribir, instantanea, instantaneaServidor);
}

/** true recién después de montar: el libro vive en el navegador. */
const sinSuscripcion = () => () => {};
export function useMontado() {
  return useSyncExternalStore(sinSuscripcion, () => true, () => false);
}

/** La hora actual, refrescada cada minuto (para vencer turnos de hoy). */
export function useAhora() {
  const [ahora, setAhora] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setAhora(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return ahora;
}
