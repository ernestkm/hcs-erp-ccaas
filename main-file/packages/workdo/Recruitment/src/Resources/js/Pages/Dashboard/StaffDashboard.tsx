import React, { useMemo } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import BadgeUI from "@/components/badge-ui";
import RandomBadgeUI from "@/components/random-badge-ui";
import { Button } from "@/components/ui/button";
import StatCard, { StatCardColor } from '@/components/stat-card';
import CalendarView from '@/components/calendar-view';
import {
    Calendar,
    CalendarDays,
    Users,
    CheckCircle2,
    Clock,
    AlertTriangle,
    FileText,
    UserCheck,
    Target,
    Activity,
    Star,
    ChevronRight,
    Briefcase,
    type LucideIcon
} from "lucide-react";
import { formatDate } from '@/utils/helpers';

interface StaffDashboardProps {
    dashboardData: {
        overview: {
            assignedInterviews: number;
            pendingInterviews: number;
            assignedOnboardings: number;
            completedOnboardings: number;
            conductedAssessments: number;
            submittedFeedbacks: number;
        };
        taskStatus: {
            pendingInterviews: number;
            completedInterviews: number;
            pendingOnboardings: number;
            completedOnboardings: number;
        };
        calendarEvents: Array<{
            id: number;
            title: string;
            date: string;
            time: string;
            status: string;
        }>;
        recentActivities: {
            recentInterviews: Array<{
                id: number;
                candidate_name: string;
                job_title: string;
                scheduled_date: string;
                status: string;
            }>;
            recentOnboardings: Array<{
                id: number;
                candidate_name: string;
                checklist_name: string;
                start_date: string;
                status: string;
            }>;
        };
        alerts: {
            overdueInterviews: number;
            pendingFeedbacks: number;
            upcomingInterviews: number;
        };
    };
    careerUrl: string;
}

