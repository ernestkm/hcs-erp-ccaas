import React, { useMemo } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PieChart } from '@/components/charts';
import StatCard, { StatCardColor } from '@/components/stat-card';
import BadgeUI from '@/components/badge-ui';
import {
    ListTodo,
    CheckSquare,
    Clock,
    AlertTriangle,
    Calendar,
    CalendarDays,
    FolderKanban,
    ChevronRight,
    Target,
    CheckCircle2,
    User,
    Users,
    type LucideIcon
} from 'lucide-react';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatDate, formatCurrency, getImagePath } from '@/utils/helpers';

interface Task {
    id: number;
    project_id?: number;
    title: string;
    priority: string;
    project: string;
    stage: string;
    stage_color?: string;
    milestone?: { id: number; title: string } | null;
    assigned_users?: Array<{ id: number; name: string; avatar?: string }>;
    assignee?: string;
    duration?: string;
    start_date?: string | null;
    end_date?: string | null;
    due_date?: string;
    created_at?: string;
    is_completed: boolean;
}

interface ChartData {
    name: string;
    value: number;
    color?: string;
}

interface StaffProject {
    id?: number;
    name: string;
    total_tasks: number;
    completed_tasks: number;
    progress: number;
    status: string;
    start_date?: string;
    end_date?: string;
    budget?: number | string;
    team_members?: Array<{
        id: number;
        name: string;
        avatar?: string;
    }>;
}

interface StaffDashboardProps {
    stats?: {
        total_tasks?: number;
        completed_tasks?: number;
        pending_tasks?: number;
        overdue_tasks?: number;
        completion_rate?: number;
    };
    todayTasks?: Task[];
    latestTasks?: Task[];
    taskPriority?: ChartData[];
    staffProjects?: StaffProject[];
}

