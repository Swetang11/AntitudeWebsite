import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { Partner } from '../../types';
import { Badge } from '../ui/Badge';
import { staggerItem } from '../../animations/variants';

export function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <motion.div variants={staggerItem} className="group flex flex-col items-center rounded-2xl bg-white p-6 shadow-sm ring-1 ring-secondary-100 transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-secondary-800 dark:ring-secondary-700 text-center">
      <div className="flex h-20 w-32 items-center justify-center rounded-xl bg-secondary-50 p-4 dark:bg-secondary-700">
        <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain" loading="lazy" />
      </div>
      <h3 className="mt-4 font-bold text-secondary-900 dark:text-white">{partner.name}</h3>
      <Badge variant="secondary" className="mt-2">{partner.partnershipType}</Badge>
      <p className="mt-3 text-sm text-secondary-600 dark:text-secondary-400 line-clamp-2">{partner.description}</p>
      <a href={partner.website} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:underline dark:text-primary-400">
        Visit Website <ExternalLink className="h-3 w-3" />
      </a>
    </motion.div>
  );
}
