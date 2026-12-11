import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  align?: "start" | "center";
  onInk?: boolean;
  children?: ReactNode;
};

/**
 * Shared section header: a small starred eyebrow, a serif title and the
 * red/navy title rule. The eyebrow is plain text placed before the heading,
 * so screen readers hear "Career journey" and then the real h2.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  align = "start",
  onInk = false,
  children,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow" style={onInk ? { color: "var(--highlight-on-ink)" } : undefined}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className="section-title mt-3"
        style={onInk ? { color: "var(--text-on-ink)" } : undefined}
      >
        {title}
      </h2>
      <span aria-hidden="true" className={`title-rule ${centered ? "mx-auto" : ""}`} />
      {children}
    </Reveal>
  );
}