export default function StaffDashboard() {
    const { t } = useTranslation();
    const {
        stats,
        todayTasks = [],
        latestTasks = [],
        taskPriority = [],
        staffProjects = []
    } = usePage<StaffDashboardProps>().props;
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

    const canViewTask = hasPermission('view-project-task') || hasPermission('manage-project-task') || hasPermission('manage-own-project-task');
    const canViewProject = hasPermission('view-project') || hasPermission('manage-project') || hasPermission('manage-own-project');

    const getPriorityBadgeClass = (priority: string) => {
        switch (priority?.toLowerCase()) {
            case 'high':
                return 'bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-300 dark:ring-red-800/50';
            case 'medium':
                return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-300 dark:ring-amber-800/50';
            case 'low':
                return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-300 dark:ring-emerald-800/50';
            default:
                return 'bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-950/40 dark:text-gray-400 dark:ring-gray-500/20';
        }
    };

    const getProjectStatusStyle = (status: string) => {
        const map: Record<string, string> = {
            'Ongoing': 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-900/30 dark:text-blue-300 dark:ring-blue-800/50',
            'Onhold': 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-300 dark:ring-amber-800/50',
            'Finished': 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-900/30 dark:text-emerald-300 dark:ring-emerald-800/50',
        };
        return map[status] || 'bg-gray-50 text-gray-600 ring-gray-500/20 dark:bg-zinc-800/40 dark:text-gray-400 dark:ring-zinc-700/30';
    };

    const getProjectProgressColor = (status: string) => {
        const map: Record<string, string> = {
            'Ongoing': 'bg-blue-500',
            'Onhold': 'bg-amber-500',
            'Finished': 'bg-emerald-500',
        };
        return map[status] || 'bg-gray-400';
    };

    const getStatusBadgeClass = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'finished':
            case 'completed':
                return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20';
            case 'ongoing':
                return 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-500/20';
            case 'onhold':
            case 'on hold':
                return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-500/20';
            default:
                return 'bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-950/40 dark:text-gray-400 dark:ring-gray-500/20';
        }
    };

    const statsList: Array<{
        id: string;
        permission: string;
        title: string;
        value: string | number;
        subtitle: string;
        icon: LucideIcon;
        url?: string;
        color: StatCardColor;
    }> = [
        {
            id: 'tasks',
            permission: 'manage-project-task',
            title: t('My Tasks'),
            value: stats?.total_tasks || 0,
            subtitle: t('Assigned to me'),
            icon: ListTodo,
            url: canViewTask ? route('project.tasks.index') : undefined,
            color: 'blue'
        },
        {
            id: 'completed',
            permission: 'manage-project-task',
            title: t('Completed'),
            value: stats?.completed_tasks || 0,
            subtitle: `${stats?.completion_rate || 0}% ${t('completion rate')}`,
            icon: CheckSquare,
            url: canViewTask ? route('project.tasks.index') : undefined,
            color: 'emerald'
        },
        {
            id: 'pending',
            permission: 'manage-project-task',
            title: t('Pending'),
            value: stats?.pending_tasks || 0,
            subtitle: t('Tasks remaining'),
            icon: Clock,
            url: canViewTask ? route('project.tasks.index') : undefined,
            color: 'amber'
        },
        {
            id: 'overdue',
            permission: 'manage-project-task',
            title: t('Overdue'),
            value: stats?.overdue_tasks || 0,
            subtitle: (stats?.overdue_tasks || 0) > 0 ? t('Need attention') : t('All up to date'),
            icon: AlertTriangle,
            url: canViewTask ? route('project.tasks.index') : undefined,
            color: (stats?.overdue_tasks || 0) > 0 ? 'rose' : 'teal'
        }
    ];

    const visibleStats = statsList.filter(item => hasPermission(item.permission) || canViewTask);
    const completionRateValue = stats?.completion_rate ?? 0;

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('Project Dashboard') }]}
            pageTitle={t('Project Dashboard')}
            pageDescription={t('Manage your assigned tasks, project workloads, and pending deliverables.')}
        >
            <Head title={t('Project Dashboard')} />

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
                    {/* Left: Project Dashboard Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={ListTodo}>
                            {t('Personal Workspace')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('Project')}</span> {t('Dashboard')}
                        </h1>
                        {(canViewTask || canViewProject) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {canViewTask && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('project.tasks.index'))}
                                    >
                                        <ListTodo className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('My Tasks')}</span>
                                    </Button>
                                )}
                                {canViewProject && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('project.index'))}
                                    >
                                        <FolderKanban className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Projects')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Personal Efficiency Summary & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {canViewTask && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">{t('Completion Rate')}</span>
                                    <BadgeUI
                                        className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                        icon={Target}
                                    >
                                        {t('Output')}
                                    </BadgeUI>
                                </div>
                                <div className="text-xl font-bold text-primary">
                                    {completionRateValue}%
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                    {stats?.completed_tasks || 0} / {stats?.total_tasks || 0} {t('tasks finished')}
                                </div>
                            </div>
                        )}

                        {/* Staff Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 240 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="stf-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="stf-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <filter id="stf-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                </defs>

                                <ellipse cx="120" cy="70" rx="90" ry="50" fill="url(#stf-ambient-glow)" />
                                <ellipse cx="120" cy="124" rx="90" ry="6" fill={primaryColor} fillOpacity="0.18" />

                                {/* Desk Clipboard */}
                                <g transform="translate(48, 20)" filter="url(#stf-shadow)">
                                    <rect x="0" y="6" width="78" height="94" rx="8" fill="#ffffff" />
                                    <rect x="0" y="6" width="78" height="94" rx="8" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />

                                    <rect x="25" y="2" width="28" height="8" rx="2.5" fill="#cbd5e1" />
                                    <rect x="31" y="0" width="16" height="4" rx="1.5" fill="#64748b" />

                                    <rect x="10" y="20" width="10" height="10" rx="2.5" fill="#d1fae5" stroke="#10b77f" strokeWidth="0.75" />
                                    <path d="M 12.5 25 L 14.5 27 L 17.5 22.5" fill="none" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="24" y="23" width="42" height="3.5" rx="1.75" fill="#334155" />

                                    <rect x="10" y="36" width="10" height="10" rx="2.5" fill="#d1fae5" stroke="#10b77f" strokeWidth="0.75" />
                                    <path d="M 12.5 41 L 14.5 43 L 17.5 38.5" fill="none" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="24" y="39" width="36" height="3.5" rx="1.75" fill="#334155" />

                                    <rect x="10" y="52" width="10" height="10" rx="2.5" fill="#eff6ff" stroke="#3b82f6" strokeWidth="0.75" />
                                    <path d="M 12.5 57 L 14.5 59 L 17.5 54.5" fill="none" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="24" y="55" width="40" height="3.5" rx="1.75" fill="#334155" />

                                    <rect x="10" y="68" width="10" height="10" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.75" />
                                    <rect x="24" y="71" width="28" height="3.5" rx="1.75" fill="#94a3b8" />

                                    <rect x="10" y="85" width="58" height="4.5" rx="2.25" fill="#e2e8f0" />
                                    <rect x="10" y="85" width="46" height="4.5" rx="2.25" fill="url(#stf-primary-grad)" />
                                </g>

                                {/* Side Floating Badge */}
                                <g transform="translate(144, 40)" filter="url(#stf-shadow)">
                                    <rect width="64" height="48" rx="8" fill="#1e293b" />
                                    <rect width="64" height="48" rx="8" stroke="#475569" strokeWidth="1" fill="none" />
                                    <circle cx="20" cy="24" r="10" fill={primaryColor} fillOpacity="0.2" />
                                    <path d="M 16 24 L 19 27 L 24 21" fill="none" stroke={primaryColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="34" y="18" width="22" height="3.5" rx="1.75" fill="#f8fafc" />
                                    <rect x="34" y="25" width="16" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="12" y="38" width="40" height="2.5" rx="1.25" fill="#334155" />
                                </g>

                                <circle cx="34" cy="40" r="2.5" fill={primaryColor} opacity="0.5" />
                                <circle cx="215" cy="80" r="2.5" fill="#fbbf24" opacity="0.8" />
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Stats Cards */}
            {visibleStats.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
                    {visibleStats.map((item) => (
                        <StatCard
                            key={item.id}
                            title={item.title}
                            value={item.value}
                            subtitle={item.subtitle}
                            icon={item.icon}
                            color={item.color}
                            onClick={item.url ? () => router.visit(item.url!) : undefined}
                        />
                    ))}
                </div>
            )}

            {/* Middle Section: Task Priority & Projects */}
            {(canViewTask || canViewProject) && (
                <div className={`grid grid-cols-1 ${canViewTask && canViewProject ? 'lg:grid-cols-3' : ''} gap-6 mb-6`}>
                    {/* Task Priority Distribution */}
                    {canViewTask && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50">
                                            <Target className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Task Priority')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Assigned workload urgency')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4 space-y-4">
                                    <PieChart
                                        data={taskPriority.filter(item => item.value > 0)}
                                        dataKey="value"
                                        nameKey="name"
                                        height={190}
                                        donut={true}
                                        showTooltip={true}
                                    />
                                    <div className="space-y-2">
                                        {taskPriority.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between p-2.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60"
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <span
                                                        className="w-3 h-3 rounded-full shrink-0"
                                                        style={{ backgroundColor: item.color }}
                                                    />
                                                    <span className="text-xs sm:text-sm font-medium text-foreground">{item.name}</span>
                                                </div>
                                                <BadgeUI className={getPriorityBadgeClass(item.name)}>
                                                    {item.value}
                                                </BadgeUI>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Assigned Projects */}
                    {canViewProject && (
                        <Card className={`${canViewTask ? 'lg:col-span-2' : ''} shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between`}>
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                            <FolderKanban className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Assigned Projects')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Projects you are actively contributing to')}</CardDescription>
                                        </div>
                                    </div>
                            {canViewProject && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                    onClick={() => router.visit(route('project.index'))}
                                >
                                    {t('View All')}
                                    <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                </Button>
                            )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {staffProjects && staffProjects.length > 0 ? (
                                        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                                            {staffProjects.map((project, index) => {
                                                const isClickable = canViewProject && Boolean(project.id);
                                                const total = project.total_tasks || 0;
                                                const completed = project.completed_tasks || 0;
                                                const progressPct = project.progress !== undefined ? project.progress : (total > 0 ? Math.round((completed / total) * 100) : 0);
                                                const isOverdue = project.end_date && new Date(project.end_date) < new Date();

                                                return (
                                                    <Card
                                                        key={project.id || index}
                                                        className="p-0 flex flex-col border border-gray-300 dark:border-gray-600 shadow-none rounded-xl overflow-hidden bg-card"
                                                    >
                                                        <CardContent className="p-4 flex flex-col gap-3 flex-1">
                                                            {/* Header row — name */}
                                                            <div className="pb-3 border-b border-gray-300 dark:border-gray-600">
                                                                <h3
                                                                    className={`font-semibold text-sm text-gray-900 dark:text-gray-100 truncate leading-snug ${isClickable ? 'cursor-pointer hover:text-primary transition-colors' : ''}`}
                                                                    onClick={isClickable ? () => router.visit(route('project.show', project.id!)) : undefined}
                                                                >
                                                                    {project.name}
                                                                </h3>
                                                            </div>

                                                            {/* Task progress */}
                                                            <div>
                                                                <div className="flex items-center justify-between mb-1.5">
                                                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                                        <span className="inline-block w-3 h-3 opacity-60">≡</span>
                                                                        {completed}/{total}
                                                                    </span>
                                                                    <span className="text-xs text-muted-foreground font-medium">
                                                                        ({progressPct}% {t('completed')})
                                                                    </span>
                                                                </div>
                                                                <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
                                                                    <div
                                                                        className={`h-full rounded-full transition-all duration-300 ${getProjectProgressColor(project.status)}`}
                                                                        style={{ width: `${progressPct}%` }}
                                                                    />
                                                                </div>
                                                            </div>

                                                            {/* Assigned to + Deadline */}
                                                            <div className="flex items-end justify-between gap-2">
                                                                <div>
                                                                    <p className="text-xs text-muted-foreground mb-1.5">{t('Assigned to')}</p>
                                                                    {project.team_members && project.team_members.length > 0 ? (
                                                                        <div className="flex -space-x-2">
                                                                            {project.team_members.slice(0, 3).map((user) => (
                                                                                <TooltipProvider key={user.id}>
                                                                                    <Tooltip delayDuration={0}>
                                                                                        <TooltipTrigger>
                                                                                            <div className="h-7 w-7 rounded-full border-2 border-background overflow-hidden ring-1 ring-border">
                                                                                                <img
                                                                                                    src={user.avatar ? getImagePath(user.avatar) : getImagePath('avatar.png')}
                                                                                                    alt={user.name}
                                                                                                    className="h-full w-full object-cover"
                                                                                                />
                                                                                            </div>
                                                                                        </TooltipTrigger>
                                                                                        <TooltipContent><p>{user.name}</p></TooltipContent>
                                                                                    </Tooltip>
                                                                                </TooltipProvider>
                                                                            ))}
                                                                            {project.team_members.length > 3 && (
                                                                                <div className="h-7 w-7 rounded-full bg-muted border-2 border-background ring-1 ring-border flex items-center justify-center">
                                                                                    <span className="text-xs font-semibold text-muted-foreground">+{project.team_members.length - 3}</span>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ) : (
                                                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                                            <Users className="h-3.5 w-3.5" />
                                                                            <span>{t('No members')}</span>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                                <div className="text-right">
                                                                    <p className="text-xs text-muted-foreground mb-1.5">{t('Deadline')}</p>
                                                                    <div className={`flex items-center gap-1 text-xs font-medium ${isOverdue ? 'text-red-500 dark:text-red-400' : 'text-foreground'}`}>
                                                                        <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                                                        <span>{project.end_date ? formatDate(project.end_date) : '—'}</span>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Bottom tags row — status + budget */}
                                                            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                                                                <BadgeUI className={getProjectStatusStyle(project.status)}>
                                                                    {t(project.status)}
                                                                </BadgeUI>
                                                                {project.budget ? (
                                                                    <BadgeUI>
                                                                        {formatCurrency(project.budget)}
                                                                    </BadgeUI>
                                                                ) : null}
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <FolderKanban className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No projects assigned')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Assigned project memberships will be listed here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {/* Latest Assigned Tasks */}
            {canViewTask && (
                <Card className="shadow-xs border-gray-300 dark:border-gray-600 mb-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary border border-primary/20">
                                <ListTodo className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold">{t('Latest Assigned Tasks')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5">{t('Your most recently assigned deliverables and tasks')}</CardDescription>
                            </div>
                        </div>
                        {canViewTask && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                onClick={() => router.visit(route('project.tasks.index'))}
                            >
                                {t('View All')}
                                <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                            </Button>
                        )}
                    </CardHeader>
                    <CardContent className="pt-4">
                        {latestTasks && latestTasks.length > 0 ? (
                            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                {latestTasks.map((task) => {
                                    return (
                                        <Card key={task.id} className="border border-gray-200 dark:border-gray-700/60 shadow-none rounded-xl overflow-hidden bg-card">
                                            <div className="p-4">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-semibold text-base text-gray-900 dark:text-gray-100 truncate">
                                                            {task.title}
                                                        </h3>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 gap-2 mb-4">
                                                    <div>
                                                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('Milestone')}</p>
                                                        <p className="text-xs text-gray-900 dark:text-gray-200 truncate">{task.milestone?.title || '-'}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 text-right">{t('Stage')}</p>
                                                        <div className="text-right">
                                                            <BadgeUI color={task.stage_color || undefined}>
                                                                {t(task.stage || '-')}
                                                            </BadgeUI>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 gap-2 mb-3">
                                                    <div>
                                                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t('Assigned To')}</p>
                                                        <div className="text-xs text-gray-900 dark:text-gray-200">
                                                            {task.assigned_users && task.assigned_users.length > 0 ? (
                                                                <div className="flex -space-x-1">
                                                                    {task.assigned_users.slice(0, 2).map((user) => (
                                                                        <TooltipProvider key={user.id}>
                                                                            <Tooltip delayDuration={0}>
                                                                                <TooltipTrigger>
                                                                                    <div className="h-8 w-8 rounded-full border border-background overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                                                                        {user.avatar ? (
                                                                                            <img
                                                                                                src={getImagePath(user.avatar)}
                                                                                                alt={user.name}
                                                                                                className="h-full w-full object-cover"
                                                                                            />
                                                                                        ) : (
                                                                                            <User className="h-4 w-4 text-gray-400" />
                                                                                        )}
                                                                                    </div>
                                                                                </TooltipTrigger>
                                                                                <TooltipContent><p>{user.name}</p></TooltipContent>
                                                                            </Tooltip>
                                                                        </TooltipProvider>
                                                                    ))}
                                                                    {task.assigned_users.length > 2 && (
                                                                        <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 border border-background flex items-center justify-center">
                                                                            <span className="text-xs text-gray-600 dark:text-gray-300">+{task.assigned_users.length - 2}</span>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            ) : (
                                                                <span>-</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 text-right">{t('Priority')}</p>
                                                        <div className="text-right">
                                                            <BadgeUI className={getPriorityBadgeClass(task.priority)}>
                                                                {t(task.priority || 'Medium')}
                                                            </BadgeUI>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="pt-3 border-t border-gray-200 dark:border-gray-700/60 flex items-center gap-1.5 text-xs text-gray-900 dark:text-gray-200">
                                                    <CalendarDays className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                                                    <span className="truncate">
                                                        {task.start_date && task.end_date
                                                            ? `${formatDate(task.start_date)} - ${formatDate(task.end_date)}`
                                                            : task.due_date ? `${t('Due')}: ${formatDate(task.due_date)}` : task.duration || task.created_at || '-'}
                                                    </span>
                                                </div>
                                            </div>
                                        </Card>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                    <ListTodo className="h-6 w-6 opacity-60" />
                                </div>
                                <p className="text-sm font-semibold text-foreground">{t('No tasks assigned yet')}</p>
                                <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                    {t('Your assigned tasks will appear here')}
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </AuthenticatedLayout>
    );
}
