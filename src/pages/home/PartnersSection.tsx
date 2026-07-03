import { motion } from 'framer-motion';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { partners } from '../../services/mock/data';

export function PartnersSection() {
  return (
    <Section background="white">
      <Container>
        <SectionTitle
          title="Our Partners"
          subtitle="Collaborating with industry leaders to deliver exceptional results"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
        >
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="flex items-center justify-center p-4 rounded-xl bg-secondary-50 dark:bg-secondary-800/50 hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
            >
              <div className="flex flex-col items-center gap-3">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                  {partner.name}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
