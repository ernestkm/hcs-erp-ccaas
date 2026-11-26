import React, { useMemo } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';
import { Button } from '@/components/ui/button';
import StatCard, { StatCardColor } from '@/components/stat-card';
import CalendarView from "@/components/calendar-view";
import {
    Users,
    UserCheck,
    UserX,
    Clock,
    Calendar,
    CalendarDays,
    Briefcase,
    Building,
    TrendingUp,
    TrendingDown,
    AlertTriangle,
    FileText,
    CreditCard,
    ChevronRight,
    Target,
    Activity,
    CheckCircle2,
    type LucideIcon
} from 'lucide-react';
import { getImagePath, formatDate, formatTime, formatDateTime } from '@/utils/helpers';

interface HrmProps {
    message?: string;
    stats?: {
        total_employees?: number;
        present_today?: number;
        absent_today?: number;
        absent_yesterday?: number;
        on_leave?: number;
        pending_leaves?: number;
        total_branches?: number;
        total_departments?: number;
        total_promotions?: number;
        terminations?: number;
        department_distribution?: Array<{
            name: string;
            value: number;
        }>;
        calendar_events?: Array<{
            id: number;
            title: string;
            startDate: string;
            endDate: string;
            time: string;
            description: string;
            type: string;
            color: string;
        }>;
        recent_leave_applications?: Array<{
            id: number;
            employee_name: string;
            leave_type: string;
            start_date: string;
            end_date: string;
            total_days: number;
            status: string;
            created_at: string;
        }>;
        recent_announcements?: Array<{
            id: number;
            title: string;
            description: string;
            created_at: string;
        }>;
        employees_on_leave_today?: Array<{
            name: string;
            leave_type: string;
            days: number;
            profile?: string;
        }>;
        employees_without_attendance?: Array<{
            name: string;
            employee_id?: string;
            department?: string;
            profile?: string;
        }>;
    };
}

