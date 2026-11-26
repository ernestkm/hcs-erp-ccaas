import React, { useMemo } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';
import StatCard, { StatCardColor } from '@/components/stat-card';
import {
    TrendingUp,
    Rocket,
    Calendar,
    Clock,
    Target,
    CheckCircle2,
    DollarSign,
    ChevronRight,
    Plus,
    type LucideIcon,
    Contact
} from 'lucide-react';
import CalendarView from '@/components/calendar-view';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatDate, formatCurrency } from '@/utils/helpers';

interface UserDashboardProps {
    message?: string;
    stats?: {
        assigned_leads: number;
        assigned_deals: number;
        completed_tasks: number;
        pending_tasks: number;
        total_amount?: number;
    };
    recentDeals?: any[];
    recentLeads?: any[];
    calendarEvents?: any[];
    taskStatusChart?: any[];
}

export default function UserDashboard({
    message,
    stats,
    recentDeals = [],
    recentLeads = [],
    calendarEvents = [],
    taskStatusChart = []
}: UserDashboardProps) {
    const { t } = useTranslation();
    const { adminAllSetting, companyAllSetting, auth } = usePage().props as any;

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
    const canManageTasks = hasPermission('manage-lead-tasks') || hasPermission('manage-deal-tasks') || hasPermission('manage-own-lead-tasks') || hasPermission('manage-own-deal-tasks') || hasPermission('manage-any-lead-tasks') || hasPermission('manage-any-deal-tasks');

    const totalTasks = (stats?.completed_tasks || 0) + (stats?.pending_tasks || 0);
    const completionRate = totalTasks > 0 ? Math.round(((stats?.completed_tasks || 0) / totalTasks) * 100) : 0;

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
            id: 'assigned_deals',
            title: t('Assigned Deals'),
            value: stats?.assigned_deals || 0,
            subtitle: t('Active opportunities'),
            icon: Rocket,
            color: 'blue',
            url: canManageDeals ? route('lead.deals.index') : undefined,
            visible: canManageDeals
        },
        {
            id: 'assigned_leads',
            title: t('Assigned Leads'),
            value: stats?.assigned_leads || 0,
            subtitle: t('Assigned prospects'),
            icon: TrendingUp,
            color: 'emerald',
            url: canManageLeads ? route('lead.leads.index') : undefined,
            visible: canManageLeads
        },
        {
            id: 'completed_tasks',
            title: t('Completed Tasks'),
            value: stats?.completed_tasks || 0,
            subtitle: t('Tasks resolved'),
            icon: CheckCircle2,
            color: 'purple',
            url: canManageTasks ? route('lead.tasks.index') : undefined,
            visible: canManageTasks
        },
        {
            id: 'pending_tasks',
            title: t('Pending Tasks'),
            value: stats?.pending_tasks || 0,
            subtitle: t('Action needed'),
            icon: Clock,
            color: 'amber',
            url: canManageTasks ? route('lead.tasks.index') : undefined,
            visible: canManageTasks
        }
    ];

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

    const showCalendar = canManageTasks;
    const canViewOverview = canManageTasks || canManageDeals || canManageLeads;
    const showRightSection = canManageTasks || canViewOverview;
    const showMiddleSection = showCalendar || showRightSection;
    const showRecentSection = canManageDeals || canManageLeads;

    const taskColors: Record<string, string> = {
        Completed: '#10b77f',
        Pending: '#f59e0b'
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[{label: t('CRM Dashboard')}]}
            pageTitle={t('User Dashboard')}
            pageDescription={t('Manage your assigned leads, active deals, schedule, and task status.')}
        >
            <Head title={t('User Dashboard')} />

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
                    {/* Left: User Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Contact}>
                            {t('Sales & Revenue')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('CRM')}</span> {t('Dashboard')}
                        </h1>
                        {(canCreateLeads || canCreateDeals || canManageTasks) && (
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
                                {canManageTasks && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('lead.tasks.index'))}
                                    >
                                        <Calendar className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Tasks')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Performance KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {(canManageTasks || canManageDeals || canManageLeads) && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                {canManageTasks ? (
                                    <>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-[11px] font-medium text-muted-foreground">{t('Completion Rate')}</span>
                                            <BadgeUI
                                                className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                                icon={TrendingUp}
                                            >
                                                {completionRate}%
                                            </BadgeUI>
                                        </div>
                                        <div className="text-xl font-bold text-primary">
                                            {canManageDeals ? `${stats?.assigned_deals || 0} ${t('Deals')}` : `${stats?.assigned_leads || 0} ${t('Leads')}`}
                                        </div>
                                        {canManageDeals && canManageLeads && (
                                            <div className="text-[11px] text-muted-foreground">
                                                {stats?.assigned_leads || 0} {t('leads assigned')}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-[11px] font-medium text-muted-foreground">
                                                {canManageDeals ? t('Assigned Deals') : t('Assigned Leads')}
                                            </span>
                                            <BadgeUI
                                                className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                                icon={TrendingUp}
                                            >
                                                {t('Live')}
                                            </BadgeUI>
                                        </div>
                                        <div className="text-xl font-bold text-primary">
                                            {canManageDeals ? (stats?.assigned_deals || 0) : (stats?.assigned_leads || 0)}
                                        </div>
                                        {canManageDeals && canManageLeads && (
                                            <div className="text-[11px] text-muted-foreground">
                                                {stats?.assigned_leads || 0} {t('leads assigned')}
                                            </div>
                                        )}
                                    </>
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
                    <div className={`grid grid-cols-1 ${showCalendar && showRightSection ? 'lg:grid-cols-3' : 'grid-cols-1'} gap-6 items-stretch`}>
                        {/* Calendar */}
                        {showCalendar && (
                            <Card className={`${showRightSection ? 'lg:col-span-2' : 'col-span-1'} shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between`}>
                                <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-gray-300 dark:border-gray-600">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                            <Calendar className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Tasks Calendar')}
                                            </CardTitle>
                                            <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                {t('Your daily schedule of calls, meetings, and follow-ups')}
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {canManageTasks && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('lead.tasks.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4 flex-1">
                                    <CalendarView
                                        events={calendarEvents?.map((event: any) => ({
                                            id: event.id,
                                            title: event.title,
                                            startDate: event.startDate,
                                            endDate: event.endDate,
                                            time: event.time || '00:00',
                                            color: event.color || primaryColor,
                                            description: `${t('Task')}: ${event.title} - ${t('Deal')}: ${event.name || ''} - ${t('Status')}: ${t(event.status?.charAt(0).toUpperCase() + event.status?.slice(1) || 'Unknown')}`,
                                            type: event.type || 'Deal Task',
                                        })) || []}
                                        onEventClick={() => { }}
                                        onDateClick={() => { }}
                                    />
                                </CardContent>
                            </Card>
                        )}

                        {/* Charts & Assignment Overview */}
                        {showRightSection && (
                            <div className={`flex flex-col justify-between gap-4 ${!showCalendar ? (canManageTasks && canViewOverview ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'col-span-1') : ''}`}>
                                {/* Task Status Chart */}
                                {canManageTasks && (
                                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex-1 flex flex-col justify-between">
                                        <CardHeader className="pb-3 border-b border-gray-300 dark:border-gray-600">
                                            <div className="flex items-center gap-2.5">
                                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                    <Target className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-base font-semibold text-foreground">
                                                        {t('Task Status')}
                                                    </CardTitle>
                                                    <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                        {t('Completed vs pending task completion')}
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-3 pb-3 flex-1 flex flex-col justify-center">
                                            {taskStatusChart && taskStatusChart.length > 0 ? (
                                                <div>
                                                    <div className="h-[145px] w-full">
                                                        <ResponsiveContainer width="100%" height="100%" dir="ltr">
                                                            <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                                                                <Pie
                                                                    data={taskStatusChart}
                                                                    cx="50%"
                                                                    cy="50%"
                                                                    innerRadius={42}
                                                                    outerRadius={66}
                                                                    paddingAngle={3}
                                                                    dataKey="value"
                                                                    nameKey="name"
                                                                >
                                                                    {taskStatusChart.map((entry, index) => (
                                                                        <Cell
                                                                            key={`task-status-cell-${index}`}
                                                                            fill={taskColors[entry.name] || primaryColor}
                                                                        />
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
                                                        {taskStatusChart.map((item) => (
                                                            <div key={item.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                                <span
                                                                    className="h-2.5 w-2.5 rounded-full"
                                                                    style={{ backgroundColor: taskColors[item.name] || primaryColor }}
                                                                />
                                                                <span className="font-medium text-foreground">{item.name}:</span>
                                                                <span>{item.value}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="h-[145px] flex items-center justify-center text-muted-foreground">
                                                    <p className="text-sm">{t('No task data available')}</p>
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Assignment Overview */}
                                {canViewOverview && (
                                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex-1 flex flex-col justify-between">
                                        <CardHeader className="pb-3 border-b border-gray-300 dark:border-gray-600">
                                            <div className="flex items-center gap-2.5">
                                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                    <Rocket className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-base font-semibold text-foreground">
                                                        {t('Assignment Overview')}
                                                    </CardTitle>
                                                    <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                        {t('Summary of all responsibilities and portfolio')}
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-3 pb-3 flex-1 flex flex-col justify-center">
                                            <div className="space-y-2">
                                                {canManageDeals && (
                                                    <div className="flex items-center justify-between p-2 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                                        <span className="text-xs font-medium text-muted-foreground">{t('Assigned Deals')}</span>
                                                        <span className="text-xs font-bold text-foreground">{stats?.assigned_deals || 0}</span>
                                                    </div>
                                                )}
                                                {canManageLeads && (
                                                    <div className="flex items-center justify-between p-2 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                                        <span className="text-xs font-medium text-muted-foreground">{t('Assigned Leads')}</span>
                                                        <span className="text-xs font-bold text-foreground">{stats?.assigned_leads || 0}</span>
                                                    </div>
                                                )}
                                                {canManageTasks && (
                                                    <>
                                                        <div className="flex items-center justify-between p-2 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                                            <span className="text-xs font-medium text-muted-foreground">{t('Total Tasks')}</span>
                                                            <span className="text-xs font-bold text-foreground">{totalTasks}</span>
                                                        </div>
                                                        <div className="flex items-center justify-between p-2 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                                            <span className="text-xs font-medium text-muted-foreground">{t('Completion Rate')}</span>
                                                            <span className="text-xs font-bold text-primary">{completionRate}%</span>
                                                        </div>
                                                    </>
                                                )}
                                                {canManageDeals && (
                                                    <div className="flex items-center justify-between p-2 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                                        <span className="text-xs font-medium text-muted-foreground">{t('Total Amount')}</span>
                                                        <span className="text-xs font-bold text-foreground">{formatCurrency(stats?.total_amount || 0)}</span>
                                                    </div>
                                                )}
                                            </div>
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
                        {/* Recent Assigned Deals */}
                        {canManageDeals && (
                            <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                                <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-gray-300 dark:border-gray-600">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                            <Clock className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Recent Assigned Deals')}
                                            </CardTitle>
                                            <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                {t('Latest deals assigned to your portfolio')}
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
                                            <p className="text-sm font-medium">{t('No assigned deals')}</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {/* Recent Assigned Leads */}
                        {canManageLeads && (
                            <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                                <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-gray-300 dark:border-gray-600">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                            <TrendingUp className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Recent Assigned Leads')}
                                            </CardTitle>
                                            <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                {t('New prospects currently assigned to you')}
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
                                            <p className="text-sm font-medium">{t('No assigned leads')}</p>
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