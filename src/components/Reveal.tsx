import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in pixels before the element settles. */
  distance?: number;
};

/**
 * Fades and lifts its content the first time it scrolls into view.
 * MotionConfig reducedMotion="user" (App.tsx) turns the movement off for
 * people who ask their system for reduced motion.
 */
export function Reveal({ children, className, delay = 0, distance = 24 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
