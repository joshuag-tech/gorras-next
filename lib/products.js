export const CATEGORIES = [
  { id: "snapback", name: "Snapback", desc: "Visera plana y cierre ajustable" },
  { id: "trucker", name: "Trucker", desc: "Frente firme y malla fresca" },
  { id: "dad-hat", name: "Dad hat", desc: "Perfil bajo, visera curva" },
  { id: "bucket", name: "Bucket", desc: "Ala completa, estilo relajado" },
  { id: "beanie", name: "Beanie", desc: "Gorro tejido, calidez total" },
];

const C = {
  negro: { nombre: "Negro", hex: "#16161a", acento: "#ff3b30" },
  blanco: { nombre: "Blanco", hex: "#f7f4ec", acento: "#1e5bff" },
  rojo: { nombre: "Rojo fuego", hex: "#ff2e2e", acento: "#16161a" },
  azul: { nombre: "Azul eléctrico", hex: "#1f4dff", acento: "#ffd60a" },
  verde: { nombre: "Verde neón", hex: "#2bd85a", acento: "#16161a" },
  lima: { nombre: "Lima", hex: "#b8f400" },
  naranja: { nombre: "Naranja", hex: "#ff7a00", acento: "#16161a" },
  morado: { nombre: "Morado", hex: "#8a2bff", acento: "#00e5ff" },
  rosa: { nombre: "Rosa", hex: "#ff3d9a" },
  amarillo: { nombre: "Amarillo", hex: "#ffd60a", acento: "#16161a" },
  arena: { nombre: "Arena", hex: "#e3bf8a" },
  gris: { nombre: "Gris", hex: "#8a8d93" },
  celeste: { nombre: "Turquesa", hex: "#16d5e6" },
};

export const products = [
  {
    slug: "snapback-clasica",
    nombre: "Snapback Clásica",
    categoria: "snapback",
    precio: 79000,
    colores: [C.rojo, C.negro, C.azul, C.blanco, C.naranja],
    tallas: ["Única"],
    descripcion: "Snapback de visera plana con cierre ajustable atrás. Tela resistente y costuras reforzadas para uso diario.",
    destacado: true,
  },
  {
    slug: "snapback-urbana",
    nombre: "Snapback Urbana",
    categoria: "snapback",
    precio: 89000,
    colores: [C.verde, C.amarillo, C.morado, C.negro],
    tallas: ["Única"],
    descripcion: "Diseño de seis paneles con perfil estructurado. Ideal para combinar con ropa casual y deportiva.",
    destacado: false,
  },
  {
    slug: "trucker-montana",
    nombre: "Trucker Montaña",
    categoria: "trucker",
    precio: 69000,
    colores: [C.naranja, C.arena, C.verde, C.negro],
    tallas: ["Única"],
    descripcion: "Frente de espuma firme y malla transpirable atrás. Perfecta para el sol y las caminatas.",
    destacado: true,
  },
  {
    slug: "trucker-costa",
    nombre: "Trucker Costa",
    categoria: "trucker",
    precio: 72000,
    colores: [C.celeste, C.blanco, C.rosa, C.rojo],
    tallas: ["Única"],
    descripcion: "Ligera y fresca, con malla de alta ventilación. Cierre ajustable para todo tipo de cabeza.",
    destacado: false,
  },
  {
    slug: "dad-hat-vintage",
    nombre: "Dad Hat Vintage",
    categoria: "dad-hat",
    precio: 65000,
    colores: [C.arena, C.morado, C.gris, C.azul],
    tallas: ["Única"],
    descripcion: "Algodón lavado con efecto vintage, copa baja y visera curva. Correa metálica ajustable.",
    destacado: true,
  },
  {
    slug: "dad-hat-esencial",
    nombre: "Dad Hat Esencial",
    categoria: "dad-hat",
    precio: 59000,
    colores: [C.negro, C.blanco, C.rosa, C.celeste],
    tallas: ["Única"],
    descripcion: "La gorra básica que combina con todo. Suave, cómoda y sin estructura rígida.",
    destacado: false,
  },
  {
    slug: "bucket-playero",
    nombre: "Bucket Playero",
    categoria: "bucket",
    precio: 75000,
    colores: [C.lima, C.arena, C.blanco, C.celeste],
    tallas: ["S-M", "L-XL"],
    descripcion: "Sombrero bucket de algodón ligero con ala completa para proteger del sol. Se dobla fácil.",
    destacado: true,
  },
  {
    slug: "bucket-reversible",
    nombre: "Bucket Reversible",
    categoria: "bucket",
    precio: 95000,
    colores: [C.amarillo, C.negro, C.verde, C.morado],
    tallas: ["S-M", "L-XL"],
    descripcion: "Dos looks en una prenda: úsalo por ambos lados. Tela resistente al agua ligera.",
    destacado: false,
  },
  {
    slug: "beanie-invierno",
    nombre: "Beanie Invierno",
    categoria: "beanie",
    precio: 55000,
    colores: [C.gris, C.morado, C.negro, C.amarillo],
    tallas: ["Única"],
    descripcion: "Gorro tejido de punto acanalado con puño doblado. Elástico y muy abrigado.",
    destacado: true,
  },
  {
    slug: "beanie-pompon",
    nombre: "Beanie Pompón",
    categoria: "beanie",
    precio: 62000,
    colores: [C.rojo, C.blanco, C.azul, C.rosa],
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
