import { motion } from 'framer-motion';
import { Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Blog } from '../../types';
import { Badge } from '../ui/Badge';
import { formatDate } from '../../utils/formatDate';
import { staggerItem } from '../../animations/variants';

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <motion.article variants={staggerItem} className="group flex flex-col rounded-2xl bg-white shadow-sm ring-1 ring-secondary-100 overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-secondary-800 dark:ring-secondary-700">
      <div className="relative h-48 overflow-hidden">
        <img src={blog.imageUrl} alt={blog.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <Badge variant="primary" className="absolute bottom-3 left-3">{blog.category}</Badge>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-xs text-secondary-500 dark:text-secondary-400">
          <span className="flex items-center gap-1"><User className="h-3 w-3" />{blog.author.name}</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{blog.readTime} min read</span>
        </div>
        <h3 className="mt-2 text-base font-bold text-secondary-900 dark:text-white line-clamp-2 group-hover:text-primary-600 transition-colors">{blog.title}</h3>
        <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-400 line-clamp-2 flex-1">{blog.excerpt}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-secondary-400">{formatDate(blog.publishDate)}</span>
          <Link to={`/blog/${blog.slug}`} className="text-xs font-semibold text-primary-600 hover:underline dark:text-primary-400">Read More</Link>
        </div>
      </div>
    </motion.article>
  );
}
