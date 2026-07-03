import env from '../config/env';

export const siteConfig = {
  name: 'Antitude Corporate',
  tagline: 'Enterprise AI Solutions & Digital Transformation',
  description: 'Transform your business with cutting-edge AI solutions, cloud computing, and data analytics. Trusted by 500+ enterprise clients worldwide.',
  url: env.APP_URL,
  ogImage: '/og-image.png',
  email: 'contact@antitude.com',
  phone: '+1 (555) 000-0000',
  address: '100 Innovation Drive, San Francisco, CA 94105',
  social: {
    twitter: 'https://twitter.com/antitude',
    linkedin: 'https://linkedin.com/company/antitude',
    github: 'https://github.com/antitude',
  },
  founded: '2015',
  employees: '500+',
  clients: '500+',
};

export const ROLES = {
  VISITOR: 'visitor',
  CONTENT_MANAGER: 'content_manager',
  MARKETING_MANAGER: 'marketing_manager',
  ADMINISTRATOR: 'administrator',
} as const;

export type UserRole = typeof ROLES[keyof typeof ROLES];
