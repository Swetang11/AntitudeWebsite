import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { useNewsletterSubscribe } from '../../hooks/useContact';
import { fadeInUp } from '../../animations/variants';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const { mutate, isPending, isSuccess } = useNewsletterSubscribe();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) mutate(email);
  };

  return (
    <Section id="newsletter" className="bg-primary-600 text-white">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-2xl text-center"
      >
        <div className="inline-flex items-center justify-center rounded-full bg-white/20 p-3 mb-4">
          <Mail className="h-8 w-8 text-white" />
        </div>
        <h2 className="text-3xl font-black">Stay Updated with Antitude Corporate</h2>
        <p className="mt-3 text-primary-100">Get the latest insights, research, and news delivered to your inbox. No spam, ever.</p>

        {isSuccess ? (
          <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-white/20 px-5 py-3">
            <CheckCircle className="h-5 w-5" />
            <p className="font-semibold">You're subscribed! Check your email.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              aria-label="Email for newsletter"
              className="flex-1 rounded-xl bg-white/20 px-5 py-3 text-white placeholder-primary-200 ring-1 ring-white/30 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-white px-6 py-3 font-semibold text-primary-700 transition hover:bg-primary-50 disabled:opacity-70 w-full sm:w-auto"
            >
              {isPending ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        )}
        <p className="mt-4 text-xs text-primary-200">By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.</p>
      </motion.div>
    </Section>
  );
}
