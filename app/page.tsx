import Image from "next/image";
import Link from "next/link";
import { DiasSemana } from "@/components/dias-semana";
import { Libro } from "@/components/libro";
import { SiteNav } from "@/components/site-nav";
import { BARRA, CARTA, type Plato, precio } from "@/lib/carta";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Libro />
        <LaCasa />
        <Carta />
        <Barra />
        <Horarios />
        <ComoLlegar />
      </main>
      <Pie />
    </>
  );
}

/* ---------------- Foto pegada con esquineros ---------------- */

function FotoPegada({
  src,
  alt,
  ancho,
  alto,
  sizes,
  giro = 0,
  leyenda,
  className = "",
  leyendaDerecha = false,
}: {
  src: string;
  alt: string;
  ancho: number;
  alto: number;
  sizes: string;
  giro?: number;
  leyenda?: string;
  className?: string;
  leyendaDerecha?: boolean;
}) {
  return (
    <figure className={className} style={{ rotate: `${giro}deg` }}>
      <div className="pegada">
        <span className="esquinero sup-izq" />
        <span className="esquinero sup-der" />
        <span className="esquinero inf-izq" />
        <span className="esquinero inf-der" />
        <Image src={src} alt={alt} width={ancho} height={alto} sizes={sizes} className="block h-auto w-full" />
      </div>
      {leyenda && <figcaption className={`mt-3 px-1 font-mano text-[1.15rem] text-tiza-2 ${leyendaDerecha ? "text-right" : ""}`}>{leyenda}</figcaption>}
    </figure>
  );
}

/* ---------------- La casa ---------------- */

