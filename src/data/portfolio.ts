import type { EditorialImageId } from "./editorialImages";
import type { LocalizedText } from "./types";

/**
 * Selected work: the projects that best show what Christopher has built as
 * an educator. Every fact comes from his LinkedIn profile, his own posts or
 * data already verified on this site (reviewed on 2026-12-11). No outcome
 * metrics are listed because none have been published; add them here only
 * once Christopher confirms them.
 */
export type PortfolioCase = {
  id: string;
  image: EditorialImageId;
  period: LocalizedText;
  place: LocalizedText;
  title: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
};

export const portfolioCases: PortfolioCase[] = [
  {
    id: "survival-english",
    image: "online-class",
    period: { en: "Since 2010", es: "Desde 2010" },
    place: { en: "San Cristóbal, Venezuela · online", es: "San Cristóbal, Venezuela · en línea" },
    title: { en: "Survival English Bootcamps", es: "Survival English Bootcamps" },
    role: { en: "Founder and English coach", es: "Fundador y coach de inglés" },
    summary: {
      en: "The educational venture Christopher founded to teach practical English for real life and work, now delivered fully online through Google Meet.",
      es: "El emprendimiento educativo que Christopher fundó para enseñar inglés práctico para la vida real y el trabajo, hoy totalmente en línea por Google Meet.",
    },
    highlights: [
      {
        en: "Four bootcamps: Conversational, Executive Voice, English for Baristas and Business English",
        es: "Cuatro bootcamps: Conversational, Executive Voice, English for Baristas y Business English",
      },
      {
        en: "Programs for every level, from A1 to C2",
        es: "Programas para todos los niveles, de A1 a C2",
      },
      {
        en: "A public WhatsApp channel for learners",
        es: "Un canal público de WhatsApp para estudiantes",
      },
    ],
  },
  {
    id: "north-carolina-esl",
    image: "travel",
    period: { en: "2002 – 2003", es: "2002 – 2003" },
    place: { en: "North Carolina, United States", es: "Carolina del Norte, Estados Unidos" },
    title: {
      en: "ESL in North Carolina public elementary schools",
      es: "ESL en escuelas primarias públicas de Carolina del Norte",
    },
    role: {
      en: "English as a Second Language Instructor",
      es: "Instructor de inglés como segundo idioma",
    },
    summary: {
      en: "A full year teaching English as a Second Language in four elementary schools of Randolph County Schools, as an ESL teacher certified by the North Carolina State Board of Education.",
      es: "Un año completo enseñando inglés como segundo idioma en cuatro escuelas primarias de Randolph County Schools, como profesor de ESL certificado por la Junta Estatal de Educación de Carolina del Norte.",
    },
    highlights: [
      {
        en: "Archdale, Trindale, Hopewell and John R. Lawrence elementary schools",
        es: "Escuelas primarias Archdale, Trindale, Hopewell y John R. Lawrence",
      },
      {
        en: "ESL K‑12 teaching license issued in 2002 for this school year",
        es: "Licencia docente ESL K‑12 expedida en 2002 para este curso escolar",
      },
    ],
  },
  {
    id: "tachira-pilot-program",
    image: "study-desk",
    period: { en: "Public education", es: "Educación pública" },
    place: { en: "Táchira, Venezuela", es: "Táchira, Venezuela" },
    title: {
      en: "ESL pilot program for public elementary schools",
      es: "Programa piloto de ESL para escuelas primarias públicas",
    },
    role: { en: "English teacher", es: "Profesor de inglés" },
    summary: {
      en: "In San Cristóbal, Christopher worked with the Táchira State Board of Education on a pilot program that brought English as a Second Language into public elementary schools.",
      es: "En San Cristóbal, Christopher trabajó con la Junta de Educación del estado Táchira en un programa piloto que llevó el inglés como segundo idioma a las escuelas primarias públicas.",
    },
    highlights: [
      {
        en: "Lesson plans, assessments and continuous monitoring of each student's progress",
        es: "Planes de clase, evaluaciones y seguimiento continuo del progreso de cada estudiante",
      },
    ],
  },
  {
    id: "university-esp",
    image: "papers",
    period: { en: "University teaching", es: "Docencia universitaria" },
    place: { en: "Venezuela and Colombia", es: "Venezuela y Colombia" },
    title: {
      en: "English for Specific Purposes at universities",
      es: "Inglés con fines específicos en universidades",
    },
    role: { en: "University English teacher", es: "Profesor universitario de inglés" },
    summary: {
      en: "English for Specific Purposes in public and private universities, plus extension courses for children, teenagers and adults.",
      es: "Inglés con fines específicos en universidades públicas y privadas, además de cursos de extensión para niños, adolescentes y adultos.",
    },
    highlights: [
      {
        en: "UNET, since 2022: Adult Level 4 in the Continuing Education Division",
        es: "UNET, desde 2022: Nivel 4 de adultos en el Decanato de Formación Permanente",
      },
      {
        en: "UNET, earlier stage (1992 – 2006): ESP for the Social Sciences department",
        es: "UNET, etapa anterior (1992 – 2006): inglés con fines específicos para el Departamento de Sociales",
      },
      {
        en: "Colombia: several English academies, then FESC in Cúcuta as a university professor (2005)",
        es: "Colombia: varias academias de inglés y luego la FESC de Cúcuta como profesor universitario (2005)",
      },
    ],
  },
  {
    id: "author-and-narrator",
    image: "library",
    period: { en: "Beyond the classroom", es: "Más allá del aula" },
    place: { en: "English and Spanish", es: "Inglés y español" },
    title: { en: "Author, narrator and translator", es: "Autor, narrador y traductor" },
    role: { en: "Bilingual writer", es: "Escritor bilingüe" },
    summary: {
      en: "Christopher writes romance books in English for Amazon, narrates in English and Spanish, and works as a translator and interpreter between both languages.",
      es: "Christopher escribe novelas románticas en inglés para Amazon, narra en inglés y en español, y trabaja como traductor e intérprete entre ambos idiomas.",
    },
    highlights: [
      {
        en: "Letters To An Impossible Love (2020), on Amazon",
        es: "Letters To An Impossible Love (2020), en Amazon",
      },
      {
        en: "Romantic Adventures of an English Knight (2021), on Amazon",
        es: "Romantic Adventures of an English Knight (2021), en Amazon",
      },
      // "Luna, la chica del Jardín" is listed on LinkedIn but was not found on
      // Amazon on 2026-12-11; it returns once Christopher confirms where it is
      // published.
    ],
  },
];

/**
 * Words from students or colleagues. Empty on purpose: Christopher has no
 * public recommendations yet, and the site never invents them. Add real,
 * attributed quotes here (with the person's permission) and the section
 * appears on its own.
 */
export type Testimonial = {
  id: string;
  quote: LocalizedText;
  name: string;
  context: LocalizedText;
};

export const testimonials: Testimonial[] = [];

/** Institutions and programs that appear in Christopher's verified history. */
export const institutionNames = [
  "Universidad de Los Andes",
  "UNET",
  "Randolph County Schools",
  "NC State Board of Education",
  "FESC",
  "IMMERSION",
  "Survival English",
];
