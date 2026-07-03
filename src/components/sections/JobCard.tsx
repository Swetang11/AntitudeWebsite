import { motion } from 'framer-motion';
import { MapPin, Clock, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Job } from '../../types';
import { Badge } from '../ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { staggerItem } from '../../animations/variants';

export function JobCard({ job }: { job: Job }) {
  return (
    <motion.article variants={staggerItem} className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-secondary-100 transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-secondary-800 dark:ring-secondary-700 sm:flex-row sm:items-start">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/20">
        <Briefcase className="h-6 w-6 text-primary-600" />
      </div>
      <div className="flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 transition-colors">{job.title}</h3>
            <p className="text-sm text-secondary-500 dark:text-secondary-400">{job.department}</p>
          </div>
          {job.salaryRange && <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">{job.salaryRange}</span>}
        </div>
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-secondary-500 dark:text-secondary-400">
          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{job.type}</span>
          <span>Posted {formatDate(job.postedDate)}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="secondary">{job.level}</Badge>
          <Badge variant="outline">{job.type}</Badge>
        </div>
      </div>
      <Link to={`/careers/${job.slug}`} className="shrink-0 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700">Apply Now</Link>
    </motion.article>
  );
}
