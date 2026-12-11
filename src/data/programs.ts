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
  levels: string;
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
];
