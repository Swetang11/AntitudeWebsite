import { Helmet } from 'react-helmet-async';
import { HeroSection } from './HeroSection';
import { AIFeaturesSection } from './AIFeaturesSection';
import { AboutPreviewSection } from './AboutPreviewSection';
import { ServicesSection } from './ServicesSection';
import { IndustriesSection } from './IndustriesSection';
import { AISection } from './AISection';
import { ResearchSection } from './ResearchSection';
import { TestimonialsSection } from './TestimonialsSection';
import { PartnersSection } from './PartnersSection';
import { NewsSection } from './NewsSection';
import { BlogSection } from './BlogSection';
import { NewsletterSection } from './NewsletterSection';
import { FAQSection } from './FAQSection';
import { CTASection } from './CTASection';

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>Antitude Corporate - Enterprise AI Solutions &amp; Digital Transformation</title>
        <meta name="description" content="Transform your business with cutting-edge AI solutions, cloud computing, and data analytics. Trusted by 500+ enterprise clients worldwide." />
        <meta property="og:title" content="Antitude Corporate - Enterprise AI Solutions" />
        <meta property="og:description" content="Transform your business with cutting-edge AI solutions and enterprise technology services." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Antitude Corporate',
          url: 'https://antitude.com',
          description: 'Enterprise AI Solutions & Digital Transformation',
          foundingDate: '2015',
          contactPoint: { '@type': 'ContactPoint', telephone: '+1-555-000-0000', contactType: 'customer service' },
        })}</script>
      </Helmet>

      {/* Outputs Display per ANT-HOME-001 */}
      {/* Hero Banner */}
      <HeroSection />
      
      {/* Premium AI Features Showcase */}
      <AIFeaturesSection />

      {/* Services (Rule 3: Max 6 service cards applied in component) */}
      <ServicesSection />


      {/* Testimonials */}
      <TestimonialsSection />

      {/* Insights: Latest 3 news (Rule 2) and Latest 3 blogs (Rule 1) */}
      <NewsSection />
      <BlogSection />

      {/* Contact CTA */}
      <CTASection />

      {/* 
        Commented out sections not part of the ANT-HOME-001 MVP output specification:
        <AboutPreviewSection />
        <IndustriesSection />
        <AISection />
        <ResearchSection />
        <PartnersSection />
        <NewsletterSection />
        <FAQSection />
      */}
    </>
  );
}
