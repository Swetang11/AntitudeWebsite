import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Zap, Shield, TrendingUp } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { staggerContainer, staggerItem } from '../../animations/variants';

const features = [
  { icon: Brain, title: 'Intelligent Automation', description: 'Automate complex workflows using state-of-the-art ML models tailored to your business processes.' },
  { icon: Zap, title: 'Real-Time Processing', description: 'Process and analyze data streams in real-time for instant insights and faster decision-making.' },
  { icon: Shield, title: 'AI Security', description: 'Protect your AI infrastructure with enterprise-grade security, compliance monitoring, and threat detection.' },
  { icon: TrendingUp, title: 'Predictive Analytics', description: 'Forecast trends, demand, and risks using advanced predictive models powered by your data.' },
];

export function AISection() {
  return (
    <Section id="ai-solutions" className="bg-gradient-to-br from-primary-900 to-secondary-900 text-white">
      <Container>
        <SectionTitle
          overline="Technology"
          title="Enterprise AI Solutions"
          description="From natural language processing to computer vision — we build AI that moves your business forward."
          className="text-white"
          descriptionClassName="text-primary-200"
          overlineClassName="text-primary-400"
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              className="group rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur-sm transition hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/20">
                <f.icon className="h-6 w-6 text-primary-400" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-primary-200">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-6 text-center">
          <Link
            to="/services/ai-solutions"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-primary-400 w-full sm:w-auto"
          >
            Explore AI Solutions
          </Link>
        </div>
      </Container>
    </Section>
  );
}
