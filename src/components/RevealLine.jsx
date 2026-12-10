import { motion } from "framer-motion";

// Fade + slide-up reveal used for headline lines, eyebrows and lead paragraphs
// throughout the site (the `.home-reveal-line` / `.eyebrow` elements).
export default function RevealLine({ as = "span", className = "", delay = 0, y = 16, x = 0, children, ...rest }) {
  const MotionTag = motion[as] ?? motion.span;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
