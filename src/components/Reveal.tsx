import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, fadeLeft, fadeRight, scaleIn, viewportOnce } from "../lib/motion";

type Direction = "up" | "left" | "right" | "scale";

const map: Record<Direction, Variants> = {
  up: fadeUp,
  left: fadeLeft,
  right: fadeRight,
  scale: scaleIn,
};

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  as = "div",
  className,
  style,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  as?: "div" | "section" | "article" | "li";
  className?: string;
  style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  const variants = reduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } }
    : map[direction];

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay: delay / 1000 }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}
