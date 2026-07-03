import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { ResearchCard } from '../../components/sections/ResearchCard';
import { staggerContainer } from '../../animations/variants';
import { useResearch } from '../../hooks/useResearch';
import { SkeletonGrid } from '../../components/common/SkeletonCard';

export function ResearchSection() {
  const { data: research, isLoading } = useResearch();
  const items = research?.slice(0, 3) ?? [];

  return (
    <Section id="research" className="bg-secondary-50 dark:bg-secondary-900">
      <Container>
        <SectionTitle
          overline="Innovation"
          title="Research & Insights"
          description="Our research team publishes cutting-edge findings in AI, cloud computing, and enterprise technology."
          descriptionClassName="text-base leading-7"
        />
        {isLoading ? (
          <SkeletonGrid count={3} />
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto grid max-w-sm gap-4 px-2 sm:max-w-none sm:grid-cols-2 sm:px-0 lg:grid-cols-3 lg:gap-4"
          >
            {items.map((r) => <ResearchCard key={r.id} research={r} />)}
          </motion.div>
        )}
        <div className="mt-8 text-center">
          <Link
            to="/research"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-primary-600 px-5 py-3 text-sm font-semibold text-primary-600 transition hover:bg-primary-600 hover:text-white sm:w-auto sm:px-6"
          >
            View All Research <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
