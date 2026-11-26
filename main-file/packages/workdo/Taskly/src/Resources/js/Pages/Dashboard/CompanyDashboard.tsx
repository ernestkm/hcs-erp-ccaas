import React, { useMemo, useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, PieChart } from '@/components/charts';
import StatCard, { StatCardColor } from '@/components/stat-card';
import BadgeUI from '@/components/badge-ui';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    FolderKanban,
    CheckSquare,
    Bug,
    Users,
    User,
    UserCheck,
    Calendar,
    CalendarDays,
    ChevronRight,
    FileBarChart,
    AlertTriangle,
    Target,
    Clock,
    Activity,
    CheckCircle2,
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
    created_at: string;
    is_completed: boolean;
}



interface ChartData {
    name: string;
    value: number;
    color?: string;
}

interface TeamMember {
    id?: number;
    name: string;
    avatar?: string;
    total_tasks: number;
    completed_tasks: number;
    completion_rate: number;
}

interface CompanyDashboardProps {
    stats?: {
        total_projects?: number;
        total_tasks?: number;
        total_bugs?: number;
        total_users?: number;
        total_clients?: number;
        completed_tasks?: number;
        completion_rate?: number;
        overdue_projects?: number;
    };
    recentTasks?: Task[];
    projectStatus?: ChartData[];
    taskPriority?: ChartData[];
    teamPerformance?: TeamMember[];
    monthlyProgress?: Array<{ month: string; created: number; completed: number }>;
    selectedProgressYear?: number;
    availableYears?: number[];
    bugStats?: { open: number; resolved: number };
}

