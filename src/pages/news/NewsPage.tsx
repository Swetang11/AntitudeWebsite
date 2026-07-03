import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, ArrowRight } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { news } from '../../services/mock/data';

export function NewsPage() {
  const featuredNews = news.find((n) => n.featured);
  const otherNews = news.filter((n) => !n.featured);

  return (
    <>
      <Helmet>
        <title>News - Antitude Corporate</title>
        <meta name="description" content="Stay updated with the latest news, announcements, and press releases from Antitude Corporate." />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              News & Announcements
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl">
              Stay updated with the latest from Antitude Corporate.
            </p>
          </motion.div>
        </Container>
      </Section>

      {featuredNews && (
        <Section background="white">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link to={`/news/${featuredNews.slug}`}>
                <Card hover padding="none" className="overflow-hidden">
                  <div className="grid lg:grid-cols-2">
                    <div className="relative aspect-video lg:aspect-auto">
                      <img
                        src={featuredNews.imageUrl}
                        alt={featuredNews.title}
                        className="h-full w-full object-cover"
                      />
                      <Badge variant="error" size="md" className="absolute top-4 left-4">
                        Featured
                      </Badge>
                    </div>
                    <CardContent className="p-6 lg:p-8 flex flex-col justify-center">
                      <Badge variant="primary" size="sm" className="mb-3 self-start">
                        {featuredNews.category}
                      </Badge>
                      <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4 lg:text-3xl">
                        {featuredNews.title}
                      </h2>
                      <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                        {featuredNews.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-secondary-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(featuredNews.publishDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                      <span className="mt-6 inline-flex items-center text-primary-600 font-medium">
                        Read More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </span>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            </motion.div>
          </Container>
        </Section>
      )}

      <Section background="gray">
        <Container>
          <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-8">
            All News
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {otherNews.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to={`/news/${item.slug}`}>
                  <Card hover padding="none" className="overflow-hidden">
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="primary" size="sm" className="mb-3">
                        {item.category}
                      </Badge>
                      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                        {item.excerpt}
                      </p>
                      <div className="flex items-center text-xs text-secondary-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(item.publishDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const newsItem = news.find((n) => n.slug === slug);

  if (!newsItem) {
    return (
      <Section background="white">
        <Container>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              News Not Found
            </h1>
            <Button asChild>
              <Link to="/news">View All News</Link>
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{newsItem.title} - Antitude Corporate News</title>
        <meta name="description" content={newsItem.excerpt} />
      </Helmet>

      <Section background="gradient">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumb
              items={[
                { label: 'News', href: '/news' },
                { label: newsItem.title },
              ]}
              className="mb-6"
            />
            <Badge variant="primary" size="lg" className="mb-4">
              {newsItem.category}
            </Badge>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white md:text-4xl mb-4">
              {newsItem.title}
            </h1>
            <div className="flex items-center gap-4 text-secondary-600 dark:text-secondary-400">
              <Calendar className="h-4 w-4" />
              {new Date(newsItem.publishDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-2xl overflow-hidden mb-8">
              <img
                src={newsItem.imageUrl}
                alt={newsItem.title}
                className="w-full aspect-video object-cover"
              />
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl text-secondary-600 dark:text-secondary-400 mb-6">
                {newsItem.excerpt}
              </p>
              <p className="text-secondary-700 dark:text-secondary-300">
                {newsItem.content}
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
