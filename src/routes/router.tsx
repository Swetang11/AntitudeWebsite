import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '../components/layout';
import { ErrorBoundary, ProtectedRoute } from '../components/common';
import { AdminLayout } from '../components/admin/AdminLayout';
import { Spinner } from '../components/ui/Spinner';
import { PERMISSIONS } from '../constants/permissions';

function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Spinner size="lg" />
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <Component />
      </Suspense>
    </ErrorBoundary>
  );
}

// Lazy-loaded pages
const HomePage = lazy(() => import('../pages/home').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('../pages/about').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('../pages/services').then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import('../pages/services').then((m) => ({ default: m.ServiceDetailPage })));
const ResearchPage = lazy(() => import('../pages/research').then((m) => ({ default: m.ResearchPage })));
const ResearchDetailPage = lazy(() => import('../pages/research').then((m) => ({ default: m.ResearchDetailPage })));
const NewsPage = lazy(() => import('../pages/news').then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() => import('../pages/news').then((m) => ({ default: m.NewsDetailPage })));
const BlogPage = lazy(() => import('../pages/blog').then((m) => ({ default: m.BlogPage })));
const BlogDetailPage = lazy(() => import('../pages/blog').then((m) => ({ default: m.BlogDetailPage })));
const LearnPage = lazy(() => import('../pages/learn/LearnPage').then((m) => ({ default: m.LearnPage })));
const LearnDetailPage = lazy(() => import('../pages/learn/LearnPage').then((m) => ({ default: m.LearnDetailPage })));
const CareersPage = lazy(() => import('../pages/careers').then((m) => ({ default: m.CareersPage })));
const JobDetailPage = lazy(() => import('../pages/careers').then((m) => ({ default: m.JobDetailPage })));
const PartnersPage = lazy(() => import('../pages/partners').then((m) => ({ default: m.PartnersPage })));
const ContactPage = lazy(() => import('../pages/contact').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('../pages/legal').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('../pages/legal').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import('../pages/not-found').then((m) => ({ default: m.NotFoundPage })));
const LoginPage = lazy(() => import('../pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })));

const AdminDashboardPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.AdminDashboardPage })));
const UserManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.UserManagementPage })));
const ContentApprovalPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.ContentApprovalPage })));
const ConfigurationPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.ConfigurationPage })));
const BlogManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.BlogManagementPage })));
const NewsManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.NewsManagementPage })));
const ResearchManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.ResearchManagementPage })));
const PagesManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.PagesManagementPage })));
const SEOManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.SEOManagementPage })));
const LeadTrackingPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.LeadTrackingPage })));
const AnalyticsPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.AnalyticsPage })));
const CareersManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.CareersManagementPage })));
const PartnersManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.PartnersManagementPage })));
const LearningManagementPage = lazy(() => import('../pages/admin').then((m) => ({ default: m.LearningManagementPage })));

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(HomePage) },
      { path: 'about', element: withSuspense(AboutPage) },
      {
        path: 'services',
        children: [
          { index: true, element: withSuspense(ServicesPage) },
          { path: ':slug', element: withSuspense(ServiceDetailPage) },
        ],
      },
      {
        path: 'research',
        children: [
          { index: true, element: withSuspense(ResearchPage) },
          { path: ':slug', element: withSuspense(ResearchDetailPage) },
        ],
      },
      {
        path: 'news',
        children: [
          { index: true, element: withSuspense(NewsPage) },
          { path: ':slug', element: withSuspense(NewsDetailPage) },
        ],
      },
      {
        path: 'blog',
        children: [
          { index: true, element: withSuspense(BlogPage) },
          { path: ':slug', element: withSuspense(BlogDetailPage) },
        ],
      },
      {
        path: 'learn',
        children: [
          { index: true, element: withSuspense(LearnPage) },
          { path: ':slug', element: withSuspense(LearnDetailPage) },
        ],
      },
      {
        path: 'careers',
        children: [
          { index: true, element: withSuspense(CareersPage) },
          { path: ':slug', element: withSuspense(JobDetailPage) },
        ],
      },
      { path: 'partners', element: withSuspense(PartnersPage) },
      { path: 'contact', element: withSuspense(ContactPage) },
      { path: 'privacy', element: withSuspense(PrivacyPolicyPage) },
      { path: 'terms', element: withSuspense(TermsPage) },
      { path: 'login', element: withSuspense(LoginPage) },
      { path: 'register', element: withSuspense(RegisterPage) },
      {
        path: 'admin',
        element: <ProtectedRoute />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { index: true, element: withSuspense(AdminDashboardPage) },
              {
                path: 'users',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.USER_MANAGEMENT} />,
                children: [{ index: true, element: withSuspense(UserManagementPage) }],
              },
              {
                path: 'content-approval',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.CONTENT_APPROVAL} />,
                children: [{ index: true, element: withSuspense(ContentApprovalPage) }],
              },
              {
                path: 'configuration',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.CONFIGURATION_MANAGEMENT} />,
                children: [{ index: true, element: withSuspense(ConfigurationPage) }],
              },
              {
                path: 'blogs',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.CREATE_EDIT_BLOGS} />,
                children: [{ index: true, element: withSuspense(BlogManagementPage) }],
              },
              {
                path: 'news',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.PUBLISH_NEWS} />,
                children: [{ index: true, element: withSuspense(NewsManagementPage) }],
              },
              {
                path: 'research',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.UPLOAD_RESEARCH} />,
                children: [{ index: true, element: withSuspense(ResearchManagementPage) }],
              },
              {
                path: 'pages',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_PAGES} />,
                children: [{ index: true, element: withSuspense(PagesManagementPage) }],
              },
              {
                path: 'learning',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_LEARNING} />,
                children: [{ index: true, element: withSuspense(LearningManagementPage) }],
              },
              {
                path: 'careers',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_CAREERS} />,
                children: [{ index: true, element: withSuspense(CareersManagementPage) }],
              },
              {
                path: 'partners',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.MANAGE_PARTNERS} />,
                children: [{ index: true, element: withSuspense(PartnersManagementPage) }],
              },
              {
                path: 'seo',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.SEO_MANAGEMENT} />,
                children: [{ index: true, element: withSuspense(SEOManagementPage) }],
              },
              {
                path: 'leads',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.LEAD_TRACKING} />,
                children: [{ index: true, element: withSuspense(LeadTrackingPage) }],
              },
              {
                path: 'analytics',
                element: <ProtectedRoute requiredPermission={PERMISSIONS.ANALYTICS_ACCESS} />,
                children: [{ index: true, element: withSuspense(AnalyticsPage) }],
              },
            ],
          },
        ],
      },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
