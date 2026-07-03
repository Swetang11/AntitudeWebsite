export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'AI Solutions', href: '/services/ai-solutions' },
      { label: 'Cloud Services', href: '/services/cloud-services' },
      { label: 'Cybersecurity', href: '/services/cybersecurity' },
      { label: 'Data Analytics', href: '/services/data-analytics' },
      { label: 'Digital Transformation', href: '/services/digital-transformation' },
      { label: 'Technology Consulting', href: '/services/consulting' },
    ],
  },
  { label: 'Research', href: '/research' },
  { label: 'News', href: '/news' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
  { label: 'Partners', href: '/partners' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Partners', href: '/partners' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'AI Solutions', href: '/services/ai-solutions' },
    { label: 'Cloud Services', href: '/services/cloud-services' },
    { label: 'Cybersecurity', href: '/services/cybersecurity' },
    { label: 'Data Analytics', href: '/services/data-analytics' },
  ],
  resources: [
    { label: 'Research', href: '/research' },
    { label: 'Blog', href: '/blog' },
    { label: 'News', href: '/news' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};
