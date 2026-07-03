import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, Globe, Lightbulb } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';

const highlights = [
  { icon: Users, title: '500+ Enterprise Clients', description: 'Trusted by Fortune 500 companies' },
  { icon: Award, title: 'Industry Excellence', description: 'Recognized leader in AI solutions' },
  { icon: Globe, title: 'Global Reach', description: 'Serving clients in 24 countries' },
  { icon: Lightbulb, title: 'Innovation First', description: 'Pushing the boundaries of technology' },
];

export function AboutPreviewSection() {
  return (
    <Section background="white">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white md:text-4xl mb-4">
              Pioneering the Future of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                Enterprise Technology
              </span>
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 text-lg mb-5">
              Since 2015, Antitude Corporate has been at the forefront of technological innovation,
              helping businesses transform their operations through cutting-edge AI solutions,
              cloud infrastructure, and data analytics.
            </p>
            <Button className="w-full sm:w-auto" asChild>
              <Link to="/about">
                Learn More About Us
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-4 rounded-xl bg-secondary-50 dark:bg-secondary-800/50"
              >
                <item.icon className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
                <h3 className="font-semibold text-secondary-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