export default function StaffDashboard() {
    const { t } = useTranslation();
    const { dashboardData } = usePage<StaffDashboardProps>().props;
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

    const canManageInterviews = hasPermission('manage-interviews') || hasPermission('view-interviews') || hasPermission('manage-any-interviews') || hasPermission('manage-own-interviews');
    const canManageOnboardings = hasPermission('manage-candidate-onboardings') || hasPermission('view-candidate-onboardings') || hasPermission('manage-any-candidate-onboardings') || hasPermission('manage-own-candidate-onboardings');
    const canManageAssessments = hasPermission('manage-candidate-assessments') || hasPermission('view-candidate-assessments') || hasPermission('manage-any-candidate-assessments') || hasPermission('manage-own-candidate-assessments');
    const canManageFeedbacks = hasPermission('manage-interview-feedbacks') || hasPermission('view-interview-feedbacks') || hasPermission('manage-any-interview-feedbacks') || hasPermission('manage-own-interview-feedbacks');

    const getStatusBadgeClass = (status: string) => {
        switch (status) {
            case '0':
                return 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-800/30';
            case '1':
            case 'Completed':
            case 'completed':
                return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-800/30';
            case '2':
            case 'Cancelled':
            case 'cancelled':
                return 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-800/30';
            case '3':
                return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-800/30';
            case 'Pending':
            case 'pending':
                return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-800/30';
            case 'In Progress':
            case 'in_progress':
                return 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-800/30';
            default:
                return 'bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-950/40 dark:text-gray-400 dark:ring-gray-800/30';
        }
    };

    const getStatusText = (status: string) => {
        const options: Record<string, string> = {
            "0": "Scheduled",
            "1": "Completed",
            "2": "Cancelled",
            "3": "No-show",
            "Pending": "Pending",
            "In Progress": "In Progress",
            "Completed": "Completed"
        };
        return t(options[status] || status || 'Scheduled');
    };

    const totalAssignedTasks = (canManageInterviews ? (dashboardData?.overview?.assignedInterviews || 0) : 0) + (canManageOnboardings ? (dashboardData?.overview?.assignedOnboardings || 0) : 0);
    const totalPendingTasks = (canManageInterviews ? (dashboardData?.overview?.pendingInterviews || 0) : 0) + (canManageOnboardings ? (dashboardData?.taskStatus?.pendingOnboardings || 0) : 0);

    const statsList: Array<{
        id: string;
        show: boolean;
        title: string;
        value: string | number;
        subtitle: string;
        icon: LucideIcon;
        url?: string;
        color: StatCardColor;
    }> = [
        {
            id: 'interviews',
            show: canManageInterviews,
            title: t('My Interviews'),
            value: dashboardData?.overview?.assignedInterviews || 0,
            subtitle: `${dashboardData?.overview?.pendingInterviews || 0} ${t('pending')}`,
            icon: Calendar,
            url: canManageInterviews ? route('recruitment.interviews.index') : undefined,
            color: 'emerald'
        },
        {
            id: 'onboardings',
            show: canManageOnboardings,
            title: t('My Onboardings'),
            value: dashboardData?.overview?.assignedOnboardings || 0,
            subtitle: `${dashboardData?.overview?.completedOnboardings || 0} ${t('completed')}`,
            icon: UserCheck,
            url: canManageOnboardings ? route('recruitment.candidate-onboardings.index') : undefined,
            color: 'blue'
        },
        {
            id: 'assessments',
            show: canManageAssessments,
            title: t('Assessments'),
            value: dashboardData?.overview?.conductedAssessments || 0,
            subtitle: t('conducted by you'),
            icon: Target,
            url: canManageAssessments ? route('recruitment.candidate-assessments.index') : undefined,
            color: 'purple'
        },
        {
            id: 'feedbacks',
            show: canManageFeedbacks,
            title: t('Feedbacks'),
            value: dashboardData?.overview?.submittedFeedbacks || 0,
            subtitle: t('submitted reviews'),
            icon: Star,
            color: 'amber'
        }
    ];

    const visibleStats = statsList.filter(item => item.show);

    const calendarEventsFormatted = useMemo(() => {
        return dashboardData?.calendarEvents?.map(event => ({
            id: event.id,
            title: event.title,
            startDate: event.date,
            endDate: event.date,
            time: event.time || '09:00',
            color: event.status === 'pending' || event.status === '0'
                ? '#f59e0b'
                : event.status === 'completed' || event.status === '1'
                    ? '#10b77f'
                    : event.status === 'cancelled' || event.status === '2'
                        ? '#ef4444'
                        : '#3b82f6',
            description: `${t('Interview')}: ${event.title} - ${t('Status')}: ${getStatusText(event.status)}`,
            type: 'Interview',
        })) || [];
    }, [dashboardData?.calendarEvents, t]);

    const interviewCompletionRate = (dashboardData?.overview?.assignedInterviews || 0) > 0
        ? Math.round(((dashboardData?.taskStatus?.completedInterviews || 0) / dashboardData.overview.assignedInterviews) * 100)
        : 0;

    const onboardingCompletionRate = (dashboardData?.overview?.assignedOnboardings || 0) > 0
        ? Math.round(((dashboardData?.taskStatus?.completedOnboardings || 0) / dashboardData.overview.assignedOnboardings) * 100)
        : 0;

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Recruitment'), url: route('recruitment.index') },
                { label: t('Dashboard') }
            ]}
            pageTitle={t('Recruitment Dashboard')}
            pageDescription={t('Track job applications, interview schedules, candidate pipelines, and hiring progress.')}
        >
            <Head title={t('Recruitment Dashboard')} />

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
                    {/* Left: Staff Info & Quick Actions */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={UserCheck}>
                            {t('HR Management')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('Recruitment')}</span> {t('Dashboard')}
                        </h1>
                        {(canManageInterviews || canManageOnboardings || canManageAssessments || canManageFeedbacks) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {canManageInterviews && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.interviews.index'))}
                                    >
                                        <Calendar className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('My Interviews')}</span>
                                    </Button>
                                )}
                                {canManageOnboardings && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.candidate-onboardings.index'))}
                                    >
                                        <UserCheck className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('My Onboardings')}</span>
                                    </Button>
                                )}
                                {canManageAssessments && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.candidate-assessments.index'))}
                                    >
                                        <Target className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Assessments')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Assigned Tasks KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {(canManageInterviews || canManageOnboardings) && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">{t('Assigned Tasks')}</span>
                                    <BadgeUI
                                        className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                        icon={Activity}
                                    >
                                        {t('Active')}
                                    </BadgeUI>
                                </div>
                                <div className="text-xl font-bold text-primary">
                                    {totalAssignedTasks}
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                    {totalPendingTasks} {t('pending completion')}
                                </div>
                            </div>
                        )}


                        {/* Interviewer Desk SVG Illustration */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 250 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="staff-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="staff-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <filter id="staff-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                </defs>

                                <ellipse cx="125" cy="70" rx="95" ry="52" fill="url(#staff-ambient-glow)" />
                                <ellipse cx="125" cy="124" rx="95" ry="6.5" fill={primaryColor} fillOpacity="0.18" />

                                {/* Interview Desk Board */}
                                <g transform="translate(35, 18)" filter="url(#staff-shadow)">
                                    <rect x="0" y="4" width="98" height="92" rx="10" fill="#ffffff" />
                                    <rect x="0" y="4" width="98" height="92" rx="10" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />

                                    {/* Evaluation Checklist */}
                                    <rect x="10" y="14" width="78" height="18" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <circle cx="20" cy="23" r="3.5" fill="#10b77f" />
                                    <rect x="29" y="21.5" width="46" height="3" rx="1.5" fill="#334155" />

                                    <rect x="10" y="38" width="78" height="18" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <circle cx="20" cy="47" r="3.5" fill={primaryColor} />
                                    <rect x="29" y="45.5" width="40" height="3" rx="1.5" fill="#334155" />

                                    <rect x="10" y="62" width="78" height="18" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <circle cx="20" cy="71" r="3.5" fill="#f59e0b" />
                                    <rect x="29" y="69.5" width="34" height="3" rx="1.5" fill="#334155" />

                                    <rect x="10" y="86" width="78" height="4" rx="2" fill="url(#staff-primary-grad)" />
                                </g>

                                {/* Floating Feedback Rating Badge */}
                                <g transform="translate(148, 28)" filter="url(#staff-shadow)">
                                    <rect width="72" height="66" rx="10" fill="#1e293b" />
                                    <rect width="72" height="66" rx="10" stroke="#475569" strokeWidth="1" fill="none" />

                                    {/* Star Rating Badge */}
                                    <circle cx="36" cy="22" r="10" fill="#f59e0b" fillOpacity="0.2" />
                                    <polygon points="36,15 38.5,20.5 44.5,21 40,25 41.5,31 36,27.5 30.5,31 32,25 27.5,21 33.5,20.5" fill="#f59e0b" />

                                    {/* Verified Pill */}
                                    <rect x="12" y="39" width="48" height="18" rx="4" fill="#334155" />
                                    <circle cx="20" cy="48" r="3" fill="#10b77f" />
                                    <text x="38" y="51" fill="#f8fafc" fontSize="7.5" fontWeight="600" textAnchor="middle">VERIFIED</text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* StatCards Row */}
            {visibleStats.length > 0 && (
                <div className={`grid grid-cols-1 ${visibleStats.length === 2 ? 'sm:grid-cols-2' : visibleStats.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : visibleStats.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : ''} gap-4 sm:gap-6 mb-6`}>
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

            {/* Attention Required Alerts */}
            {((canManageFeedbacks && (dashboardData?.alerts?.pendingFeedbacks || 0) > 0) || (canManageInterviews && (dashboardData?.alerts?.upcomingInterviews || 0) > 0)) && (
                <Card className="shadow-xs border-amber-200/80 dark:border-amber-800/60 bg-amber-50/30 dark:bg-amber-950/20 mb-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-amber-200/60 dark:border-amber-800/40">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800/50">
                                <AlertTriangle className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold text-amber-900 dark:text-amber-200">{t('Attention Required')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5 text-amber-700/80 dark:text-amber-400">{t('Pending interviews and feedback submissions')}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-3">
                        {canManageFeedbacks && (dashboardData?.alerts?.pendingFeedbacks || 0) > 0 && (
                            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-card/90 dark:bg-zinc-900/90 rounded-xl border border-amber-200 dark:border-amber-800/50 shadow-xs">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                                        <Clock className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-foreground">{t('Pending Interview Feedbacks')}</p>
                                        <p className="text-xs text-muted-foreground">{dashboardData.alerts.pendingFeedbacks} {t('candidate reviews awaiting submission')}</p>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => router.visit(route('recruitment.interviews.index'))}
                                    className="h-8 text-xs font-medium border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/50 cursor-pointer"
                                >
                                    {t('Submit Review')}
                                    <ChevronRight className="h-3 w-3 rtl:rotate-180 ml-1" />
                                </Button>
                            </div>
                        )}
                        {canManageInterviews && (dashboardData?.alerts?.upcomingInterviews || 0) > 0 && (
                            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-card/90 dark:bg-zinc-900/90 rounded-xl border border-blue-200 dark:border-blue-800/50 shadow-xs">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400">
                                        <Calendar className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-foreground">{t('Upcoming Interviews')}</p>
                                        <p className="text-xs text-muted-foreground">{dashboardData.alerts.upcomingInterviews} {t('interviews scheduled on your calendar')}</p>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => router.visit(route('recruitment.interviews.index'))}
                                    className="h-8 text-xs font-medium border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-950/50 cursor-pointer"
                                >
                                    {t('View Schedule')}
                                    <ChevronRight className="h-3 w-3 rtl:rotate-180 ml-1" />
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* Recent Activities Row */}
            {(canManageInterviews || canManageOnboardings) && (
                <div className={`grid grid-cols-1 ${canManageInterviews && canManageOnboardings ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Recent Interviews Card */}
                    {canManageInterviews && (
                        <Card className="shadow-xs border-gray-200/80 dark:border-gray-700/60 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                            <Calendar className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Recent Interviews')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Scheduled candidate evaluation sessions')}</CardDescription>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.interviews.index'))}
                                    >
                                        {t('View All')}
                                        <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                    </Button>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {dashboardData?.recentActivities?.recentInterviews && dashboardData.recentActivities.recentInterviews.length > 0 ? (
                                        <div className="space-y-3">
                                            {dashboardData.recentActivities.recentInterviews.map((interview) => (
                                                <div
                                                    key={interview.id}
                                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between gap-2">
                                                        <div className="flex items-center gap-2.5 min-w-0">
                                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold text-xs">
                                                                {interview.candidate_name ? interview.candidate_name.charAt(0).toUpperCase() : 'C'}
                                                            </div>
                                                            <span className="font-semibold text-sm text-foreground truncate">{interview.candidate_name}</span>
                                                        </div>
                                                        <BadgeUI className={getStatusBadgeClass(interview.status)}>
                                                            {getStatusText(interview.status)}
                                                        </BadgeUI>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-2 text-xs">
                                                        <RandomBadgeUI name={interview.job_title} />
                                                        <div className="flex items-center gap-1.5 text-muted-foreground shrink-0">
                                                            <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                                            <span>{interview.scheduled_date ? formatDate(interview.scheduled_date) : '-'}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-8 text-center">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Calendar className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No recent interviews')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Interviews assigned to you will appear here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Recent Onboardings Card */}
                    {canManageOnboardings && (
                        <Card className="shadow-xs border-gray-200/80 dark:border-gray-700/60 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                            <UserCheck className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Recent Onboardings')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('New hire buddy and onboarding assignments')}</CardDescription>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.candidate-onboardings.index'))}
                                    >
                                        {t('View All')}
                                        <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                    </Button>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {dashboardData?.recentActivities?.recentOnboardings && dashboardData.recentActivities.recentOnboardings.length > 0 ? (
                                        <div className="space-y-3">
                                            {dashboardData.recentActivities.recentOnboardings.map((onboarding) => (
                                                <div
                                                    key={onboarding.id}
                                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between gap-2">
                                                        <div className="flex items-center gap-2.5 min-w-0">
                                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-700 dark:text-blue-400 font-semibold text-xs">
                                                                {onboarding.candidate_name ? onboarding.candidate_name.charAt(0).toUpperCase() : 'C'}
                                                            </div>
                                                            <span className="font-semibold text-sm text-foreground truncate">{onboarding.candidate_name}</span>
                                                        </div>
                                                        <BadgeUI className={getStatusBadgeClass(onboarding.status)}>
                                                            {getStatusText(onboarding.status)}
                                                        </BadgeUI>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-2 text-xs">
                                                        <RandomBadgeUI name={onboarding.checklist_name} />
                                                        <div className="flex items-center gap-1.5 text-muted-foreground shrink-0">
                                                            <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                                            <span>{onboarding.start_date ? formatDate(onboarding.start_date) : '-'}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-8 text-center">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Users className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No recent onboardings')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('New hire checklists assigned to you will appear here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {/* Task Progress Summary */}
            {(canManageInterviews || canManageOnboardings) && (
                <Card className="shadow-xs border-gray-200/80 dark:border-gray-700/60 mb-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50">
                                <Activity className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold">{t('My Task Progress')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5">{t('Overview of interview and onboarding execution')}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-5">
                        <div className={`grid grid-cols-1 ${canManageInterviews && canManageOnboardings ? 'md:grid-cols-2' : ''} gap-4`}>
                            {/* Interview Tasks Progress */}
                            {canManageInterviews && (
                                <div className="p-4 rounded-xl border border-border/80 bg-card/60 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                                <Calendar className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">{t('Interview Sessions')}</p>
                                                <p className="text-xs text-muted-foreground">{dashboardData?.overview?.assignedInterviews || 0} {t('assigned total')}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <BadgeUI className="bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400">
                                                {dashboardData?.taskStatus?.pendingInterviews || 0} {t('Pending')}
                                            </BadgeUI>
                                            <BadgeUI className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400">
                                                {dashboardData?.taskStatus?.completedInterviews || 0} {t('Done')}
                                            </BadgeUI>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[11px] text-muted-foreground">
                                            <span>{t('Completion')}</span>
                                            <span className="font-semibold text-foreground">{interviewCompletionRate}%</span>
                                        </div>
                                        <div className="w-full bg-muted/60 rounded-full h-2 overflow-hidden">
                                            <div className="bg-emerald-500 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, interviewCompletionRate))}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Onboarding Tasks Progress */}
                            {canManageOnboardings && (
                                <div className="p-4 rounded-xl border border-border/80 bg-card/60 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                                <UserCheck className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">{t('Onboarding Checklists')}</p>
                                                <p className="text-xs text-muted-foreground">{dashboardData?.overview?.assignedOnboardings || 0} {t('assigned total')}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <BadgeUI className="bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400">
                                                {dashboardData?.taskStatus?.pendingOnboardings || 0} {t('Pending')}
                                            </BadgeUI>
                                            <BadgeUI className="bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400">
                                                {dashboardData?.taskStatus?.completedOnboardings || 0} {t('Done')}
                                            </BadgeUI>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[11px] text-muted-foreground">
                                            <span>{t('Completion')}</span>
                                            <span className="font-semibold text-foreground">{onboardingCompletionRate}%</span>
                                        </div>
                                        <div className="w-full bg-muted/60 rounded-full h-2 overflow-hidden">
                                            <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, onboardingCompletionRate))}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Staff Interview Calendar */}
            {canManageInterviews && (
                <Card className="shadow-xs border-gray-200/80 dark:border-gray-700/60">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                <CalendarDays className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold">{t('My Interview Calendar')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5">{t('Your scheduled candidate interview timetable')}</CardDescription>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                            onClick={() => router.visit(route('recruitment.interviews.index'))}
                        >
                            {t('View All')}
                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                        </Button>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <CalendarView
                            events={calendarEventsFormatted}
                            height={400}
                        />
                    </CardContent>
                </Card>
            )}
        </AuthenticatedLayout>
    );
}