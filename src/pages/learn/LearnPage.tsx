import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, Search, Tag, PlayCircle, BookOpen, FileText, MonitorPlay, GraduationCap } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Pagination } from '../../components/ui/Pagination';
import { useLearnItems } from '../../hooks/useLearn';
import { Spinner } from '../../components/ui/Spinner';

const LEARN_TYPES = [
  { id: 'all', label: 'All', icon: BookOpen },
  { id: 'blog', label: 'Blogs', icon: FileText },
  { id: 'tutorial', label: 'Tutorials', icon: MonitorPlay },
  { id: 'video', label: 'Videos', icon: PlayCircle },
  { id: 'course', label: 'Courses', icon: GraduationCap },
  { id: 'guide', label: 'Guides', icon: BookOpen },
] as const;

export function LearnPage() {
  const { data: items, isLoading } = useLearnItems();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    if (!items) return [];
    return Array.from(new Set(items.map(item => item.category))).sort();
  }, [items]);

  const authors = useMemo(() => {
    if (!items) return [];
    return Array.from(new Set(items.map(item => item.author.name))).sort();
  }, [items]);

  const tags = useMemo(() => {
    if (!items) return [];
    return Array.from(new Set(items.flatMap(item => item.tags))).sort();
  }, [items]);

  const filteredItems = useMemo(() => {
    if (!items) return [];
    return items.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesCategory = !selectedCategory || item.category === selectedCategory;
      const matchesAuthor = !selectedAuthor || item.author.name === selectedAuthor;
      const matchesDate = !selectedDate || item.publishDate.startsWith(selectedDate);
      const matchesTag = !selectedTag || item.tags.includes(selectedTag);

      return matchesSearch && matchesType && matchesCategory && matchesAuthor && matchesDate && matchesTag;
    });
  }, [items, searchQuery, selectedType, selectedCategory, selectedAuthor, selectedDate, selectedTag]);

  if (isLoading) {
    return <div className="flex h-[50vh] items-center justify-center"><Spinner size="lg" /></div>;
  }

  return (
    <>
      <Helmet>
        <title>Learn - Antitude Corporate</title>
        <meta name="description" content="Explore our library of blogs, tutorials, videos, courses, and guides." />
      </Helmet>

      <Section background="gradient" className="pb-8">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Knowledge Center
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl">
              Master enterprise technology with our blogs, tutorials, courses, and guides.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white" className="pt-0">
        <Container>
          {/* Feature Tabs */}
          <div className="flex overflow-x-auto pb-4 mb-6 hide-scrollbar gap-2">
            {LEARN_TYPES.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => { setSelectedType(type.id); setCurrentPage(1); }}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                    selectedType === type.id
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
                      : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200 dark:bg-secondary-800 dark:text-secondary-300 dark:hover:bg-secondary-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {type.label}
                </button>
              );
            })}
          </div>

          {/* Search & Filters */}
          <div className="rounded-2xl bg-secondary-50 p-4 dark:bg-secondary-900 mb-8 border border-secondary-200 dark:border-secondary-800">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 items-end">
              <div className="lg:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-secondary-700 dark:text-secondary-300">Search</label>
                <Input
                  placeholder="Search titles or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<Search className="h-4 w-4" />}
                />
              </div>
              
              <div>
                <label className="mb-1.5 block text-xs font-medium text-secondary-700 dark:text-secondary-300">Category</label>
                <select 
                  className="w-full rounded-lg border border-secondary-200 bg-white px-3 py-2.5 text-sm text-secondary-900 focus:border-primary-500 focus:outline-none dark:border-secondary-700 dark:bg-secondary-950 dark:text-white"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-secondary-700 dark:text-secondary-300">Author</label>
                <select 
                  className="w-full rounded-lg border border-secondary-200 bg-white px-3 py-2.5 text-sm text-secondary-900 focus:border-primary-500 focus:outline-none dark:border-secondary-700 dark:bg-secondary-950 dark:text-white"
                  value={selectedAuthor}
                  onChange={(e) => setSelectedAuthor(e.target.value)}
                >
                  <option value="">All Authors</option>
                  {authors.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-secondary-700 dark:text-secondary-300">Date (YYYY-MM)</label>
                <Input
                  type="month"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>

            {/* Tags row */}
            <div className="mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-800 flex items-center gap-2 overflow-x-auto hide-scrollbar">
              <Tag className="h-4 w-4 text-secondary-400 shrink-0" />
              <button
                onClick={() => setSelectedTag('')}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${!selectedTag ? 'bg-secondary-900 text-white dark:bg-white dark:text-secondary-900' : 'bg-white text-secondary-600 border border-secondary-200 hover:bg-secondary-100 dark:bg-secondary-950 dark:border-secondary-700 dark:text-secondary-400 dark:hover:bg-secondary-800'}`}
              >
                All Tags
              </button>
              {tags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${selectedTag === tag ? 'bg-secondary-900 text-white dark:bg-white dark:text-secondary-900' : 'bg-white text-secondary-600 border border-secondary-200 hover:bg-secondary-100 dark:bg-secondary-950 dark:border-secondary-700 dark:text-secondary-400 dark:hover:bg-secondary-800'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link to={`/learn/${item.slug}`}>
                  <Card hover padding="none" className="h-full overflow-hidden flex flex-col">
                    <div className="relative aspect-[16/9] overflow-hidden bg-secondary-100 dark:bg-secondary-800">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <PlayCircle className="h-12 w-12 text-white/90 drop-shadow-lg" />
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex gap-2">
                        <Badge variant="primary" size="sm" className="capitalize shadow-sm">
                          {item.type}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-5 flex flex-col flex-1">
                      <Badge variant="secondary" size="sm" className="mb-3 w-fit">
                        {item.category}
                      </Badge>
                      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2 flex-1">
                        {item.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-secondary-100 dark:border-secondary-800">
                        <div className="flex items-center gap-2">
                          <Avatar src={item.author.avatar} name={item.author.name} size="sm" />
                          <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300 truncate max-w-[100px]">
                            {item.author.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-secondary-500">
                          <Clock className="h-3.5 w-3.5" />
                          {item.readTime}m
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
            
            {filteredItems.length === 0 && (
              <div className="col-span-full py-12 text-center text-secondary-500 dark:text-secondary-400">
                No learning resources found matching your filters.
              </div>
            )}
          </div>

          {filteredItems.length > 0 && (
            <div className="mt-12">
              <Pagination
                currentPage={currentPage}
                totalPages={Math.ceil(filteredItems.length / 9)}
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}

export function LearnDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: items, isLoading } = useLearnItems();
  
  if (isLoading) {
    return <div className="flex h-screen items-center justify-center"><Spinner size="lg" /></div>;
  }

  const item = items?.find((b) => b.slug === slug);

  if (!item) {
    return (
      <Section background="white">
        <Container>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Resource Not Found
            </h1>
            <Button asChild>
              <Link to="/learn">View All Resources</Link>
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{item.title} - Antitude Learn</title>
        <meta name="description" content={item.excerpt} />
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
                { label: 'Learn', href: '/learn' },
                { label: item.title },
              ]}
              className="mb-6"
            />
            <div className="flex gap-2 mb-4">
              <Badge variant="primary" size="lg" className="capitalize">{item.type}</Badge>
              <Badge variant="secondary" size="lg">{item.category}</Badge>
            </div>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white md:text-4xl mb-4">
              {item.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-secondary-600 dark:text-secondary-400">
              <div className="flex items-center gap-2">
                <Avatar src={item.author.avatar} name={item.author.name} size="sm" />
                <span>{item.author.name}</span>
              </div>
              <span>|</span>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(item.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
              <span>|</span>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {item.readTime} min read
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
            <div className="rounded-2xl overflow-hidden mb-8 relative">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full aspect-video object-cover"
              />
              {item.type === 'video' && item.videoUrl && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <a href={item.videoUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white/20 p-4 backdrop-blur-md transition-transform hover:scale-110">
                    <PlayCircle className="h-16 w-16 text-white" />
                  </a>
                </div>
              )}
            </div>

            {item.type === 'course' && item.courseLink && (
              <div className="mb-8 p-6 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white">Enroll in this Course</h3>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-1">Get certified by completing the full curriculum on our platform.</p>
                </div>
                <Button asChild>
                  <a href={item.courseLink} target="_blank" rel="noopener noreferrer">Start Course</a>
                </Button>
              </div>
            )}

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl font-medium text-secondary-700 dark:text-secondary-300 mb-6">
                {item.excerpt}
              </p>
              <div className="text-secondary-600 dark:text-secondary-400">
                {item.content}
                <p className="mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-secondary-200 dark:border-secondary-800">
              <h4 className="font-semibold text-secondary-900 dark:text-white mb-4">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline" size="md">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
