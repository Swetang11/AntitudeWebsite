import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';
import { HeroStats } from './HeroStats';

export function HeroSection() {
  return (
    <section className="relative lg:min-h-[90vh] -mt-16 md:-mt-20 pt-20 md:pt-24 pb-12 lg:pb-0 lg:flex lg:items-center overflow-hidden bg-gradient-to-br from-secondary-50 via-white to-primary-50 dark:from-secondary-900 dark:via-secondary-900 dark:to-primary-950">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzYjgyZjYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMyIgY3k9IjMiIHI9IjIiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

      <Container className="relative z-10">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-600"></span>
              </span>
              Trusted by 500+ Enterprise Clients
            </div>

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl lg:text-6xl leading-tight">
              Transform Your Business with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                Enterprise AI
              </span>
            </h1>

            <p className="mt-6 text-lg text-secondary-600 dark:text-secondary-400 max-w-xl">
              We help organizations harness the power of artificial intelligence, cloud computing,
              and data analytics to drive innovation and achieve sustainable growth.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/services">
                  Explore Services
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                <Link to="/about">
                  <Play className="h-4 w-4 mr-2" />
                  Watch Demo
                </Link>
              </Button>
            </div>

            <HeroStats />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mt-12 lg:mt-0"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft-xl">
              <img
                src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="AI Technology"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-600/20 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute left-2 md:-left-8 top-1/4 bg-white dark:bg-secondary-800 rounded-xl p-3 md:p-4 shadow-soft-lg z-10"
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="h-8 w-8 md:h-10 md:w-10 rounded-lg bg-success-100 flex items-center justify-center">
                  <svg className="h-4 w-4 md:h-5 md:w-5 text-success-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs md:text-sm font-medium text-secondary-900 dark:text-white">Efficiency</div>
                  <div className="text-base md:text-lg font-bold text-success-600">+40%</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute right-2 md:-right-8 bottom-1/4 bg-white dark:bg-secondary-800 rounded-xl p-3 md:p-4 shadow-soft-lg z-10"
            >
              <div className="flex items-center gap-2 md:gap-3">
                <div className="h-8 w-8 md:h-10 md:w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                  <svg className="h-4 w-4 md:h-5 md:w-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-secondary-900 dark:text-white">AI Powered</div>
                  <div className="text-lg font-bold text-primary-600">24/7</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
