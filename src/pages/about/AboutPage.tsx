import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Users, Target, Heart, Shield, Lightbulb, Award } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { team, statistics } from '../../services/mock/data';

const values = [
  { icon: Lightbulb, title: 'Innovation', description: 'Pushing boundaries and exploring new possibilities in technology.' },
  { icon: Shield, title: 'Integrity', description: 'Operating with transparency, honesty, and ethical standards.' },
  { icon: Users, title: 'Collaboration', description: 'Working together with clients and partners for shared success.' },
  { icon: Heart, title: 'Impact', description: 'Creating meaningful solutions that make a real difference.' },
];

const milestones = [
  { year: '2015', title: 'Founded', description: 'Antitude Corporate was established with a vision for AI-driven transformation.' },
  { year: '2017', title: 'First Enterprise Client', description: 'Secured our first Fortune 500 client for AI solutions.' },
  { year: '2019', title: 'Global Expansion', description: 'Expanded operations to Europe and Asia Pacific regions.' },
  { year: '2021', title: 'AI Innovation Award', description: 'Recognized as a leader in enterprise AI solutions.' },
  { year: '2023', title: '500+ Clients', description: 'Milestone achievement of serving 500+ enterprise clients worldwide.' },
];

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us - Antitude Corporate</title>
        <meta name="description" content="Learn about Antitude Corporate - pioneers in enterprise AI solutions and digital transformation since 2015." />
      </Helmet>

      {/* Hero */}
      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-6">
              Pioneering the Future of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
                Enterprise Technology
              </span>
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400">
              Since 2015, we've been helping organizations transform their operations
              through innovative AI solutions, cloud computing, and data analytics.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Stats */}
      <Section background="white">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statistics.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 md:text-4xl">
                  {stat.prefix}{stat.value}{stat.suffix}
                </div>
                <div className="mt-1 text-secondary-600 dark:text-secondary-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mission & Vision */}
      <Section background="gray">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card padding="none" className="h-full">
                <CardContent className="p-5">
                  <Target className="h-10 w-10 text-primary-600 mb-4" />
                  <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                    Our Mission
                  </h2>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    To empower organizations with transformative technology solutions that drive
                    innovation, efficiency, and sustainable growth. We believe in creating lasting
                    value for our clients, partners, and communities.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card padding="none" className="h-full">
                <CardContent className="p-5">
                  <Award className="h-10 w-10 text-primary-600 mb-4" />
                  <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                    Our Vision
                  </h2>
                  <p className="text-secondary-600 dark:text-secondary-400">
                    To be the global leader in enterprise AI solutions, recognized for our
                    innovation, integrity, and impact. We envision a world where every
                    organization can harness the power of technology to achieve their goals.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section background="white">
        <Container>
          <SectionTitle
            title="Our Core Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card hover padding="none" className="h-full text-center">
                  <CardContent className="p-4">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/30">
                      <value.icon className="h-7 w-7 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section background="gray">
        <Container>
          <SectionTitle
            title="Our Journey"
            subtitle="Key milestones in our path to innovation"
          />
          <div className="relative pt-10">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute left-1/2 top-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-transparent hidden lg:block origin-top" 
            />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  <motion.div 
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: index * 0.2, type: "spring", stiffness: 80 }}
                    className={`flex-1 w-full ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}
                  >
                    <motion.div 
                      whileHover={{ scale: 1.03, y: -5 }}
                      className="inline-block rounded-2xl bg-white/60 dark:bg-secondary-900/60 backdrop-blur-md p-8 shadow-soft border border-white/80 dark:border-secondary-700/80 w-full lg:max-w-md hover:shadow-xl transition-shadow"
                    >
                      <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600 mb-2 inline-block">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-base text-secondary-600 dark:text-secondary-400">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </motion.div>
                  
                  <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center">
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.3, type: "spring" }}
                      className="h-5 w-5 rounded-full bg-primary-600 ring-4 ring-white dark:ring-secondary-950 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-10" 
                    />
                  </div>
                  
                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Team */}
      <Section background="white">
        <Container>
          <SectionTitle
            title="Leadership Team"
            subtitle="Meet the experts driving our innovation"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card hover padding="none" className="text-center">
                  <CardContent className="p-4">
                    <Avatar
                      src={member.image}
                      name={member.name}
                      size="xl"
                      className="mx-auto mb-4 h-24 w-24"
                    />
                    <h3 className="font-semibold text-secondary-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-sm text-primary-600 dark:text-primary-400 mb-2">
                      {member.role}
                    </p>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              Join Our Journey
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 mb-8">
              Whether you're looking to transform your business or join our team,
              we'd love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link to="/contact">
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/careers">
                  View Careers
                </Link>
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
