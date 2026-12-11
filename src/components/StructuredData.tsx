import { useApp } from "../context/AppContext";
import { faqItems } from "../data/linkedinProfile";
import { profile } from "../data/profile";
import { publishedBooks } from "../data/books";
import { programs } from "../data/programs";
import { languageUrls, SITE_URL } from "../data/seo";

const PERSON_ID = `${SITE_URL}#person`;
const ORGANIZATION_ID = `${SITE_URL}#survival-english`;

/**
 * JSON-LD built from the same data the page renders, in the active language:
 * Survival English as an EducationalOrganization with its bootcamps as
 * courses, his Amazon books as Book nodes, and the visible questions as an
 * FAQPage. The Person and WebSite
 * nodes live in index.html so they are present before any script runs.
 * No ratings, reviews or prices are declared: none have been published.
 */
export default function StructuredData() {
  const { lang } = useApp();

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": ORGANIZATION_ID,
        name: "Survival English",
        description:
          lang === "en"
            ? "Online English bootcamps founded by Christopher Rodríguez in San Cristóbal, Venezuela, taught through Google Meet for every level from A1 to C2."
            : "Bootcamps de inglés en línea fundados por Christopher Rodríguez en San Cristóbal, Venezuela, impartidos por Google Meet para todos los niveles de A1 a C2.",
        url: languageUrls[lang],
        foundingDate: "2010",
        founder: { "@id": PERSON_ID },
        areaServed: "Online",
        knowsLanguage: ["en", "es"],
        email: profile.contact.email,
        telephone: profile.contact.whatsappNumberDisplay,
        sameAs: [
          profile.whatsappChannelUrl,
          "https://www.youtube.com/@Inglesdesupervivencia/featured",
          "https://www.tiktok.com/@inglesdesupervivencia",
          "https://www.instagram.com/inglesdesupervivencia/",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: lang === "en" ? "Online English bootcamps" : "Bootcamps de inglés en línea",
          itemListElement: programs.map((program) => ({
            "@type": "Course",
            "@id": `${SITE_URL}#${program.id}`,
            name: program.name,
            description: program.tagline[lang],
            provider: { "@id": ORGANIZATION_ID },
            instructor: { "@id": PERSON_ID },
            inLanguage: "en",
            ...(program.levels ? { educationalLevel: program.levels } : {}),
            teaches: program.areas.map((area) => area[lang]),
            hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online" },
          })),
        },
      },
      ...publishedBooks.map((book) => ({
        "@type": "Book",
        "@id": `${SITE_URL}#${book.id}`,
        name: book.title,
        alternativeHeadline: book.subtitle,
        author: { "@id": PERSON_ID },
        datePublished: book.datePublished,
        inLanguage: "en",
        description: book.summary[lang],
        url: book.amazonUrl,
        workExample: [
          {
            "@type": "Book",
            bookFormat: "https://schema.org/Paperback",
            isbn: book.isbn,
            numberOfPages: Number(book.pages),
            url: book.amazonUrl,
          },
          { "@type": "Book", bookFormat: "https://schema.org/EBook", url: book.kindleUrl },
        ],
      })),
      {
        "@type": "FAQPage",
        "@id": `${languageUrls[lang]}#faq`,
        inLanguage: lang,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question[lang],
          acceptedAnswer: { "@type": "Answer", text: item.answer[lang] },
        })),
      },
    ],
  };

  // Escape "<" so the JSON can never close the script element early.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
