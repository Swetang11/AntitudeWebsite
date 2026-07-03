import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { services } from '../../services/mock/data';

export function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services - Antitude Corporate</title>
        <meta name="description" content="Explore our comprehensive technology services including AI solutions, cloud services, cybersecurity, and data analytics." />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Our Services
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl">
              Comprehensive technology solutions designed to drive innovation and transform your business operations.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          {Object.entries(
            services.reduce((acc, service) => {
              if (!acc[service.category]) acc[service.category] = [];
              acc[service.category].push(service);
              return acc;
            }, {} as Record<string, typeof services>)
          ).map(([category, categoryServices], categoryIndex) => (
            <div key={category} className={categoryIndex > 0 ? "mt-16" : ""}>
              <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-8 border-b border-secondary-200 dark:border-secondary-800 pb-4">
                {category}
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {categoryServices.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link to={`/services/${service.slug}`}>
                      <Card hover padding="none" className="h-full overflow-hidden">
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <Badge variant="primary" size="sm" className="absolute bottom-4 left-4">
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
                          <span className="inline-flex items-center text-sm font-medium text-primary-600 dark:text-primary-400">
                            Learn more
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </span>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </Section>
    </>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <Section background="white">
        <Container>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Service Not Found
            </h1>
            <Button className="w-full sm:w-auto" asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{service.title} - Antitude Corporate</title>
        <meta name="description" content={service.shortDescription} />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <Badge variant="primary" size="lg" className="mb-4">
              {service.category}
            </Badge>
            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              {service.title}
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-3xl">
              {service.shortDescription}
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full aspect-video object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                Overview
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 mb-8">
                {service.fullDescription}
              </p>

              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                Key Features
              </h3>
              <div className="grid gap-3 mb-8">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                      <Check className="h-3 w-3 text-primary-600 dark:text-primary-400" />
                    </div>
                    <span className="text-secondary-700 dark:text-secondary-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      <Section background="gray">
        <Container>
          <SectionTitle
            title="Benefits"
            subtitle="What you can expect from our solutions"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full" padding="none">
                  <CardContent className="text-center p-4">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-success-100 dark:bg-success-900/30">
                      <Check className="h-6 w-6 text-success-600" />
                    </div>
                    <p className="text-secondary-900 dark:text-white font-medium">
                      {benefit}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      <Section background="gradient">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 mb-8">
              Let's discuss how our {service.title.toLowerCase()} can help your business.
            </p>
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                Contact Us
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
