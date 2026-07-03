import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { testimonials } from '../../services/mock/data';

export function TestimonialsSection() {
  return (
    <Section background="gray">
      <Container>
        <SectionTitle
          title="What Our Clients Say"
          subtitle="Trusted by industry leaders worldwide to deliver transformative technology solutions"
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card padding="sm" className="h-full flex flex-col">
                <Quote className="h-8 w-8 text-primary-200 dark:text-primary-800 mb-4" />
                <p className="text-secondary-700 dark:text-secondary-300 flex-1 mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-secondary-100 dark:border-secondary-800">
                  <Avatar
                    src={testimonial.avatar}
                    name={testimonial.author}
                    size="md"
                  />
                  <div>
                    <div className="font-medium text-secondary-900 dark:text-white">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-secondary-500 dark:text-secondary-400">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
