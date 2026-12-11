// Carta de muestra. Platos y precios inventados para la demo (pesos argentinos).

export type Plato = { nombre: string; detalle: string; precio: number; nota?: string };
export type Seccion = { titulo: string; platos: Plato[] };

export const CARTA: Seccion[] = [
  {
    titulo: "Para empezar",
    platos: [
      { nombre: "Pan del horno de barro", detalle: "Masa madre de tres días, manteca ahumada con sal de Las Salinas.", precio: 6500 },
      { nombre: "Provoleta de cabra", detalle: "Miel de caña, tomillo y limón asado al rescoldo.", precio: 14500 },
      { nombre: "Morcilla de la casa", detalle: "Manzana asada entre las brasas, mostaza de semillas.", precio: 12800 },
      { nombre: "Mollejas glaseadas", detalle: "Limón quemado y ajo negro, sobre crema de papa ahumada.", precio: 19900 },
    ],
  },
  {
    titulo: "Del fuego",
    platos: [
      { nombre: "Ojo de bife madurado", detalle: "Treinta días de maduración, 400 g, sal en escamas y grasa de su propio hueso.", precio: 42000 },
      { nombre: "Entraña a la brasa", detalle: "Chimichurri de hierbas frescas y papas rotas al horno.", precio: 31500 },
      { nombre: "Surubí del Paraná", detalle: "A la parrilla con la piel tostada, manteca de limón quemado.", precio: 33000 },
      { nombre: "Bondiola de doce horas", detalle: "Horno de barro a fuego muerto, puré de boniato y cebolla negra.", precio: 27800 },
      { nombre: "Calabaza entera al rescoldo", detalle: "Queso de cabra, avellanas tostadas y salvia frita.", precio: 19500, nota: "sin carne" },
    ],
  },
  {
    titulo: "Para compartir",
    platos: [
      { nombre: "Tira del costillar a la cruz", detalle: "Ocho horas de fuego lento, ensalada de hojas amargas. Para dos.", precio: 58000 },
    ],
  },
  {
    titulo: "Postres",
    platos: [
      { nombre: "Flan quemado al hierro", detalle: "Dulce de leche de campo y crema batida sin azúcar.", precio: 9800 },
      { nombre: "Duraznos asados", detalle: "Sabayón al malbec y crocante de almendras.", precio: 10500 },
      { nombre: "Chocolate y ceniza", detalle: "Ganache al 70 %, ceniza de vainilla, helado de leche ahumada.", precio: 11200 },
    ],
  },
];

export const BARRA: Plato[] = [
  { nombre: "Rescoldo", detalle: "Bourbon, almíbar de quebracho ahumado, bitter de naranja.", precio: 13500 },
  { nombre: "Paraná", detalle: "Gin, pomelo rosado, tónica de cáscara de limón.", precio: 12000 },
  { nombre: "Ceniza", detalle: "Mezcal, vermut rosso y café de especialidad.", precio: 14000 },
  { nombre: "Pichincha", detalle: "Fernet de autor, vermut blanco, cereza al marrasquino.", precio: 11500 },
  { nombre: "Brasa dulce", detalle: "Durazno asado, jengibre y soda. Sin alcohol.", precio: 8500 },
];

export function precio(n: number): string {
  return `$${n.toLocaleString("es-AR")}`;
}
