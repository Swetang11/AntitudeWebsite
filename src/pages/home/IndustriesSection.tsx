import { motion } from 'framer-motion';
import { } from 'react-router-dom';
import { Building2, Heart, ShoppingBag, Factory, Landmark, Truck } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { Card, CardContent } from '../../components/ui/Card';

const industries = [
  { icon: Building2, name: 'Financial Services', count: '150+ projects', color: 'text-primary-600' },
  { icon: Heart, name: 'Healthcare', count: '80+ projects', color: 'text-success-600' },
  { icon: ShoppingBag, name: 'Retail & E-commerce', count: '100+ projects', color: 'text-warning-600' },
  { icon: Factory, name: 'Manufacturing', count: '60+ projects', color: 'text-error-600' },
  { icon: Landmark, name: 'Government', count: '40+ projects', color: 'text-accent-600' },
  { icon: Truck, name: 'Logistics', count: '50+ projects', color: 'text-secondary-600' },
];

export function IndustriesSection() {
  return (
    <Section background="gray">
      <Container>
        <SectionTitle
          title="Industries We Serve"
          subtitle="Delivering transformative solutions across diverse sectors"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card hover padding="none" className="h-full">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary-100 dark:bg-secondary-800 ${industry.color}`}>
                    <industry.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-secondary-900 dark:text-white">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-secondary-500 dark:text-secondary-400">
                      {industry.count}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
