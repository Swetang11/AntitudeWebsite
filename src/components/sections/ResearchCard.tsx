import { motion } from 'framer-motion';
import { FileText, Download, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Research } from '../../types';
import { Badge } from '../ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { staggerItem } from '../../animations/variants';

export function ResearchCard({ research }: { research: Research }) {
  return (
    <motion.article
      variants={staggerItem}
      className="group flex h-full flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-secondary-100 transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-secondary-800 dark:ring-secondary-700 sm:p-6"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/20 sm:h-14 sm:w-14">
        <FileText className="h-6 w-6 text-primary-600 sm:h-7 sm:w-7" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{research.category}</Badge>
          {research.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-secondary-900 line-clamp-2 transition-colors group-hover:text-primary-600 dark:text-white">
          <Link to={`/research/${research.slug}`}>{research.title}</Link>
        </h3>

        <p className="mt-2 text-sm leading-6 text-secondary-600 line-clamp-3 dark:text-secondary-400">
          {research.abstract}
        </p>

        <div className="mt-auto flex flex-col gap-3 pt-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary-400">
            <span className="max-w-full truncate">
              {research.authors[0]}
              {research.authors.length > 1 ? ` +${research.authors.length - 1}` : ''}
            </span>
            <span>{formatDate(research.publishDate)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {research.readTime} min
            </span>
          </div>

          <a
            href={research.pdfUrl}
            className="inline-flex min-h-9 w-fit items-center gap-1 rounded-lg px-1 text-xs font-semibold text-primary-600 hover:underline dark:text-primary-400"
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            <Download className="h-3 w-3" /> PDF
          </a>
        </div>
      </div>
    </motion.article>
  );
}
