import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { Breadcrumb } from '../../components/ui/Breadcrumb';

export function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - Antitude Corporate</title>
        <meta name="description" content="Learn how Antitude Corporate collects, uses, and protects your personal information." />
      </Helmet>

      <Section background="gradient">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumb items={[{ label: 'Privacy Policy' }]} className="mb-6" />
            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Privacy Policy
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Last updated: January 1, 2024
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2>Introduction</h2>
              <p>
                Antitude Corporate Inc. ("Antitude," "we," "us," or "our") is committed to protecting
                your privacy. This Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you visit our website or use our services.
              </p>

              <h2>Information We Collect</h2>
              <p>We collect information that you provide directly to us, including:</p>
              <ul>
                <li>Name, email address, phone number, and company information</li>
                <li>Information you provide when you contact us or request services</li>
                <li>Information you provide in surveys, forms, or applications</li>
              </ul>

              <p>We also collect information automatically when you visit our website:</p>
              <ul>
                <li>Device information (browser type, operating system, device identifiers)</li>
                <li>Log data (IP address, access times, pages viewed)</li>
                <li>Usage data (how you interact with our website and services)</li>
              </ul>

              <h2>How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices, updates, and support messages</li>
                <li>Respond to your comments, questions, and requests</li>
                <li>Communicate with you about products, services, and events</li>
                <li>Monitor and analyze trends, usage, and activities</li>
                <li>Detect, investigate, and prevent fraud and abuse</li>
              </ul>

              <h2>Information Sharing</h2>
              <p>
                We do not sell your personal information. We may share your information with:
              </p>
              <ul>
                <li>Service providers who perform services on our behalf</li>
                <li>Professional advisors (lawyers, accountants, auditors)</li>
                <li>Law enforcement or other governmental authorities when required by law</li>
                <li>Business partners with your consent</li>
              </ul>

              <h2>Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your
                personal information against unauthorized access, alteration, disclosure, or
                destruction. However, no method of transmission over the Internet is 100% secure.
              </p>

              <h2>Your Rights</h2>
              <p>Depending on your location, you may have the right to:</p>
              <ul>
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Delete your information</li>
                <li>Object to processing</li>
                <li>Data portability</li>
              </ul>

              <h2>Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at
                privacy@nexus.com or write to us at 500 Innovation Drive, San Francisco, CA 94107.
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <Helmet>
        <title>Terms of Service - Antitude Corporate</title>
        <meta name="description" content="Terms and conditions for using Antitude Corporate services." />
      </Helmet>

      <Section background="gradient">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumb items={[{ label: 'Terms of Service' }]} className="mb-6" />
            <h1 className="text-4xl font-bold text-secondary-900 dark:text-white md:text-5xl mb-4">
              Terms of Service
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Last updated: January 1, 2024
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section background="white">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2>Agreement to Terms</h2>
              <p>
                By accessing or using Antitude Corporate' website and services, you agree to be
                bound by these Terms of Service. If you do not agree to these terms, please do not
                use our services.
              </p>

              <h2>Services</h2>
              <p>
                Antitude Corporate provides enterprise technology solutions, including but not
                limited to AI solutions, cloud services, cybersecurity, and consulting services.
                Specific service terms will be outlined in separate agreements.
              </p>

              <h2>User Obligations</h2>
              <p>You agree to:</p>
              <ul>
                <li>Provide accurate and complete information when required</li>
                <li>Maintain the confidentiality of your account credentials</li>
                <li>Notify us immediately of any unauthorized use</li>
                <li>Use our services in compliance with applicable laws</li>
                <li>Not interfere with or disrupt our services</li>
              </ul>

              <h2>Intellectual Property</h2>
              <p>
                All content, features, and functionality of our website and services, including
                but not limited to text, graphics, logos, and software, are the exclusive
                property of Antitude Corporate and are protected by intellectual property laws.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Antitude Corporate shall not be liable
                for any indirect, incidental, special, consequential, or punitive damages,
                including loss of profits, data, or other intangible losses.
              </p>

              <h2>Disclaimer</h2>
              <p>
                Our services are provided "as is" without warranties of any kind, either
                expressed or implied. We do not warrant that our services will be uninterrupted
                or error-free.
              </p>

              <h2>Governing Law</h2>
              <p>
                These Terms shall be governed by the laws of the State of California, without
                regard to its conflict of law provisions.
              </p>

              <h2>Changes to Terms</h2>
              <p>
                We may modify these Terms at any time. We will notify you of any material changes
                by posting the updated Terms on our website or by other notification methods.
              </p>

              <h2>Contact Us</h2>
              <p>
                For questions about these Terms, please contact us at legal@nexus.com.
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
