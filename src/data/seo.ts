import type { LocalizedText } from "./types";

export const SITE_URL = "https://liriothteltanion.github.io/ChristopherRodriguezCVOnline/";

/** Each language has its own URL: English at the root, Spanish at ?lang=es. */
export const languageUrls = {
  en: SITE_URL,
  es: `${SITE_URL}?lang=es`,
} as const;

export const seo: {
  pageTitle: LocalizedText;
  metaDescription: LocalizedText;
  ogDescription: LocalizedText;
  keywords: { en: string[]; es: string[] };
} = {
  pageTitle: {
    en: "Christopher Rodríguez | Online English Teacher & ESL Coach",
    es: "Christopher Rodríguez | Profesor de Inglés en Línea y Coach",
  },
  metaDescription: {
    en: "English educator and ESL specialist with 28+ years in Venezuela, Colombia and the USA. Online bootcamps on Google Meet for every level, A1 to C2.",
    es: "Profesor de inglés y especialista en ESL con 28+ años en Venezuela, Colombia y EE. UU. Bootcamps en línea por Google Meet, de A1 a C2.",
  },
  ogDescription: {
    en: "Four online English bootcamps (Conversational, Executive Voice, English for Baristas and Business English) taught by Christopher Rodríguez, ESL specialist with 28+ years of experience.",
    es: "Cuatro bootcamps de inglés en línea (Conversational, Executive Voice, English for Baristas y Business English) con Christopher Rodríguez, especialista en ESL con más de 28 años de experiencia.",
  },
  keywords: {
    en: [
      "Christopher Rodríguez English teacher",
      "Online English teacher",
      "ESL specialist",
      "English teacher Venezuela",
      "English teacher San Cristóbal",
      "Business English instructor",
      "Survival English",
      "UNET English teacher",
      "English for logistics",
      "English for shipping and receiving",
      "English curriculum designer",
      "Adult English education",
      "Online English bootcamp",
      "English for baristas",
      "Conversational English A1 to C2",
    ],
    es: [
      "Profesor de inglés en línea",
      "Profesor de inglés Venezuela",
      "Inglés empresarial",
      "Inglés para logística",
      "Enseñanza de ESL",
      "Capacitación profesional en inglés",
      "Bootcamp de inglés en línea",
      "Inglés para baristas",
      "Inglés conversacional A1 a C2",
      "Survival English",
    ],
  },
};
