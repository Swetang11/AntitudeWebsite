import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from '../common/ScrollToTop';
import { AIChatbotModal } from '../features/ai/AIChatbotModal';
import { AISearchModal } from '../features/ai/AISearchModal';
import { AIProposalModal } from '../features/ai/AIProposalModal';

export function MainLayout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-surface">
      <ScrollToTop />
      {!isAdminRoute && <Navbar />}
      <main className={isAdminRoute ? '' : 'pt-16 md:pt-20'}>
        <Outlet />
      </main>
      {!isAdminRoute && <Footer />}
      
      {/* Global AI Features Modals */}
      <AIChatbotModal />
      <AISearchModal />
      <AIProposalModal />
    </div>
  );
}
