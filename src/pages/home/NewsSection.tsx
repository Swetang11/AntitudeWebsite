import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { NewsCard } from '../../components/sections/NewsCard';
import { staggerContainer } from '../../animations/variants';
import { useNews } from '../../hooks/useNews';
import { SkeletonGrid } from '../../components/common/SkeletonCard';

export function NewsSection() {
  const { data: news, isLoading } = useNews();
  const items = news?.slice(0, 3) ?? [];

  return (
    <Section id="news">
      <Container>
        <SectionTitle
          overline="Latest"
          title="News & Announcements"
          description="Stay informed with the latest company news, product launches, and industry announcements."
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
            {items.map((n) => <NewsCard key={n.id} news={n} />)}
          </motion.div>
        )}
        <div className="mt-8 text-center">
          <Link
            to="/news"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-primary-600 px-5 py-3 text-sm font-semibold text-primary-600 transition hover:bg-primary-600 hover:text-white sm:w-auto sm:px-6"
          >
            View All News <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
