import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ExternalLink, Link2, Users, Building2, Microscope } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { partners } from '../../services/mock/data';

const partnershipTypes = [
  { id: 'technology', label: 'Technology Partners', icon: Link2 },
  { id: 'strategic', label: 'Strategic Partners', icon: Users },
  { id: 'research', label: 'Research Partners', icon: Microscope },
];

export function PartnersPage() {
  const groupedPartners = {
    technology: partners.filter((p) => p.partnershipType === 'technology'),
    strategic: partners.filter((p) => p.partnershipType === 'strategic'),
    research: partners.filter((p) => p.partnershipType === 'research'),
  };

  return (
    <>
      <Helmet>
        <title>Partners - Antitude Corporate</title>
        <meta name="description" content="Explore our partnerships with leading technology companies and research institutions." />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Our Partners
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl">
              Collaborating with industry leaders to deliver exceptional solutions.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          <div className="space-y-4">
            {partnershipTypes.map((type) => {
              const typePartners = groupedPartners[type.id as keyof typeof groupedPartners];
              if (typePartners.length === 0) return null;

              return (
                <motion.div
                  key={type.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30">
                      <type.icon className="h-5 w-5 text-primary-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                      {type.label}
                    </h2>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {typePartners.map((partner, index) => (
                      <motion.div
                        key={partner.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <Card hover padding="none" className="h-full">
                          <CardContent className="p-4 text-center">
                            <div className="flex h-16 w-full items-center justify-center mb-4 p-4 bg-secondary-50 dark:bg-secondary-800 rounded-lg">
                              <Building2 className="h-8 w-8 text-secondary-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                              {partner.name}
                            </h3>
                            <Badge variant="outline" size="sm" className="mb-3">
                              {partner.partnershipType}
                            </Badge>
                            <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                              {partner.description}
                            </p>
                            <a
                              href={partner.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-sm text-primary-600 dark:text-primary-400 hover:underline"
                            >
                              Visit Website
                              <ExternalLink className="ml-1 h-3 w-3" />
                            </a>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section background="gray">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Become a Partner
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 mb-8">
              Interested in partnering with Antitude Corporate? We're always looking for innovative
              organizations to collaborate with. Reach out to discuss partnership opportunities.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-6 py-3 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
            >
              Contact Us
            </a>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
