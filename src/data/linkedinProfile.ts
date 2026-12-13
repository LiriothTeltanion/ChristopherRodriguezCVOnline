import type { LocalizedText } from "./types";

/**
 * Details Christopher publishes on his own LinkedIn profile and posts:
 * credentials, languages, the audiences his bootcamps are written for, his
 * teaching method, CEFR levels and frequently asked questions.
 *
 * Reviewed on 2026-12-11. To keep the site in step with LinkedIn, edit the
 * text here in both languages and update `linkedinLastReviewed`. Follower
 * counts change over time: they are stored rounded down, shown with a "+"
 * and formatted for each language, with the review date next to them.
 */
export const linkedinLastReviewed = "2026-12-11";

export const linkedinAudience = {
  /** Rounded down so the site never overstates a number that changes daily. */
  followers: 1200,
  connections: 500,
};

export type Credential = {
  id: string;
  title: LocalizedText;
  issuer: LocalizedText;
  period: string;
  kind: "degree" | "license";
};

export const credentials: Credential[] = [
  {
    id: "ula-bachelor-education",
    title: { en: "Bachelor's Degree in Education", es: "Licenciatura en Educación" },
    issuer: {
      en: "Universidad de Los Andes, Venezuela",
      es: "Universidad de Los Andes, Venezuela",
    },
    period: "1992 – 1997",
    kind: "degree",
  },
  {
    id: "nc-esl-k12-license",
    title: {
      en: "English as a Second Language K‑12 License",
      es: "Licencia de Inglés como Segundo Idioma K‑12",
    },
    issuer: {
      en: "North Carolina State Board of Education",
      es: "Junta Estatal de Educación de Carolina del Norte",
    },
    // Held for the 2002 – 2003 school year at Randolph County Schools.
    period: "2002 · Randolph County Schools 2002 – 2003",
    kind: "license",
  },
];

export type LanguageSkill = {
  id: string;
  name: LocalizedText;
  level: LocalizedText;
};

export const languageSkills: LanguageSkill[] = [
  {
    id: "english",
    name: { en: "English", es: "Inglés" },
    level: { en: "Bilingual proficiency", es: "Competencia bilingüe" },
  },
  {
    id: "spanish",
    name: { en: "Spanish", es: "Español" },
    level: { en: "Native language", es: "Lengua materna" },
  },
];

export const beyondTheClassroom: LocalizedText[] = [
  {
    en: "Translator and interpreter, English ⇄ Spanish",
    es: "Traductor e intérprete, inglés ⇄ español",
  },
  { en: "Narrator in English and Spanish", es: "Narrador en inglés y en español" },
  { en: "Spanish teacher", es: "Profesor de español" },
  {
    en: "Author of romance books in English on Amazon",
    es: "Autor de novelas románticas en inglés en Amazon",
  },
];

export const northCarolinaSchools = [
  "Archdale Elementary School",
  "Trindale Elementary School",
  "Hopewell Elementary School",
  "John R. Lawrence Elementary School",
];

export type Audience = {
  id: "professionals" | "service" | "baristas" | "newcomers" | "travelers";
  title: LocalizedText;
  text: LocalizedText;
};

export const audiences: Audience[] = [
  {
    id: "professionals",
    title: { en: "Professionals", es: "Profesionales" },
    text: {
      en: "Business meetings, presentations and the everyday English of a career that is growing.",
      es: "Reuniones de negocios, presentaciones y el inglés diario de una carrera que crece.",
    },
  },
  {
    id: "service",
    title: { en: "Hospitality and customer service", es: "Hotelería y atención al cliente" },
    text: {
      en: "For people working in an English-speaking country: hotels, cafés, front desks and phone calls.",
      es: "Para quienes trabajan en un país de habla inglesa: hoteles, cafeterías, recepción y llamadas telefónicas.",
    },
  },
  {
    id: "baristas",
    title: { en: "Baristas", es: "Baristas" },
    text: {
      en: "Take orders, recommend drinks and talk with customers fluently, in English.",
      es: "Tomar pedidos, recomendar bebidas y conversar con los clientes con fluidez, en inglés.",
    },
  },
  {
    id: "newcomers",
    title: { en: "Newcomers starting from zero", es: "Recién llegados que empiezan de cero" },
    text: {
      en: "Just moved and do not know the language yet? Build solid foundations from the very first class.",
      es: "¿Acabas de emigrar y aún no conoces el idioma? Construye bases sólidas desde la primera clase.",
    },
  },
  {
    id: "travelers",
    title: { en: "Travelers", es: "Viajeros" },
    text: {
      en: "Airports, hotels, directions and small talk: travel with confidence.",
      es: "Aeropuertos, hoteles, direcciones y conversación casual: viaja con confianza.",
    },
  },
];

export type MethodStep = {
  id: string;
  title: LocalizedText;
  text: LocalizedText;
};

