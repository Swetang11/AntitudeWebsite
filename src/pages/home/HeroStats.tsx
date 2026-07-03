import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

const stats = [
  { value: 150, suffix: '+', label: 'AI Models Deployed' },
  { value: 98, suffix: '%', label: 'Client Retention' },
  { value: 24, suffix: '', label: 'Countries Served' },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      type: 'spring',
      stiffness: 80,
      damping: 18,
      staggerChildren: 0.25,
      delayChildren: 0.6,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 180, damping: 14 },
  },
};

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (latest) => Math.round(latest));
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(motionVal, value, {
      duration: 2,
      ease: 'easeOut',
    });
    return controls.stop;
  }, [isInView, motionVal, value]);

  useEffect(() => {
    const unsubscribe = rounded.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = `${latest}${suffix}`;
      }
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function HeroStats() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 bg-white/60 dark:bg-secondary-800/60 backdrop-blur-xl border border-white/80 dark:border-secondary-700/80 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group"
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Animated bottom border glow */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 1.5, ease: 'easeOut' }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500 to-transparent origin-center"
      />

      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={itemVariants}
          whileHover={{ scale: 1.08, transition: { type: 'spring', stiffness: 300 } }}
          className="relative z-10 cursor-default"
        >
          <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-secondary-900 to-secondary-700 dark:from-white dark:to-secondary-300">
            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
          </div>
          <div className="mt-1 text-sm font-medium text-secondary-600 dark:text-secondary-400 uppercase tracking-wider text-[11px]">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
