import { motion } from 'framer-motion';
import type { Statistic } from '../../types';
import { staggerItem } from '../../animations/variants';

export function StatCard({ stat }: { stat: Statistic }) {
  return (
    <motion.div variants={staggerItem} className="text-center">
      <p className="text-4xl font-black text-primary-600 dark:text-primary-400">
        {stat.prefix}{stat.value}{stat.suffix}
      </p>
      <p className="mt-1 text-sm font-medium text-secondary-600 dark:text-secondary-400">{stat.label}</p>
    </motion.div>
  );
}
