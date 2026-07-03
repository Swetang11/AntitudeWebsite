import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/layout/SectionTitle';
import { Accordion } from '../../components/ui/Accordion';
import { faqs } from '../../services/mock/data';

export function FAQSection() {
  const faqItems = faqs.map((faq) => ({
    id: faq.id,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <Section background="white">
      <Container size="md">
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our services and solutions"
        />
        <Accordion items={faqItems} />
      </Container>
    </Section>
  );
}
