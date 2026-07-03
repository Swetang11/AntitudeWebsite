import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HomePage } from './HomePage';
import { ServicesSection } from './ServicesSection';
import { BlogSection } from './BlogSection';
import { NewsSection } from './NewsSection';

// Mock matchMedia for framer-motion if needed is in setup file

describe('MODULE 1 – HOME PAGE (ANT-HOME-001)', () => {
  const queryClient = new QueryClient();

  const renderWithProviders = (ui: React.ReactElement) => {
    return render(
      <QueryClientProvider client={queryClient}>
        <HelmetProvider>
          <MemoryRouter>{ui}</MemoryRouter>
        </HelmetProvider>
      </QueryClientProvider>
    );
  };

  it('Outputs Display: Renders Hero Banner, Services, Statistics, Testimonials, Insights, and Contact CTA', () => {
    renderWithProviders(<HomePage />);

    // Hero Banner text check
    expect(screen.getAllByText(/Transform your business/i).length).toBeGreaterThan(0);
    
    // Services text check
    expect(screen.getByText(/Our Services/i)).toBeInTheDocument();
    
    // Statistics text check
    // StatsSection just renders stats directly without a title, so we check for one of the stat labels
    expect(screen.getAllByText(/AI Models Deployed/i).length).toBeGreaterThan(0);
    
    // Testimonials text check
    expect(screen.getByText(/What Our Clients Say/i)).toBeInTheDocument();
    
    // Insights (News and Blog)
    expect(screen.getByText(/News & Announcements/i)).toBeInTheDocument();
    expect(screen.getByText(/Latest from Our Blog/i)).toBeInTheDocument();
    
    // Contact CTA
    expect(screen.getByText(/Ready to Transform Your Business\?/i)).toBeInTheDocument();
  });

  describe('Business Rules', () => {
    it('1. Latest 3 blogs displayed', () => {
      renderWithProviders(<BlogSection />);
      // We look for the "Read Time" clock icon texts which indicates an article
      // Or just look up images or links
      const blogLinks = screen.getAllByRole('link', { name: /min/i }); // Usually "5 min"
      // There's also a "View all articles" link, but it doesn't have "min"
      expect(blogLinks.length).toBeLessThanOrEqual(3);
    });

    it('2. Latest 3 news articles displayed', async () => {
      renderWithProviders(<NewsSection />);
      // Note: React Query might be async here. The mock might return instantly or we wait.
      // News cards have "Read More" or titles. Let's find links inside the news grid.
      // Easiest is to wait for the skeleton to disappear.
      const newsLinks = await screen.findAllByText(/Read more/i);
      expect(newsLinks.length).toBeLessThanOrEqual(3);
    });

    it('3. Maximum 6 service cards displayed', () => {
      renderWithProviders(<ServicesSection />);
      const serviceLinks = screen.getAllByText(/Learn more/i);
      expect(serviceLinks.length).toBeLessThanOrEqual(6);
    });
  });
});
