/**
 * UI chrome copy that is not tied to a specific data record (nav labels,
 * buttons, section titles/subtitles, accessibility strings). Content bound
 * to a specific role/service/metric lives alongside that record in
 * currentRoles.ts / experience.ts / services.ts / metrics.ts instead, using
 * the shared LocalizedText shape so nothing is duplicated here.
 */
export type TranslationDictionary = typeof translations.en;

export const translations = {
  en: {
    meta: {
      htmlLang: "en",
    },
    skipLink: "Skip to main content",
    nav: {
      about: "About",
      currentTeaching: "Currently Teaching",
      experience: "Experience",
      services: "Services",
      philosophy: "Philosophy",
      contact: "Contact",
    },
    languageSwitcher: {
      label: "Language",
      switchTo: "Switch to Spanish",
      announce: "Language changed to English",
    },
    themeToggle: {
      label: "Toggle theme",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
    },
    colorThemeSwitcher: {
      label: "Accent color",
      liberty: "Liberty navy",
      golden: "Golden",
      azul: "Blue",
      selected: "Selected",
    },
    hero: {
      eyebrow: "English education for real-world communication",
      headline: "Helping learners communicate with confidence",
      headlineAlt: "Practical English education shaped by 28 years of experience",
      description: [
        "Christopher Rodríguez is an English educator, ESL specialist, curriculum designer, entrepreneur, and published author with 28 years of experience across primary, secondary, university, adult, corporate, and online education.",
        "He currently teaches English online at IMMERSION, works with adult learners through the Continuing Education Division of UNET, and leads Survival English, the educational venture he founded to provide practical and career-oriented English training.",
      ],
      primaryCta: "Explore My Teaching Experience",
      secondaryCta: "Contact Christopher",
      whatsappCta: "Ask About English Lessons",
      whatsappMessage:
        "Hello Christopher. I visited your professional portfolio and would like information about your English lessons or training programs.",
      currentlyAt: "Currently teaching at",
      cardTitle: "English Educator · ESL Specialist",
      cardSubtitle: "Curriculum designer and published author",
      visualLabel:
        "Illustrated profile card: Christopher Rodríguez, English educator, with his three current teaching roles.",
    },
    about: {
      title: "About Christopher",
      biography: [
        "Christopher Rodríguez is an English educator, ESL specialist, curriculum designer, entrepreneur, and published author with 28 years of experience in language education.",
        "His professional journey includes teaching in primary schools, secondary education, university programs, adult education, online learning environments, and professional training contexts.",
        "He has worked with learners and educational institutions connected to Venezuela, Colombia, and the United States.",
        "Christopher currently teaches English online at IMMERSION, an American online English school associated with New York. He also remains active at Universidad Nacional Experimental del Táchira through its Continuing Education Division, where he works with adult learners in Level 4 English.",
        "Alongside his institutional teaching roles, he continues leading Survival English, the educational venture he founded around 2010. Through Survival English, he creates practical language programs, intensive bootcamps, and specialized training connected to Business English, logistics, shipping and receiving, workplace communication, and real professional situations.",
        "Christopher holds a Bachelor of Arts in Education with a specialization in English from Universidad de Los Andes. His professional background also includes ESL teaching licensure issued through the North Carolina Board of Education.",
        "Earlier in his career, he taught English as a Second Language in elementary schools within Randolph County Schools in North Carolina. He has also worked in online education in Colombia, secondary education at Colegio Calasanz, and English for Business and International Trade at FESC.",
        "His teaching philosophy emphasizes communication, immersion, participation, practical application, individualized guidance, and student confidence.",
        "Beyond the classroom, Christopher is also the author of literary works including “Letters to an Impossible Love,” “Romantic Adventures of an English Knight,” and “Luna, la chica del Jardín.”",
      ],
      shortBio:
        "Christopher Rodríguez is an English educator and ESL specialist with 28 years of experience. He currently teaches through IMMERSION and UNET while leading Survival English, his independent professional English training venture.",
      mediumBio: [
        "Christopher Rodríguez is an English educator, ESL specialist, curriculum designer, and published author with 28 years of professional experience.",
        "He currently teaches English online at IMMERSION, works with adult learners through the Continuing Education Division of UNET, and continues developing practical and professionally oriented programs through Survival English, the educational venture he founded around 2010.",
        "His experience includes primary, secondary, university, adult, corporate, and online education across Venezuela, Colombia, and the United States.",
      ],
      publicationsTitle: "Published Works",
      linkedinCta: "Connect on LinkedIn",
      linkedinAriaLabel: "Open Christopher Rodríguez's LinkedIn profile",
    },
    currentTeaching: {
      title: "Currently Teaching",
      subtitle:
        "Three active educational roles connected by one purpose: helping learners use English with confidence in real situations.",
      introduction: [
        "Christopher currently combines international online education, university continuing education, and independent professional English training.",
        "His current work allows him to teach different types of learners while applying practical, communicative, and learner-centered methodologies.",
      ],
      focusLabel: "Teaching focus",
      learnMore: "Learn more",
      showLess: "Show less",
      visitWebsite: "Visit website",
      aboutInstitution: "About the institution",
    },
    ecosystem: {
      title: "One Educator, Three Active Learning Environments",
      description: [
        "Christopher's current teaching activity connects three complementary educational environments:",
        "IMMERSION expands his international online teaching experience.",
        "UNET connects his work with adult university-level continuing education.",
        "Survival English allows him to design and deliver independent, specialized, and professionally oriented English programs.",
      ],
      nodes: {
        immersion: { name: "IMMERSION", focus: "International Online Teaching" },
        unet: { name: "UNET", focus: "University Continuing Education" },
        survivalEnglish: { name: "Survival English", focus: "Independent Professional Training" },
      },
      centerLabel: "Christopher Rodríguez",
    },
    experience: {
      title: "Experience Timeline",
      currentGroupTitle: "Current Roles",
      previousGroupTitle: "Previous Experience",
    },
    internationalExperience: {
      title: "An International Teaching Journey",
      description: [
        "Christopher's professional journey connects educational experiences in Venezuela, Colombia, and the United States.",
        "His background includes classroom teaching, elementary ESL instruction, secondary education, university continuing education, online English education, Business English, English for International Trade, and independent professional training.",
      ],
      countries: {
        venezuela: {
          name: "Venezuela",
          items: [
            "Universidad Nacional Experimental del Táchira",
            "Colegio Calasanz",
            "Survival English",
            "Universidad de Los Andes",
          ],
        },
        colombia: {
          name: "Colombia",
          items: ["Active English", "FESC, Cúcuta (2005)", "Several English academies"],
        },
        unitedStates: {
          name: "United States",
          items: [
            "Randolph County Schools, North Carolina",
            "IMMERSION, New York-associated online school",
          ],
        },
      },
      remoteNote: "Remote role — teaching is performed online, not from a New York office.",
    },
    philosophy: {
      title: "Teaching for Communication, Confidence and Real Use",
      text: [
        "Christopher's teaching approach is based on the idea that language becomes meaningful when learners can use it confidently in real situations.",
        "His work combines communication, guided practice, immersion, practical vocabulary, clear learning objectives, active participation and individualized support.",
        "Rather than treating English as a collection of isolated grammar rules, he helps students connect structure, vocabulary, listening and speaking with the situations they may encounter in everyday life, education and professional environments.",
      ],
      valuesTitle: "Core Values",
      values: [
        "Practicality",
        "Communication",
        "Confidence",
        "Participation",
        "Adaptability",
        "Clarity",
        "Individual Guidance",
        "Professional Relevance",
        "Cultural Awareness",
        "Continuous Learning",
      ],
    },
    stats: {
      title: "Christopher in Numbers",
    },
    services: {
      title: "Professional Services",
    },
    survivalEnglish: {
      cta: "Explore Survival English",
      secondaryCta: "Ask About Professional Training",
      programAreasTitle: "Program Areas",
      trainingApproachTitle: "Training Approach",
      followTitle: "Follow Survival English",
    },
    contact: {
      title: "Let's Talk About Your English Goals",
      text: "Contact Christopher to discuss online English lessons, professional language training, Business English, English for logistics, specialized programs or educational collaboration.",
      whatsappOption: "WhatsApp",
      emailOption: "Email",
      whatsappMessage:
        "Hello Christopher. I visited your professional portfolio and would like information about your English lessons or training programs.",
    },
    eyebrows: {
      about: "Meet the educator",
      currentTeaching: "Active today",
      ecosystem: "How it connects",
      experience: "Career journey",
      international: "Three countries",
      services: "How he can help",
      philosophy: "Teaching philosophy",
      stats: "At a glance",
      contact: "Let's connect",
    },
    experienceExtras: {
      present: "Present",
      journeyIntro:
        "From elementary ESL classrooms in North Carolina to university continuing education and his own training venture: the path behind his teaching today.",
    },
    premium: {
      startCta: "Start Learning English",
      programs: {
        eyebrow: "English programs",
        title: "Choose the program that fits your goals",
        intro:
          "Four online bootcamps designed by Christopher to help learners communicate confidently in real-life, academic and professional situations.",
        levelsLabel: "Levels",
        formatLabel: "Format",
        areasLabel: "Focus areas",
        cta: "Ask about this program",
        whatsappMessage: "Hello Christopher. I would like information about the {program}.",
      },
      bands: {
        library: {
          eyebrow: "From the classroom to the university",
          line: "Twenty-eight years of teaching English, from primary school to university continuing education.",
        },
        travel: {
          eyebrow: "Three countries, one mission",
          line: "Classrooms in Venezuela, Colombia and the United States, now shared with learners online.",
        },
        papers: {
          eyebrow: "Lessons with a purpose",
          line: "English connected to real situations: work, study, travel and everyday conversation.",
        },
      },
      depth: {
        heroStats: {
          years: "years teaching English",
          countries: "countries: Venezuela, Colombia, USA",
          bootcamps: "online bootcamps",
          levels: "every level, beginner to proficiency",
        },
        portfolio: {
          eyebrow: "Selected work",
          title: "A teaching career built in three countries",
          intro:
            "From public schools in North Carolina to university classrooms and his own online bootcamps: the projects that shaped how Christopher teaches today.",
          sourceNote:
            "Based on Christopher's LinkedIn profile and posts, reviewed on December 11, 2026.",
        },
        books: {
          eyebrow: "Published author",
          title: "Books by Christopher on Amazon",
          intro:
            "Short reads in English, written by Christopher and published on Amazon in paperback and Kindle editions.",
          published: "Published in",
          pages: "pages",
          paperback: "Paperback on Amazon",
          kindle: "Kindle edition",
          newTab: "opens Amazon in a new tab",
          coverNote: "Cover illustrations made for this page; the original covers are on Amazon.",
        },
        trust: {
          title: "Institutions and programs in his career",
          channelCta: "Follow the Survival English channel on WhatsApp",
        },
        audience: {
          eyebrow: "Who it is for",
          title: "English for the life you are building",
          intro:
            "Christopher's bootcamps are written for real people with real goals: a new job, a new country, a better position or a trip that matters.",
        },
        method: {
          eyebrow: "How the lessons work",
          title: "A clear method, from first assessment to fluent conversation",
          intro:
            "Every program follows the same six-step approach, so learners always know where they are and what comes next.",
          levelsTitle: "Every level, A1 to C2",
          levelsNote: "Levels follow the Common European Framework of Reference (CEFR).",
        },
        credentials: {
          eyebrow: "Credentials",
          title: "Trained, licensed and bilingual",
          intro:
            "A university degree in education, a North Carolina teaching license and decades of work in two languages stand behind every lesson.",
          degree: "University degree",
          license: "Teaching license",
          languagesTitle: "Languages",
          beyondTitle: "Beyond the classroom",
          ncSchoolsTitle: "North Carolina elementary schools where he taught ESL",
          followersLabel: "followers on LinkedIn",
          connectionsLabel: "professional connections",
          reviewedOn: "As shown on his LinkedIn profile on",
        },
        faq: {
          eyebrow: "Questions",
          title: "Frequently asked questions",
          intro: "Short answers to what new students usually ask before their first class.",
          moreTitle: "Still have a question?",
          moreText: "Christopher answers personally on WhatsApp, by email and on LinkedIn.",
        },
      },
      startLearning: {
        eyebrow: "Start learning",
        title: "Ready to speak English with confidence?",
        intro:
          "Whether you are starting from zero, preparing for a job or polishing your fluency, Christopher plans each lesson around your level, your needs and your goals.",
        stepsTitle: "How to begin",
        steps: [
          {
            title: "Send a message",
            text: "Write to Christopher on WhatsApp or by email and tell him what you want to achieve with English.",
          },
          {
            title: "Talk about your goals",
            text: "Together you review your current level, your schedule and the kind of English you need.",
          },
          {
            title: "Start your lessons",
            text: "Begin online lessons adapted to your level, with practice built around real communication.",
          },
        ],
        whatsappCta: "Start on WhatsApp",
        emailCta: "Send an Email",
        badgeLabel: "years teaching English",
        linkedinTitle: "Follow his work on LinkedIn",
        linkedinText:
          "Connect with Christopher on LinkedIn to follow his professional updates, programs and teaching journey.",
      },
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
    common: {
      currentStatus: "Currently Active",
      founderStatus: "Founder · Currently Active",
      currentStatusSr: "Active status:",
      externalLinkSr: "(opens in a new tab)",
      readMore: "Read more",
      readLess: "Read less",
      present: "Present",
      remote: "Remote",
      founder: "Founder",
      toggleMenu: "Toggle navigation menu",
    },
  },
  es: {
    meta: {
      htmlLang: "es",
    },
    skipLink: "Saltar al contenido principal",
    nav: {
      about: "Acerca de",
      currentTeaching: "Actividad Docente",
      experience: "Experiencia",
      services: "Servicios",
      philosophy: "Filosofía",
      contact: "Contacto",
    },
    languageSwitcher: {
      label: "Idioma",
      switchTo: "Cambiar a inglés",
      announce: "Idioma cambiado a español",
    },
    themeToggle: {
      label: "Cambiar tema",
      switchToLight: "Cambiar a tema claro",
      switchToDark: "Cambiar a tema oscuro",
    },
    colorThemeSwitcher: {
      label: "Color de acento",
      liberty: "Azul Libertad",
      golden: "Dorado",
      azul: "Azul",
      selected: "Seleccionado",
    },
    hero: {
      eyebrow: "Educación en inglés para la comunicación real",
      headline: "Ayudando a los estudiantes a comunicarse con confianza",
      headlineAlt: "Educación práctica en inglés respaldada por 28 años de experiencia",
      description: [
        "Christopher Rodríguez es educador de inglés, especialista en ESL, diseñador curricular, emprendedor y autor publicado, con 28 años de experiencia en educación primaria, secundaria, universitaria, de adultos, corporativa y virtual.",
        "Actualmente enseña inglés en línea en IMMERSION, trabaja con estudiantes adultos a través del Decanato de Formación Permanente de la UNET y dirige Survival English, el emprendimiento educativo que fundó para ofrecer formación práctica en inglés orientada al desarrollo profesional.",
      ],
      primaryCta: "Conocer Mi Experiencia Docente",
      secondaryCta: "Contactar a Christopher",
      whatsappCta: "Consultar sobre Clases de Inglés",
      whatsappMessage:
        "Hola Christopher. Visité tu portafolio profesional y quisiera información sobre tus clases de inglés o programas de capacitación.",
      currentlyAt: "Actualmente enseña en",
      cardTitle: "Educador de Inglés · Especialista en ESL",
      cardSubtitle: "Diseñador curricular y autor publicado",
      visualLabel:
        "Tarjeta ilustrada de perfil: Christopher Rodríguez, educador de inglés, con sus tres roles docentes actuales.",
    },
    about: {
      title: "Acerca de Christopher",
      biography: [
        "Christopher Rodríguez es educador de inglés, especialista en ESL, diseñador curricular, emprendedor y autor publicado, con 28 años de experiencia en la enseñanza de idiomas.",
        "Su trayectoria profesional incluye educación primaria, secundaria, universitaria, formación de adultos, entornos de aprendizaje en línea y programas de capacitación profesional.",
        "Ha trabajado con estudiantes e instituciones educativas vinculadas a Venezuela, Colombia y Estados Unidos.",
        "Actualmente enseña inglés en línea en IMMERSION, una escuela estadounidense de inglés en línea asociada con Nueva York. También continúa activo en la Universidad Nacional Experimental del Táchira mediante su Decanato de Formación Permanente, donde trabaja con estudiantes adultos de Inglés Nivel 4.",
        "Junto con sus funciones institucionales, continúa dirigiendo Survival English, el emprendimiento educativo que fundó hacia 2010. Mediante Survival English, crea programas prácticos de idiomas, bootcamps intensivos y formación especializada relacionada con inglés empresarial, logística, envíos y recepción, comunicación laboral y situaciones profesionales reales.",
        "Christopher es Licenciado en Educación con especialización en Inglés por la Universidad de Los Andes. Su trayectoria profesional también incluye una licencia para la enseñanza de ESL emitida por el Consejo de Educación de Carolina del Norte.",
        "Durante una etapa anterior de su carrera, enseñó inglés como segunda lengua en escuelas primarias pertenecientes a Randolph County Schools, en Carolina del Norte. También ha trabajado en educación virtual en Colombia, educación secundaria en el Colegio Calasanz e inglés para Negocios y Comercio Internacional en FESC.",
        "Su filosofía docente enfatiza la comunicación, la inmersión, la participación, la aplicación práctica, la orientación individualizada y la confianza del estudiante.",
        "Además de su trabajo educativo, Christopher es autor de obras literarias como “Letters to an Impossible Love”, “Romantic Adventures of an English Knight” y “Luna, la chica del Jardín”.",
      ],
      shortBio:
        "Christopher Rodríguez es educador de inglés y especialista en ESL con 28 años de experiencia. Actualmente enseña mediante IMMERSION y la UNET mientras dirige Survival English, su emprendimiento independiente de capacitación profesional en inglés.",
      mediumBio: [
        "Christopher Rodríguez es educador de inglés, especialista en ESL, diseñador curricular y autor publicado, con 28 años de experiencia profesional.",
        "Actualmente enseña inglés en línea en IMMERSION, trabaja con estudiantes adultos mediante el Decanato de Formación Permanente de la UNET y continúa desarrollando programas prácticos orientados al entorno profesional a través de Survival English, el emprendimiento educativo que fundó hacia 2010.",
        "Su experiencia abarca educación primaria, secundaria, universitaria, de adultos, corporativa y virtual en Venezuela, Colombia y Estados Unidos.",
      ],
      publicationsTitle: "Obras Publicadas",
      linkedinCta: "Conectar en LinkedIn",
      linkedinAriaLabel: "Abrir el perfil de LinkedIn de Christopher Rodríguez",
    },
    currentTeaching: {
      title: "Actividad Docente Actual",
      subtitle:
        "Tres roles educativos activos unidos por un mismo propósito: ayudar a los estudiantes a utilizar el inglés con confianza en situaciones reales.",
      introduction: [
        "Christopher combina actualmente la educación internacional en línea, la formación universitaria continua y la capacitación profesional independiente en inglés.",
        "Su trabajo actual le permite enseñar a distintos tipos de estudiantes mediante metodologías prácticas, comunicativas y centradas en el alumno.",
      ],
      focusLabel: "Enfoque docente",
      learnMore: "Saber más",
      showLess: "Ver menos",
      visitWebsite: "Visitar sitio web",
      aboutInstitution: "Acerca de la institución",
    },
    ecosystem: {
      title: "Un Educador, Tres Entornos Activos de Aprendizaje",
      description: [
        "La actividad docente actual de Christopher conecta tres entornos educativos complementarios:",
        "IMMERSION amplía su experiencia internacional en enseñanza en línea.",
        "La UNET vincula su trabajo con la formación universitaria continua para adultos.",
        "Survival English le permite diseñar e impartir programas independientes, especializados y orientados al inglés profesional.",
      ],
      nodes: {
        immersion: { name: "IMMERSION", focus: "Enseñanza Internacional en Línea" },
        unet: { name: "UNET", focus: "Formación Universitaria Continua" },
        survivalEnglish: {
          name: "Survival English",
          focus: "Capacitación Profesional Independiente",
        },
      },
      centerLabel: "Christopher Rodríguez",
    },
    experience: {
      title: "Línea de Tiempo Profesional",
      currentGroupTitle: "Roles Actuales",
      previousGroupTitle: "Experiencia Anterior",
    },
    internationalExperience: {
      title: "Una Trayectoria Docente Internacional",
      description: [
        "La trayectoria profesional de Christopher conecta experiencias educativas en Venezuela, Colombia y Estados Unidos.",
        "Su experiencia incluye enseñanza presencial, instrucción de ESL en educación primaria, educación secundaria, formación universitaria continua, enseñanza de inglés en línea, inglés empresarial, inglés para comercio internacional y capacitación profesional independiente.",
      ],
      countries: {
        venezuela: {
          name: "Venezuela",
          items: [
            "Universidad Nacional Experimental del Táchira",
            "Colegio Calasanz",
            "Survival English",
            "Universidad de Los Andes",
          ],
        },
        colombia: {
          name: "Colombia",
          items: ["Active English", "FESC, Cúcuta (2005)", "Varias academias de inglés"],
        },
        unitedStates: {
          name: "Estados Unidos",
          items: [
            "Randolph County Schools, Carolina del Norte",
            "IMMERSION, escuela en línea asociada con Nueva York",
          ],
        },
      },
      remoteNote:
        "Rol remoto — la enseñanza se realiza en línea, no desde una oficina en Nueva York.",
    },
    philosophy: {
      title: "Enseñar para Comunicar, Ganar Confianza y Utilizar el Idioma",
      text: [
        "El enfoque docente de Christopher parte de la idea de que un idioma adquiere verdadero significado cuando los estudiantes pueden utilizarlo con confianza en situaciones reales.",
        "Su trabajo combina comunicación, práctica guiada, inmersión, vocabulario práctico, objetivos claros de aprendizaje, participación activa y acompañamiento individualizado.",
        "En lugar de tratar el inglés como una colección de reglas gramaticales aisladas, ayuda a los estudiantes a conectar estructuras, vocabulario, comprensión auditiva y expresión oral con situaciones que pueden encontrar en la vida cotidiana, la educación y los entornos profesionales.",
      ],
      valuesTitle: "Valores Fundamentales",
      values: [
        "Practicidad",
        "Comunicación",
        "Confianza",
        "Participación",
        "Adaptabilidad",
        "Claridad",
        "Orientación Individual",
        "Relevancia Profesional",
        "Conciencia Cultural",
        "Aprendizaje Continuo",
      ],
    },
    stats: {
      title: "Christopher en Números",
    },
    services: {
      title: "Servicios Profesionales",
    },
    survivalEnglish: {
      cta: "Conocer Survival English",
      secondaryCta: "Consultar sobre Capacitación Profesional",
      programAreasTitle: "Áreas de Programas",
      trainingApproachTitle: "Enfoque de Capacitación",
      followTitle: "Seguir a Survival English",
    },
    contact: {
      title: "Conversemos sobre tus Objetivos con el Inglés",
      text: "Contacta a Christopher para conversar sobre clases de inglés en línea, capacitación lingüística profesional, inglés empresarial, inglés para logística, programas especializados o colaboración educativa.",
      whatsappOption: "WhatsApp",
      emailOption: "Correo electrónico",
      whatsappMessage:
        "Hola Christopher. Visité tu portafolio profesional y quisiera información sobre tus clases de inglés o programas de capacitación.",
    },
    eyebrows: {
      about: "Conoce al educador",
      currentTeaching: "Activo hoy",
      ecosystem: "Cómo se conecta",
      experience: "Trayectoria profesional",
      international: "Tres países",
      services: "Cómo puede ayudarte",
      philosophy: "Filosofía docente",
      stats: "En cifras",
      contact: "Conversemos",
    },
    experienceExtras: {
      present: "Actualidad",
      journeyIntro:
        "De las aulas de ESL de primaria en Carolina del Norte a la educación continua universitaria y su propio emprendimiento de formación: el camino detrás de su docencia actual.",
    },
    premium: {
      startCta: "Empieza a aprender inglés",
      programs: {
        eyebrow: "Programas de inglés",
        title: "Elige el programa que encaja con tus metas",
        intro:
          "Cuatro bootcamps en línea diseñados por Christopher para ayudarte a comunicarte con seguridad en situaciones reales, académicas y profesionales.",
        levelsLabel: "Niveles",
        formatLabel: "Modalidad",
        areasLabel: "Áreas de enfoque",
        cta: "Consultar por este programa",
        whatsappMessage: "Hola Christopher. Me gustaría recibir información sobre el {program}.",
      },
      bands: {
        library: {
          eyebrow: "Del aula a la universidad",
          line: "Veintiocho años enseñando inglés, desde la primaria hasta la educación continua universitaria.",
        },
        travel: {
          eyebrow: "Tres países, una misión",
          line: "Aulas en Venezuela, Colombia y Estados Unidos, hoy al alcance de estudiantes en línea.",
        },
        papers: {
          eyebrow: "Clases con propósito",
          line: "Inglés conectado con situaciones reales: trabajo, estudios, viajes y conversación cotidiana.",
        },
      },
      depth: {
        heroStats: {
          years: "años enseñando inglés",
          countries: "países: Venezuela, Colombia, EE. UU.",
          bootcamps: "bootcamps en línea",
          levels: "todos los niveles, de principiante a dominio",
        },
        portfolio: {
          eyebrow: "Trabajo destacado",
          title: "Una trayectoria docente construida en tres países",
          intro:
            "De las escuelas públicas de Carolina del Norte a las aulas universitarias y sus propios bootcamps en línea: los proyectos que formaron la manera en que Christopher enseña hoy.",
          sourceNote:
            "Basado en el perfil y las publicaciones de LinkedIn de Christopher, revisados el 11 de diciembre de 2026.",
        },
        books: {
          eyebrow: "Autor publicado",
          title: "Libros de Christopher en Amazon",
          intro:
            "Lecturas breves en inglés, escritas por Christopher y publicadas en Amazon en tapa blanda y Kindle.",
          published: "Publicado en",
          pages: "páginas",
          paperback: "Tapa blanda en Amazon",
          kindle: "Edición Kindle",
          newTab: "abre Amazon en una pestaña nueva",
          coverNote:
            "Portadas ilustrativas hechas para esta página; las originales están en Amazon.",
        },
        trust: {
          title: "Instituciones y programas de su trayectoria",
          channelCta: "Sigue el canal de Survival English en WhatsApp",
        },
        audience: {
          eyebrow: "Para quién es",
          title: "Inglés para la vida que estás construyendo",
          intro:
            "Los bootcamps de Christopher están pensados para personas reales con metas reales: un nuevo trabajo, un nuevo país, un mejor puesto o un viaje importante.",
        },
        method: {
          eyebrow: "Cómo son las clases",
          title: "Un método claro, de la primera evaluación a la conversación fluida",
          intro:
            "Todos los programas siguen el mismo enfoque de seis pasos, para que cada estudiante sepa siempre dónde está y qué viene después.",
          levelsTitle: "Todos los niveles, de A1 a C2",
          levelsNote: "Los niveles siguen el Marco Común Europeo de Referencia (MCER).",
        },
        credentials: {
          eyebrow: "Credenciales",
          title: "Formado, certificado y bilingüe",
          intro:
            "Un título universitario en educación, una licencia docente de Carolina del Norte y décadas de trabajo en dos idiomas respaldan cada clase.",
          degree: "Título universitario",
          license: "Licencia docente",
          languagesTitle: "Idiomas",
          beyondTitle: "Más allá del aula",
          ncSchoolsTitle: "Escuelas primarias de Carolina del Norte donde enseñó ESL",
          followersLabel: "seguidores en LinkedIn",
          connectionsLabel: "contactos profesionales",
          reviewedOn: "Según su perfil de LinkedIn al",
        },
        faq: {
          eyebrow: "Preguntas",
          title: "Preguntas frecuentes",
          intro:
            "Respuestas breves a lo que suelen preguntar los nuevos estudiantes antes de su primera clase.",
          moreTitle: "¿Te queda alguna duda?",
          moreText: "Christopher responde personalmente por WhatsApp, por correo y en LinkedIn.",
        },
      },
      startLearning: {
        eyebrow: "Empieza a aprender",
        title: "¿Listo para hablar inglés con confianza?",
        intro:
          "Tanto si empiezas desde cero como si te preparas para un trabajo o quieres pulir tu fluidez, Christopher planifica cada clase según tu nivel, tus necesidades y tus objetivos.",
        stepsTitle: "Cómo empezar",
        steps: [
          {
            title: "Envía un mensaje",
            text: "Escríbele a Christopher por WhatsApp o por correo y cuéntale qué quieres lograr con el inglés.",
          },
          {
            title: "Habla de tus objetivos",
            text: "Juntos revisan tu nivel actual, tu horario y el tipo de inglés que necesitas.",
          },
          {
            title: "Comienza tus clases",
            text: "Empieza clases en línea adaptadas a tu nivel, con práctica centrada en la comunicación real.",
          },
        ],
        whatsappCta: "Empezar por WhatsApp",
        emailCta: "Enviar un correo",
        badgeLabel: "años enseñando inglés",
        linkedinTitle: "Sigue su trabajo en LinkedIn",
        linkedinText:
          "Conecta con Christopher en LinkedIn para seguir sus novedades profesionales, sus programas y su trayectoria docente.",
      },
    },
    footer: {
      rights: "Todos los derechos reservados.",
      backToTop: "Volver arriba",
    },
    common: {
      currentStatus: "Actualmente Activo",
      founderStatus: "Fundador · Actualmente Activo",
      currentStatusSr: "Estado activo:",
      externalLinkSr: "(se abre en una pestaña nueva)",
      readMore: "Leer más",
      readLess: "Leer menos",
      present: "Actualidad",
      remote: "Remoto",
      founder: "Fundador",
      toggleMenu: "Alternar menú de navegación",
    },
  },
} as const;
