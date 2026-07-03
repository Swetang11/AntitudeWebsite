import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { Testimonial } from '../../types';
import { staggerItem } from '../../animations/variants';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div variants={staggerItem} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-secondary-100 dark:bg-secondary-800 dark:ring-secondary-700">
      <Quote className="h-8 w-8 text-primary-200 dark:text-primary-800" />
      <p className="mt-3 text-secondary-700 dark:text-secondary-300 italic flex-1">"{testimonial.quote}"</p>
      <div className="mt-6 flex items-center gap-3">
        <img src={testimonial.avatar} alt={testimonial.author} className="h-10 w-10 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-secondary-900 dark:text-white">{testimonial.author}</p>
          <p className="text-xs text-secondary-500 dark:text-secondary-400">{testimonial.role} · {testimonial.company}</p>
        </div>
      </div>
    </motion.div>
  );
}
