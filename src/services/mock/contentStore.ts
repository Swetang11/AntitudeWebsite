import type { Blog, News, Research, Job, Partner, LearnItem } from '../../types';
import { slugify } from '../../utils/slugify';
import { blogs as initialBlogs, news as initialNews, research as initialResearch, jobs as initialJobs, partners as initialPartners, learnItems as initialLearnItems } from './data';

let blogsStore: Blog[] = [...initialBlogs];
let newsStore: News[] = [...initialNews];
let researchStore: Research[] = [...initialResearch];
let jobsStore: Job[] = [...initialJobs];
let partnersStore: Partner[] = [...initialPartners];
let learnStore: LearnItem[] = [...initialLearnItems];

function uniqueSlug(base: string, existingSlugs: string[], currentSlug?: string): string {
  let slug = slugify(base);
  const taken = existingSlugs.filter((s) => s !== currentSlug);
  let counter = 1;
  const original = slug;
  while (taken.includes(slug)) {
    slug = `${original}-${counter++}`;
  }
  return slug;
}

function nextId(items: { id: string }[]): string {
  const max = items.reduce((m, i) => Math.max(m, parseInt(i.id, 10) || 0), 0);
  return String(max + 1);
}

const delay = () => new Promise((r) => setTimeout(r, 400));

const DEFAULT_AUTHOR = {
  id: 'admin',
  name: 'Content Manager',
  avatar: 'https://ui-avatars.com/api/?name=Content+Manager&background=7c3aed&color=fff',
  role: 'Content Manager',
  bio: '',
};

const DEFAULT_IMAGE = 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800';

export type CreateBlogInput = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  imageUrl: string;
  publishDate: string;
  readTime: number;
};

export type CreateNewsInput = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl: string;
  publishDate: string;
  featured: boolean;
};

export type CreateResearchInput = {
  title: string;
  summary: string;
  authors: string;
  publishDate: string;
  category: string;
  tags: string;
  pdfUrl: string;
  imageUrl: string;
  readTime: number;
  status: 'draft' | 'published' | 'archived';
};

export type CreateJobInput = {
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  level: 'junior' | 'mid' | 'senior' | 'lead' | 'executive';
  description: string;
  requirements: string; // Will split by newline
  responsibilities: string; // Will split by newline
  benefits: string; // Will split by newline
  salaryRange?: string;
  postedDate: string;
};

export type CreatePartnerInput = {
  name: string;
  logo: string;
  description: string;
  website: string;
  partnershipType: 'technology' | 'strategic' | 'research' | 'integration';
  status: 'active' | 'inactive' | 'pending';
};

export type CreateLearnItemInput = {
  type: 'blog' | 'tutorial' | 'video' | 'course' | 'guide';
  title: string;
  excerpt: string;
  content: string;
  publishDate: string;
  category: string;
  tags: string; // Will split by comma
  readTime: number;
  imageUrl: string;
  videoUrl?: string;
  courseLink?: string;
};

