import type { LocalizedText } from "./types";

/**
 * Christopher's current English programs, as he publishes them himself.
 *
 * Source: his own LinkedIn posts (reviewed on 2026-12-11). To update a
 * program, edit the text here in both languages and bump `lastReviewed`.
 * Keep wording factual: only list levels, formats and details that
 * Christopher has announced publicly.
 */
export type EnglishProgram = {
  id: string;
  name: string;
  tagline: LocalizedText;
  /** Omitted when Christopher has not announced levels for the program. */
  levels?: string;
  /** The program's own slogan, exactly as Christopher writes it. */
  motto?: string;
  format: LocalizedText[];
  areas: LocalizedText[];
};

export const programsLastReviewed = "2026-12-11";

export const programsMotto = "Learn. Practice. Speak!";

export const programs: EnglishProgram[] = [
  {
    id: "conversational-bootcamp",
    name: "Conversational Bootcamp",
    tagline: {
      en: "A personalized online English program to build practical communication, fluency and confidence for everyday life and work.",
      es: "Un programa de inglés personalizado y en línea para desarrollar comunicación práctica, fluidez y confianza en la vida diaria y el trabajo.",
    },
    levels: "A1 – C2",
    motto: "Learn. Practice. Speak!",
    format: [
      { en: "100% online via Google Meet", es: "100 % en línea por Google Meet" },
      { en: "Individual or small-group classes", es: "Clases individuales o en grupos pequeños" },
      { en: "Initial diagnostic assessment", es: "Evaluación diagnóstica inicial" },
    ],
    areas: [
      { en: "General & Conversational English", es: "Inglés general y conversacional" },
      { en: "Business & Professional English", es: "Inglés de negocios y profesional" },
      { en: "Pronunciation & Fluency", es: "Pronunciación y fluidez" },
      { en: "Travel & Customer Service English", es: "Inglés para viajes y atención al cliente" },
      { en: "English for Baristas", es: "Inglés para baristas" },
    ],
  },
  {
    id: "executive-voice-bootcamp",
    name: "Executive Voice Bootcamp",
    tagline: {
      en: "An annual program for business meetings, presentations, travel and conversational fluency, in very small groups.",
      es: "Un programa anual para reuniones de negocios, presentaciones, viajes y fluidez conversacional, en grupos muy reducidos.",
    },
    levels: "Beginner – B1+/B2",
    motto: "Real English. Real Results. Real Future.",
    format: [
      { en: "Small groups of only 2 students", es: "Grupos de solo 2 estudiantes" },
      {
        en: "1-hour Essential or 2-hour Intensive route per week",
        es: "Ruta Essential de 1 hora o Intensive de 2 horas por semana",
      },
      {
        en: "Student books, role-plays and weekly feedback",
        es: "Libros del estudiante, role-plays y retroalimentación semanal",
      },
    ],
    areas: [
      { en: "Business track", es: "Ruta de negocios" },
      { en: "Travel track", es: "Ruta de viajes" },
      { en: "Conversation track", es: "Ruta de conversación" },
    ],
  },
  {
    id: "english-for-baristas-bootcamp",
    name: "English for Baristas Bootcamp",
    tagline: {
      en: "A three-month program built around real situations in cafés and coffee shops, not general English.",
      es: "Un programa de tres meses construido alrededor de situaciones reales en cafeterías y coffee shops, no de inglés general.",
    },
    motto: "Speak Better. Serve Better. Grow Faster.",
    format: [
      { en: "3 months, 2 classes per week", es: "3 meses, 2 clases por semana" },
      { en: "100% online via Google Meet", es: "100 % en línea por Google Meet" },
      { en: "Personalized coaching", es: "Coaching personalizado" },
    ],
    areas: [
      { en: "Customer communication", es: "Atención y comunicación con clientes" },
      { en: "Natural pronunciation and intonation", es: "Pronunciación y entonación natural" },
      { en: "Taking and customizing orders", es: "Toma y personalización de pedidos" },
      { en: "Café vocabulary and expressions", es: "Vocabulario y expresiones de cafetería" },
      { en: "Questions, complaints and requests", es: "Preguntas, quejas y solicitudes" },
      { en: "Role-plays of real situations", es: "Role-plays de situaciones reales" },
    ],
  },
  {
    id: "business-english-bootcamp",
    name: "Business English Bootcamp",
    tagline: {
      en: "An intensive bootcamp for executives, engineers and leaders who need clarity, confidence and authority in English at work.",
      es: "Un bootcamp intensivo para ejecutivos, ingenieros y líderes que necesitan claridad, confianza y autoridad en inglés en el trabajo.",
    },
    levels: "A1 – B2",
    format: [
      {
        en: "Hybrid method built on real business situations",
        es: "Metodología híbrida basada en situaciones empresariales reales",
      },
      {
        en: "Master class and figured pronunciation for Spanish speakers",
        es: "Master class y pronunciación figurada para hispanohablantes",
      },
      {
        en: "Starts with an initial diagnostic session",
        es: "Empieza con una sesión de diagnóstico inicial",
      },
    ],
    areas: [
      { en: "Meetings and negotiations", es: "Reuniones y negociaciones" },
      { en: "Effective presentations", es: "Presentaciones efectivas" },
      { en: "Technical and business writing", es: "Escritura técnica y comercial" },
      { en: "Professional orientation", es: "Orientación profesional" },
    ],
  },
];
