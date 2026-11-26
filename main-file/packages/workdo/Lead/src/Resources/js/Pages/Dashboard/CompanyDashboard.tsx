import { useState, useMemo } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';
import StatCard, { StatCardColor } from '@/components/stat-card';
import {
    Users,
    TrendingUp,
    BarChart3,
    Rocket,
    Calendar,
    Clock,
    Phone,
    Target,
    Plus,
    ChevronRight,
    type LucideIcon,
    Store,
    Contact
} from 'lucide-react';
import CalendarView from '@/components/calendar-view';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatDate, formatCurrency } from '@/utils/helpers';
import { useMobileChartTicks } from '@/hooks/use-mobile-chart-ticks';

interface LeadProps {
    message?: string;
    stats?: {
        total_leads: number;
        total_deals: number;
        total_users: number;
        total_clients: number;
        converted_leads?: number;
        won_deals?: number;
    };
    recentDeals?: any[];
    recentLeads?: any[];
    calendarEvents?: any[];
    dealCallsChart?: any[];
    dealStageChart?: any[];
    pipelines?: any[];
}

export default function CompanyDashboard({
    message,
    stats,
    recentDeals = [],
    recentLeads = [],
    calendarEvents = [],
    dealCallsChart = [],
    dealStageChart = [],
    pipelines = []
}: LeadProps) {
    const { t } = useTranslation();
    const { adminAllSetting, companyAllSetting, auth } = usePage().props as any;
    const isRtl = typeof document !== 'undefined' && (document.documentElement.dir === 'rtl' || document.documentElement.classList.contains('rtl'));
    const [selectedPipeline, setSelectedPipeline] = useState(pipelines?.[0]?.id?.toString() || '');
    const dealStageChartTicks = useMobileChartTicks(dealStageChart, 'name');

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

    const canManageLeads = hasPermission('manage-leads') || hasPermission('view-leads') || hasPermission('manage-own-leads') || hasPermission('manage-any-leads');
    const canCreateLeads = hasPermission('create-leads') || canManageLeads;
    const canManageDeals = hasPermission('manage-deals') || hasPermission('view-deals') || hasPermission('manage-own-deals') || hasPermission('manage-any-deals');
    const canCreateDeals = hasPermission('create-deals') || canManageDeals;
    const canManagePipelines = hasPermission('manage-pipelines') || hasPermission('manage-own-pipelines') || hasPermission('manage-any-pipelines');
    const canManageUsers = hasPermission('manage-users');
    const canManageClients = hasPermission('manage-deal-clients');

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
            id: 'total_deals',
            title: t('Total Deals'),
            value: stats?.total_deals || 0,
            subtitle: t('Active pipeline deals'),
            icon: Rocket,
            color: 'blue',
            url: canManageDeals ? route('lead.deals.index') : undefined,
            visible: canManageDeals
        },
        {
            id: 'total_leads',
            title: t('Total Leads'),
            value: stats?.total_leads || 0,
            subtitle: t('Captured prospects'),
            icon: TrendingUp,
            color: 'emerald',
            url: canManageLeads ? route('lead.leads.index') : undefined,
            visible: canManageLeads
        },
        {
            id: 'total_users',
            title: t('Total Users'),
            value: stats?.total_users || 0,
            subtitle: t('Sales team members'),
            icon: Users,
            color: 'purple',
            url: canManageUsers ? route('users.index') : undefined,
            visible: canManageUsers
        },
        {
            id: 'total_clients',
            title: t('Total Clients'),
            value: stats?.total_clients || 0,
            subtitle: t('Connected client accounts'),
            icon: Target,
            color: 'amber',
            url: canManageClients ? `${route('users.index')}?type=client` : undefined,
            visible: canManageClients
        }
    ];

    const canManageCalls = hasPermission('manage-deal-calls') || hasPermission('manage-lead-calls') || canManageDeals || canManageLeads;
    const canManageDealStages = hasPermission('manage-deal-stages') || hasPermission('manage-own-deal-stages') || hasPermission('manage-any-deal-stages') || canManageDeals || canManagePipelines;

    const visibleStats = statsList.filter(stat => stat.visible);

    const getStatsGridClass = (count: number) => {
        switch (count) {
            case 1:
                return 'grid-cols-1';
            case 2:
                return 'grid-cols-1 sm:grid-cols-2';
            case 3:
                return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
            case 4:
            default:
                return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
        }
    };

    const showCalendar = hasPermission('manage-lead-tasks') || hasPermission('manage-deal-tasks') || hasPermission('manage-own-lead-tasks') || hasPermission('manage-own-deal-tasks') || hasPermission('manage-any-lead-tasks') || hasPermission('manage-any-deal-tasks');
    const showRightCharts = canManageCalls || canManageDealStages;
    const showMiddleSection = showCalendar || showRightCharts;
    const showRecentSection = canManageDeals || canManageLeads;

    const callChartColors = ['#10b77f', '#8b5cf6', '#f59e0b', '#ec4899'];

    return (
        <AuthenticatedLayout
            breadcrumbs={[{label: t('CRM Dashboard')}]}
            pageTitle={t('CRM Dashboard')}
            pageDescription={t('Track CRM metrics, lead conversions, deal stages, and sales pipeline performance.')}
        >
            <Head title={t('CRM Dashboard')} />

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
                    {/* Left: CRM Info & Quick Actions */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Contact}>
                            {t('Sales & Revenue')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('CRM')}</span> {t('Dashboard')}
                        </h1>
                        {(canCreateLeads || canCreateDeals || canManagePipelines) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {canCreateLeads && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('lead.leads.index'))}
                                    >
                                        <Plus className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Manage Leads')}</span>
                                    </Button>
                                )}
                                {canCreateDeals && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('lead.deals.index'))}
                                    >
                                        <Rocket className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Manage Deals')}</span>
                                    </Button>
                                )}
                                {canManagePipelines && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('lead.pipelines.index'))}
                                    >
                                        <BarChart3 className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Pipelines')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: CRM KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {(canManageDeals || canManageLeads) && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">
                                        {canManageDeals ? t('Total Deals') : t('Total Leads')}
                                    </span>
                                    <BadgeUI
                                        className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                        icon={TrendingUp}
                                    >
                                        {t('Live')}
                                    </BadgeUI>
                                </div>
                                <div className="text-xl font-bold text-primary">
                                    {canManageDeals ? (stats?.total_deals || 0) : (stats?.total_leads || 0)}
                                </div>
                                {canManageDeals && canManageLeads && (
                                    <div className="text-[11px] text-muted-foreground">
                                        {stats?.total_leads || 0} {t('leads tracked')}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* CRM Theme Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 260 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="crm-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="crm-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                </defs>

                                <circle cx="130" cy="70" r="65" fill="url(#crm-ambient-glow)" />

                                <path d="M45 40 Q 90 20, 140 35 T 215 45" stroke={primaryColor} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
                                <path d="M55 95 Q 110 115, 170 95 T 225 80" stroke={primaryColor} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />

                                <g transform="translate(30, 25)">
                                    <rect width="44" height="44" rx="10" fill="currentColor" className="text-card fill-current shadow-lg" stroke="currentColor" strokeOpacity="0.1" />
                                    <circle cx="22" cy="22" r="14" stroke={primaryColor} strokeWidth="2" fill="none" opacity="0.3" />
                                    <circle cx="22" cy="22" r="9" stroke={primaryColor} strokeWidth="2" fill="none" opacity="0.7" />
                                    <circle cx="22" cy="22" r="4" fill={primaryColor} />
                                </g>

                                <g transform="translate(92, 18)">
                                    <rect x="0" y="0" width="86" height="100" rx="12" fill="currentColor" className="text-card fill-current" stroke="currentColor" strokeOpacity="0.12" />
                                    <rect x="6" y="6" width="74" height="18" rx="5" fill={primaryColor} fillOpacity="0.12" />
                                    <circle cx="16" cy="15" r="3.5" fill={primaryColor} />
                                    <rect x="24" y="12" width="46" height="6" rx="3" fill={primaryColor} fillOpacity="0.6" />

                                    <path d="M12 32 L74 32 L66 48 L20 48 Z" fill="url(#crm-primary-grad)" opacity="0.9" />
                                    <path d="M22 52 L64 52 L57 66 L29 66 Z" fill="url(#crm-primary-grad)" opacity="0.75" />
                                    <path d="M31 70 L55 70 L50 82 L36 82 Z" fill="#10b77f" opacity="0.9" />
                                    <circle cx="43" cy="91" r="4" fill="#10b77f" />
                                </g>

                                <g transform="translate(188, 30)">
                                    <rect width="48" height="48" rx="12" fill="currentColor" className="text-card fill-current" stroke="currentColor" strokeOpacity="0.1" />
                                    <circle cx="24" cy="24" r="16" fill="#10b77f" fillOpacity="0.15" />
                                    <path d="M24 14 L26.8 20.2 L33.5 20.8 L28.4 25.3 L29.9 31.9 L24 28.4 L18.1 31.9 L19.6 25.3 L14.5 20.8 L21.2 20.2 Z" fill="#10b77f" />
                                </g>

                                <g transform="translate(65, 82)">
                                    <rect width="36" height="20" rx="6" fill={primaryColor} fillOpacity="0.15" stroke={primaryColor} strokeWidth="1" strokeOpacity="0.4" />
                                    <text x="18" y="14" textAnchor="middle" fontSize="9" fontWeight="bold" fill={primaryColor}>CRM</text>
                                </g>
                                <g transform="translate(175, 86)">
                                    <rect width="42" height="20" rx="6" fill="#10b77f" fillOpacity="0.15" stroke="#10b77f" strokeWidth="1" strokeOpacity="0.4" />
                                    <text x="21" y="14" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#10b77f">WON</text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="space-y-6">
                {/* Stats Cards */}
                {visibleStats.length > 0 && (
                    <div className={`grid ${getStatsGridClass(visibleStats.length)} gap-4`}>
                        {visibleStats.map((stat) => (
                            <StatCard
                                key={stat.id}
                                title={stat.title}
                                value={stat.value}
                                subtitle={stat.subtitle}
                                color={stat.color}
                                icon={stat.icon}
                                onClick={stat.url ? () => router.visit(stat.url!) : undefined}
                            />
                        ))}
                    </div>
                )}

                {/* Main Content Grid: Calendar + Charts */}
                {showMiddleSection && (
                    <div className={`grid grid-cols-1 ${showCalendar && showRightCharts ? 'lg:grid-cols-3' : 'grid-cols-1'} gap-6 items-stretch`}>
                        {/* Lead Tasks Calendar */}
                        {showCalendar && (
                            <Card className={`${showRightCharts ? 'lg:col-span-2' : 'col-span-1'} shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between`}>
                                <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-gray-300 dark:border-gray-600">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                            <Calendar className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Lead Tasks Calendar')}
                                            </CardTitle>
                                            <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                {t('Scheduled deal meetings, calls, and lead follow-up events')}
                                            </CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4 flex-1">
                                    <CalendarView
                                        events={calendarEvents.map((event: any) => {
                                            let color = '#10b77f';
                                            if (event.type === 'Lead Task') {
                                                color = event.status === 'completed' ? '#10b77f' : '#3b82f6';
                                            } else {
                                                color = event.status === 'completed' ? '#10b77f' : '#f59e0b';
                                            }

                                            return {
                                                id: event.id,
                                                title: event.title,
                                                startDate: event.startDate,
                                                endDate: event.endDate,
                                                time: event.time || '00:00',
                                                color,
                                                description: `${t('Task')}: ${event.title} - ${event.type === 'Lead Task' ? t('Lead') : t('Deal')}: ${event.name || ''} - ${t('Status')}: ${t(event.status?.charAt(0).toUpperCase() + event.status?.slice(1) || 'Unknown')}`,
                                                type: event.type || 'Deal Task',
                                            };
                                        })}
                                        onEventClick={() => { }}
                                        onDateClick={() => { }}
                                    />
                                </CardContent>
                            </Card>
                        )}

                        {/* Right Side: Charts */}
                        {showRightCharts && (
                            <div className={`flex flex-col justify-between gap-4 ${!showCalendar ? (canManageCalls && canManageDealStages ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'col-span-1') : ''}`}>
                                {/* Deal & Lead Calls by Day Chart */}
                                {canManageCalls && (
                                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex-1 flex flex-col justify-between">
                                        <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-gray-300 dark:border-gray-600">
                                            <div className="flex items-center gap-2.5">
                                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                    <Phone className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-base font-semibold text-foreground">
                                                        {t('Deal & Lead Calls')}
                                                    </CardTitle>
                                                    <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                        {t('Call interaction distribution across leads and deals')}
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-3 pb-3 flex-1 flex flex-col justify-center">
                                            {dealCallsChart && dealCallsChart.length > 0 ? (
                                                <div>
                                                    <div className="h-[145px] w-full">
                                                        <ResponsiveContainer width="100%" height="100%" dir="ltr">
                                                            <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                                                                <Pie
                                                                    data={dealCallsChart}
                                                                    cx="50%"
                                                                    cy="50%"
                                                                    innerRadius={42}
                                                                    outerRadius={66}
                                                                    paddingAngle={3}
                                                                    dataKey="value"
                                                                    nameKey="name"
                                                                >
                                                                    {dealCallsChart.map((entry, index) => (
                                                                        <Cell key={`call-cell-${index}`} fill={callChartColors[index % callChartColors.length]} />
                                                                    ))}
                                                                </Pie>
                                                                <Tooltip
                                                                    contentStyle={{
                                                                        backgroundColor: 'hsl(var(--card))',
                                                                        borderColor: 'hsl(var(--border))',
                                                                        borderRadius: '0.5rem',
                                                                        fontSize: '0.75rem',
                                                                        color: 'hsl(var(--foreground))'
                                                                    }}
                                                                />
                                                            </PieChart>
                                                        </ResponsiveContainer>
                                                    </div>
                                                    <div className="flex flex-wrap items-center justify-center gap-4 mt-1.5">
                                                        {dealCallsChart.map((item, index) => (
                                                            <div key={item.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                                <span
                                                                    className="h-2.5 w-2.5 rounded-full"
                                                                    style={{ backgroundColor: callChartColors[index % callChartColors.length] }}
                                                                />
                                                                <span className="font-medium text-foreground">{item.name}:</span>
                                                                <span>{item.value}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="h-[145px] flex items-center justify-center text-muted-foreground">
                                                    <p className="text-sm">{t('No call data available')}</p>
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Deals by Stage Chart */}
                                {canManageDealStages && (
                                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex-1 flex flex-col justify-between">
                                        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-gray-300 dark:border-gray-600">
                                            <div className="flex items-center gap-2.5">
                                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                    <BarChart3 className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-base font-semibold text-foreground">
                                                        {t('Deals by Stage')}
                                                    </CardTitle>
                                                    <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                        {t('Deal count across current pipeline stages')}
                                                    </CardDescription>
                                                </div>
                                            </div>
                                            {canManagePipelines && pipelines && pipelines.length > 0 && (
                                                <Select
                                                    value={selectedPipeline || pipelines?.[0]?.id?.toString() || ''}
                                                    onValueChange={(value) => {
                                                        setSelectedPipeline(value);
                                                        router.get(route('lead.index'), {
                                                            pipeline_id: value
                                                        }, {
                                                            preserveState: true,
                                                            preserveScroll: true,
                                                            only: ['dealStageChart']
                                                        });
                                                    }}
                                                >
                                                    <SelectTrigger className="w-full sm:w-36 h-8 text-xs border-gray-300 dark:border-gray-600 bg-card">
                                                        <SelectValue placeholder={t('Select Pipeline')} />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {pipelines.map((pipeline: any) => (
                                                            <SelectItem key={pipeline.id} value={pipeline.id.toString()} className="text-xs">
                                                                {pipeline.name}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        </CardHeader>
                                        <CardContent className="pt-3 pb-3 flex-1 flex flex-col justify-center">
                                            {dealStageChart && dealStageChart.length > 0 ? (
                                                <div className="h-[145px] w-full">
                                                    <ResponsiveContainer width="100%" height="100%" dir="ltr">
                                                        <BarChart data={dealStageChart} margin={{ top: 8, right: 10, left: -22, bottom: 0 }}>
                                                            <CartesianGrid strokeDasharray="3 3" className="opacity-30 stroke-border" />
                                                            <XAxis
                                                                dataKey="name"
                                                                className="text-[10px] fill-muted-foreground"
                                                                type="category"
                                                                {...(dealStageChartTicks ? { ticks: dealStageChartTicks, interval: 0 } : {})}
                                                                reversed={isRtl}
                                                                tickLine={false}
                                                            />
                                                            <YAxis
                                                                className="text-[10px] fill-muted-foreground"
                                                                allowDecimals={false}
                                                                orientation={isRtl ? 'right' : 'left'}
                                                                tickLine={false}
                                                                axisLine={false}
                                                            />
                                                            <Tooltip
                                                                contentStyle={{
                                                                    backgroundColor: 'hsl(var(--card))',
                                                                    borderColor: 'hsl(var(--border))',
                                                                    borderRadius: '0.5rem',
                                                                    fontSize: '0.75rem',
                                                                    color: 'hsl(var(--foreground))'
                                                                }}
                                                            />
                                                            <Bar
                                                                dataKey="deals"
                                                                fill={primaryColor}
                                                                radius={[4, 4, 0, 0]}
                                                                name={t('Deals')}
                                                            />
                                                        </BarChart>
                                                    </ResponsiveContainer>
                                                </div>
                                            ) : (
                                                <div className="h-[145px] flex items-center justify-center text-muted-foreground">
                                                    <p className="text-sm">{t('No stage data available')}</p>
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Recent Activity Section */}
                {showRecentSection && (
                    <div className={`grid grid-cols-1 ${canManageDeals && canManageLeads ? 'lg:grid-cols-2' : ''} gap-6`}>
                        {/* Recent Deals */}
                        {canManageDeals && (
                            <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                                <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-gray-300 dark:border-gray-600">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                            <Rocket className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Recently Created Deals')}
                                            </CardTitle>
                                            <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                {t('Latest opportunities added to pipeline')}
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {canManageDeals && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('lead.deals.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {recentDeals && recentDeals.length > 0 ? (
                                        <div className="space-y-3 max-h-80 overflow-y-auto">
                                            {recentDeals.map((deal: any) => (
                                                <div
                                                    key={deal.id}
                                                    className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors"
                                                >
                                                    <div className="flex-1 min-w-0 pr-3 rtl:pr-0 rtl:pl-3">
                                                        <h4 className="font-medium text-sm text-foreground truncate">{deal.name}</h4>
                                                        <div className="flex flex-wrap items-center gap-2 mt-1">
                                                            {deal.stage?.name && <RandomBadgeUI name={deal.stage.name} />}
                                                            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80">
                                                                <Calendar className="h-3 w-3 opacity-60" />
                                                                <span>{formatDate(deal.created_at)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {deal.price ? (
                                                        <div className="text-right rtl:text-left shrink-0">
                                                            <span className="text-xs font-semibold text-foreground">{formatCurrency(deal.price)}</span>
                                                        </div>
                                                    ) : null}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12 text-muted-foreground">
                                            <Clock className="h-12 w-12 mx-auto mb-3 opacity-30 text-primary" />
                                            <p className="text-sm font-medium">{t('No recent deals')}</p>
                                            <p className="text-xs">{t('New deals will appear here')}</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {/* Recent Leads */}
                        {canManageLeads && (
                            <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                                <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-gray-300 dark:border-gray-600">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                            <TrendingUp className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Recently Created Leads')}
                                            </CardTitle>
                                            <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                {t('New prospective contacts and inquiries')}
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {canManageLeads && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('lead.leads.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {recentLeads && recentLeads.length > 0 ? (
                                        <div className="space-y-3 max-h-80 overflow-y-auto">
                                            {recentLeads.map((lead: any) => (
                                                <div
                                                    key={lead.id}
                                                    className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors"
                                                >
                                                    <div className="flex-1 min-w-0 pr-3 rtl:pr-0 rtl:pl-3">
                                                        <h4 className="font-medium text-sm text-foreground truncate">{lead.name}</h4>
                                                        <div className="flex flex-wrap items-center gap-2 mt-1">
                                                            {lead.subject && <RandomBadgeUI name={lead.subject} />}
                                                            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80">
                                                                <Calendar className="h-3 w-3 opacity-60" />
                                                                <span>{formatDate(lead.created_at)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12 text-muted-foreground">
                                            <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-30 text-primary" />
                                            <p className="text-sm font-medium">{t('No recent leads')}</p>
                                            <p className="text-xs">{t('New leads will appear here')}</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}