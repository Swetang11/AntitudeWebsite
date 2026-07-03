import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, Clock, Send, Check, } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui';
import { Card, CardContent } from '../../components/ui/Card';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  inquiryType: z.string().min(1, 'Please select an inquiry type'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const inquiryTypes = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'services', label: 'Services & Solutions' },
  { value: 'partnership', label: 'Partnership Opportunities' },
  { value: 'careers', label: 'Careers & Recruitment' },
  { value: 'press', label: 'Press & Media' },
  { value: 'support', label: 'Technical Support' },
];

const offices = [
  {
    name: 'Headquarters',
    address: '500 Innovation Drive',
    city: 'San Francisco, CA 94107',
    phone: '+1 (555) 123-4567',
    email: 'hello@nexus.com',
  },
  {
    name: 'Europe',
    address: '125 Tech Avenue',
    city: 'London, UK EC2R 8AH',
    phone: '+44 20 1234 5678',
    email: 'europe@nexus.com',
  },
  {
    name: 'Asia Pacific',
    address: '88 Marina Boulevard',
    city: 'Singapore 018981',
    phone: '+65 1234 5678',
    email: 'asia@nexus.com',
  },
];

export function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Contact form:', data);
    setIsSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Antitude Corporate</title>
        <meta name="description" content="Get in touch with our team. We're here to help with your enterprise technology needs." />
      </Helmet>

      <Section background="gradient">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >

            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400">
              Have a question or want to learn more? We'd love to hear from you.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              {isSubmitted ? (
                <div className="rounded-2xl bg-white dark:bg-secondary-900 p-6 shadow-soft-lg text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success-100 dark:bg-success-900/30">
                    <Check className="h-8 w-8 text-success-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                    Message Sent!
                  </h2>
                  <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <Button className="w-full sm:w-auto" onClick={() => { reset(); setIsSubmitted(false); }}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <div className="rounded-2xl bg-white dark:bg-secondary-900 p-6 shadow-soft-lg">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
                    Send us a message
                  </h2>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input
                        label="Full Name"
                        placeholder="John Doe"
                        error={errors.name?.message}
                        {...register('name')}
                      />
                      <Input
                        label="Email Address"
                        type="email"
                        placeholder="john@example.com"
                        error={errors.email?.message}
                        {...register('email')}
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        {...register('phone')}
                      />
                      <Input
                        label="Company"
                        placeholder="Company Name"
                        {...register('company')}
                      />
                    </div>
                    <Select
                      label="Inquiry Type"
                      placeholder="Select inquiry type"
                      options={inquiryTypes}
                      error={errors.inquiryType?.message}
                      {...register('inquiryType')}
                    />
                    <Textarea
                      label="Message"
                      placeholder="How can we help you?"
                      rows={5}
                      error={errors.message?.message}
                      {...register('message')}
                    />
                    <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <Card padding="none" className="bg-primary-600 text-white">
                <CardContent className="p-4">
                  <Clock className="h-6 w-6 mb-4 text-primary-200" />
                  <h3 className="font-semibold mb-2">Response Time</h3>
                  <p className="text-sm text-primary-100">
                    We typically respond within 24 hours during business days.
                  </p>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <h3 className="font-semibold text-secondary-900 dark:text-white">
                  Contact Information
                </h3>
                <div className="space-y-3">
                  <a
                    href="mailto:hello@nexus.com"
                    className="flex items-center gap-3 text-secondary-600 dark:text-secondary-400 hover:text-primary-600"
                  >
                    <Mail className="h-5 w-5" />
                    hello@nexus.com
                  </a>
                  <a
                    href="tel:+1-555-123-4567"
                    className="flex items-center gap-3 text-secondary-600 dark:text-secondary-400 hover:text-primary-600"
                  >
                    <Phone className="h-5 w-5" />
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-secondary-900 dark:text-white">
                  Office Locations
                </h3>
                {offices.map((office) => (
                  <div key={office.name} className="p-4 rounded-lg bg-secondary-50 dark:bg-secondary-800">
                    <h4 className="font-medium text-secondary-900 dark:text-white text-sm mb-1">
                      {office.name}
                    </h4>
                    <p className="text-sm text-secondary-600 dark:text-secondary-400">
                      {office.address}<br />
                      {office.city}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>
    </>
  );
}
