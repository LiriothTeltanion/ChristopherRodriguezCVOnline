import type { CSSProperties } from "react";
import { BookOpen, CalendarDays, ExternalLink } from "lucide-react";
import { useApp } from "../context/AppContext";
import { publishedBooks, type PublishedBook } from "../data/books";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** A typographic cover drawn in CSS; it does not reproduce the real artwork. */
function BookCover({ book }: { book: PublishedBook }) {
  const style = {
    "--cover-bg": book.cover.background,
    "--cover-accent": book.cover.accent,
    "--cover-ink": book.cover.ink,
  } as CSSProperties;

  return (
    <div className="book-cover" style={style} aria-hidden="true">
      <span className="book-cover__spine" />
      <span className="book-cover__frame">
        <span className="book-cover__star">★</span>
        <span className="book-cover__title">{book.title}</span>
        <span className="book-cover__rule" />
        <span className="book-cover__subtitle">{book.subtitle}</span>
        <span className="book-cover__author">{book.author}</span>
      </span>
    </div>
  );
}

/**
 * Christopher's books on Amazon, with links to the paperback and Kindle
 * editions. Only titles confirmed as his are listed (see data/books.ts).
 */
export default function BooksSection() {
  const { t, lang } = useApp();
  const copy = t.premium.depth.books;

  return (
    <section id="books" className="section band-muted py-24" aria-labelledby="books-title">
      <div className="container-page">
        <SectionHeading id="books-title" eyebrow={copy.eyebrow} title={copy.title} align="center">
          <p className="lead mx-auto mt-6 max-w-2xl">{copy.intro}</p>
        </SectionHeading>

        <ul className="mt-14 grid gap-8 lg:grid-cols-2">
          {publishedBooks.map((book, index) => (
            <li key={book.id}>
              <Reveal delay={index * 0.08} className="h-full">
                <article
                  className="card card-hover grid h-full gap-6 p-6 sm:grid-cols-[11rem_1fr] sm:p-8"
                  aria-labelledby={`book-${book.id}`}
                >
                  <BookCover book={book} />
                  <div className="flex flex-col">
                    <h3
                      id={`book-${book.id}`}
                      className="font-display text-2xl font-semibold leading-tight text-[var(--text)]"
                    >
                      {book.title}
                    </h3>
                    <p className="mt-1 text-sm italic text-[var(--highlight)]">{book.subtitle}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--text-muted)]">
                      <li className="inline-flex items-center gap-1.5">
                        <CalendarDays size={15} aria-hidden="true" />
                        <span>
                          <span className="sr-only">{copy.published} </span>
                          <time dateTime={book.datePublished}>{book.year}</time>
                        </span>
                      </li>
                      <li className="inline-flex items-center gap-1.5">
                        <BookOpen size={15} aria-hidden="true" />
                        {book.formats[lang]} · {book.pages} {copy.pages}
                      </li>
                    </ul>
                    <p className="mt-4 text-[var(--text)]">{book.summary[lang]}</p>
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      <a
                        href={book.amazonUrl}
                        className="btn btn-navy"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {copy.paperback}
                        <ExternalLink size={16} aria-hidden="true" />
                        <span className="sr-only">
                          {" "}
                          — {book.title} ({copy.newTab})
                        </span>
                      </a>
                      <a
                        href={book.kindleUrl}
                        className="btn btn-secondary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {copy.kindle}
                        <ExternalLink size={16} aria-hidden="true" />
                        <span className="sr-only">
                          {" "}
                          — {book.title} ({copy.newTab})
                        </span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-[var(--text-muted)]">
          {copy.coverNote}
        </p>
      </div>
    </section>
  );
}
