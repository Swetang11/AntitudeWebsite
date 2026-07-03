import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';

export function CTASection() {
  return (
    <Section background="gradient">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-secondary-900 dark:text-white md:text-4xl mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-secondary-600 dark:text-secondary-400 mb-8">
            Let's discuss how our solutions can help you achieve your goals. Our team is ready to help you embark on your digital transformation journey.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                Get Started
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                <Phone className="h-4 w-4 mr-2" />
                Schedule a Call
              </Link>
            </Button>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
