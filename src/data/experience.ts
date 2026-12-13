import type { ProfessionalRole } from "./types";

/**
 * Previous, concluded roles — kept separate from currentRoles.ts. Ordered
 * per spec section 12 "Previous Experience Order" (most recent first).
 * Descriptions are limited to what the long biography (section 10) states;
 * no additional specifics were invented for roles without further detail.
 */
export const previousExperience: ProfessionalRole[] = [
  {
    id: "active-english-colombia",
    role: {
      en: "Online English Teacher",
      es: "Profesor de Inglés en Línea",
    },
    organization: "Active English",
    location: {
      en: "Colombia",
      es: "Colombia",
    },
    locationFlag: "co",
    workFormat: {
      en: "Online Education",
      es: "Educación Virtual",
    },
    dates: {
      en: "2022 – 2026",
      es: "2022 – 2026",
    },
    startDate: "2022",
    endDate: "2026",
    current: false,
    founder: false,
    displayOrder: 1,
    shortDescription: {
      en: "Christopher worked in online English education in Colombia through Active English.",
      es: "Christopher trabajó en educación virtual de inglés en Colombia a través de Active English.",
    },
    fullDescription: {
      en: "As part of his international teaching journey, Christopher worked in online education in Colombia, teaching English through Active English before beginning his current roles at IMMERSION, UNET and Survival English.",
      es: "Como parte de su trayectoria docente internacional, Christopher trabajó en educación virtual en Colombia, enseñando inglés a través de Active English antes de iniciar sus roles actuales en IMMERSION, la UNET y Survival English.",
    },
    verification: ["cvReported"],
  },
  {
    id: "colegio-calasanz",
    role: {
      en: "Secondary Education English Teacher",
      es: "Profesor de Inglés en Educación Secundaria",
    },
    organization: "Colegio Calasanz",
    location: {
      en: "Venezuela",
      es: "Venezuela",
    },
    locationFlag: "ve",
    dates: {
      en: "March 2018 – December 2018",
      es: "Marzo de 2018 – Diciembre de 2018",
    },
    startDate: "2018-03",
    endDate: "2018-12",
    current: false,
    founder: false,
    displayOrder: 2,
    shortDescription: {
      en: "Christopher taught English in secondary education at Colegio Calasanz.",
      es: "Christopher enseñó inglés en educación secundaria en el Colegio Calasanz.",
    },
    fullDescription: {
      en: "Christopher taught secondary education English at Colegio Calasanz, contributing to his broader background across primary, secondary, university, adult, corporate and online education.",
      es: "Christopher enseñó inglés en educación secundaria en el Colegio Calasanz, sumando esta etapa a su trayectoria en educación primaria, secundaria, universitaria, de adultos, corporativa y virtual.",
    },
    verification: ["cvReported"],
  },
  {
    id: "fesc",
    role: {
      en: "University English Professor",
      es: "Profesor Universitario de Inglés",
    },
    organization: "FESC — Formación de Estudios Superiores Comfanorte",
    location: {
      en: "Cúcuta, Colombia",
      es: "Cúcuta, Colombia",
    },
    locationFlag: "co",
    // 2005, confirmed by Christopher on 2026-12-11 (an older CV said 2015).
    dates: {
      en: "2005",
      es: "2005",
    },
    startDate: "2005",
    endDate: "2005",
    current: false,
    founder: false,
    displayOrder: 3,
    shortDescription: {
      en: "In 2005 Christopher spent a year as a university English professor at FESC in Cúcuta, after teaching at several English academies in Colombia.",
      es: "En 2005 Christopher fue durante un año profesor universitario de inglés en la FESC de Cúcuta, tras enseñar en varias academias de inglés en Colombia.",
    },
    fullDescription: {
      en: "In Colombia, Christopher taught at several English academies and, in 2005, spent a year as a university English professor at FESC (Formación de Estudios Superiores Comfanorte) in Cúcuta, where he taught English for Business and International Trade, an early step in the professionally oriented English instruction he continues today through Survival English.",
      es: "En Colombia, Christopher enseñó en varias academias de inglés y, en 2005, fue durante un año profesor universitario de inglés en la FESC (Formación de Estudios Superiores Comfanorte) de Cúcuta, donde enseñó inglés para Negocios y Comercio Internacional, una etapa inicial de la enseñanza de inglés orientada al ámbito profesional que continúa hoy a través de Survival English.",
    },
    verification: ["userConfirmed", "cvReported"],
  },
  {
    id: "randolph-county-schools",
    role: {
      en: "ESL Teacher, Elementary Education",
      es: "Profesor de ESL en Educación Primaria",
    },
    organization: "Randolph County Schools",
    location: {
      en: "North Carolina, United States",
      es: "Carolina del Norte, Estados Unidos",
    },
    locationFlag: "us",
    dates: {
      en: "July 2002 – July 2003",
      es: "Julio de 2002 – Julio de 2003",
    },
    startDate: "2002-07",
    endDate: "2003-07",
    current: false,
    founder: false,
    displayOrder: 4,
    shortDescription: {
      en: "For one year, Christopher taught English as a Second Language in four elementary schools of Randolph County Schools, North Carolina, as a state-certified ESL teacher.",
      es: "Durante un año, Christopher enseñó inglés como segunda lengua en cuatro escuelas primarias de Randolph County Schools, Carolina del Norte, como profesor de ESL certificado por el estado.",
    },
    fullDescription: {
      en: "Early in his career, Christopher spent a year (2002 – 2003) teaching English as a Second Language in four elementary schools of Randolph County Schools in North Carolina, certified as an ESL teacher through the K‑12 license issued by the North Carolina State Board of Education in 2002.",
      es: "Al inicio de su carrera, Christopher dedicó un año (2002 – 2003) a enseñar inglés como segunda lengua en cuatro escuelas primarias de Randolph County Schools, en Carolina del Norte, certificado como profesor de ESL mediante la licencia K‑12 que la Junta Estatal de Educación de Carolina del Norte le expidió en 2002.",
    },
    verification: ["userConfirmed", "cvReported"],
  },
];
