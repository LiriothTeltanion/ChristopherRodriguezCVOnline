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
 * Section headings use a serif title and a decorative rule. Existing callers
 * may still supply an eyebrow while the title remains the accessible label.
 */
export function SectionHeading({
  id,
  title,
  align = "start",
  onInk = false,
  children,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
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
