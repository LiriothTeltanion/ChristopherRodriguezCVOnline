import type { LocalizedText } from "./types";

export type PublishedBook = {
  id: string;
  title: string;
  subtitle: string;
  /** Author name exactly as printed on the Amazon listing. */
  author: string;
  datePublished: string;
  year: string;
  isbn: string;
  pages: string;
  formats: LocalizedText;
  amazonUrl: string;
  kindleUrl: string;
  summary: LocalizedText;
  /** Colours for the typographic cover drawn on the page. */
  cover: { background: string; accent: string; ink: string };
};

/**
 * Books on Amazon confirmed as Christopher's (reviewed on 2026-12-11):
 * the listings carry his full name, Jack Christopher Rodríguez (Belandria),
 * and describe him as an English teacher from San Cristóbal, Táchira.
 * Summaries are written for this site, not copied from the listings.
 * The covers on the page are typographic illustrations, not the real
 * artwork; replace them with photos of the printed copies when available.
 */
export const publishedBooks: PublishedBook[] = [
  {
    id: "letters-to-an-impossible-love",
    title: "Letters To An Impossible Love",
    subtitle: "Sometimes Love Is Unattainable",
    author: "Jack Christopher Rodríguez",
    datePublished: "2020-06-30",
    year: "2020",
    isbn: "9798662756717",
    pages: "28",
    formats: { en: "Paperback and Kindle", es: "Tapa blanda y Kindle" },
    amazonUrl: "https://www.amazon.com/dp/B08C4GJVCT",
    kindleUrl: "https://www.amazon.com/dp/B08C4S1HGJ",
    summary: {
      en: "A short collection of eighteen love letters, written in English and inspired by a romance from the author's youth.",
      es: "Una breve colección de dieciocho cartas de amor, escritas en inglés e inspiradas en un romance de juventud del autor.",
    },
    cover: { background: "#7a1f2b", accent: "#f2d4a7", ink: "#fdf6ec" },
  },
  {
    id: "romantic-adventures-of-an-english-knight",
    title: "Romantic Adventures of an English Knight",
    subtitle: "The Rescue of the Princess",
    author: "Jack Christopher Rodríguez Belandria",
    datePublished: "2021-07-04",
    year: "2021",
    isbn: "9798532240049",
    pages: "28",
    formats: { en: "Paperback and Kindle", es: "Tapa blanda y Kindle" },
    amazonUrl: "https://www.amazon.com/dp/B098WDB3M2",
    kindleUrl: "https://www.amazon.com/dp/B098PJ1Y8V",
    summary: {
      en: "A short medieval romance in English: a knight sets out for a white castle to free a princess held by an evil king.",
      es: "Un breve romance medieval en inglés: un caballero parte hacia un castillo blanco para liberar a una princesa retenida por un rey malvado.",
    },
    cover: { background: "#0a3161", accent: "#e8c36a", ink: "#f7f3ea" },
  },
];

/**
 * Listed on his LinkedIn but not found on Amazon on 2026-12-11. Kept out of
 * the books grid and the structured data until it can be confirmed.
 */
export const pendingBookTitles = ["Luna, la chica del Jardín"];
