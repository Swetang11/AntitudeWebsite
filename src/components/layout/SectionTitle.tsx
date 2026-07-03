import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
  overline?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  descriptionClassName?: string;
  overlineClassName?: string;
}

export function SectionTitle({
  title,
  subtitle,
  description,
  overline,
  align = 'center',
  className,
  descriptionClassName,
  overlineClassName,
}: SectionTitleProps) {
  const textAlign = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn('mb-12 lg:mb-16', textAlign[align], className)}
    >
      {overline && (
        <p className={cn('mb-3 text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400', overlineClassName)}>
          {overline}
        </p>
      )}
      <h2 className="text-3xl font-bold text-foreground md:text-4xl">
        {title}
      </h2>
      {(description || subtitle) && (
        <p className={cn('mt-4 text-lg text-foreground-muted max-w-2xl mx-auto', descriptionClassName)}>
          {description || subtitle}
        </p>
      )}
    </motion.div>
  );
}
