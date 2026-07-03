import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '../../types';
import { Badge } from '../ui/Badge';
import { staggerItem } from '../../animations/variants';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div variants={staggerItem} className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-secondary-100 transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-secondary-800 dark:ring-secondary-700">
      <div className="relative h-52 overflow-hidden">
        <img src={service.image} alt={service.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <Badge variant="primary" className="absolute bottom-3 left-3">{service.category}</Badge>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-secondary-900 dark:text-white">{service.title}</h3>
        <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-400 line-clamp-2">{service.shortDescription}</p>
        <ul className="mt-4 space-y-1">
          {service.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-secondary-500 dark:text-secondary-400">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
              {f}
            </li>
          ))}
        </ul>
        <Link to={`/services/${service.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition hover:gap-2 dark:text-primary-400">
          Learn More <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  );
}
