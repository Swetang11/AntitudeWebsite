import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { blogs } from '../../services/mock/data';

export function BlogSection() {
  return (
    <Section background="gray">
      <Container>
        <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            title="Latest from Our Blog"
            subtitle="Insights and expertise from our team"
            align="left"
            className="mb-0 max-w-2xl"
            descriptionClassName="mx-0 text-base leading-7"
          />
          <Link
            to="/blog"
            className="hidden min-h-11 shrink-0 items-center justify-center gap-1 rounded-xl border border-primary-200 px-4 text-sm font-semibold text-primary-600 transition hover:border-primary-600 hover:bg-primary-50 dark:border-primary-900/50 dark:text-primary-400 dark:hover:bg-primary-900/20 md:inline-flex"
          >
            View all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mx-auto grid max-w-sm gap-4 px-2 sm:max-w-none sm:grid-cols-2 sm:px-0 lg:grid-cols-3 lg:gap-4">
          {blogs.slice(0, 3).map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Link to={`/blog/${blog.slug}`} className="block h-full">
                <Card hover padding="none" className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9]">
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <CardContent className="flex flex-1 flex-col p-4">
                    <Badge variant="secondary" size="sm" className="mb-3">
                      {blog.category}
                    </Badge>
                    <h3 className="mb-2 text-lg font-semibold leading-snug text-secondary-900 line-clamp-2 dark:text-white">
                      {blog.title}
                    </h3>
                    <p className="mb-4 text-sm leading-6 text-secondary-600 line-clamp-3 dark:text-secondary-400 sm:line-clamp-2">
                      {blog.excerpt}
                    </p>
                    <div className="mt-auto flex flex-col gap-3 border-t border-secondary-100 pt-4 dark:border-secondary-800 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-2">
                        <Avatar src={blog.author.avatar} name={blog.author.name} size="sm" />
                        <span className="truncate text-sm text-secondary-600 dark:text-secondary-400">
                          {blog.author.name}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 text-xs text-secondary-500">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {blog.readTime} min
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            to="/blog"
            className="inline-flex min-h-12 w-full items-center justify-center gap-1 rounded-xl border-2 border-primary-600 px-5 py-3 text-sm font-semibold text-primary-600 transition hover:bg-primary-600 hover:text-white dark:text-primary-400 dark:hover:text-white sm:w-auto"
          >
            View all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
