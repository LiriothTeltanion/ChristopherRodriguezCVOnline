import type { LocalizedText } from "./types";

/**
 * Decorative editorial photographs used across the landing page.
 *
 * They are AI-generated illustrations of places and objects (a flag, a study
 * desk, a library, travel items). None of them depicts Christopher or any real
 * person. Each one ships in two WebP widths under public/images/editorial.
 *
 * To replace an image, export the new file as `<id>-1600.webp` and
 * `<id>-900.webp` (16:9) into public/images/editorial and keep the id here.
 */
export type EditorialImageId =
  | "hero-flag"
  | "study-desk"
  | "online-class"
  | "travel"
  | "library"
  | "papers"
  | "cafe"
  | "credentials";

export type EditorialImage = {
  id: EditorialImageId;
  width: number;
  height: number;
  alt: LocalizedText;
};

export const editorialImages: Record<EditorialImageId, EditorialImage> = {
  "hero-flag": {
    id: "hero-flag",
    width: 1600,
    height: 900,
    alt: {
      en: "An American flag waving in golden autumn light in front of a red-brick university hall.",
      es: "Una bandera estadounidense ondeando con la luz dorada del otoño frente a un edificio universitario de ladrillo.",
    },
  },
  "study-desk": {
    id: "study-desk",
    width: 1600,
    height: 900,
    alt: {
      en: "A study desk seen from above with open English books, notebooks, pencils, a laptop, coffee and a small American flag.",
      es: "Un escritorio de estudio visto desde arriba con libros de inglés abiertos, cuadernos, lápices, una laptop, café y una pequeña bandera estadounidense.",
    },
  },
  "online-class": {
    id: "online-class",
    width: 1600,
    height: 900,
    alt: {
      en: "A laptop showing an online English lesson with a “Hello!” slide, next to a headset, a notebook and pencils.",
      es: "Una laptop con una clase de inglés en línea que muestra «Hello!», junto a unos auriculares, un cuaderno y lápices.",
    },
  },
  travel: {
    id: "travel",
    width: 1600,
    height: 900,
    alt: {
      en: "A vintage map of the Americas with a passport, boarding passes, a globe, a camera and a phrasebook.",
      es: "Un mapa antiguo de América con un pasaporte, tarjetas de embarque, un globo terráqueo, una cámara y un libro de frases.",
    },
  },
  library: {
    id: "library",
    width: 1600,
    height: 900,
    alt: {
      en: "A university library reading room with a graduation cap resting on a stack of books.",
      es: "La sala de lectura de una biblioteca universitaria con un birrete sobre una pila de libros.",
    },
  },
  papers: {
    id: "papers",
    width: 1600,
    height: 900,
    alt: {
      en: "A stack of lesson plans with a red correction pencil and a folded American flag.",
      es: "Una pila de planes de clase con un lápiz rojo de corrección y una bandera estadounidense doblada.",
    },
  },
  cafe: {
    id: "cafe",
    width: 1600,
    height: 900,
    alt: {
      en: "A sunny café counter with two lattes, an open vocabulary notebook, conversation flashcards, headphones and a phone.",
      es: "La barra soleada de una cafetería con dos lattes, un cuaderno de vocabulario abierto, tarjetas de conversación, audífonos y un teléfono.",
    },
  },
  credentials: {
    id: "credentials",
    width: 1600,
    height: 900,
    alt: {
      en: "A framed diploma and a teaching license with a gold seal on a walnut desk, beside a fountain pen, glasses and an American flag pin.",
      es: "Un diploma enmarcado y una licencia docente con sello dorado sobre un escritorio de nogal, junto a una pluma, unas gafas y un pin de la bandera estadounidense.",
    },
  },
};

const base = import.meta.env.BASE_URL;

export function editorialSrc(id: EditorialImageId, width: 900 | 1600 = 1600) {
  return `${base}images/editorial/${id}-${width}.webp`;
}

export function editorialSrcSet(id: EditorialImageId) {
  return `${editorialSrc(id, 900)} 900w, ${editorialSrc(id, 1600)} 1600w`;
}
