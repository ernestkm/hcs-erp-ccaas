import { useMemo, useState, useEffect } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from '@/layouts/authenticated-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';
import StatCard, { StatCardColor } from '@/components/stat-card';
import {
  TicketIcon,
  CheckCircle2,
  Clock,
  Calendar,
  TrendingUp,
  Plus,
  Link as LinkIcon,
  BookOpen,
  FolderKanban,
  HelpCircle,
  ChevronRight,
  Headphones,
  type LucideIcon
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useMobileChartTicks } from '@/hooks/use-mobile-chart-ticks';
import { toast } from 'sonner';
import { formatDateTime } from '@/utils/helpers';
import { cn } from '@/lib/utils';

interface DashboardProps {
  stats: {
    totalTickets: number;
    categories: number;
    openTickets: number;
    closedTickets: number;
    todayTickets: number;
    avgResponseTime: number;
    resolutionRate: number;
    knowledgeBase?: number;
    faqs?: number;
  };
  chartData: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  monthlyData: Record<string, number>;
  recentTickets: Array<{
    id: number;
    ticket_id: string;
    name: string;
    email: string;
    subject: string;
    status: string;
    category: string;
    created_at: string;
  }>;
  statusData: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  slug: string;
  selectedTicketYear?: number;
  availableYears?: number[];
}