export const contentStore = {
  // Blogs
  getBlogs: () => [...blogsStore],
  createBlog: async (input: CreateBlogInput): Promise<Blog> => {
    await delay();
    const blog: Blog = {
      id: nextId(blogsStore),
      title: input.title,
      slug: uniqueSlug(input.title, blogsStore.map((b) => b.slug)),
      excerpt: input.excerpt,
      content: input.content,
      author: DEFAULT_AUTHOR,
      publishDate: input.publishDate,
      category: input.category,
      tags: input.tags.split(',').map((t) => t.trim()).filter(Boolean),
      readTime: input.readTime,
      imageUrl: input.imageUrl || DEFAULT_IMAGE,
    };
    blogsStore = [blog, ...blogsStore];
    return blog;
  },
  updateBlog: async (id: string, input: Partial<CreateBlogInput>): Promise<Blog> => {
    await delay();
    const index = blogsStore.findIndex((b) => b.id === id);
    if (index === -1) throw new Error('Blog not found');
    const current = blogsStore[index];
    const updated: Blog = {
      ...current,
      title: input.title ?? current.title,
      slug: input.title ? uniqueSlug(input.title, blogsStore.map((b) => b.slug), current.slug) : current.slug,
      excerpt: input.excerpt ?? current.excerpt,
      content: input.content ?? current.content,
      category: input.category ?? current.category,
      tags: input.tags !== undefined ? input.tags.split(',').map((t) => t.trim()).filter(Boolean) : current.tags,
      imageUrl: input.imageUrl ?? current.imageUrl,
      publishDate: input.publishDate ?? current.publishDate,
      readTime: input.readTime ?? current.readTime,
    };
    blogsStore[index] = updated;
    return updated;
  },
  deleteBlog: async (id: string): Promise<void> => {
    await delay();
    const exists = blogsStore.some((b) => b.id === id);
    if (!exists) throw new Error('Blog not found');
    blogsStore = blogsStore.filter((b) => b.id !== id);
  },

  // News
  getNews: () => [...newsStore],
  createNews: async (input: CreateNewsInput): Promise<News> => {
    await delay();
    const item: News = {
      id: nextId(newsStore),
      title: input.title,
      slug: uniqueSlug(input.title, newsStore.map((n) => n.slug)),
      excerpt: input.excerpt,
      content: input.content,
      author: DEFAULT_AUTHOR,
      publishDate: input.publishDate,
      category: input.category,
      imageUrl: input.imageUrl || DEFAULT_IMAGE,
      featured: input.featured,
    };
    newsStore = [item, ...newsStore];
    return item;
  },
  updateNews: async (id: string, input: Partial<CreateNewsInput>): Promise<News> => {
    await delay();
    const index = newsStore.findIndex((n) => n.id === id);
    if (index === -1) throw new Error('News not found');
    const current = newsStore[index];
    const updated: News = {
      ...current,
      title: input.title ?? current.title,
      slug: input.title ? uniqueSlug(input.title, newsStore.map((n) => n.slug), current.slug) : current.slug,
      excerpt: input.excerpt ?? current.excerpt,
      content: input.content ?? current.content,
      category: input.category ?? current.category,
      imageUrl: input.imageUrl ?? current.imageUrl,
      publishDate: input.publishDate ?? current.publishDate,
      featured: input.featured ?? current.featured,
    };
    newsStore[index] = updated;
    return updated;
  },
  deleteNews: async (id: string): Promise<void> => {
    await delay();
    if (!newsStore.some((n) => n.id === id)) throw new Error('News not found');
    newsStore = newsStore.filter((n) => n.id !== id);
  },

  // Research
  getResearch: () => [...researchStore],
  createResearch: async (input: CreateResearchInput): Promise<Research> => {
    await delay();
    const item: Research = {
      id: nextId(researchStore),
      title: input.title,
      slug: uniqueSlug(input.title, researchStore.map((r) => r.slug)),
      summary: input.summary,
      authors: input.authors.split(',').map((a) => a.trim()).filter(Boolean),
      publishDate: input.publishDate,
      category: input.category,
      tags: input.tags.split(',').map((t) => t.trim()).filter(Boolean),
      pdfUrl: input.pdfUrl || '/papers/default.pdf',
      imageUrl: input.imageUrl || DEFAULT_IMAGE,
      readTime: input.readTime,
      status: input.status,
    };
    researchStore = [item, ...researchStore];
    return item;
  },
  updateResearch: async (id: string, input: Partial<CreateResearchInput>): Promise<Research> => {
    await delay();
    const index = researchStore.findIndex((r) => r.id === id);
    if (index === -1) throw new Error('Research not found');
    const current = researchStore[index];
    const updated: Research = {
      ...current,
      title: input.title ?? current.title,
      slug: input.title ? uniqueSlug(input.title, researchStore.map((r) => r.slug), current.slug) : current.slug,
      summary: input.summary ?? current.summary,
      authors: input.authors !== undefined ? input.authors.split(',').map((a) => a.trim()).filter(Boolean) : current.authors,
      category: input.category ?? current.category,
      tags: input.tags !== undefined ? input.tags.split(',').map((t) => t.trim()).filter(Boolean) : current.tags,
      pdfUrl: input.pdfUrl ?? current.pdfUrl,
      imageUrl: input.imageUrl ?? current.imageUrl,
      publishDate: input.publishDate ?? current.publishDate,
      readTime: input.readTime ?? current.readTime,
      status: input.status ?? current.status,
    };
    researchStore[index] = updated;
    return updated;
  },
  deleteResearch: async (id: string): Promise<void> => {
    await delay();
    if (!researchStore.some((r) => r.id === id)) throw new Error('Research not found');
    researchStore = researchStore.filter((r) => r.id !== id);
  },

  // Jobs
  getJobs: () => [...jobsStore],
  createJob: async (input: CreateJobInput): Promise<Job> => {
    await delay();
    const item: Job = {
      id: nextId(jobsStore),
      title: input.title,
      slug: uniqueSlug(input.title, jobsStore.map(j => j.slug)),
      department: input.department,
      location: input.location,
      type: input.type,
      level: input.level,
      description: input.description,
      requirements: input.requirements.split('\n').map(s => s.trim()).filter(Boolean),
      responsibilities: input.responsibilities.split('\n').map(s => s.trim()).filter(Boolean),
      benefits: input.benefits.split('\n').map(s => s.trim()).filter(Boolean),
      salaryRange: input.salaryRange,
      postedDate: input.postedDate,
    };
    jobsStore = [item, ...jobsStore];
    return item;
  },
  updateJob: async (id: string, input: Partial<CreateJobInput>): Promise<Job> => {
    await delay();
    const index = jobsStore.findIndex(j => j.id === id);
    if (index === -1) throw new Error('Job not found');
    const current = jobsStore[index];
    const updated: Job = {
      ...current,
      ...input,
      slug: input.title ? uniqueSlug(input.title, jobsStore.map(j => j.slug), current.slug) : current.slug,
      requirements: input.requirements !== undefined ? input.requirements.split('\n').map(s => s.trim()).filter(Boolean) : current.requirements,
      responsibilities: input.responsibilities !== undefined ? input.responsibilities.split('\n').map(s => s.trim()).filter(Boolean) : current.responsibilities,
      benefits: input.benefits !== undefined ? input.benefits.split('\n').map(s => s.trim()).filter(Boolean) : current.benefits,
    };
    jobsStore[index] = updated;
    return updated;
  },
  deleteJob: async (id: string): Promise<void> => {
    await delay();
    jobsStore = jobsStore.filter(j => j.id !== id);
  },

  // Partners
  getPartners: () => [...partnersStore],
  createPartner: async (input: CreatePartnerInput): Promise<Partner> => {
    await delay();
    const item: Partner = {
      id: nextId(partnersStore),
      ...input,
    };
    partnersStore = [item, ...partnersStore];
    return item;
  },
  updatePartner: async (id: string, input: Partial<CreatePartnerInput>): Promise<Partner> => {
    await delay();
    const index = partnersStore.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Partner not found');
    const updated = { ...partnersStore[index], ...input };
    partnersStore[index] = updated;
    return updated;
  },
  deletePartner: async (id: string): Promise<void> => {
    await delay();
    partnersStore = partnersStore.filter(p => p.id !== id);
  },

  // Learn Items
  getLearnItems: () => [...learnStore],
  createLearnItem: async (input: CreateLearnItemInput): Promise<LearnItem> => {
    await delay();
    const item: LearnItem = {
      id: nextId(learnStore),
      ...input,
      slug: uniqueSlug(input.title, learnStore.map(l => l.slug)),
      tags: input.tags.split(',').map(s => s.trim()).filter(Boolean),
      author: DEFAULT_AUTHOR,
    };
    learnStore = [item, ...learnStore];
    return item;
  },
  updateLearnItem: async (id: string, input: Partial<CreateLearnItemInput>): Promise<LearnItem> => {
    await delay();
    const index = learnStore.findIndex(l => l.id === id);
    if (index === -1) throw new Error('LearnItem not found');
    const current = learnStore[index];
    const updated: LearnItem = {
      ...current,
      ...input,
      slug: input.title ? uniqueSlug(input.title, learnStore.map(l => l.slug), current.slug) : current.slug,
      tags: input.tags !== undefined ? input.tags.split(',').map(s => s.trim()).filter(Boolean) : current.tags,
    };
    learnStore[index] = updated;
    return updated;
  },
  deleteLearnItem: async (id: string): Promise<void> => {
    await delay();
    learnStore = learnStore.filter(l => l.id !== id);
  },
};
