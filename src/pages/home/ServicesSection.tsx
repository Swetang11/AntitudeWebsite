import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { services } from '../../services/mock/data';

export function ServicesSection() {
  return (
    <Section background="white">
      <Container>
        <SectionTitle
          title="Our Services"
          subtitle="Comprehensive technology solutions designed to drive your business forward"
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/services/${service.slug}`}>
                <Card hover padding="none" className="overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <Badge
                      variant="primary"
                      size="sm"
                      className="absolute bottom-4 left-4"
                    >
                      {service.category}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                      {service.shortDescription}
                    </p>
                    <span className="inline-flex items-center text-sm font-medium text-primary-600 dark:text-primary-400 group-hover:gap-2 transition-all">
                      Learn more
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
