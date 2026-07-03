import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { News } from '../../types';
import { Badge } from '../ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { staggerItem } from '../../animations/variants';

export function NewsCard({ news, featured = false }: { news: News; featured?: boolean }) {
  return (
    <motion.article
      variants={staggerItem}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-secondary-100 transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-secondary-800 dark:ring-secondary-700 ${featured ? 'lg:col-span-2' : ''}`}
    >
      <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[16/10] sm:aspect-[16/9]'}`}>
        <img src={news.imageUrl} alt={news.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {news.featured && <Badge variant="primary" className="absolute left-3 top-3">Featured</Badge>}
        <Badge className="absolute bottom-3 left-3">{news.category}</Badge>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs text-secondary-400">{formatDate(news.publishDate)}</p>
        <h3 className="mt-2 text-base font-bold leading-snug text-secondary-900 line-clamp-2 transition-colors group-hover:text-primary-600 dark:text-white">{news.title}</h3>
        <p className="mt-2 text-sm leading-6 text-secondary-600 line-clamp-3 dark:text-secondary-400 sm:line-clamp-2">{news.excerpt}</p>
        <Link to={`/news/${news.slug}`} className="mt-auto inline-flex min-h-9 w-fit items-center pt-4 text-xs font-semibold text-primary-600 hover:underline dark:text-primary-400">Read More</Link>
      </div>
    </motion.article>
  );
}
