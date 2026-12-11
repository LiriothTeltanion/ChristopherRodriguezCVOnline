import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { EditorialImageId } from "../data/editorialImages";
import { EditorialImage } from "./EditorialImage";
import { Reveal } from "./Reveal";

type PhotoBandProps = {
  image: EditorialImageId;
  eyebrow: string;
  line: string;
  align?: "start" | "end";
};

/**
 * Full-width editorial photo band between sections, with a slow parallax
 * drift and a short line of copy on a navy veil. The photo is decorative
 * (empty alt): the line of text carries the meaning.
 */
export function PhotoBand({ image, eyebrow, line, align = "start" }: PhotoBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="photo-band relative isolate overflow-hidden">
      <motion.div className="absolute inset-[-10%_0]" style={reduceMotion ? undefined : { y }}>
        <EditorialImage
          id={image}
          decorative
          sizes="100vw"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          align === "end"
            ? "bg-[linear-gradient(270deg,rgba(6,20,43,0.88)_0%,rgba(6,20,43,0.55)_45%,rgba(6,20,43,0.1)_100%)]"
            : "bg-[linear-gradient(90deg,rgba(6,20,43,0.88)_0%,rgba(6,20,43,0.55)_45%,rgba(6,20,43,0.1)_100%)]"
        }`}
      />
      <div
        className={`container-page relative flex min-h-[18rem] items-center py-16 sm:min-h-[22rem] ${
          align === "end" ? "justify-end text-right" : ""
        }`}
      >
        <Reveal className="max-w-xl">
          <p className="eyebrow" style={{ color: "var(--highlight-on-ink)" }}>
            {eyebrow}
          </p>
          <p className="mt-4 font-display text-2xl leading-snug font-semibold text-white sm:text-[2.1rem]">
            {line}
          </p>
        </Reveal>
      </div>
    </div>
  );
}
