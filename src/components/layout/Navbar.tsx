import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Zap,
  Cpu,
  Cloud,
  Shield,
  BarChart3,
  Users,
  LogOut,
  LayoutDashboard,
  RefreshCcw,
  FileText,
  Newspaper,
  BookOpen,
  Briefcase,
  Handshake,
  Mail,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { Container } from './Container';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../theme/ThemeToggle';
import { useUIStore, useAuthStore } from '../../store';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    hasDropdown: true,
    items: [
      { label: 'AI Consulting', href: '/services/ai-consulting', icon: Cpu, description: 'Transform your business with artificial intelligence' },
      { label: 'GenAI Solutions', href: '/services/genai-solutions', icon: Cpu, description: 'Next-gen AI-powered solutions' },
      { label: 'Web Development', href: '/services/web-development', icon: Cloud, description: 'Modern web applications and platforms' },
      { label: 'Mobile Development', href: '/services/mobile-development', icon: Zap, description: 'Native and cross-platform mobile apps' },
      { label: 'Functional Testing', href: '/services/functional-testing', icon: Shield, description: 'Comprehensive QA and testing' },
      { label: 'Automation Testing', href: '/services/automation-testing', icon: BarChart3, description: 'Automated testing solutions' },
    ],
  },
  { label: 'About', href: '/about' },

  {
    label: 'Resources',
    href: '/blog',
    hasDropdown: true,
    items: [
      { label: 'Blog', href: '/blog', icon: FileText, description: 'Latest articles and insights' },
      { label: 'News', href: '/news', icon: Newspaper, description: 'Company news and announcements' },
      { label: 'Research', href: '/research', icon: BookOpen, description: 'In-depth research and reports' },
    ],
  },
  { label: 'Careers', href: '/careers' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobileMenuOpen, setMobileMenuOpen, activeDropdown, setActiveDropdown } = useUIStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isAuthenticated, clearAuth, isStaff, originalRole, restoreOriginalRole } = useAuthStore();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleSignOut = () => {
    clearAuth();
    setIsProfileOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname, setMobileMenuOpen, setActiveDropdown]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search:', searchQuery);
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/80 backdrop-blur-lg border-b border-secondary-200/50 shadow-soft dark:bg-secondary-900/80 dark:border-secondary-800/50'
            : 'bg-transparent'
        )}
      >
        <Container>
          <nav className="flex h-16 items-center justify-between md:h-20">
            <Link to="/" className="flex items-center">
              <span className="text-xl font-bold text-secondary-900 dark:text-white">
                Antitude
              </span>
            </Link>

            <div className="hidden lg:flex lg:items-center lg:gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.href}
                    className={cn(
                      'flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors',
                      (link.href === '/' ? location.pathname === '/' : location.pathname.startsWith(link.href))
                        ? 'text-primary-600 dark:text-primary-400'
                        : 'text-secondary-600 hover:text-secondary-900 dark:text-secondary-400 dark:hover:text-white'
                    )}
                  >
                    {link.label}
                    {link.hasDropdown && (
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform',
                          activeDropdown === link.label && 'rotate-180'
                        )}
                      />
                    )}
                  </Link>

                  {link.hasDropdown && link.items && (
                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 pt-2"
                        >
                          <div className="w-[480px] rounded-xl border border-secondary-200 bg-white p-4 shadow-soft-lg dark:border-secondary-800 dark:bg-secondary-900">
                            <div className="grid grid-cols-2 gap-2">
                              {link.items.map((item) => (
                                <Link
                                  key={item.label}
                                  to={item.href}
                                  className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-secondary-50 dark:hover:bg-secondary-800"
                                >
                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                                    <item.icon className="h-5 w-5" />
                                  </div>
                                  <div>
                                    <div className="font-medium text-secondary-900 dark:text-white">
                                      {item.label}
                                    </div>
                                    <div className="text-xs text-secondary-500 dark:text-secondary-400">
                                      {item.description}
                                    </div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative hidden md:block">
                <AnimatePresence mode="wait">
                  {isSearchExpanded ? (
                    <motion.form
                      initial={{ width: 40, opacity: 0 }}
                      animate={{ width: 240, opacity: 1 }}
                      exit={{ width: 40, opacity: 0 }}
                      onSubmit={handleSearch}
                      className="flex items-center"
                    >
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-10 px-4 rounded-lg border border-secondary-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-secondary-700 dark:bg-secondary-900 dark:text-white"
                        autoFocus
                      />
                    </motion.form>
                  ) : (
                    <button
                      onClick={() => setIsSearchExpanded(true)}
                      className="p-2 text-secondary-600 hover:text-secondary-900 dark:text-secondary-400 dark:hover:text-white"
                    >
                      <Search className="h-5 w-5" />
                    </button>
                  )}
                </AnimatePresence>
              </div>

              <ThemeToggle />

              {isAuthenticated ? (
                <div className="relative hidden md:block">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 rounded-full border border-secondary-200 p-1 pr-2 hover:bg-secondary-50 dark:border-secondary-700 dark:hover:bg-secondary-800"
                  >
                    <img src={user?.avatar} alt={user?.name} className="h-8 w-8 rounded-full" />
                    <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                      {user?.name.split(' ')[0]}
                    </span>
                    <ChevronDown className="h-4 w-4 text-secondary-500" />
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-48 rounded-xl border border-secondary-200 bg-white py-1 shadow-lg dark:border-secondary-800 dark:bg-secondary-900"
                      >
                        <div className="border-b border-secondary-200 px-4 py-2 dark:border-secondary-800">
                          <p className="text-sm font-medium text-secondary-900 dark:text-white">{user?.name}</p>
                          <p className="truncate text-xs text-secondary-500 dark:text-secondary-400">{user?.email}</p>
                        </div>
                        
                        {isStaff() && (
                          <Link
                            to="/admin"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-800"
                          >
                            <LayoutDashboard className="h-4 w-4" />
                            Admin Panel
                          </Link>
                        )}

                        {originalRole && (
                          <button
                            onClick={() => {
                              restoreOriginalRole();
                              setIsProfileOpen(false);
                              navigate('/admin');
                            }}
                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/20"
                          >
                            <RefreshCcw className="h-4 w-4" />
                            Restore Admin Role
                          </button>
                        )}
                        
                        <button
                          onClick={handleSignOut}
                          className="flex w-full items-center gap-2 px-4 py-2 text-sm text-error-600 hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-900/20"
                        >
                          <LogOut className="h-4 w-4" />
                          Sign out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  className="hidden md:inline-flex"
                  asChild
                >
                  <Link to="/login">Sign In</Link>
                </Button>
              )}

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-secondary-600 hover:text-secondary-900 dark:text-secondary-400 dark:hover:text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </nav>
        </Container>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] bg-white dark:bg-secondary-900 z-50 lg:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-secondary-200 dark:border-secondary-800">
                <span className="text-lg font-semibold text-secondary-900 dark:text-white">
                  Menu
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-secondary-600 hover:text-secondary-900 dark:text-secondary-400 dark:hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'block px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                        (link.href === '/' ? location.pathname === '/' : location.pathname.startsWith(link.href))
                          ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400'
                          : 'text-secondary-600 hover:bg-secondary-50 dark:text-secondary-400 dark:hover:bg-secondary-800'
                      )}
                    >
                      {link.label}
                    </Link>
                    {link.hasDropdown && link.items && (
                      <div className="pl-6 pr-4 space-y-1 mt-1 border-l-2 border-secondary-100 dark:border-secondary-800 ml-4 mb-2">
                        {link.items.map((item) => (
                          <Link
                            key={item.label}
                            to={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-lg text-sm transition-colors text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:text-secondary-400 dark:hover:text-primary-400 dark:hover:bg-primary-900/20"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-secondary-200 dark:border-secondary-800">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    {isStaff() && (
                      <Button variant="outline" className="w-full" asChild>
                        <Link to="/admin">Admin Panel</Link>
                      </Button>
                    )}
                    {originalRole && (
                      <Button variant="outline" className="w-full text-primary-600 border-primary-200 hover:bg-primary-50 dark:border-primary-800 dark:hover:bg-primary-900/30" onClick={() => { restoreOriginalRole(); setMobileMenuOpen(false); }}>
                        Restore Admin Role
                      </Button>
                    )}
                    <Button variant="destructive" className="w-full" onClick={handleSignOut}>
                      Sign out
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/login">Sign In</Link>
                    </Button>
                    <Button className="w-full" asChild>
                      <Link to="/contact">Contact Us</Link>
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