export default function HrmIndex({ message, stats }: HrmProps) {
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

    const canManageEmployees = hasPermission('manage-employees') || hasPermission('view-employees') || hasPermission('manage-any-employees') || hasPermission('manage-own-employees');
    const canManageAttendances = hasPermission('manage-attendances') || hasPermission('view-attendances') || hasPermission('manage-any-attendances') || hasPermission('manage-own-attendances');
    const canManageLeaves = hasPermission('manage-leave-applications') || hasPermission('view-leave-applications') || hasPermission('manage-any-leave-applications') || hasPermission('manage-own-leave-applications');
    const canManageBranches = hasPermission('manage-branches') || hasPermission('manage-any-branches') || hasPermission('manage-own-branches');
    const canManageDepartments = hasPermission('manage-departments') || hasPermission('manage-any-departments') || hasPermission('manage-own-departments');
    const canManagePromotions = hasPermission('manage-promotions') || hasPermission('view-promotions') || hasPermission('manage-any-promotions') || hasPermission('manage-own-promotions');
    const canManageTerminations = hasPermission('manage-terminations') || hasPermission('view-terminations') || hasPermission('manage-any-terminations') || hasPermission('manage-own-terminations');
    const canManagePayroll = hasPermission('manage-payslip') || hasPermission('manage-set-salary') || hasPermission('manage-any-payslip') || hasPermission('manage-own-payslip') || hasPermission('pay-payslip') || hasPermission('manage-any-set-salary') || hasPermission('manage-own-set-salary') || hasPermission('view-set-salary');
    const canManageHolidays = hasPermission('manage-holidays') || hasPermission('view-holidays') || hasPermission('manage-any-holidays') || hasPermission('manage-own-holidays');
    const canManageEvents = hasPermission('manage-events') || hasPermission('view-events') || hasPermission('view-event-calendar') || hasPermission('manage-any-events') || hasPermission('manage-own-events');
    const canManageAnnouncements = hasPermission('manage-announcements') || hasPermission('view-announcements') || hasPermission('manage-any-announcements') || hasPermission('manage-own-announcements');
    const canManageWarnings = hasPermission('manage-warnings') || hasPermission('view-warnings') || hasPermission('manage-any-warnings') || hasPermission('manage-own-warnings');
    const canManageResignations = hasPermission('manage-resignations') || hasPermission('view-resignations') || hasPermission('manage-any-resignations') || hasPermission('manage-own-resignations');

    const canCreateEmployee = (hasPermission('create-employees') || hasPermission('manage-employees') || hasPermission('manage-any-employees'));
    const canMarkAttendance = (hasPermission('create-attendances') || hasPermission('manage-attendances') || hasPermission('clock-in'));
    const canApplyLeave = (hasPermission('create-leave-applications') || hasPermission('manage-leave-applications'));
    const canProcessPayroll = (hasPermission('manage-payslip') || hasPermission('pay-payslip') || hasPermission('manage-set-salary') || hasPermission('create-payrolls'));
    const canCreatePromotion = (hasPermission('create-promotions') || hasPermission('manage-promotions'));
    const canCreateResignation = (hasPermission('create-resignations') || hasPermission('manage-resignations'));
    const canCreateHoliday = (hasPermission('create-holidays') || hasPermission('manage-holidays'));
    const canCreateWarning = (hasPermission('create-warnings') || hasPermission('manage-warnings'));

    const hasAnyQuickAction = canCreateEmployee || canMarkAttendance || canApplyLeave || canProcessPayroll || canCreatePromotion || canCreateResignation || canCreateHoliday || canCreateWarning;
    const canViewCalendar = canManageEvents || canManageHolidays;
    const canViewRightActivities = canManageLeaves || canManageAnnouncements;

    const totalEmployeesCount = stats?.total_employees || 0;
    const presentTodayCount = stats?.present_today || 0;
    const attendancePercentage = totalEmployeesCount > 0 ? ((presentTodayCount / totalEmployeesCount) * 100).toFixed(0) : '0';

    const primaryStatsList: Array<{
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
            id: 'employees',
            show: canManageEmployees,
            title: t('Total Employees'),
            value: totalEmployeesCount,
            subtitle: t('Active employees'),
            icon: Users,
            url: canManageEmployees ? route('hrm.employees.index') : undefined,
            color: 'blue'
        },
        {
            id: 'present',
            show: canManageAttendances,
            title: t('Present Today'),
            value: presentTodayCount,
            subtitle: `${totalEmployeesCount > 0 ? ((presentTodayCount / totalEmployeesCount) * 100).toFixed(1) : 0}% ${t('attendance rate')}`,
            icon: UserCheck,
            url: canManageAttendances ? route('hrm.attendances.index') : undefined,
            color: 'emerald'
        },
        {
            id: 'absent',
            show: canManageAttendances,
            title: t('Absent Today'),
            value: stats?.absent_today || 0,
            subtitle: `${(stats?.absent_today || 0) - (stats?.absent_yesterday || 0) > 0 ? '+' : ''}${(stats?.absent_today || 0) - (stats?.absent_yesterday || 0)} ${t('from yesterday')}`,
            icon: UserX,
            url: canManageAttendances ? route('hrm.attendances.index') : undefined,
            color: 'rose'
        },
        {
            id: 'leave',
            show: canManageLeaves,
            title: t('On Leave'),
            value: stats?.on_leave || 0,
            subtitle: `${stats?.pending_leaves || 0} ${t('pending approvals')}`,
            icon: Calendar,
            url: canManageLeaves ? route('hrm.leave-applications.index') : undefined,
            color: 'amber'
        }
    ];

    const secondaryStatsList: Array<{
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
            id: 'branches',
            show: canManageBranches,
            title: t('Total Branch'),
            value: stats?.total_branches || 0,
            subtitle: t('Active branches'),
            icon: Building,
            url: canManageBranches ? route('hrm.branches.index') : undefined,
            color: 'teal'
        },
        {
            id: 'departments',
            show: canManageDepartments,
            title: t('Total Department'),
            value: stats?.total_departments || 0,
            subtitle: t('Across all branches'),
            icon: Briefcase,
            url: canManageDepartments ? route('hrm.departments.index') : undefined,
            color: 'purple'
        },
        {
            id: 'promotions',
            show: canManagePromotions,
            title: t('Total Promotions'),
            value: stats?.total_promotions || 0,
            subtitle: t('This year'),
            icon: TrendingUp,
            url: canManagePromotions ? route('hrm.promotions.index') : undefined,
            color: 'emerald'
        },
        {
            id: 'terminations',
            show: canManageTerminations,
            title: t('Terminations'),
            value: stats?.terminations || 0,
            subtitle: t('This month'),
            icon: TrendingDown,
            url: canManageTerminations ? route('hrm.terminations.index') : undefined,
            color: 'rose'
        }
    ];

    const visiblePrimaryStats = primaryStatsList.filter(item => item.show);
    const visibleSecondaryStats = secondaryStatsList.filter(item => item.show);

    const getLeaveStatusBadgeClass = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'pending':
                return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-500/20';
            case 'approved':
                return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20';
            case 'rejected':
                return 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20';
            default:
                return 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-500/20';
        }
    };

    const deptColors = ['#3b82f6', '#10b77f', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316', '#84cc16'];
    const avatarColors = ['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500', 'bg-rose-500', 'bg-indigo-500'];

    const renderCalendarCard = (customClass = '') => (
        <Card className={`${customClass} shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between`.trim()}>
            <div>
                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                            <CalendarDays className="h-4 w-4" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold">{t('Events & Holidays Calendar')}</CardTitle>
                            <CardDescription className="text-xs mt-0.5">{t('Scheduled corporate events and company holidays')}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="pt-4">
                    <CalendarView
                        events={stats?.calendar_events || []}
                        height={420}
                    />
                </CardContent>
            </div>
        </Card>
    );

    const renderLeaveApplicationsCard = () => (
        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
            <div>
                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                            <Calendar className="h-4 w-4" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold">{t('Recent Leave Applications')}</CardTitle>
                            <CardDescription className="text-xs mt-0.5">{t('Latest employee leave requests')}</CardDescription>
                        </div>
                    </div>
                    {canManageLeaves && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                            onClick={() => router.visit(route('hrm.leave-applications.index'))}
                        >
                            {t('View All')}
                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                        </Button>
                    )}
                </CardHeader>
                <CardContent className="pt-4">
                    {stats?.recent_leave_applications && stats.recent_leave_applications.length > 0 ? (
                        <div className="space-y-3 h-[300px] overflow-y-auto pr-0.5">
                            {stats.recent_leave_applications.map((leave, index) => (
                                <div
                                    key={index}
                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2 transition-colors"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-semibold text-sm text-foreground truncate">{leave.employee_name}</span>
                                        <BadgeUI className={getLeaveStatusBadgeClass(leave.status)}>
                                            {t(leave.status.charAt(0).toUpperCase() + leave.status.slice(1))}
                                        </BadgeUI>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <span>{leave.leave_type}</span>
                                        <span>{leave.total_days} {t('day')}{leave.total_days > 1 ? 's' : ''}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-0.5">
                                        <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                        <span>
                                            {leave.start_date === leave.end_date
                                                ? formatDate(leave.start_date)
                                                : `${formatDate(leave.start_date)} - ${formatDate(leave.end_date)}`
                                            }
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-1 h-[300px] flex-col items-center justify-center text-center p-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                <Calendar className="h-6 w-6 opacity-60" />
                            </div>
                            <p className="text-sm font-semibold text-foreground">{t('No recent leave applications')}</p>
                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                {t('Recent requests submitted by staff will appear here')}
                            </p>
                        </div>
                    )}
                </CardContent>
            </div>
        </Card>
    );

    const renderAnnouncementsCard = () => (
        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
            <div>
                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                            <FileText className="h-4 w-4" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold">{t('Announcements')}</CardTitle>
                            <CardDescription className="text-xs mt-0.5">{t('Official workplace announcements')}</CardDescription>
                        </div>
                    </div>
                    {canManageAnnouncements && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                            onClick={() => router.visit(route('hrm.announcements.index'))}
                        >
                            {t('View All')}
                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                        </Button>
                    )}
                </CardHeader>
                <CardContent className="pt-4">
                    {stats?.recent_announcements && stats.recent_announcements.length > 0 ? (
                        <div className="space-y-3 h-[300px] overflow-y-auto pr-0.5">
                            {stats.recent_announcements.map((announcement, index) => (
                                <div
                                    key={index}
                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2 transition-colors"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-semibold text-sm text-foreground truncate">{announcement.title}</span>
                                        <BadgeUI className="bg-primary/10 text-primary ring-primary/20 dark:bg-primary/20 dark:text-primary dark:ring-primary/30 shrink-0">
                                            {t('Notice')}
                                        </BadgeUI>
                                    </div>
                                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{announcement.description}</p>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-0.5">
                                        <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                        <span>{formatDate(announcement.created_at)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-1 h-[300px] flex-col items-center justify-center text-center p-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                <FileText className="h-6 w-6 opacity-60" />
                            </div>
                            <p className="text-sm font-semibold text-foreground">{t('No active announcements')}</p>
                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                {t('Company-wide announcements will appear here')}
                            </p>
                        </div>
                    )}
                </CardContent>
            </div>
        </Card>
    );

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('HRM Dashboard') }]}
            pageTitle={t('HRM Dashboard')}
            pageDescription={t('Overview of workforce statistics, attendance, leave requests, and payroll.')}
        >
            <Head title={t('HRM Dashboard')} />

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
                    {/* Left: HRM Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Users}>
                            {t('Hrm Management')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('HRM')}</span> {t('Dashboard')}
                        </h1>
                        {(canManageEmployees ||
                            canManageAttendances ||
                            canManageLeaves ||
                            canManagePayroll ||
                            canManageDepartments) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {canManageEmployees && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('hrm.employees.index'))}
                                    >
                                        <Users className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Employees')}</span>
                                    </Button>
                                )}
                                {canManageAttendances && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('hrm.attendances.index'))}
                                    >
                                        <UserCheck className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Attendance')}</span>
                                    </Button>
                                )}
                                {canManageLeaves && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('hrm.leave-applications.index'))}
                                    >
                                        <Calendar className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Leaves')}</span>
                                    </Button>
                                )}
                                {canManagePayroll && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('hrm.payrolls.index'))}
                                    >
                                        <CreditCard className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Payroll')}</span>
                                    </Button>
                                )}
                                {canManageDepartments && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('hrm.departments.index'))}
                                    >
                                        <Briefcase className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Departments')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Attendance Rate KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {canManageAttendances && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">{t('Attendance Rate')}</span>
                                    <BadgeUI
                                        className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                        icon={Target}
                                    >
                                        {t('Today')}
                                    </BadgeUI>
                                </div>
                                <div className="text-xl font-bold text-primary">
                                    {attendancePercentage}%
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                    {presentTodayCount} / {totalEmployeesCount} {t('present today')}
                                </div>
                            </div>
                        )}

                        {/* HRM Team Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 250 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="hrm-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="hrm-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <filter id="hrm-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                </defs>

                                <ellipse cx="125" cy="70" rx="95" ry="52" fill="url(#hrm-ambient-glow)" />
                                <ellipse cx="125" cy="124" rx="95" ry="6.5" fill={primaryColor} fillOpacity="0.18" />

                                {/* Organization Structure / Team Board */}
                                <g transform="translate(35, 18)" filter="url(#hrm-shadow)">
                                    <rect x="0" y="4" width="98" height="92" rx="10" fill="#ffffff" />
                                    <rect x="0" y="4" width="98" height="92" rx="10" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />

                                    {/* Header pill */}
                                    <rect x="10" y="14" width="30" height="4" rx="2" fill={primaryColor} />
                                    <rect x="74" y="14" width="14" height="4" rx="2" fill="#10b77f" fillOpacity="0.8" />

                                    {/* Top Manager Card Node */}
                                    <rect x="33" y="26" width="32" height="18" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.75" />
                                    <circle cx="41" cy="35" r="4.5" fill={primaryColor} fillOpacity="0.8" />
                                    <rect x="49" y="32" width="12" height="2.5" rx="1" fill="#334155" />
                                    <rect x="49" y="36.5" width="8" height="2" rx="1" fill="#94a3b8" />

                                    {/* Connection Lines */}
                                    <path d="M 49 44 L 49 50 M 24 50 L 74 50 M 24 50 L 24 56 M 74 50 L 74 56" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" fill="none" />

                                    {/* Sub-Team Member 1 */}
                                    <rect x="10" y="56" width="28" height="16" rx="3.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.75" />
                                    <circle cx="17" cy="64" r="3.5" fill="#10b77f" />
                                    <rect x="23" y="62" width="11" height="2" rx="1" fill="#334155" />
                                    <rect x="23" y="65.5" width="7" height="1.5" rx="0.75" fill="#94a3b8" />

                                    {/* Sub-Team Member 2 */}
                                    <rect x="60" y="56" width="28" height="16" rx="3.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.75" />
                                    <circle cx="67" cy="64" r="3.5" fill="#3b82f6" />
                                    <rect x="73" y="62" width="11" height="2" rx="1" fill="#334155" />
                                    <rect x="73" y="65.5" width="7" height="1.5" rx="0.75" fill="#94a3b8" />

                                    {/* Bottom Indicator */}
                                    <rect x="12" y="82" width="74" height="3.5" rx="1.75" fill="#e2e8f0" />
                                    <rect x="12" y="82" width="54" height="3.5" rx="1.75" fill="url(#hrm-primary-grad)" />
                                </g>

                                {/* Floating Attendance Badge */}
                                <g transform="translate(148, 30)" filter="url(#hrm-shadow)">
                                    <rect width="72" height="64" rx="10" fill="#1e293b" />
                                    <rect width="72" height="64" rx="10" stroke="#475569" strokeWidth="1" fill="none" />

                                    {/* Circular Progress Gauge */}
                                    <circle cx="36" cy="32" r="18" stroke="#334155" strokeWidth="3.5" fill="none" />
                                    <circle
                                        cx="36"
                                        cy="32"
                                        r="18"
                                        stroke={primaryColor}
                                        strokeWidth="3.5"
                                        strokeDasharray="113"
                                        strokeDashoffset="24"
                                        strokeLinecap="round"
                                        fill="none"
                                    />
                                    <text x="36" y="35" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle">92%</text>

                                    <rect x="14" y="54" width="44" height="2.5" rx="1.25" fill="#64748b" />
                                </g>

                                {/* Floating Mini Checkmark Pill */}
                                <g transform="translate(192, 16)" filter="url(#hrm-shadow)">
                                    <rect width="46" height="24" rx="6" fill="#ffffff" />
                                    <rect width="46" height="24" rx="6" stroke="#10b77f" strokeOpacity="0.4" strokeWidth="1" fill="none" />
                                    <circle cx="12" cy="12" r="5" fill="#d1fae5" />
                                    <path d="M 9.5 12 L 11.5 14 L 14.5 10" stroke="#059669" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                    <text x="21" y="15" fill="#059669" fontSize="7" fontWeight="bold">ACTIVE</text>
                                </g>

                                <circle cx="28" cy="36" r="2.5" fill={primaryColor} opacity="0.6" />
                                <circle cx="228" cy="78" r="2.5" fill="#10b77f" opacity="0.8" />
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Primary Workforce Stats Cards */}
            {visiblePrimaryStats.length > 0 && (
                <div className={`grid grid-cols-1 ${visiblePrimaryStats.length === 2 ? 'sm:grid-cols-2' : visiblePrimaryStats.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : visiblePrimaryStats.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : ''} gap-4 sm:gap-6 mb-6`}>
                    {visiblePrimaryStats.map((item) => (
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

            {/* Secondary Organization Stats Cards */}
            {visibleSecondaryStats.length > 0 && (
                <div className={`grid grid-cols-1 ${visibleSecondaryStats.length === 2 ? 'sm:grid-cols-2' : visibleSecondaryStats.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : visibleSecondaryStats.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : ''} gap-4 sm:gap-6 mb-6`}>
                    {visibleSecondaryStats.map((item) => (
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

            {/* Middle Section: Department Distribution & Quick Actions */}
            {(canManageDepartments || hasAnyQuickAction) && (
                <div className={`grid grid-cols-1 ${canManageDepartments && hasAnyQuickAction ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Department Distribution */}
                    {canManageDepartments && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                            <Building className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Department Distribution')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Workforce allocation across departments')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {stats?.department_distribution && stats.department_distribution.length > 0 ? (
                                        <div className="space-y-3.5 h-[380px] overflow-y-auto pr-0.5">
                                            {stats.department_distribution.map((dept, index) => {
                                                const maxValue = Math.max(...(stats?.department_distribution?.map(d => d.value) || [1]), 1);
                                                const percentage = Math.min(100, Math.round((dept.value / maxValue) * 100));

                                                return (
                                                    <div
                                                        key={index}
                                                        className="p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2 transition-colors"
                                                    >
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="font-semibold text-sm text-foreground truncate">{dept.name}</span>
                                                            <BadgeUI className="bg-primary/10 text-primary ring-primary/20 dark:bg-primary/20 dark:text-primary dark:ring-primary/30">
                                                                {dept.value} {t('members')}
                                                            </BadgeUI>
                                                        </div>
                                                        <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                                                            <div
                                                                className="h-1.5 rounded-full transition-all duration-500"
                                                                style={{
                                                                    width: `${percentage}%`,
                                                                    backgroundColor: deptColors[index % deptColors.length]
                                                                }}
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                                                            <span>{t('Capacity share')}</span>
                                                            <span className="font-semibold text-foreground">{percentage}%</span>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 h-[380px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Building className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No departments found')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Department distribution will appear here once configured')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Quick Actions */}
                    {hasAnyQuickAction && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50">
                                            <Briefcase className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Quick Actions')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Frequently used human resources actions')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    <div className="space-y-2.5 h-[380px] overflow-y-auto pr-0.5">
                                        {canCreateEmployee && (
                                            <div
                                                onClick={() => router.visit(route('hrm.employees.create'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50 group-hover:scale-105 transition-transform">
                                                        <Users className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Add New Employee')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}

                                        {canMarkAttendance && (
                                            <div
                                                onClick={() => router.visit(route('hrm.attendances.index'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50 group-hover:scale-105 transition-transform">
                                                        <Clock className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Mark Attendance')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}

                                        {canApplyLeave && (
                                            <div
                                                onClick={() => router.visit(route('hrm.leave-applications.index'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50 group-hover:scale-105 transition-transform">
                                                        <Calendar className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Apply for Leave')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}

                                        {canProcessPayroll && (
                                            <div
                                                onClick={() => router.visit(route('hrm.payrolls.index'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50 group-hover:scale-105 transition-transform">
                                                        <CreditCard className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Process Payroll')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}

                                        {canCreatePromotion && (
                                            <div
                                                onClick={() => router.visit(route('hrm.promotions.index'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 border border-teal-200/60 dark:border-teal-800/50 group-hover:scale-105 transition-transform">
                                                        <TrendingUp className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Create Promotion')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}

                                        {canCreateResignation && (
                                            <div
                                                onClick={() => router.visit(route('hrm.resignations.index'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50 group-hover:scale-105 transition-transform">
                                                        <TrendingDown className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Create Resignation')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}

                                        {canCreateHoliday && (
                                            <div
                                                onClick={() => router.visit(route('hrm.holidays.index'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/50 group-hover:scale-105 transition-transform">
                                                        <CalendarDays className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Create Holiday')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}

                                        {canCreateWarning && (
                                            <div
                                                onClick={() => router.visit(route('hrm.warnings.index'))}
                                                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50 group-hover:scale-105 transition-transform">
                                                        <AlertTriangle className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-foreground">{t('Create Warning')}</span>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all rtl:rotate-180" />
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {/* Employee Status Section: Leave & Missing Attendance */}
            {(canManageLeaves || canManageAttendances) && (
                <div className={`grid grid-cols-1 ${canManageLeaves && canManageAttendances ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Employees on Leave Today */}
                    {canManageLeaves && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50">
                                            <Calendar className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Employees on Leave')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Approved leave requests active today')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {stats?.employees_on_leave_today && stats.employees_on_leave_today.length > 0 ? (
                                        <div className="space-y-3 h-[380px] overflow-y-auto pr-0.5">
                                            {stats.employees_on_leave_today.map((employee, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="h-9 w-9 rounded-full overflow-hidden bg-muted flex items-center justify-center shrink-0 ring-1 ring-border">
                                                            {employee.profile ? (
                                                                <img
                                                                    src={getImagePath(employee.profile)}
                                                                    alt={employee.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className={`h-full w-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white text-xs font-semibold`}>
                                                                    {employee.name.charAt(0).toUpperCase()}
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-semibold text-foreground truncate">{employee.name}</p>
                                                            <div className="mt-0.5">
                                                                <RandomBadgeUI name={employee.leave_type} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <BadgeUI className="bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-500/20 shrink-0">
                                                        {employee.days} {t('days')}
                                                    </BadgeUI>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 h-[380px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Calendar className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No employees on leave today')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Approved leave schedules will show here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Employees Without Attendance */}
                    {canManageAttendances && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                                            <UserX className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Missing Attendance Today')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Employees who have not clocked in today')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {stats?.employees_without_attendance && stats.employees_without_attendance.length > 0 ? (
                                        <div className="space-y-3 h-[380px] overflow-y-auto pr-0.5">
                                            {stats.employees_without_attendance.map((employee, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="h-9 w-9 rounded-full overflow-hidden bg-muted flex items-center justify-center shrink-0 ring-1 ring-border">
                                                            {employee.profile ? (
                                                                <img
                                                                    src={getImagePath(employee.profile)}
                                                                    alt={employee.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className={`h-full w-full ${avatarColors[(index + 3) % avatarColors.length]} flex items-center justify-center text-white text-xs font-semibold`}>
                                                                    {employee.name.charAt(0).toUpperCase()}
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-semibold text-foreground truncate">{employee.name}</p>
                                                            <p className="text-xs text-muted-foreground truncate">{employee.employee_id || employee.department || t('Staff member')}</p>
                                                        </div>
                                                    </div>
                                                    <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20 shrink-0">
                                                        {t('Not clocked in')}
                                                    </BadgeUI>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 h-[380px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <UserCheck className="h-6 w-6 opacity-60 text-emerald-600" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('All employees marked attendance')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Complete attendance recorded for all scheduled employees')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {/* Calendar and Recent Activities */}
            {(canViewCalendar || canViewRightActivities) && (
                canViewCalendar && canViewRightActivities ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
                        {renderCalendarCard('lg:col-span-8')}
                        <div className="lg:col-span-4 space-y-6">
                            {canManageLeaves && renderLeaveApplicationsCard()}
                            {canManageAnnouncements && renderAnnouncementsCard()}
                        </div>
                    </div>
                ) : canViewCalendar ? (
                    <div className="mb-6">
                        {renderCalendarCard('w-full')}
                    </div>
                ) : (
                    <div className={`grid grid-cols-1 ${canManageLeaves && canManageAnnouncements ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                        {canManageLeaves && renderLeaveApplicationsCard()}
                        {canManageAnnouncements && renderAnnouncementsCard()}
                    </div>
                )
            )}
        </AuthenticatedLayout>
    );
}