function LaCasa() {
  return (
    <section id="la-casa" className="hoja px-5 pt-24 pb-28 md:px-10 md:pt-36 md:pb-40">
      <div className="mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-6">
          <h2 className="max-w-[14ch] font-display text-[2.6rem] leading-[1.02] font-normal tracking-[-0.015em] text-tiza text-balance md:text-[3.8rem]">
            El fuego se prende a las cinco de la tarde.
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-5 text-[1.18rem] leading-[1.65] text-tiza-2">
            <p>
              Primero el quebracho. A las ocho la brasa ya está pareja y empieza el servicio: la carne a la cruz, el pan en el
              horno de barro, las verduras enterradas en el rescoldo.
            </p>
            <p>
              Somos una casa chica en Pichincha: cuarenta cubiertos, una barra larga y una cocina abierta, con el fuego a la vista
              desde todas las mesas.
            </p>
            <p>La carta cambia con lo que llega del campo y del río. El fuego es lo único que no cambia.</p>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <FotoPegada
            src="/img/parrilla-asado.webp"
            alt="Una parrilla larga cargada de cortes de carne sobre brasas, con humo y una pared de ladrillo detrás"
            ancho={1800}
            alto={1200}
            sizes="(min-width: 1024px) 560px, 90vw"
            giro={1.5}
            leyenda="la parrilla grande, a las siete"
            leyendaDerecha
            className="w-[88%] lg:ml-auto lg:w-[80%]"
          />
          <FotoPegada
            src="/img/mesa-velas.webp"
            alt="Copas de vino y velas encendidas sobre una mesa, en un salón oscuro"
            ancho={1800}
            alto={1200}
            sizes="(min-width: 1024px) 380px, 70vw"
            giro={-2.5}
            leyenda="el salón, a las diez"
            className="relative mt-6 w-[64%] lg:mt-[-12%] lg:w-[54%]"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Carta ---------------- */

function Renglon({ plato }: { plato: Plato }) {
  return (
    <li className="border-b border-[var(--regla)] py-4">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[1.3rem] leading-snug text-tiza md:text-[1.4rem]">
          {plato.nombre}
          {plato.nota && <span className="ml-2 font-texto text-[0.9rem] text-oro italic">{plato.nota}</span>}
        </span>
        <span aria-hidden className="min-w-6 flex-1 translate-y-[-0.3em] border-b border-dotted border-[var(--regla-fuerte)]" />
        <span className="cifras shrink-0 text-[1.1rem] text-oro-claro">{precio(plato.precio)}</span>
      </div>
      <p className="mt-1 max-w-[56ch] text-[1.02rem] leading-snug text-tiza-2 italic">{plato.detalle}</p>
    </li>
  );
}

function Carta() {
  return (
    <section id="carta" className="hoja border-t border-[var(--regla)] px-5 pt-24 pb-28 md:px-10 md:pt-32 md:pb-36">
      <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h2 className="font-display text-[2.6rem] leading-none font-normal tracking-[-0.015em] text-tiza md:text-[3.8rem]">La carta</h2>
          <p className="mt-4 max-w-[48ch] text-[1.08rem] text-tiza-3 italic">
            Carta de muestra: cambia con la temporada y los precios son de ejemplo.
          </p>
          <div className="mt-12 space-y-14">
            {CARTA.map((s) => (
              <div key={s.titulo}>
                <h3 className="border-b-[3px] border-double border-[var(--regla-fuerte)] pb-2 font-display text-[1.6rem] font-normal text-oro-claro italic">
                  {s.titulo}
                </h3>
                <ul>
                  {s.platos.map((p) => (
                    <Renglon key={p.nombre} plato={p} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex flex-col items-center gap-16 lg:sticky lg:top-28 lg:pt-28">
            <FotoPegada
              src="/img/plato-postre.webp"
              alt="Plato negro visto desde arriba con frutillas cortadas y hilos de chocolate"
              ancho={1800}
              alto={1168}
              sizes="(min-width: 1024px) 420px, 82vw"
              giro={-1.5}
              leyenda="frutillas, chocolate y la última brasa"
              className="w-[86%] max-w-[440px]"
            />
            <FotoPegada
              src="/img/plato-hierro.webp"
              alt="Tira de carne cortada y papas asadas servidas sobre una plancha de hierro"
              ancho={1800}
              alto={2250}
              sizes="(min-width: 1024px) 300px, 60vw"
              giro={2}
              leyenda="entraña y papas rotas, en su hierro"
              className="w-[62%] max-w-[300px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Barra ---------------- */

function Barra() {
  return (
    <section id="barra" className="hoja border-t border-[var(--regla)] px-5 pt-24 pb-28 md:px-10 md:pt-32 md:pb-36">
      <div className="mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          <FotoPegada
            src="/img/barra-coctel.webp"
            alt="Un cóctel ámbar con cáscara de naranja sobre la barra, con botellas iluminadas detrás"
            ancho={1800}
            alto={1200}
            sizes="(min-width: 1024px) 560px, 90vw"
            giro={-1.5}
            leyenda="un Rescoldo, recién servido"
            className="w-[92%]"
          />
          <FotoPegada
            src="/img/barra-servicio.webp"
            alt="Un bartender sirve un destilado ámbar sobre hielo en un vaso corto"
            ancho={1800}
            alto={2700}
            sizes="(min-width: 1024px) 240px, 44vw"
            giro={2.5}
            leyenda="sobre hielo tallado"
            leyendaDerecha
            className="relative mt-6 ml-auto w-[44%] lg:mt-[-18%] lg:mr-[-2%] lg:w-[40%]"
          />
        </div>
        <div className="lg:col-span-6 lg:pl-8">
          <h2 className="font-display text-[2.6rem] leading-none font-normal tracking-[-0.015em] text-tiza md:text-[3.8rem]">La barra</h2>
          <p className="mt-6 max-w-[44ch] text-[1.18rem] leading-[1.65] text-tiza-2">
            Abre a las 19, una hora antes que la cocina. Cócteles con lo mismo que usamos en el fuego: humo, cáscaras quemadas,
            frutas asadas. Y sesenta vinos argentinos, por copa o por botella.
          </p>
          <h3 className="mt-12 border-b-[3px] border-double border-[var(--regla-fuerte)] pb-2 font-display text-[1.6rem] font-normal text-oro-claro italic">
            Esta temporada
          </h3>
          <ul>
            {BARRA.map((p) => (
              <Renglon key={p.nombre} plato={p} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Horarios y reglas ---------------- */

const REGLAS = [
  { titulo: "Dos horas de mesa", texto: "Así el turno siguiente también come tranquilo." },
  { titulo: "Hasta ocho por la web", texto: "Para grupos más grandes, escribinos y armamos la mesa." },
  { titulo: "Quince minutos", texto: "Es lo que guardamos la mesa. Si se demoran, avisen." },
  { titulo: "Alergias en la nota", texto: "La cocina adapta casi todo si lo sabe antes." },
];

function Horarios() {
  return (
    <section id="horarios" className="tela px-2.5 py-2.5 sm:px-4 md:px-7 md:py-7">
      <div className="hoja mx-auto max-w-[1400px] rounded-[4px] px-5 pt-20 pb-20 md:px-12 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-[1180px]">
          <h2 className="font-display text-[2.6rem] leading-none font-normal tracking-[-0.015em] text-tiza md:text-[3.8rem]">
            Horarios y reglas de la casa
          </h2>
          <div className="mt-12">
            <DiasSemana />
          </div>
          <dl className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {REGLAS.map((r) => (
              <div key={r.titulo}>
                <dt className="font-display text-[1.3rem] text-oro-claro">{r.titulo}</dt>
                <dd className="mt-2 text-[1.05rem] leading-snug text-tiza-2">{r.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Cómo llegar y cierre ---------------- */

const LLEGAR = [
  { dato: "Dirección", texto: "Calle de ejemplo 1234, barrio Pichincha, Rosario" },
  { dato: "Entre", texto: "dos calles de ejemplo, a tres cuadras del río" },
  { dato: "En colectivo", texto: "líneas que paran a una cuadra (de ejemplo)" },
  { dato: "En auto", texto: "cochera con convenio a media cuadra, dos horas sin cargo" },
  { dato: "Escribinos", texto: "reservas@ascua.example", enlace: "mailto:reservas@ascua.example" },
  { dato: "Grupos y eventos", texto: "desde 9 personas, con menú cerrado" },
];

function ComoLlegar() {
  return (
    <section id="llegar" className="tela px-2.5 pt-0 pb-2.5 sm:px-4 md:px-7 md:pb-7">
      <div className="relative mx-auto grid max-w-[1400px] md:grid-cols-2">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-16 -translate-x-1/2 md:block"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgb(0 0 0 / 0.55) 46%, rgb(0 0 0 / 0.85) 50%, rgb(0 0 0 / 0.5) 54%, transparent 100%)",
          }}
        />
        <div className="hoja canto-izq rounded-t-[3px] px-5 pt-16 pb-12 md:rounded-l-[4px] md:rounded-tr-none md:px-12 md:pt-24 md:pb-20">
          <h2 className="font-display text-[2.6rem] leading-none font-normal tracking-[-0.015em] text-tiza md:text-[3.8rem]">Cómo llegar</h2>
          <dl className="mt-10 border-t-[3px] border-double border-[var(--regla-fuerte)]">
            {LLEGAR.map((l) => (
              <div key={l.dato} className="grid grid-cols-[6.75rem_minmax(0,1fr)] gap-3 border-b sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4 border-[var(--regla)] py-3.5 md:grid-cols-[10rem_minmax(0,1fr)]">
                <dt className="versalitas pt-0.5 text-[0.9rem] text-oro">{l.dato}</dt>
                <dd className="text-[1.08rem] leading-snug text-tiza">
                  {l.enlace ? (
                    <a href={l.enlace} className="text-tiza underline decoration-[var(--regla-fuerte)] hover:text-oro-claro">
                      {l.texto.split("@")[0]}@<wbr />{l.texto.split("@")[1]}
                    </a>
                  ) : (
                    l.texto
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[0.95rem] text-tiza-3 italic">Datos de ejemplo: Ascua es un restaurante ficticio.</p>
        </div>
        <div className="hoja canto-der flex flex-col justify-between gap-12 rounded-b-[3px] border-t border-[var(--regla)] px-5 pt-12 pb-14 md:rounded-r-[4px] md:rounded-bl-none md:border-t-0 md:px-12 md:pt-24 md:pb-20">
          <FotoPegada
            src="/img/horno-barro.webp"
            alt="Llamas dentro de un horno de barro, en la oscuridad"
            ancho={1800}
            alto={1360}
            sizes="(min-width: 768px) 420px, 80vw"
            giro={1.5}
            leyenda="el horno, a las ocho menos cuarto"
            className="w-[82%] max-w-[460px] self-end"
          />
          <div>
            <p className="max-w-[14ch] font-display text-[2.6rem] leading-[1] tracking-[-0.015em] text-tiza text-balance md:text-[3.6rem]">
              La brasa está lista a las ocho.
            </p>
            <a
              href="#reservar"
              className="mt-8 inline-flex items-center gap-3 border-b border-oro pb-1 font-mano text-[1.5rem] text-oro-claro no-underline transition-colors duration-300 hover:text-tiza"
            >
              anotate en el libro de esta noche
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pie() {
  return (
    <footer className="tela px-5 pt-14 pb-10 md:px-10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[2.2rem] leading-none text-tiza">Ascua</p>
          <p className="mt-3 max-w-[52ch] text-[0.98rem] leading-relaxed text-tiza-2">
            Sitio de muestra. Ascua es un restaurante ficticio: la carta, los precios y las reservas son de demostración. Fotos de
            Unsplash.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[1rem]">
          <li>
            <Link href="/panel" className="text-oro-claro underline decoration-[var(--regla-fuerte)] hover:text-tiza">
              Panel del restaurante
            </Link>
          </li>
          <li>
            <a href="/img/CREDITS.md" className="text-tiza-2 underline decoration-[var(--regla)] hover:text-tiza">
              Créditos de fotos
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
