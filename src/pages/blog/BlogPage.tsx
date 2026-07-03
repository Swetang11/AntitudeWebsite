import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, Search, Tag } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Pagination } from '../../components/ui/Pagination';
import { blogs } from '../../services/mock/data';

const categories = ['All', 'Artificial Intelligence', 'Cybersecurity', 'Cloud Computing', 'Data Science'];

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Helmet>
        <title>Blog - Antitude Corporate</title>
        <meta name="description" content="Insights, tutorials, and expert perspectives on AI, cloud computing, cybersecurity, and digital transformation." />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Blog & Insights
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl">
              Expert insights, tutorials, and perspectives on enterprise technology.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setSelectedCategory(category);
                    setCurrentPage(1);
                  }}
                >
                  {category}
                </Button>
              ))}
            </div>
            <div className="w-full md:w-auto">
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="h-4 w-4" />}
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to={`/blog/${blog.slug}`}>
                  <Card hover padding="none" className="h-full overflow-hidden">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={blog.imageUrl}
                        alt={blog.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="secondary" size="sm" className="mb-3">
                        {blog.category}
                      </Badge>
                      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2 line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-secondary-100 dark:border-secondary-800">
                        <div className="flex items-center gap-2">
                          <Avatar src={blog.author.avatar} name={blog.author.name} size="sm" />
                          <span className="text-sm text-secondary-600 dark:text-secondary-400">
                            {blog.author.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-secondary-500">
                          <Clock className="h-3 w-3" />
                          {blog.readTime} min read
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(filteredBlogs.length / 6)}
              onPageChange={setCurrentPage}
            />
          </div>
        </Container>
      </Section>
    </>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <Section background="white">
        <Container>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Article Not Found
            </h1>
            <Button asChild>
              <Link to="/blog">View All Articles</Link>
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  const relatedArticles = blogs.filter((b) => b.id !== blog.id).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{blog.title} - Antitude Corporate Blog</title>
        <meta name="description" content={blog.excerpt} />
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
                { label: 'Blog', href: '/blog' },
                { label: blog.title },
              ]}
              className="mb-6"
            />
            <Badge variant="primary" size="lg" className="mb-4">
              {blog.category}
            </Badge>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white md:text-4xl mb-4">
              {blog.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-secondary-600 dark:text-secondary-400">
              <div className="flex items-center gap-2">
                <Avatar src={blog.author.avatar} name={blog.author.name} size="sm" />
                <span>{blog.author.name}</span>
              </div>
              <span>|</span>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(blog.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              <span>|</span>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {blog.readTime} min read
              </div>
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
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full aspect-video object-cover"
              />
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl text-secondary-600 dark:text-secondary-400 mb-6">
                {blog.excerpt}
              </p>
              <p className="text-secondary-700 dark:text-secondary-300">
                {blog.content} Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-secondary-700 dark:text-secondary-300">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
                non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-secondary-200 dark:border-secondary-800">
              <h4 className="font-semibold text-secondary-900 dark:text-white mb-4">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <Badge key={tag} variant="outline" size="md">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 p-6 rounded-xl bg-secondary-50 dark:bg-secondary-800/50">
              <div className="flex items-center gap-4">
                <Avatar src={blog.author.avatar} name={blog.author.name} size="lg" />
                <div>
                  <div className="font-semibold text-secondary-900 dark:text-white">
                    {blog.author.name}
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400">
                    {blog.author.role}
                  </div>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-1">
                    {blog.author.bio}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>

      {relatedArticles.length > 0 && (
        <Section background="gray">
          <Container>
            <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-8">
              Related Articles
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {relatedArticles.map((article) => (
                <Link key={article.id} to={`/blog/${article.slug}`}>
                  <Card hover padding="none" className="overflow-hidden">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium text-secondary-900 dark:text-white line-clamp-2">
                        {article.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
