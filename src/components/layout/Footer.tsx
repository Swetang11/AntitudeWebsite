import { Link, useLocation } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Youtube,
  Facebook,
  ArrowRight,
  Compass,
  Shield,
} from 'lucide-react';
import { Container } from './Container';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';


const footerLinks = {
  services: [
    { label: 'AI Solutions', href: '/services/ai-solutions' },
    { label: 'Cloud Services', href: '/services/cloud-services' },
    { label: 'Cybersecurity', href: '/services/cybersecurity' },
    { label: 'Data Analytics', href: '/services/data-analytics' },
    { label: 'Consulting', href: '/services/consulting' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Partners', href: '/partners' },
    { label: 'News', href: '/news' },
    { label: 'Blog', href: '/blog' },
    { label: 'Research', href: '/research' },
  ],
  resources: [
    { label: 'Documentation', href: '/docs' },
    { label: 'Help Center', href: '/help' },
    { label: 'API Reference', href: '/api' },
    { label: 'Community', href: '/community' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
];

export function Footer() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <footer className="bg-secondary-900 text-secondary-300">
      {!isAdminRoute && (
        <div className="border-b border-secondary-800">
          <Container>
            <div className="py-12 grid gap-8 lg:grid-cols-2 items-center">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Stay Updated with Antitude Corporate
                </h3>
                <p className="text-secondary-400">
                  Get the latest insights, news, and updates delivered to your inbox.
                </p>
              </div>
              <form className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-secondary-800 border-secondary-700 text-white placeholder:text-secondary-500 focus:border-primary-500"
                />
                <Button type="submit" className="shrink-0">
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </Container>
        </div>
      )}

      <Container>
        <div className="py-16 grid lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-4 lg:pr-12 lg:border-r border-secondary-800">
            <Link to="/" className="mb-6 inline-block">
              <span className="text-3xl font-bold text-white">Antitude</span>
            </Link>
            <p className="text-secondary-400 mb-10 max-w-sm leading-relaxed">
              Empowering businesses with cutting-edge technology solutions and AI-driven innovation.
            </p>
            <div className="space-y-6">
              <a href="mailto:hello@antitude.com" className="flex items-center gap-4 text-sm hover:text-white transition-colors">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-800/50">
                  <Mail className="h-5 w-5 text-primary-400" />
                </div>
                hello@antitude.com
              </a>
              <a href="tel:+1-555-123-4567" className="flex items-center gap-4 text-sm hover:text-white transition-colors">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-800/50">
                  <Phone className="h-5 w-5 text-primary-400" />
                </div>
                +1 (555) 123-4567
              </a>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-800/50">
                  <MapPin className="h-5 w-5 text-primary-400" />
                </div>
                <span>500 Innovation Drive, San Francisco, CA 94107</span>
              </div>
            </div>
          </div>

          {/* Middle Column: Explore */}
          <div className="lg:col-span-5 lg:px-6 lg:border-r border-secondary-800">
            <div className="flex items-center gap-4 mb-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-800/50">
                <Compass className="h-6 w-6 text-primary-400" />
              </div>
              <h4 className="text-xl font-bold text-white">Explore</h4>
            </div>
            
            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-y-8 items-center text-sm">
              <div className="pr-2"><Link to="/services" className="hover:text-white transition-colors">Services</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="px-2"><Link to="/about" className="hover:text-white transition-colors">Company</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="pl-2"><Link to="/resources" className="hover:text-white transition-colors">Resources</Link></div>

              <div className="pr-2"><Link to="/services/ai-solutions" className="hover:text-white transition-colors">AI Solutions</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="px-2"><Link to="/services/cloud-services" className="hover:text-white transition-colors">Cloud Services</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="pl-2"><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></div>

              <div className="pr-2"><Link to="/news" className="hover:text-white transition-colors">News</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="px-2"><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="pl-2"><Link to="/research" className="hover:text-white transition-colors">Research</Link></div>

              <div className="pr-2"><Link to="/about" className="hover:text-white transition-colors">About</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="px-2"><Link to="/partners" className="hover:text-white transition-colors">Partners</Link></div>
              <div className="h-5 w-px bg-secondary-800 mx-2" />
              <div className="pl-2"><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></div>
            </div>
          </div>

          {/* Right Column: Legal */}
          <div className="lg:col-span-3 lg:pl-6">
            <div className="flex items-center gap-4 mb-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-800/50">
                <Shield className="h-6 w-6 text-primary-400" />
              </div>
              <h4 className="text-xl font-bold text-white">Legal</h4>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-4 text-sm">
              <Link to="/privacy" className="hover:text-white transition-colors whitespace-nowrap">Privacy Policy</Link>
              <div className="h-5 w-px bg-secondary-800" />
              <Link to="/terms" className="hover:text-white transition-colors whitespace-nowrap">Terms of Service</Link>
              <div className="h-5 w-px bg-secondary-800 hidden lg:block xl:hidden" />
              <Link to="/cookies" className="hover:text-white transition-colors whitespace-nowrap">Cookie Policy</Link>
            </div>
          </div>
        </div>

        <div className="py-8 border-t border-secondary-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-secondary-500">
            © {new Date().getFullYear()} Antitude Corporate. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary-800 hover:bg-secondary-700 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
