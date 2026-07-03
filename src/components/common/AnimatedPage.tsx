import { motion } from 'framer-motion';
import { pageTransition } from '../../animations/variants';
import type { ReactNode } from 'react';

export function AnimatedPage({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={pageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}