export default function Index({ stats, chartData, monthlyData, recentTickets, statusData, slug, selectedTicketYear, availableYears }: DashboardProps) {
  const { t } = useTranslation();
  const { adminAllSetting, companyAllSetting, auth } = usePage().props as any;
  const isRtl = typeof document !== 'undefined' && (document.documentElement.dir === 'rtl' || document.documentElement.classList.contains('rtl'));

  const defaultYears = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 5 }, (_, i) => currentYear - i);
  }, []);

  const yearOptions = useMemo(() => {
    if (availableYears && availableYears.length > 0) {
      return availableYears;
    }
    return defaultYears;
  }, [availableYears, defaultYears]);

  const [ticketYear, setTicketYear] = useState<string>(
    String(selectedTicketYear || new Date().getFullYear())
  );

  useEffect(() => {
    if (selectedTicketYear) {
      setTicketYear(String(selectedTicketYear));
    }
  }, [selectedTicketYear]);

  const handleTicketYearChange = (year: string) => {
    setTicketYear(year);
    router.get(
      route('dashboard.support-tickets'),
      {
        ticket_year: year
      },
      {
        preserveState: true,
        preserveScroll: true
      }
    );
  };

  const primaryColor = useMemo(() => {
    const themeColors: Record<string, string> = {
      blue: '#3b82f6',
      green: '#10b77f',
      purple: '#8b5cf6',
      orange: '#f97316',
      red: '#ef4444'
    };
    const globalSettings = companyAllSetting || adminAllSetting;
    if (globalSettings?.themeColor === 'custom') {
      return globalSettings?.customColor || '#10b77f';
    }
    return themeColors[globalSettings?.themeColor] || '#10b77f';
  }, [adminAllSetting, companyAllSetting]);

  const bubbles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => {
      const directions = ['up', 'down', 'left', 'right'];
      const dir = directions[i % 4];
      const size = (i % 3 === 0) ? 'w-2.5 h-2.5' : (i % 3 === 1) ? 'w-3.5 h-3.5' : 'w-2 h-2';
      const delay = `-${(i * 0.45).toFixed(2)}s`;
      const duration = `${(5 + (i % 5) * 1.5).toFixed(2)}s`;

      let posStyles: React.CSSProperties = { opacity: 0 };
      if (dir === 'up') {
        posStyles = { left: `${5 + (i * 19) % 90}%`, top: '110%' };
      } else if (dir === 'down') {
        posStyles = { left: `${5 + (i * 19) % 90}%`, top: '-10%' };
      } else if (dir === 'right') {
        posStyles = { top: `${8 + (i * 23) % 84}%`, left: '-10%' };
      } else {
        posStyles = { top: `${8 + (i * 23) % 84}%`, left: '110%' };
      }

      return {
        id: i,
        className: `absolute rounded-full bg-primary/25 dark:bg-primary/15 animate-bubble-${dir} ${size}`,
        style: {
          ...posStyles,
          animationDelay: delay,
          animationDuration: duration,
        }
      };
    });
  }, []);

  const hasPermission = (permission: string) => {
    return auth?.user?.permissions?.includes(permission);
  };

  const canManageTickets = hasPermission('manage-support-tickets') || hasPermission('manage-any-support-tickets') || hasPermission('manage-own-support-tickets');
  const canCreateTickets = hasPermission('create-support-tickets');
  const canEditTickets = hasPermission('edit-support-tickets');
  const canViewTickets = hasPermission('manage-support-tickets') && hasPermission('view-support-tickets');
  const canManageCategories = hasPermission('manage-ticket-categories') || hasPermission('manage-any-ticket-categories') || hasPermission('manage-own-ticket-categories');
  const canManageKnowledgeBase = hasPermission('manage-knowledge-base') || hasPermission('manage-any-knowledge-base') || hasPermission('manage-own-knowledge-base');
  const canManageFaqs = hasPermission('manage-faq') || hasPermission('manage-any-faq') || hasPermission('manage-own-faq');

  const monthlyChartData = useMemo(() => {
    return Object.entries(monthlyData || {}).map(([month, value]) => ({
      month,
      tickets: value
    }));
  }, [monthlyData]);

  const monthlyChartTicks = useMobileChartTicks(monthlyChartData, 'month');

  const totalCategoryTickets = useMemo(() => {
    return (chartData || []).reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
  }, [chartData]);

  const totalStatusTickets = useMemo(() => {
    return (statusData || []).reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
  }, [statusData]);

  const copyToClipboard = async () => {
    try {
      const ticketUrl = route('support-ticket.index', [slug]);
      await navigator.clipboard.writeText(ticketUrl);
      toast.success(t('Link copied to clipboard!'));
    } catch {
      toast.error(t('Failed to copy link'));
    }
  };

  const statsList: Array<{
    id: string;
    title: string;
    value: string | number;
    subtitle: string;
    icon: LucideIcon;
    color: StatCardColor;
    url?: string;
    visible: boolean;
  }> = [
    {
      id: 'total_tickets',
      title: t('Total Tickets'),
      value: stats?.totalTickets || 0,
      subtitle: t('All recorded inquiries'),
      icon: TicketIcon,
      color: 'blue',
      url: canViewTickets ? route('support-tickets.index') : undefined,
      visible: canManageTickets || canViewTickets
    },
    {
      id: 'open_tickets',
      title: t('Open Tickets'),
      value: stats?.openTickets || 0,
      subtitle: t('Awaiting resolution'),
      icon: Clock,
      color: 'amber',
      url: canViewTickets ? `${route('support-tickets.index')}?status=In Progress` : undefined,
      visible: canManageTickets || canViewTickets
    },
    {
      id: 'closed_tickets',
      title: t('Closed Tickets'),
      value: stats?.closedTickets || 0,
      subtitle: `${stats?.resolutionRate || 0}% ${t('resolved')}`,
      icon: CheckCircle2,
      color: 'emerald',
      url: canViewTickets ? `${route('support-tickets.index')}?status=Closed` : undefined,
      visible: canManageTickets || canViewTickets
    },
    {
      id: 'today_tickets',
      title: t('Today\'s Tickets'),
      value: stats?.todayTickets || 0,
      subtitle: t('Submitted today'),
      icon: Calendar,
      color: 'purple',
      url: canViewTickets ? route('support-tickets.index') : undefined,
      visible: canManageTickets || canViewTickets
    },
    {
      id: 'avg_response',
      title: t('Avg Response'),
      value: `${stats?.avgResponseTime || 0}h`,
      subtitle: t('Average turnaround'),
      icon: TrendingUp,
      color: 'teal',
      visible: canManageTickets || canViewTickets
    },
    {
      id: 'categories',
      title: t('Categories'),
      value: stats?.categories || 0,
      subtitle: t('Support departments'),
      icon: FolderKanban,
      color: 'rose',
      url: canManageCategories ? route('ticket-category.index') : undefined,
      visible: canManageCategories
    },
    {
      id: 'knowledge_base',
      title: t('Knowledge Base'),
      value: stats?.knowledgeBase ?? 0,
      subtitle: t('Help articles'),
      icon: BookOpen,
      color: 'blue',
      url: canManageKnowledgeBase ? route('support-ticket-knowledge.index') : undefined,
      visible: canManageKnowledgeBase && stats?.knowledgeBase !== undefined
    },
    {
      id: 'faqs',
      title: t('FAQs'),
      value: stats?.faqs ?? 0,
      subtitle: t('Common answers'),
      icon: HelpCircle,
      color: 'purple',
      url: canManageFaqs ? route('support-ticket-faq.index') : undefined,
      visible: canManageFaqs && stats?.faqs !== undefined
    }
  ];

  const visibleStats = statsList.filter(stat => stat.visible);

  const getStatsGridClass = (count: number) => {
    if (count <= 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 sm:grid-cols-2';
    if (count === 3) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    if (count === 4) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
    if (count === 5) return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5';
    if (count === 6) return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6';
    return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4';
  };

  const showCategoryChart = canManageCategories && chartData && chartData.length > 0;
  const showStatusChart = (canManageTickets || canViewTickets) && statusData && statusData.length > 0;
  const showMonthlyChart = canManageTickets || canViewTickets;

  return (
    <AuthenticatedLayout
      breadcrumbs={[
        { label: t('Support Tickets Dashboard') }
      ]}
      pageTitle={t('Support Tickets Dashboard')}
      pageDescription={t('Overview of support tickets, response times, ticket categories, and resolution metrics.')}
    >
      <Head title={t('Support Tickets Dashboard')} />

      {/* Header Banner */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-primary/10 via-primary/15 to-primary/20 border-primary/20 p-5 sm:p-6 mb-6">
        {/* SVG Wave Backgrounds */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-65">
          <svg className="absolute bottom-0 ltr:left-0 rtl:right-0 w-[200%] h-8 animate-wave-1 fill-primary/15" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,60 C150,90 350,30 500,60 C650,90 850,30 1000,60 C1150,90 1350,30 1500,60 L1500,120 L0,120 Z" />
          </svg>
          <svg className="absolute bottom-0 ltr:left-0 rtl:right-0 w-[200%] h-10 animate-wave-2 fill-primary/10 opacity-70" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,50 C100,20 250,80 400,50 C550,20 700,80 850,50 C1000,20 1150,80 1300,50 L1300,120 L0,120 Z" />
          </svg>
        </div>

        {/* Animated Bubbles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {bubbles.map((bubble) => (
            <div key={bubble.id} className={bubble.className} style={bubble.style} />
          ))}
        </div>

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: Support Info & Quick Actions */}
          <div className="space-y-2">
            <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Headphones}>
              {t('Support & Communication')}
            </BadgeUI>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              <span className="text-primary">{t('Support')}</span> {t('Dashboard')}
            </h1>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button
                size="sm"
                variant="outline"
                className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                onClick={copyToClipboard}
              >
                <LinkIcon className="h-3.5 w-3.5 text-primary" />
                <span>{t('Ticket Link')}</span>
              </Button>

              {canCreateTickets && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                  onClick={() => router.visit(route('support-tickets.create'))}
                >
                  <Plus className="h-3.5 w-3.5 text-primary" />
                  <span>{t('Create Ticket')}</span>
                </Button>
              )}

              {canViewTickets && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                  onClick={() => router.visit(route('support-tickets.index'))}
                >
                  <TicketIcon className="h-3.5 w-3.5 text-primary" />
                  <span>{t('Tickets')}</span>
                </Button>
              )}

              {canManageCategories && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                  onClick={() => router.visit(route('ticket-category.index'))}
                >
                  <FolderKanban className="h-3.5 w-3.5 text-primary" />
                  <span>{t('Categories')}</span>
                </Button>
              )}

              {canManageKnowledgeBase && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                  onClick={() => router.visit(route('support-ticket-knowledge.index'))}
                >
                  <BookOpen className="h-3.5 w-3.5 text-primary" />
                  <span>{t('Knowledge Base')}</span>
                </Button>
              )}
            </div>
          </div>

          {/* Right: Support KPI Pill & Illustration */}
          <div className="flex items-center gap-4 self-start lg:self-center">
            {(canManageTickets || canViewTickets) && (
              <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[175px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {t('Total Tickets')}
                  </span>
                  <BadgeUI
                    className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                    icon={TrendingUp}
                  >
                    {t('Live')}
                  </BadgeUI>
                </div>
                <div className="text-xl font-bold text-primary">
                  {stats?.totalTickets || 0}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {stats?.openTickets || 0} {t('open')} • {stats?.resolutionRate || 0}% {t('resolved')}
                </div>
              </div>
            )}

            {/* Support Theme Illustration SVG */}
            <div className="hidden sm:block shrink-0">
              <svg
                viewBox="0 0 260 135"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-24 w-auto select-none sm:h-28"
              >
                <defs>
                  <radialGradient id="support-ambient-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                    <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                    <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="support-primary-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={primaryColor} />
                    <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                  </linearGradient>
                </defs>

                <circle cx="130" cy="70" r="65" fill="url(#support-ambient-glow)" />

                <path d="M40 38 Q 90 18, 140 32 T 220 42" stroke={primaryColor} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
                <path d="M50 95 Q 110 115, 170 95 T 225 80" stroke={primaryColor} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />

                {/* Left Support Headset Badge */}
                <g transform="translate(26, 26)">
                  <rect width="46" height="46" rx="12" fill="currentColor" className="text-card fill-current shadow-lg" stroke="currentColor" strokeOpacity="0.1" />
                  <circle cx="23" cy="23" r="14" stroke={primaryColor} strokeWidth="2" fill="none" opacity="0.3" />
                  <path d="M14 24 C14 18.5 18 14 23 14 C28 14 32 18.5 32 24" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" />
                  <rect x="12" y="22" width="4" height="7" rx="2" fill={primaryColor} />
                  <rect x="30" y="22" width="4" height="7" rx="2" fill={primaryColor} />
                  <path d="M30 26 C30 30 26 31 23 31" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="21" cy="31" r="1.5" fill={primaryColor} />
                </g>

                {/* Center Ticket Card */}
                <g transform="translate(88, 16)">
                  <rect x="0" y="0" width="90" height="104" rx="12" fill="currentColor" className="text-card fill-current" stroke="currentColor" strokeOpacity="0.12" />
                  <rect x="6" y="6" width="78" height="20" rx="6" fill={primaryColor} fillOpacity="0.15" />
                  <circle cx="16" cy="16" r="3.5" fill={primaryColor} />
                  <rect x="25" y="13" width="50" height="6" rx="3" fill={primaryColor} fillOpacity="0.7" />

                  {/* Ticket notched divider */}
                  <path d="M0 40 Q 6 40 6 46 Q 6 52 0 52" fill="none" stroke="currentColor" strokeOpacity="0.1" />
                  <path d="M90 40 Q 84 40 84 46 Q 84 52 90 52" fill="none" stroke="currentColor" strokeOpacity="0.1" />
                  <line x1="12" y1="46" x2="78" y2="46" stroke={primaryColor} strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />

                  {/* Ticket Content Lines */}
                  <rect x="12" y="58" width="66" height="6" rx="3" fill="url(#support-primary-grad)" opacity="0.85" />
                  <rect x="12" y="70" width="48" height="6" rx="3" fill="url(#support-primary-grad)" opacity="0.6" />
                  <rect x="12" y="82" width="32" height="6" rx="3" fill="#10b77f" opacity="0.85" />
                  <circle cx="70" cy="85" r="7" fill="#10b77f" fillOpacity="0.18" />
                  <path d="M68 85 L70 87 L73 83" stroke="#10b77f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </g>

                {/* Right Resolution Star Badge */}
                <g transform="translate(192, 28)">
                  <rect width="48" height="48" rx="12" fill="currentColor" className="text-card fill-current" stroke="currentColor" strokeOpacity="0.1" />
                  <circle cx="24" cy="24" r="15" fill="#10b77f" fillOpacity="0.15" />
                  <path d="M19 24 L22.5 27.5 L29 20" stroke="#10b77f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </g>

                {/* Floating Tags */}
                <g transform="translate(60, 84)">
                  <rect width="36" height="20" rx="6" fill={primaryColor} fillOpacity="0.15" stroke={primaryColor} strokeWidth="1" strokeOpacity="0.4" />
                  <text x="18" y="14" textAnchor="middle" fontSize="9" fontWeight="bold" fill={primaryColor}>24/7</text>
                </g>
                <g transform="translate(178, 88)">
                  <rect width="46" height="20" rx="6" fill="#10b77f" fillOpacity="0.15" stroke="#10b77f" strokeWidth="1" strokeOpacity="0.4" />
                  <text x="23" y="14" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#10b77f">RESOLVED</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        {/* Stats Grid */}
        {visibleStats.length > 0 && (
          <div className={`grid ${getStatsGridClass(visibleStats.length)} gap-4`}>
            {visibleStats.map((stat) => (
              <StatCard
                key={stat.id}
                title={stat.title}
                value={stat.value}
                subtitle={stat.subtitle}
                icon={stat.icon}
                color={stat.color}
                onClick={stat.url ? () => router.visit(stat.url!) : undefined}
              />
            ))}
          </div>
        )}

        {/* Charts Row */}
        {(showMonthlyChart || showStatusChart) && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Monthly Ticket Trends */}
            {showMonthlyChart && (
              <Card className={cn("shadow-xs border-gray-300 dark:border-gray-600", showStatusChart ? "xl:col-span-8" : "xl:col-span-12")}>
                <CardHeader className="flex flex-col gap-3 pb-3.5 sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 dark:border-gray-700/60">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">{t('Ticket Trends')}</CardTitle>
                      <CardDescription className="text-xs mt-0.5">{t('Monthly volume of created customer tickets')}</CardDescription>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Select
                      value={String(ticketYear)}
                      onValueChange={handleTicketYearChange}
                    >
                      <SelectTrigger className="h-8 w-[100px] text-xs">
                        <SelectValue placeholder={String(ticketYear)} />
                      </SelectTrigger>
                      <SelectContent>
                        {yearOptions.map((yr) => (
                          <SelectItem key={yr} value={String(yr)} className="text-xs">
                            {yr}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%" dir="ltr">
                      <AreaChart data={monthlyChartData}>
                        <defs>
                          <linearGradient id="support-color-tickets" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={primaryColor} stopOpacity={0.8} />
                            <stop offset="95%" stopColor={primaryColor} stopOpacity={0.08} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="stroke-muted/30" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} {...(monthlyChartTicks ? { ticks: monthlyChartTicks, interval: 0 } : {})} reversed={isRtl} />
                        <YAxis axisLine={false} tickLine={false} orientation={isRtl ? 'right' : 'left'} />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--foreground))' }} />
                        <Area type="monotone" dataKey="tickets" stroke={primaryColor} fillOpacity={1} fill="url(#support-color-tickets)" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Status Distribution Pie Chart */}
            {showStatusChart && (
              <Card className={cn("shadow-xs border-gray-300 dark:border-gray-600", showMonthlyChart ? "xl:col-span-4" : "xl:col-span-12")}>
                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">{t('Status Distribution')}</CardTitle>
                      <CardDescription className="text-xs mt-0.5">{t('Current ticket workload by stage')}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4 space-y-3">
                  {statusData && statusData.length > 0 ? (
                    <>
                      <div className="relative h-44 w-full">
                        <ResponsiveContainer width="100%" height="100%" dir="ltr">
                          <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                            <Pie
                              data={statusData}
                              cx="50%"
                              cy="50%"
                              innerRadius={48}
                              outerRadius={72}
                              paddingAngle={4}
                              dataKey="value"
                            >
                              {statusData.map((entry, index) => (
                                <Cell key={`status-cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={{
                                backgroundColor: 'hsl(var(--card))',
                                borderColor: 'hsl(var(--border))',
                                borderRadius: '8px',
                                color: 'hsl(var(--foreground))',
                                fontSize: '12px'
                              }}
                              formatter={(val: any) => [`${val} ${t('tickets')}`, t('Count')]}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                          <span className="text-xl font-bold text-foreground">{totalStatusTickets}</span>
                          <span className="text-[10px] text-muted-foreground font-medium">{t('Tickets')}</span>
                        </div>
                      </div>
                      <div className="space-y-1.5 pt-1">
                        {statusData.map((item, index) => {
                          const percent = totalStatusTickets > 0 ? Math.round(((Number(item.value) || 0) / totalStatusTickets) * 100) : 0;
                          return (
                            <div
                              key={`status-legend-${index}`}
                              className="flex items-center justify-between p-2 rounded-lg border border-gray-200/80 dark:border-gray-700/60 bg-card/60 text-xs"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className="h-2.5 w-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: item.color }}
                                />
                                <span className="font-medium text-foreground truncate">{item.name}</span>
                              </div>
                              <div className="flex items-center gap-2 shrink-0 ltr:ml-2 rtl:mr-2">
                                <span className="text-muted-foreground text-[11px] font-medium">{percent}%</span>
                                <span className="font-semibold text-foreground bg-muted/60 px-1.5 py-0.5 rounded text-[11px]">
                                  {item.value}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                        <TicketIcon className="h-6 w-6 opacity-60" />
                      </div>
                      <p className="text-sm font-semibold text-foreground">{t('No status data available')}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Bottom Row: Recent Tickets & Category Breakdown */}
        {(canManageTickets || canViewTickets || showCategoryChart) && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Recent Tickets */}
            {(canManageTickets || canViewTickets) && (
              <Card className={cn("shadow-xs border-gray-300 dark:border-gray-600 flex flex-col", showCategoryChart ? "xl:col-span-8" : "xl:col-span-12")}>
            <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                  <TicketIcon className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold">{t('Recent Tickets')}</CardTitle>
                  <CardDescription className="text-xs mt-0.5">{t('Latest support queries and customer updates')}</CardDescription>
                </div>
              </div>
              {canViewTickets && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                  onClick={() => router.visit(route('support-tickets.index'))}
                >
                  {t('View All')}
                  <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Button>
              )}
            </CardHeader>
            <CardContent className="pt-4 flex-1 flex flex-col min-h-0">
              {recentTickets && recentTickets.length > 0 ? (
                <div className="flex-1 overflow-y-auto space-y-2.5 pr-0.5 max-h-[460px]">
                  {recentTickets.slice(0, 5).map((ticket) => (
                    <div
                      key={ticket.id}
                      onClick={canEditTickets ? () => router.visit(route('support-tickets.edit', ticket.id)) : undefined}
                      className={cn(
                        "flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors",
                        canEditTickets && "cursor-pointer hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                          <TicketIcon className="h-4 w-4" />
                        </div>
                        <div className="truncate">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-sm text-foreground truncate">
                              #{ticket.ticket_id}
                            </p>
                            <BadgeUI className={
                              ticket.status === 'In Progress' ? 'bg-amber-50 text-amber-700 ring-amber-600/10 dark:bg-amber-950/30 dark:text-amber-400 dark:ring-amber-800/20' :
                                ticket.status === 'closed' || ticket.status === 'Closed' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/10 dark:bg-emerald-950/30 dark:text-emerald-400 dark:ring-emerald-800/20' :
                                  ticket.status === 'On Hold' ? 'bg-rose-50 text-rose-700 ring-rose-600/10 dark:bg-rose-950/30 dark:text-rose-400 dark:ring-rose-800/20' :
                                    'bg-blue-50 text-blue-700 ring-blue-600/10 dark:bg-blue-950/30 dark:text-blue-400 dark:ring-blue-800/20'
                            }>
                              {ticket.status}
                            </BadgeUI>
                            {ticket.category && <RandomBadgeUI name={ticket.category} />}
                          </div>
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {ticket.subject}
                          </p>
                          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80 mt-1">
                            <Calendar className="h-3 w-3 opacity-60" />
                            <span>{formatDateTime(ticket.created_at)}</span>
                            {ticket.name && <span>• {ticket.name}</span>}
                            {ticket.email && <span className="hidden sm:inline">({ticket.email})</span>}
                          </div>
                        </div>
                      </div>
                      {canEditTickets && (
                        <div className="shrink-0 ltr:pl-3 rtl:pr-3 text-right flex items-center">
                          <ChevronRight className="h-4 w-4 text-muted-foreground rtl:rotate-180" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-1 min-h-[200px] flex-col items-center justify-center text-center p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                    <TicketIcon className="h-6 w-6 opacity-60" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">{t('No recent tickets found')}</p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                    {t('Recent ticket entries will appear here')}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Category Breakdown Card */}
        {showCategoryChart && (
          <Card className={cn("shadow-xs border-gray-300 dark:border-gray-600 flex flex-col", (canManageTickets || canViewTickets) ? "xl:col-span-4" : "xl:col-span-12")}>
              <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                    <FolderKanban className="h-4 w-4" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">{t('Ticket Categories')}</CardTitle>
                    <CardDescription className="text-xs mt-0.5">{t('Volume by inquiry department')}</CardDescription>
                  </div>
                </div>
                {canManageCategories && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                    onClick={() => router.visit(route('ticket-category.index'))}
                  >
                    {t('View All')}
                    <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Button>
                )}
              </CardHeader>
              <CardContent className="pt-4 flex-1 flex flex-col min-h-0 space-y-3">
                <div className="relative h-44 w-full shrink-0">
                  <ResponsiveContainer width="100%" height="100%" dir="ltr">
                    <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={48}
                        outerRadius={72}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cat-cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          borderColor: 'hsl(var(--border))',
                          borderRadius: '8px',
                          color: 'hsl(var(--foreground))',
                          fontSize: '12px'
                        }}
                        formatter={(val: any) => [`${val} ${t('tickets')}`, t('Count')]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-bold text-foreground">{totalCategoryTickets}</span>
                    <span className="text-[10px] text-muted-foreground font-medium">{t('Tickets')}</span>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto space-y-1.5 pr-0.5 max-h-60">
                  {chartData.map((item, index) => {
                    const percent = totalCategoryTickets > 0 ? Math.round(((Number(item.value) || 0) / totalCategoryTickets) * 100) : 0;
                    return (
                      <div
                        key={`cat-legend-${index}`}
                        className="flex items-center justify-between p-2 rounded-lg border border-gray-200/80 dark:border-gray-700/60 bg-card/60 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="font-medium text-foreground truncate">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ltr:ml-2 rtl:mr-2">
                          <span className="text-muted-foreground text-[11px] font-medium">{percent}%</span>
                          <span className="font-semibold text-foreground bg-muted/60 px-1.5 py-0.5 rounded text-[11px]">
                            {item.value}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
          </div>
        )}
      </div>
    </AuthenticatedLayout>
  );
}