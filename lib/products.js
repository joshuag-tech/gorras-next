export const CATEGORIES = [
  { id: "snapback", name: "Snapback", desc: "Visera plana y cierre ajustable" },
  { id: "trucker", name: "Trucker", desc: "Frente firme y malla fresca" },
  { id: "dad-hat", name: "Dad hat", desc: "Perfil bajo, visera curva" },
  { id: "bucket", name: "Bucket", desc: "Ala completa, estilo relajado" },
  { id: "beanie", name: "Beanie", desc: "Gorro tejido, calidez total" },
];

const C = {
  negro: { nombre: "Negro", hex: "#1c1c1e" },
  blanco: { nombre: "Blanco", hex: "#f4f1ea" },
  rojo: { nombre: "Rojo", hex: "#c8312b" },
  azul: { nombre: "Azul marino", hex: "#1f3a68" },
  verde: { nombre: "Verde bosque", hex: "#2f5d3a" },
  arena: { nombre: "Arena", hex: "#d2b48c" },
  gris: { nombre: "Gris", hex: "#8a8d93" },
  mostaza: { nombre: "Mostaza", hex: "#d9a21b" },
  vino: { nombre: "Vino", hex: "#6d1f33" },
  celeste: { nombre: "Celeste", hex: "#7fb2d9" },
};

export const products = [
  {
    slug: "snapback-clasica",
    nombre: "Snapback Clásica",
    categoria: "snapback",
    precio: 79000,
    colores: [C.negro, C.rojo, C.azul, C.blanco],
    tallas: ["Única"],
    descripcion: "Snapback de visera plana con cierre ajustable atrás. Tela resistente y costuras reforzadas para uso diario.",
    destacado: true,
  },
  {
    slug: "snapback-urbana",
    nombre: "Snapback Urbana",
    categoria: "snapback",
    precio: 89000,
    colores: [C.verde, C.mostaza, C.negro],
    tallas: ["Única"],
    descripcion: "Diseño de seis paneles con perfil estructurado. Ideal para combinar con ropa casual y deportiva.",
    destacado: false,
  },
  {
    slug: "trucker-montana",
    nombre: "Trucker Montaña",
    categoria: "trucker",
    precio: 69000,
    colores: [C.arena, C.verde, C.negro],
    tallas: ["Única"],
    descripcion: "Frente de espuma firme y malla transpirable atrás. Perfecta para el sol y las caminatas.",
    destacado: true,
  },
  {
    slug: "trucker-costa",
    nombre: "Trucker Costa",
    categoria: "trucker",
    precio: 72000,
    colores: [C.celeste, C.blanco, C.rojo],
    tallas: ["Única"],
    descripcion: "Ligera y fresca, con malla de alta ventilación. Cierre ajustable para todo tipo de cabeza.",
    destacado: false,
  },
  {
    slug: "dad-hat-vintage",
    nombre: "Dad Hat Vintage",
    categoria: "dad-hat",
    precio: 65000,
    colores: [C.arena, C.vino, C.gris, C.azul],
    tallas: ["Única"],
    descripcion: "Algodón lavado con efecto vintage, copa baja y visera curva. Correa metálica ajustable.",
    destacado: true,
  },
  {
    slug: "dad-hat-esencial",
    nombre: "Dad Hat Esencial",
    categoria: "dad-hat",
    precio: 59000,
    colores: [C.negro, C.blanco, C.celeste],
    tallas: ["Única"],
    descripcion: "La gorra básica que combina con todo. Suave, cómoda y sin estructura rígida.",
    destacado: false,
  },
  {
    slug: "bucket-playero",
    nombre: "Bucket Playero",
    categoria: "bucket",
    precio: 75000,
    colores: [C.arena, C.blanco, C.celeste],
    tallas: ["S-M", "L-XL"],
    descripcion: "Sombrero bucket de algodón ligero con ala completa para proteger del sol. Se dobla fácil.",
    destacado: true,
  },
  {
    slug: "bucket-reversible",
    nombre: "Bucket Reversible",
    categoria: "bucket",
    precio: 95000,
    colores: [C.negro, C.mostaza, C.verde],
    tallas: ["S-M", "L-XL"],
    descripcion: "Dos looks en una prenda: úsalo por ambos lados. Tela resistente al agua ligera.",
    destacado: false,
  },
  {
    slug: "beanie-invierno",
    nombre: "Beanie Invierno",
    categoria: "beanie",
    precio: 55000,
    colores: [C.gris, C.vino, C.negro, C.mostaza],
    tallas: ["Única"],
    descripcion: "Gorro tejido de punto acanalado con puño doblado. Elástico y muy abrigado.",
    destacado: true,
  },
  {
    slug: "beanie-pompon",
    nombre: "Beanie Pompón",
    categoria: "beanie",
    precio: 62000,
    colores: [C.rojo, C.blanco, C.azul],
    tallas: ["S-M", "L-XL"],
    descripcion: "Gorro con pompón y forro interior suave para días fríos de montaña.",
    destacado: false,
  },
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id);
}
