// Carta de muestra. Platos inventados para la demo; sin precios (decisión del cliente).

export type Plato = { nombre: string; detalle: string; nota?: string };
export type Seccion = { titulo: string; platos: Plato[] };

export const CARTA: Seccion[] = [
  {
    titulo: "Para empezar",
    platos: [
      { nombre: "Pan del horno de barro", detalle: "Masa madre de tres días, manteca ahumada con sal de Las Salinas." },
      { nombre: "Provoleta de cabra", detalle: "Miel de caña, tomillo y limón asado al rescoldo." },
      { nombre: "Morcilla de la casa", detalle: "Manzana asada entre las brasas, mostaza de semillas." },
      { nombre: "Mollejas glaseadas", detalle: "Limón quemado y ajo negro, sobre crema de papa ahumada." },
    ],
  },
  {
    titulo: "Del fuego",
    platos: [
      { nombre: "Ojo de bife madurado", detalle: "Treinta días de maduración, 400 g, sal en escamas y grasa de su propio hueso." },
      { nombre: "Entraña a la brasa", detalle: "Chimichurri de hierbas frescas y papas rotas al horno." },
      { nombre: "Surubí del Paraná", detalle: "A la parrilla con la piel tostada, manteca de limón quemado." },
      { nombre: "Bondiola de doce horas", detalle: "Horno de barro a fuego muerto, puré de boniato y cebolla negra." },
      { nombre: "Calabaza entera al rescoldo", detalle: "Queso de cabra, avellanas tostadas y salvia frita.", nota: "sin carne" },
    ],
  },
  {
    titulo: "Para compartir",
    platos: [
      { nombre: "Tira del costillar a la cruz", detalle: "Ocho horas de fuego lento, ensalada de hojas amargas. Para dos." },
    ],
  },
  {
    titulo: "Postres",
    platos: [
      { nombre: "Flan quemado al hierro", detalle: "Dulce de leche de campo y crema batida sin azúcar." },
      { nombre: "Duraznos asados", detalle: "Sabayón al malbec y crocante de almendras." },
      { nombre: "Chocolate y ceniza", detalle: "Ganache al 70 %, ceniza de vainilla, helado de leche ahumada." },
    ],
  },
];

export const BARRA: Plato[] = [
  { nombre: "Rescoldo", detalle: "Bourbon, almíbar de quebracho ahumado, bitter de naranja." },
  { nombre: "Paraná", detalle: "Gin, pomelo rosado, tónica de cáscara de limón." },
  { nombre: "Ceniza", detalle: "Mezcal, vermut rosso y café de especialidad." },
  { nombre: "Pichincha", detalle: "Fernet de autor, vermut blanco, cereza al marrasquino." },
  { nombre: "Brasa dulce", detalle: "Durazno asado, jengibre y soda. Sin alcohol." },
];
