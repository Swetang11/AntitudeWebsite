import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Download,
  Eye,
  Globe,
  Monitor,
  MousePointerClick,
  RefreshCw,
  Smartphone,
  Timer,
  Users,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { AdminCard, AdminCardHeader } from '../../components/admin/AdminCard';
import { AdminStatCard } from '../../components/admin/AdminStatCard';
import { TrafficChart } from '../../components/admin/analytics/TrafficChart';
import { SourceBreakdown } from '../../components/admin/analytics/SourceBreakdown';
import { cn } from '../../utils/cn';

type Period = '7d' | '30d' | '90d';

const PERIOD_LABELS: Record<Period, string> = {
  '7d': 'Last 7 days',
  '30d': 'Last 30 days',
  '90d': 'Last 90 days',
};

const DATA_BY_PERIOD: Record<
  Period,
  {
    metrics: {
      label: string;
      value: string;
      change: string;
      trend: 'up' | 'down' | 'neutral';
      icon: typeof Eye;
      iconColor: string;
      sparkline: number[];
    }[];
    traffic: { label: string; value: number }[];
    sources: { name: string; value: number; color: string }[];
    topPages: { path: string; views: number; change: number }[];
    devices: { name: string; pct: number; icon: typeof Monitor }[];
    countries: { name: string; pct: number; flag: string }[];
  }
