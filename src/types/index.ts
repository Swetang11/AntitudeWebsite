export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  image: string;
  features: string[];
  benefits: string[];
}

export interface Research {
  id: string;
  title: string;
  slug: string;
  summary: string;
  authors: string[];
  publishDate: string;
  category: string;
  tags: string[];
  pdfUrl: string;
  imageUrl: string;
  readTime: number;
  status: 'draft' | 'published' | 'archived';
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: Author;
  publishDate: string;
  category: string;
  tags: string[];
  readTime: number;
  imageUrl: string;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: Author;
  publishDate: string;
  category: string;
  imageUrl: string;
  featured: boolean;
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  level: 'junior' | 'mid' | 'senior' | 'lead' | 'executive';
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  salaryRange?: string;
  postedDate: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  description: string;
  website: string;
  partnershipType: 'technology' | 'strategic' | 'research' | 'integration';
  status: 'active' | 'inactive' | 'pending';
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  role: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface Statistic {
  id: string;
  value: string;
  label: string;
  suffix?: string;
  prefix?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  linkedin?: string;
  twitter?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  inquiryType: string;
  message: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}

export interface SystemActivity {
  id: string;
  type: 'user' | 'content' | 'system' | 'security';
  message: string;
  user: string;
  timestamp: string;
  status: 'success' | 'warning' | 'info';
}

export interface LearnItem {
  id: string;
  type: 'blog' | 'tutorial' | 'video' | 'course' | 'guide';
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: Author;
  publishDate: string;
  category: string;
  tags: string[];
  readTime: number;
  imageUrl: string;
  videoUrl?: string;
  courseLink?: string;
}