export default function CompanyDashboard() {
    const { t } = useTranslation();
    const {
        stats,
        recentTasks = [],
        projectStatus = [],
        taskPriority = [],
        teamPerformance = [],
        monthlyProgress = [],
        selectedProgressYear,
        availableYears = [],
        bugStats = { open: 0, resolved: 0 }
    } = usePage<CompanyDashboardProps>().props;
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

    const defaultYears = useMemo(() => {
        const currentYear = new Date().getFullYear();
        return [currentYear, currentYear - 1, currentYear - 2, currentYear - 3, currentYear - 4];
    }, []);

    const yearOptions = useMemo(() => {
        if (availableYears && availableYears.length > 0) {
            return availableYears;
        }
        return defaultYears;
    }, [availableYears, defaultYears]);

    const [progressYear, setProgressYear] = useState<string>(
        String(selectedProgressYear || new Date().getFullYear())
    );

    useEffect(() => {
        if (selectedProgressYear) {
            setProgressYear(String(selectedProgressYear));
        }
    }, [selectedProgressYear]);

    const handleProgressYearChange = (year: string) => {
        setProgressYear(year);
        router.get(
            route('project.dashboard.index'),
            { progress_year: year },
            { preserveState: true, preserveScroll: true }
        );
    };

    const hasPermission = (permission: string) => {
        return auth?.user?.permissions?.includes(permission);
    };

    const canViewTask = hasPermission('view-project-task') || hasPermission('manage-project-task') || hasPermission('manage-any-project-task');
    const canViewProject = hasPermission('view-project') || hasPermission('manage-project') || hasPermission('manage-any-project');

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



    const getStageBadgeClass = (stage: string) => {
        switch (stage?.toLowerCase()) {
            case 'done':
            case 'completed':
                return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20';
            case 'in progress':
            case 'in-progress':
                return 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-500/20';
            case 'review':
                return 'bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-950/40 dark:text-purple-400 dark:ring-purple-500/20';
            case 'todo':
            case 'to do':
                return 'bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-950/40 dark:text-sky-400 dark:ring-sky-500/20';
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
            id: 'projects',
            permission: 'manage-project',
            title: t('Total Projects'),
            value: stats?.total_projects || 0,
            subtitle: (stats?.overdue_projects || 0) > 0 ? `${stats?.overdue_projects} ${t('overdue')}` : t('All on track'),
            icon: FolderKanban,
            url: hasPermission('manage-project') ? route('project.index') : undefined,
            color: 'blue'
        },
        {
            id: 'tasks',
            permission: 'manage-project-task',
            title: t('Task Completion'),
            value: `${stats?.completion_rate || 0}%`,
            subtitle: `${stats?.completed_tasks || 0}/${stats?.total_tasks || 0} ${t('completed')}`,
            icon: CheckSquare,
            url: hasPermission('manage-project-task') ? route('project.tasks.index') : undefined,
            color: 'emerald'
        },
        {
            id: 'bugs',
            permission: 'manage-project-bug',
            title: t('Active Bugs'),
            value: bugStats.open || 0,
            subtitle: `${bugStats.resolved || 0} ${t('resolved')}`,
            icon: Bug,
            url: hasPermission('manage-project-bug') ? route('project.bugs.index') : undefined,
            color: 'rose'
        },
        {
            id: 'users',
            permission: 'manage-users',
            title: t('Team Members'),
            value: stats?.total_users || 0,
            subtitle: t('Staff members'),
            icon: Users,
            url: hasPermission('manage-users') ? route('users.index') : undefined,
            color: 'purple'
        },
        {
            id: 'clients',
            permission: 'manage-users',
            title: t('Total Clients'),
            value: stats?.total_clients || 0,
            subtitle: t('Active clients'),
            icon: UserCheck,
            url: hasPermission('manage-users') ? route('users.index') : undefined,
            color: 'amber'
        },
        {
            id: 'overdue',
            permission: 'manage-project',
            title: t('Overdue Projects'),
            value: stats?.overdue_projects || 0,
            subtitle: (stats?.overdue_projects || 0) > 0 ? t('Require attention') : t('Healthy timeline'),
            icon: AlertTriangle,
            url: hasPermission('manage-project') ? route('project.index') : undefined,
            color: (stats?.overdue_projects || 0) > 0 ? 'rose' : 'teal'
        }
    ];

    const visibleStats = statsList.filter(item => hasPermission(item.permission));
    const completionRateValue = stats?.completion_rate ?? 0;

    const showProjectStatus = hasPermission('manage-project') || hasPermission('view-project');
    const showTaskPriority = hasPermission('manage-project-task') || hasPermission('view-project-task');
    const showTeamPerformance = hasPermission('manage-project-task') || hasPermission('manage-users');
    const distributionCardsCount = [showProjectStatus, showTaskPriority, showTeamPerformance].filter(Boolean).length;

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('Project Dashboard') }]}
            pageTitle={t('Project Dashboard')}
            pageDescription={t('Track project progress, task completion, active bugs, and team performance.')}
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

                {/* Animated Bubbles from different directions */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    {bubbles.map((bubble) => (
                        <div key={bubble.id} className={bubble.className} style={bubble.style} />
                    ))}
                </div>

                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    {/* Left: Project Dashboard Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={FolderKanban}>
                            {t('Project Management')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('Project')}</span> {t('Dashboard')}
                        </h1>
                        {(hasPermission('manage-project') || hasPermission('manage-project-task') || hasPermission('manage-project-bug') || hasPermission('manage-project-report')) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {(hasPermission('manage-project') || hasPermission('view-project')) && (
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
                                {(hasPermission('manage-project-task') || hasPermission('view-project-task')) && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('project.tasks.index'))}
                                    >
                                        <CheckSquare className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Tasks')}</span>
                                    </Button>
                                )}
                                {(hasPermission('manage-project-bug') || hasPermission('view-project-bug')) && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('project.bugs.index'))}
                                    >
                                        <Bug className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Bugs')}</span>
                                    </Button>
                                )}
                                {(hasPermission('manage-project-report') || hasPermission('view-project-report')) && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('project.report.index'))}
                                    >
                                        <FileBarChart className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Reports')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Completion Summary & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {/* Task Completion Card */}
                        {(hasPermission('manage-project-task') || hasPermission('view-project-task')) && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">{t('Task Completion')}</span>
                                    <BadgeUI
                                        className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                        icon={Target}
                                    >
                                        {t('Progress')}
                                    </BadgeUI>
                                </div>
                                <div className="text-xl font-bold text-primary">
                                    {completionRateValue}%
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                    {stats?.completed_tasks || 0} / {stats?.total_tasks || 0} {t('tasks done')}
                                </div>
                            </div>
                        )}

                        {/* Project Management Dashboard Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 260 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="tsk-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="tsk-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <linearGradient id="tsk-card-grad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                                        <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.85" />
                                    </linearGradient>
                                    <linearGradient id="tsk-board-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#1e293b" />
                                        <stop offset="100%" stopColor="#0f172a" />
                                    </linearGradient>
                                    <filter id="tsk-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                    <filter id="tsk-shadow-sm" x="-15%" y="-15%" width="130%" height="130%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0f172a" floodOpacity="0.08" />
                                    </filter>
                                </defs>

                                {/* Ambient Glow */}
                                <ellipse cx="140" cy="72" rx="95" ry="55" fill="url(#tsk-ambient-glow)" />

                                {/* Platform Base */}
                                <ellipse cx="130" cy="126" rx="100" ry="7" fill={primaryColor} fillOpacity="0.18" />
                                <ellipse cx="130" cy="126" rx="75" ry="4.5" fill={primaryColor} fillOpacity="0.25" />

                                {/* 1. KANBAN / SPRINT BOARD */}
                                <g transform="translate(36, 16)" filter="url(#tsk-shadow)">
                                    <rect x="0" y="4" width="108" height="96" rx="10" fill="#334155" fillOpacity="0.9" />
                                    <rect x="0" y="4" width="108" height="96" rx="10" stroke="#475569" strokeWidth="1" fill="none" />
                                    <rect x="4" y="10" width="100" height="86" rx="7" fill="url(#tsk-board-grad)" />

                                    {/* Top Board Bar */}
                                    <rect x="8" y="14" width="22" height="4" rx="2" fill={primaryColor} />
                                    <circle cx="94" cy="16" r="2" fill="#ef4444" />
                                    <circle cx="88" cy="16" r="2" fill="#f59e0b" />
                                    <circle cx="82" cy="16" r="2" fill="#10b77f" />

                                    {/* Column 1 (To Do) */}
                                    <rect x="8" y="24" width="28" height="66" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="0.75" />
                                    <rect x="12" y="28" width="14" height="3" rx="1.5" fill="#94a3b8" />
                                    {/* Task Card 1 */}
                                    <rect x="11" y="35" width="22" height="22" rx="3.5" fill="#0f172a" stroke="#475569" strokeWidth="0.5" />
                                    <rect x="14" y="39" width="12" height="2.5" rx="1" fill="#cbd5e1" />
                                    <rect x="14" y="44" width="16" height="2" rx="1" fill="#64748b" />
                                    <rect x="14" y="50" width="7" height="3" rx="1.5" fill="#ef4444" fillOpacity="0.8" />
                                    {/* Task Card 2 */}
                                    <rect x="11" y="61" width="22" height="18" rx="3.5" fill="#0f172a" stroke="#475569" strokeWidth="0.5" />
                                    <rect x="14" y="65" width="14" height="2.5" rx="1" fill="#cbd5e1" />
                                    <rect x="14" y="70" width="10" height="2" rx="1" fill="#64748b" />

                                    {/* Column 2 (In Progress) */}
                                    <rect x="40" y="24" width="28" height="66" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="0.75" />
                                    <rect x="44" y="28" width="16" height="3" rx="1.5" fill={primaryColor} />
                                    {/* Task Card Active */}
                                    <rect x="43" y="35" width="22" height="26" rx="3.5" fill="#0f172a" stroke={primaryColor} strokeWidth="1" />
                                    <rect x="46" y="39" width="14" height="2.5" rx="1" fill="#f8fafc" />
                                    <rect x="46" y="44" width="16" height="2" rx="1" fill="#94a3b8" />
                                    <rect x="46" y="49" width="16" height="3" rx="1.5" fill="#3b82f6" fillOpacity="0.3" />
                                    <rect x="46" y="49" width="10" height="3" rx="1.5" fill="#3b82f6" />
                                    <circle cx="60" cy="56" r="2" fill="#f59e0b" />

                                    {/* Column 3 (Done) */}
                                    <rect x="72" y="24" width="28" height="66" rx="5" fill="#1e293b" stroke="#334155" strokeWidth="0.75" />
                                    <rect x="76" y="28" width="14" height="3" rx="1.5" fill="#10b77f" />
                                    {/* Completed Task Card */}
                                    <rect x="75" y="35" width="22" height="20" rx="3.5" fill="#0f172a" stroke="#10b77f" strokeWidth="0.75" />
                                    <rect x="78" y="39" width="12" height="2.5" rx="1" fill="#cbd5e1" />
                                    <path d="M 88 47 L 90 49 L 94 45" fill="none" stroke="#10b77f" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="75" y="59" width="22" height="18" rx="3.5" fill="#0f172a" stroke="#334155" strokeWidth="0.5" />
                                    <rect x="78" y="63" width="10" height="2.5" rx="1" fill="#94a3b8" />
                                    <path d="M 88 70 L 90 72 L 94 68" fill="none" stroke="#10b77f" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </g>

                                {/* 2. FLOATING TASK CLIPBOARD & CHECKLIST */}
                                <g transform="translate(148, 28)" filter="url(#tsk-shadow)">
                                    <rect x="0" y="6" width="66" height="84" rx="8" fill="#ffffff" />
                                    <rect x="0" y="6" width="66" height="84" rx="8" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />

                                    {/* Clip */}
                                    <rect x="20" y="2" width="26" height="8" rx="2.5" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.75" />
                                    <rect x="26" y="0" width="14" height="4" rx="1.5" fill="#64748b" />
                                    <circle cx="33" cy="6" r="1.5" fill="#475569" />

                                    {/* Checklist Items */}
                                    <rect x="8" y="18" width="8" height="8" rx="2" fill="#d1fae5" stroke="#10b77f" strokeWidth="0.75" />
                                    <path d="M 10 22 L 12 24 L 14.5 20" fill="none" stroke="#059669" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="20" y="20" width="34" height="3" rx="1.5" fill="#334155" />

                                    <rect x="8" y="32" width="8" height="8" rx="2" fill="#d1fae5" stroke="#10b77f" strokeWidth="0.75" />
                                    <path d="M 10 36 L 12 38 L 14.5 34" fill="none" stroke="#059669" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="20" y="34" width="38" height="3" rx="1.5" fill="#334155" />

                                    <rect x="8" y="46" width="8" height="8" rx="2" fill="#eff6ff" stroke="#3b82f6" strokeWidth="0.75" />
                                    <path d="M 10 50 L 12 52 L 14.5 48" fill="none" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <rect x="20" y="48" width="30" height="3" rx="1.5" fill="#334155" />

                                    <rect x="8" y="60" width="8" height="8" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.75" />
                                    <rect x="20" y="62" width="24" height="3" rx="1.5" fill="#94a3b8" />

                                    {/* Mini Progress Bar on Checklist */}
                                    <rect x="8" y="76" width="50" height="4" rx="2" fill="#e2e8f0" />
                                    <rect x="8" y="76" width="38" height="4" rx="2" fill="url(#tsk-primary-grad)" />
                                </g>

                                {/* 3. FLOATING BADGE / SPRINT MILESTONE */}
                                <g transform="translate(196, 12)" filter="url(#tsk-shadow)">
                                    <rect width="56" height="30" rx="8" fill="#ffffff" />
                                    <rect width="56" height="30" rx="8" stroke="#10b77f" strokeOpacity="0.35" strokeWidth="1" fill="none" />
                                    <rect x="5" y="6" width="18" height="18" rx="5" fill="#d1fae5" />
                                    <path d="M 9 15 L 12 18 L 18 12" fill="none" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    <text x="27" y="16" fill="#059669" fontSize="8" fontWeight="bold">92%</text>
                                    <text x="27" y="23" fill="#64748b" fontSize="5.5" fontWeight="500">SPRINT</text>
                                </g>

                                {/* Sparkles & Ambient Accents */}
                                <path d="M 28 26 Q 28 31 23 31 Q 28 31 28 36 Q 28 31 33 31 Q 28 31 28 26 Z" fill={primaryColor} opacity="0.75" />
                                <circle cx="222" cy="74" r="2.5" fill="#fbbf24" opacity="0.8" />
                                <circle cx="140" cy="18" r="2.5" fill={primaryColor} opacity="0.45" />
                                <circle cx="26" cy="74" r="2" fill={primaryColor} opacity="0.5" />
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Stats Cards */}
            {visibleStats.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6 mb-6">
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

            {/* Monthly Progress Chart with Year Switcher */}
            {(hasPermission('manage-project-task') || hasPermission('view-project-task')) && (
                <div className="grid grid-cols-1 gap-6 mb-6">
                    <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                        <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-300 dark:border-gray-600">
                            <div className="flex items-center gap-2.5">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                    <Activity className="h-4 w-4" />
                                </div>
                                <div>
                                    <CardTitle className="text-base font-semibold sm:text-lg">
                                        {t('Company Task Progress')}
                                    </CardTitle>
                                    <CardDescription className="text-xs mt-0.5">
                                        {t('Monthly overview of tasks created vs tasks completed')}
                                    </CardDescription>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <BadgeUI className="bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-500/20">
                                    {t('Annual Overview')}
                                </BadgeUI>
                                <Select
                                    value={String(progressYear)}
                                    onValueChange={handleProgressYearChange}
                                >
                                    <SelectTrigger className="h-8 w-[100px] text-xs">
                                        <SelectValue placeholder={String(progressYear)} />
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
                            <div className="h-[260px] sm:h-[300px]">
                                <LineChart
                                    data={monthlyProgress}
                                    height="100%"
                                    showTooltip={true}
                                    showGrid={true}
                                    showDots={true}
                                    strokeWidth={2.5}
                                    lines={[
                                        { dataKey: 'created', color: '#3b82f6', name: t('Tasks Created') },
                                        { dataKey: 'completed', color: '#10b77f', name: t('Tasks Completed') }
                                    ]}
                                    xAxisKey="month"
                                    showLegend={true}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Distribution & Performance Section */}
            {distributionCardsCount > 0 && (
                <div className={`grid grid-cols-1 ${distributionCardsCount === 3 ? 'lg:grid-cols-3' : distributionCardsCount === 2 ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Project Status Distribution */}
                    {showProjectStatus && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                            <FolderKanban className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Project Status')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Active project lifecycle state')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4 space-y-4">
                                    <PieChart
                                        data={projectStatus.filter(item => item.value > 0)}
                                        dataKey="value"
                                        nameKey="name"
                                        height={190}
                                        donut={true}
                                        showTooltip={true}
                                    />
                                    <div className="space-y-2">
                                        {projectStatus.map((item, index) => (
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
                                                <BadgeUI className="bg-muted text-foreground ring-border/30">
                                                    {item.value}
                                                </BadgeUI>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Task Priority Distribution */}
                    {showTaskPriority && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50">
                                            <Target className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Task Priority')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Severity and urgency breakdown')}</CardDescription>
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

                    {/* Team Performance */}
                    {showTeamPerformance && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50">
                                            <Users className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Team Performance')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Top member execution and output')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4 space-y-2.5">
                                    {teamPerformance && teamPerformance.length > 0 ? (
                                        teamPerformance.slice(0, 5).map((member, index) => (
                                            <div
                                                key={index}
                                                className="p-2.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2"
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <div className="flex items-center gap-2.5 min-w-0">
                                                        <div className="h-7 w-7 rounded-full border border-background overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                                                            {member.avatar ? (
                                                                <img
                                                                    src={getImagePath(member.avatar)}
                                                                    alt={member.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <User className="h-3.5 w-3.5 text-gray-400" />
                                                            )}
                                                        </div>
                                                        <span className="font-semibold text-xs sm:text-sm text-foreground truncate">{member.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 shrink-0">
                                                        <span className="text-[11px] text-muted-foreground">
                                                            {member.completed_tasks} / {member.total_tasks}
                                                        </span>
                                                        <BadgeUI className="bg-primary/10 text-primary ring-primary/20 dark:bg-primary/20 dark:text-primary dark:ring-primary/30 text-xs px-2 py-0.5">
                                                            {member.completion_rate}%
                                                        </BadgeUI>
                                                    </div>
                                                </div>
                                                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                                                    <div
                                                        className="bg-primary h-1.5 rounded-full transition-all duration-500"
                                                        style={{ width: `${Math.min(100, Math.max(0, member.completion_rate))}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Users className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No team activity recorded')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Assigned team task metrics will appear here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}



            {/* Recent Company Tasks */}
            {(hasPermission('manage-project-task') || hasPermission('view-project-task')) && (
                <Card className="shadow-xs border-gray-300 dark:border-gray-600 mb-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary border border-primary/20">
                                <CheckSquare className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold">{t('Recent Company Tasks')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5">
                                    {stats?.completed_tasks || 0} {t('of')} {stats?.total_tasks || 0} {t('tasks completed across all projects')}
                                </CardDescription>
                            </div>
                        </div>
                        {(hasPermission('manage-project-task') || hasPermission('view-project-task')) && (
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
                        {recentTasks && recentTasks.length > 0 ? (
                            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                                {recentTasks.map((task) => {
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
                                                            <BadgeUI color={task.stage_color || undefined} className={!task.stage_color ? getStageBadgeClass(task.stage) : ''}>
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
                                                            : task.duration || task.created_at || '-'}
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
                                    <CheckSquare className="h-6 w-6 opacity-60" />
                                </div>
                                <p className="text-sm font-semibold text-foreground">{t('No tasks found')}</p>
                                <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                    {t('Recent project tasks will appear here')}
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </AuthenticatedLayout>
    );
}