export const methodSteps: MethodStep[] = [
  {
    id: "diagnostic",
    title: { en: "Diagnostic assessment", es: "Evaluación diagnóstica" },
    text: {
      en: "Every learner starts with an initial assessment of level, needs and goals.",
      es: "Cada estudiante empieza con una evaluación inicial de su nivel, sus necesidades y sus metas.",
    },
  },
  {
    id: "plan",
    title: { en: "Personalized plan", es: "Plan personalizado" },
    text: {
      en: "A learning plan built around the English each person actually needs.",
      es: "Un plan de aprendizaje construido alrededor del inglés que cada persona necesita.",
    },
  },
  {
    id: "grammar-conversation",
    title: { en: "Grammar through conversation", es: "Gramática con conversación" },
    text: {
      en: "Grammar is practiced inside real conversation, not as isolated rules.",
      es: "La gramática se practica dentro de conversaciones reales, no como reglas aisladas.",
    },
  },
  {
    id: "interactive",
    title: { en: "Speaking and listening", es: "Expresión oral y comprensión auditiva" },
    text: {
      en: "Interactive activities that keep learners talking and listening every class.",
      es: "Actividades interactivas que mantienen al estudiante hablando y escuchando en cada clase.",
    },
  },
  {
    id: "role-plays",
    title: { en: "Real-life role-plays", es: "Simulaciones de la vida real" },
    text: {
      en: "Simulations of meetings, orders, calls and trips, rehearsed before they happen.",
      es: "Simulaciones de reuniones, pedidos, llamadas y viajes, ensayadas antes de vivirlas.",
    },
  },
  {
    id: "feedback",
    title: { en: "Continuous feedback", es: "Retroalimentación continua" },
    text: {
      en: "Regular feedback and progress checks so every learner sees how far they have come.",
      es: "Retroalimentación y seguimiento del progreso para que cada estudiante vea cuánto ha avanzado.",
    },
  },
];

export type CefrLevel = {
  code: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  name: LocalizedText;
};

export const cefrLevels: CefrLevel[] = [
  { code: "A1", name: { en: "Beginner", es: "Principiante" } },
  { code: "A2", name: { en: "Elementary", es: "Elemental" } },
  { code: "B1", name: { en: "Intermediate", es: "Intermedio" } },
  { code: "B2", name: { en: "Upper-intermediate", es: "Intermedio alto" } },
  { code: "C1", name: { en: "Advanced", es: "Avanzado" } },
  { code: "C2", name: { en: "Proficiency", es: "Dominio superior" } },
];

export type FaqItem = {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
};

export const faqItems: FaqItem[] = [
  {
    id: "online",
    question: { en: "Are the classes online?", es: "¿Las clases son en línea?" },
    answer: {
      en: "Yes. Christopher's bootcamps are 100% online through Google Meet, so you can join from any country.",
      es: "Sí. Los bootcamps de Christopher son 100 % en línea por Google Meet, así que puedes unirte desde cualquier país.",
    },
  },
  {
    id: "levels",
    question: { en: "What levels do you teach?", es: "¿Qué niveles enseña?" },
    answer: {
      en: "All of them, from A1 Beginner to C2 Proficiency. The first step is a diagnostic assessment to find your starting point.",
      es: "Todos, desde A1 Principiante hasta C2 Dominio superior. El primer paso es una evaluación diagnóstica para saber desde dónde empiezas.",
    },
  },
  {
    id: "format",
    question: {
      en: "Are the classes individual or in groups?",
      es: "¿Las clases son individuales o en grupo?",
    },
    answer: {
      en: "Both. The Conversational Bootcamp offers individual or small-group classes, and the Executive Voice Bootcamp works with groups of only two students.",
      es: "Ambas. El Conversational Bootcamp ofrece clases individuales o en grupos pequeños, y el Executive Voice Bootcamp trabaja con grupos de solo dos estudiantes.",
    },
  },
  {
    id: "business",
    question: {
      en: "Can you help me with English for my job?",
      es: "¿Puede ayudarme con el inglés para mi trabajo?",
    },
    answer: {
      en: "Yes. Business and professional English, customer service, English for baristas, logistics and other specific purposes are part of his programs.",
      es: "Sí. El inglés de negocios y profesional, la atención al cliente, el inglés para baristas, la logística y otros fines específicos forman parte de sus programas.",
    },
  },
  {
    id: "spanish",
    question: {
      en: "Do you also teach Spanish or translate?",
      es: "¿También enseña español o traduce?",
    },
    answer: {
      en: "Yes. Christopher is also a Spanish teacher and works as a translator and interpreter between English and Spanish.",
      es: "Sí. Christopher también es profesor de español y trabaja como traductor e intérprete entre inglés y español.",
    },
  },
  {
    id: "start",
    question: { en: "How do I get started?", es: "¿Cómo empiezo?" },
    answer: {
      en: "Send Christopher a message on WhatsApp or by email, or write to him on LinkedIn, and tell him what you want to achieve. He will confirm availability, format and schedule.",
      es: "Envíale un mensaje a Christopher por WhatsApp o por correo, o escríbele en LinkedIn, y cuéntale qué quieres lograr. Él te confirmará disponibilidad, modalidad y horarios.",
    },
  },
];
