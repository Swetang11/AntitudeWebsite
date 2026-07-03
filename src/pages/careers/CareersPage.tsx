import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ApplyJobModal } from '../../components/careers/ApplyJobModal';
import { jobs } from '../../services/mock/data';



export function CareersPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<typeof jobs[0] | null>(null);

  const departments = ['All', 'Engineering', 'Product', 'Design', 'Marketing', 'Sales'];
  const filteredJobs = jobs.filter(
    (job) => selectedDepartment === 'All' || job.department === selectedDepartment
  );

  return (
    <>
      <Helmet>
        <title>Careers - Antitude Corporate</title>
        <meta name="description" content="Join our team of innovators. Explore career opportunities at Antitude Corporate." />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Join Our Team
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400 max-w-2xl">
              Help us shape the future of enterprise technology. Join a team of innovators.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          <div className="flex flex-wrap gap-2 mb-8">
            {departments.map((dept) => (
              <Button
                key={dept}
                variant={selectedDepartment === dept ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedDepartment(dept)}
              >
                {dept}
              </Button>
            ))}
          </div>

          <div className="grid gap-4">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card hover padding="none" className="cursor-pointer" onClick={() => {
                  setSelectedJob(job);
                  setShowApplicationModal(true);
                }}>
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 text-sm text-secondary-600 dark:text-secondary-400">
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {job.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {job.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {job.salaryRange && (
                          <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                            {job.salaryRange}
                          </span>
                        )}
                        <Button size="sm" onClick={(e) => {
                          e.stopPropagation();
                          setSelectedJob(job);
                          setShowApplicationModal(true);
                        }}>
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-secondary-600 dark:text-secondary-400">
                No positions available in this department.
              </p>
            </div>
          )}
        </Container>
      </Section>

      <ApplyJobModal
        isOpen={showApplicationModal}
        onClose={() => {
          setShowApplicationModal(false);
          setSelectedJob(null);
        }}
        jobTitle={selectedJob?.title ?? ''}
      />
    </>
  );
}

export function JobDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const job = jobs.find((j) => j.slug === slug);

  if (!job) {
    return (
      <Section background="white">
        <Container>
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Job Not Found
            </h1>
            <Button asChild>
              <Link to="/careers">View All Jobs</Link>
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{job.title} - Antitude Careers</title>
        <meta name="description" content={job.description} />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumb
              items={[
                { label: 'Careers', href: '/careers' },
                { label: job.title },
              ]}
              className="mb-6"
            />
            <Badge variant="primary" size="lg" className="mb-4">
              {job.level}
            </Badge>
            <h1 className="text-3xl font-bold text-secondary-900 dark:text-white md:text-4xl mb-4">
              {job.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-secondary-600 dark:text-secondary-400">
              <span className="flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                {job.department}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {job.type}
              </span>
            </div>
            {job.salaryRange && (
              <div className="mt-4 text-xl font-semibold text-primary-600 dark:text-primary-400">
                {job.salaryRange}
              </div>
            )}
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-5">
              <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  About the Role
                </h2>
                <p className="text-secondary-700 dark:text-secondary-300">
                  {job.description}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  Requirements
                </h2>
                <ul className="space-y-2">
                  {job.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary-600 mt-0.5 shrink-0" />
                      <span className="text-secondary-700 dark:text-secondary-300">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  Responsibilities
                </h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary-600 mt-0.5 shrink-0" />
                      <span className="text-secondary-700 dark:text-secondary-300">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <Card padding="none" className="sticky top-24">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">
                    Benefits
                  </h3>
                  <ul className="space-y-2 mb-6">
                    {job.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-success-600 mt-0.5 shrink-0" />
                        <span className="text-sm text-secondary-600 dark:text-secondary-400">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" onClick={() => setShowApplyModal(true)}>
                    Apply Now
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <ApplyJobModal 
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        jobTitle={job.title}
      />
    </>
  );
}
