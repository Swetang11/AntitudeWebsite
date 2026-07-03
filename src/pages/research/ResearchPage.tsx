import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, FileText, Download, Users } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { research } from '../../services/mock/data';

export function ResearchPage() {
  return (
    <>
      <Helmet>
        <title>Research - Antitude Corporate</title>
        <meta name="description" content="Explore our cutting-edge research papers and publications in AI, cloud computing, and cybersecurity." />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Research & Publications
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl">
              Cutting-edge research driving innovation in AI, cloud computing, and cybersecurity.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {research.map((paper, index) => (
              <motion.div
                key={paper.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to={`/research/${paper.slug}`}>
                  <Card hover padding="none" className="h-full">
                    <CardContent className="p-0">
                      <div className="relative aspect-video overflow-hidden rounded-t-xl">
                        <img
                          src={paper.imageUrl}
                          alt={paper.title}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <Badge variant="primary" size="sm" className="absolute bottom-4 left-4">
                          {paper.category}
                        </Badge>
                      </div>
                      <div className="p-4">
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2 line-clamp-2">
                          {paper.title}
                        </h3>
                        <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                          {paper.summary}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-secondary-500 dark:text-secondary-400">
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {paper.authors.length} authors
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(paper.publishDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <FileText className="h-4 w-4" />
                            {paper.readTime} min
                          </span>
                        </div>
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

export function ResearchDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const paper = research.find((r) => r.slug === slug);

  if (!paper) {
    return (
      <Section background="white">
        <Container>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Research Not Found
            </h1>
            <Button asChild>
              <Link to="/research">View All Research</Link>
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{paper.title} - Antitude Research</title>
        <meta name="description" content={paper.summary} />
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
                { label: 'Research', href: '/research' },
                { label: paper.title },
              ]}
              className="mb-6"
            />
            <Badge variant="primary" size="lg" className="mb-4">
              {paper.category}
            </Badge>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white md:text-4xl mb-4">
              {paper.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-secondary-600 dark:text-secondary-400">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(paper.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-1">
                <FileText className="h-4 w-4" />
                {paper.readTime} min read
              </span>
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
                src={paper.imageUrl}
                alt={paper.title}
                className="w-full aspect-video object-cover"
              />
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                Summary
              </h2>
              <p className="text-secondary-700 dark:text-secondary-300">
                {paper.summary}
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                Authors
              </h2>
              <div className="flex flex-wrap gap-3">
                {paper.authors.map((author) => (
                  <Badge key={author} variant="secondary" size="md">
                    {author}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {paper.tags.map((tag) => (
                  <Badge key={tag} variant="outline" size="md">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-secondary-900 dark:text-white">
                  Download Full Paper
                </h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  PDF format, comprehensive research
                </p>
              </div>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
