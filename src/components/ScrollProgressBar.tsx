import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Thin brand-gold scroll progress indicator pinned to the top viewport edge.
 * Uses compositor-only scaleX transform for smooth 60fps tracking.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#E5A00D] via-[#FDB415] to-[#FFD266] shadow-[0_0_10px_rgba(253,180,21,0.45)]"
      />
    </div>
  );
}