> = {
  '7d': {
    metrics: [
      { label: 'Page Views', value: '24,531', change: '+12.5% vs prior week', trend: 'up', icon: Eye, iconColor: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400', sparkline: [18, 22, 19, 28, 32, 29, 35] },
      { label: 'Unique Visitors', value: '8,942', change: '+8.2% vs prior week', trend: 'up', icon: Users, iconColor: 'bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400', sparkline: [12, 14, 13, 16, 18, 17, 21] },
      { label: 'Bounce Rate', value: '32.1%', change: '-2.4% vs prior week', trend: 'down', icon: MousePointerClick, iconColor: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400', sparkline: [38, 36, 35, 34, 33, 32, 32] },
      { label: 'Avg. Session', value: '3m 42s', change: '+15s vs prior week', trend: 'up', icon: Timer, iconColor: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400', sparkline: [180, 195, 200, 210, 215, 218, 222] },
    ],
    traffic: [
      { label: 'Mon', value: 2800 },
      { label: 'Tue', value: 3200 },
      { label: 'Wed', value: 2900 },
      { label: 'Thu', value: 4100 },
      { label: 'Fri', value: 3800 },
      { label: 'Sat', value: 2200 },
      { label: 'Sun', value: 2531 },
    ],
    sources: [
      { name: 'Organic Search', value: 42, color: '#3b82f6' },
      { name: 'Direct', value: 28, color: '#8b5cf6' },
      { name: 'Referral', value: 18, color: '#10b981' },
      { name: 'Social', value: 12, color: '#f59e0b' },
    ],
    topPages: [
      { path: '/', views: 8420, change: 14 },
      { path: '/services', views: 5230, change: 8 },
      { path: '/blog', views: 3180, change: 22 },
      { path: '/contact', views: 2100, change: -3 },
      { path: '/about', views: 1890, change: 5 },
    ],
    devices: [
      { name: 'Desktop', pct: 58, icon: Monitor },
      { name: 'Mobile', pct: 35, icon: Smartphone },
      { name: 'Tablet', pct: 7, icon: Monitor },
    ],
    countries: [
      { name: 'United States', pct: 38, flag: '🇺🇸' },
      { name: 'United Kingdom', pct: 16, flag: '🇬🇧' },
      { name: 'Germany', pct: 12, flag: '🇩🇪' },
      { name: 'Canada', pct: 9, flag: '🇨🇦' },
      { name: 'Other', pct: 25, flag: '🌍' },
    ],
  },
  '30d': {
    metrics: [
      { label: 'Page Views', value: '98,420', change: '+18.3% vs prior month', trend: 'up', icon: Eye, iconColor: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400', sparkline: [65, 72, 68, 80, 88, 92, 98] },
      { label: 'Unique Visitors', value: '34,210', change: '+11.7% vs prior month', trend: 'up', icon: Users, iconColor: 'bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400', sparkline: [48, 52, 50, 58, 62, 65, 68] },
      { label: 'Bounce Rate', value: '34.8%', change: '-1.1% vs prior month', trend: 'down', icon: MousePointerClick, iconColor: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400', sparkline: [37, 36, 36, 35, 35, 34, 35] },
      { label: 'Avg. Session', value: '3m 28s', change: '+8s vs prior month', trend: 'up', icon: Timer, iconColor: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400', sparkline: [195, 200, 198, 205, 208, 210, 208] },
    ],
    traffic: [
      { label: 'W1', value: 21000 },
      { label: 'W2', value: 24500 },
      { label: 'W3', value: 22800 },
      { label: 'W4', value: 30120 },
    ],
    sources: [
      { name: 'Organic Search', value: 45, color: '#3b82f6' },
      { name: 'Direct', value: 25, color: '#8b5cf6' },
      { name: 'Referral', value: 20, color: '#10b981' },
      { name: 'Social', value: 10, color: '#f59e0b' },
    ],
    topPages: [
      { path: '/', views: 32100, change: 18 },
      { path: '/services', views: 19800, change: 12 },
      { path: '/blog', views: 12400, change: 28 },
      { path: '/contact', views: 8900, change: 4 },
      { path: '/research', views: 7200, change: 15 },
    ],
    devices: [
      { name: 'Desktop', pct: 55, icon: Monitor },
      { name: 'Mobile', pct: 38, icon: Smartphone },
      { name: 'Tablet', pct: 7, icon: Monitor },
    ],
    countries: [
      { name: 'United States', pct: 36, flag: '🇺🇸' },
      { name: 'United Kingdom', pct: 18, flag: '🇬🇧' },
      { name: 'India', pct: 14, flag: '🇮🇳' },
      { name: 'Australia', pct: 8, flag: '🇦🇺' },
      { name: 'Other', pct: 24, flag: '🌍' },
    ],
  },
  '90d': {
    metrics: [
      { label: 'Page Views', value: '284,650', change: '+24.1% vs prior quarter', trend: 'up', icon: Eye, iconColor: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400', sparkline: [70, 78, 82, 88, 92, 96, 100] },
      { label: 'Unique Visitors', value: '96,340', change: '+19.4% vs prior quarter', trend: 'up', icon: Users, iconColor: 'bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400', sparkline: [55, 62, 68, 74, 80, 88, 95] },
      { label: 'Bounce Rate', value: '36.2%', change: '-3.8% vs prior quarter', trend: 'down', icon: MousePointerClick, iconColor: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400', sparkline: [40, 39, 38, 37, 37, 36, 36] },
      { label: 'Avg. Session', value: '3m 15s', change: '+22s vs prior quarter', trend: 'up', icon: Timer, iconColor: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400', sparkline: [170, 178, 185, 190, 195, 200, 195] },
    ],
    traffic: [
      { label: 'Jan', value: 82000 },
      { label: 'Feb', value: 91000 },
      { label: 'Mar', value: 111650 },
    ],
    sources: [
      { name: 'Organic Search', value: 48, color: '#3b82f6' },
      { name: 'Direct', value: 22, color: '#8b5cf6' },
      { name: 'Referral', value: 21, color: '#10b981' },
      { name: 'Social', value: 9, color: '#f59e0b' },
    ],
    topPages: [
      { path: '/', views: 92400, change: 24 },
      { path: '/services', views: 58200, change: 19 },
      { path: '/blog', views: 38100, change: 35 },
      { path: '/research', views: 24800, change: 28 },
      { path: '/contact', views: 22100, change: 11 },
    ],
    devices: [
      { name: 'Desktop', pct: 52, icon: Monitor },
      { name: 'Mobile', pct: 41, icon: Smartphone },
      { name: 'Tablet', pct: 7, icon: Monitor },
    ],
    countries: [
      { name: 'United States', pct: 34, flag: '🇺🇸' },
      { name: 'United Kingdom', pct: 17, flag: '🇬🇧' },
      { name: 'Germany', pct: 13, flag: '🇩🇪' },
      { name: 'Singapore', pct: 10, flag: '🇸🇬' },
      { name: 'Other', pct: 26, flag: '🌍' },
    ],
  },
};

export function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>('30d');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const data = useMemo(() => DATA_BY_PERIOD[period], [period]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <div className="space-y-4">
      {/* Hero header — distinct analytics aesthetic */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 p-6 text-white sm:p-8"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                <BarChart3 className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-white/70">Performance Analytics</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Site Intelligence Dashboard</h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Real-time insights into traffic, engagement, and audience behavior across your corporate platform.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-300">142 active visitors right now</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl bg-white/10 p-1 backdrop-blur-sm">
              {(Object.keys(PERIOD_LABELS) as Period[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPeriod(key)}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
                    period === key ? 'bg-white text-secondary-900 shadow-sm' : 'text-white/80 hover:text-white'
                  )}
                >
                  {key.toUpperCase()}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 bg-white/10 text-white hover:bg-white/20"
              leftIcon={<RefreshCw className={cn('h-4 w-4', isRefreshing && 'animate-spin')} />}
              onClick={handleRefresh}
            >
              Refresh
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="bg-white text-secondary-900 hover:bg-white/90"
              leftIcon={<Download className="h-4 w-4" />}
            >
              Export
            </Button>
          </div>
        </div>
      </motion.div>

      {/* KPI grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <AdminStatCard {...metric} />
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <AdminCard className="xl:col-span-3" padding="lg">
          <AdminCardHeader
            title="Traffic Overview"
            description={PERIOD_LABELS[period]}
          />
          <TrafficChart data={data.traffic} />
        </AdminCard>

        <AdminCard className="xl:col-span-2" padding="lg">
          <AdminCardHeader title="Traffic Sources" description="Where your visitors come from" />
          <SourceBreakdown sources={data.sources} />
        </AdminCard>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <AdminCard className="lg:col-span-2" padding="lg">
          <AdminCardHeader title="Top Pages" description="Most visited pages by view count" />
          <div className="space-y-1">
            {data.topPages.map((page, i) => (
              <div
                key={page.path}
                className="group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-secondary-50 dark:hover:bg-secondary-800/50"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary-100 text-xs font-bold text-secondary-600 dark:bg-secondary-800 dark:text-secondary-300">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-secondary-900 dark:text-white">{page.path}</p>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary-100 dark:bg-secondary-800">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all group-hover:bg-primary-400"
                      style={{ width: `${(page.views / data.topPages[0].views) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-secondary-900 dark:text-white">
                    {page.views.toLocaleString()}
                  </p>
                  <p
                    className={cn(
                      'text-xs font-medium',
                      page.change >= 0 ? 'text-success-600' : 'text-error-600'
                    )}
                  >
                    {page.change >= 0 ? '+' : ''}
                    {page.change}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        <div className="space-y-4">
          <AdminCard padding="lg">
            <AdminCardHeader title="Devices" description="Visitor device breakdown" />
            <ul className="space-y-4">
              {data.devices.map((device) => (
                <li key={device.name} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary-100 dark:bg-secondary-800">
                    <device.icon className="h-4 w-4 text-secondary-600 dark:text-secondary-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-secondary-900 dark:text-white">{device.name}</span>
                      <span className="text-secondary-500">{device.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary-100 dark:bg-secondary-800">
                      <div className="h-full rounded-full bg-violet-500" style={{ width: `${device.pct}%` }} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </AdminCard>

          <AdminCard padding="lg">
            <AdminCardHeader
              title="Geography"
              description="Top visitor countries"
              action={<Globe className="h-4 w-4 text-secondary-400" />}
            />
            <ul className="space-y-3">
              {data.countries.map((country) => (
                <li key={country.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-secondary-700 dark:text-secondary-300">
                    <span>{country.flag}</span>
                    {country.name}
                  </span>
                  <span className="font-medium text-secondary-900 dark:text-white">{country.pct}%</span>
                </li>
              ))}
            </ul>
          </AdminCard>
        </div>
      </div>
    </div>
  );
}
