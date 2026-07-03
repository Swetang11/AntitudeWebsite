import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home, Search, } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Button } from '../../components/ui/Button';

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | Antitude Corporate</title>
        <meta name="description" content="The page you're looking for doesn't exist or has been moved." />
      </Helmet>

      <Section background="gradient" className="min-h-[60vh] flex items-center">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600 mb-4"
            >
              404
            </motion.div>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              Page Not Found
            </h1>
            <p className="text-lg text-secondary-600 dark:text-secondary-400 mb-8">
              Oops! The page you're looking for doesn't exist or has been moved.
              Let's get you back on track.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link to="/">
                  <Home className="h-4 w-4 mr-2" />
                  Go Home
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/services">
                  <Search className="h-4 w-4 mr-2" />
                  Explore Services
                </Link>
              </Button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-12 pt-12 border-t border-secondary-200 dark:border-secondary-800"
            >
              <p className="text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                Looking for something specific?
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <Link to="/about" className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  About Us
                </Link>
                <Link to="/services" className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Services
                </Link>
                <Link to="/blog" className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Blog
                </Link>
                <Link to="/careers" className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Careers
                </Link>
                <Link to="/contact" className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Contact
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
