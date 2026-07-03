import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ServicesPage } from './ServicesPage';

// Mock IntersectionObserver for framer-motion if needed
if (!window.IntersectionObserver) {
  window.IntersectionObserver = class IntersectionObserver {
    root: any = null;
    rootMargin: string = '';
    thresholds: ReadonlyArray<number> = [];
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  };
}

describe('Services Page Content', () => {
  const renderWithProviders = (ui: React.ReactElement) => {
    return render(
      <HelmetProvider>
        <MemoryRouter>{ui}</MemoryRouter>
      </HelmetProvider>
    );
  };

  it('renders all required service categories', () => {
    renderWithProviders(<ServicesPage />);

    // Verify categories
    expect(screen.getByRole('heading', { name: /AI Services/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Software Development/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Quality Engineering/i })).toBeInTheDocument();
  });

  it('renders all requested services for AI Services', () => {
    renderWithProviders(<ServicesPage />);
    expect(screen.getByRole('heading', { name: /AI Consulting/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /GenAI Solutions/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Chatbots/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Predictive Analytics/i })).toBeInTheDocument();
  });

  it('renders all requested services for Software Development', () => {
    renderWithProviders(<ServicesPage />);
    expect(screen.getByRole('heading', { name: /Web Development/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Mobile Development/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Enterprise Applications/i })).toBeInTheDocument();
  });

  it('renders all requested services for Quality Engineering', () => {
    renderWithProviders(<ServicesPage />);
    expect(screen.getByRole('heading', { name: /Functional Testing/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Automation Testing/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Performance Testing/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /AI Testing/i })).toBeInTheDocument();
  });
});
