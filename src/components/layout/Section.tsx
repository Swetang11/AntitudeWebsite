import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: 'white' | 'gray' | 'gradient' | 'none';
}

const backgrounds = {
  white: 'bg-white dark:bg-secondary-900',
  gray: 'bg-secondary-50 dark:bg-secondary-800/50',
  gradient: 'bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-secondary-900 dark:via-secondary-900 dark:to-secondary-800',
  none: '',
};

export function Section({ children, className, id, background = 'white' }: SectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      id={id}
      className={cn(
        'py-16 md:py-20 lg:py-24',
        backgrounds[background],
        className
      )}
    >
      {children}
    </motion.section>
  );
}
