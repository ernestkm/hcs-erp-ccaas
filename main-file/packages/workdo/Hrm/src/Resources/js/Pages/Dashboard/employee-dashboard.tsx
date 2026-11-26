import React, { useState, useEffect, useMemo } from 'react';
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
    Clock,
    Calendar,
    CalendarDays,
    FileText,
    User as UserIcon,
    CheckCircle,
    CheckCircle2,
    XCircle,
    AlertCircle,
    TrendingUp,
    Award,
    Play,
    Square,
    Shield,
    MessageSquare,
    ChevronRight,
    Target,
    type LucideIcon
} from 'lucide-react';
import { formatDate, formatTime, formatDateTime } from '@/utils/helpers';

interface EmployeeDashboardProps {
    message?: string;
    auth?: any;
    stats?: {
        my_attendance?: number;
        total_approved_leave_year?: number;
        total_approved_leave_month?: number;
        pending_requests?: number;
        total_absent_days?: number;
        total_awards?: number;
        total_warnings?: number;
        total_complaints?: number;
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
        recent_announcements?: Array<{
            id: number;
            title: string;
            description: string;
            created_at: string;
        }>;
        recent_leave_applications?: Array<{
            id: number;
            leave_type: string;
            start_date: string;
            end_date: string;
            total_days: number;
            status: string;
            created_at: string;
        }>;
        recent_awards?: Array<{
            id: number;
            award_type: string;
            award_date: string;
            created_at: string;
        }>;
        recent_warnings?: Array<{
            id: number;
            warning_type: string;
            warning_date: string;
            created_at: string;
        }>;
        attendance_data?: {
            is_clocked_in?: boolean;
            clock_in_time?: string | null;
            clock_out_time?: string | null;
            total_working_hours?: string | null;
            can_clock?: boolean;
            shift_start_time?: string | null;
            shift_end_time?: string | null;
            is_on_leave?: boolean;
            is_holiday?: boolean;
            is_non_working_day?: boolean;
        };
        recent_attendance?: Array<{
            date: string;
            clock_in?: string | null;
            clock_out?: string | null;
            status?: string;
            total_hour?: number | string | null;
        }>;
    };
}

export default function EmployeeDashboard({ message, stats }: EmployeeDashboardProps) {
    const { t } = useTranslation();
    const { adminAllSetting, companyAllSetting, auth } = usePage().props as any;

    const [isClockedIn, setIsClockedIn] = useState(stats?.attendance_data?.is_clocked_in || false);
    const [clockTime, setClockTime] = useState(stats?.attendance_data?.is_clocked_in ? stats?.attendance_data?.clock_in_time : '--:--');
    const [clockInTime, setClockInTime] = useState(stats?.attendance_data?.clock_in_time || '');
    const [clockOutTime, setClockOutTime] = useState(stats?.attendance_data?.clock_out_time || '');
    const [totalWorkingHours, setTotalWorkingHours] = useState(stats?.attendance_data?.total_working_hours || '');

    useEffect(() => {
        const attendanceData = stats?.attendance_data;
        if (attendanceData) {
            setIsClockedIn(Boolean(attendanceData.is_clocked_in));
            setClockTime(attendanceData.is_clocked_in ? attendanceData.clock_in_time : '--:--');
            setClockInTime(attendanceData.clock_in_time || '');
            setClockOutTime(attendanceData.clock_out_time || '');
            setTotalWorkingHours(attendanceData.total_working_hours || '');
        }
    }, [stats?.attendance_data]);

    const handleClockAction = () => {
        const endpoint = isClockedIn ? route('hrm.attendances.clock-out') : route('hrm.attendances.clock-in');
        router.post(endpoint, {}, {
            onSuccess: () => {
                fetch(route('hrm.attendances.clock-status'))
                    .then(response => response.json())
                    .then(data => {
                        setIsClockedIn(Boolean(data.is_clocked_in));
                        setClockTime(data.is_clocked_in ? data.clock_in_time : '--:--');
                        setClockInTime(data.clock_in_time || '');
                        setClockOutTime(data.clock_out_time || '');
                        setTotalWorkingHours(data.total_working_hours || '');
                    });
            }
        });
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

    const canClockIn = hasPermission('clock-in');
    const canClockOut = hasPermission('clock-out');
    const canManageAttendances = hasPermission('manage-attendances') || hasPermission('view-attendances') || hasPermission('manage-own-attendances') || hasPermission('manage-any-attendances');
    const canManageLeaves = hasPermission('manage-leave-applications') || hasPermission('view-leave-applications') || hasPermission('manage-own-leave-applications') || hasPermission('manage-any-leave-applications');
    const canManageAwards = hasPermission('manage-awards') || hasPermission('view-awards') || hasPermission('manage-own-awards') || hasPermission('manage-any-awards');
    const canManageWarnings = hasPermission('manage-warnings') || hasPermission('view-warnings') || hasPermission('manage-own-warnings') || hasPermission('manage-any-warnings');
    const canManageComplaints = hasPermission('manage-complaints') || hasPermission('view-complaints') || hasPermission('manage-own-complaints') || hasPermission('manage-any-complaints');
    const canManageHolidays = hasPermission('manage-holidays') || hasPermission('view-holidays') || hasPermission('manage-own-holidays') || hasPermission('manage-any-holidays');
    const canManageEvents = hasPermission('manage-events') || hasPermission('view-events') || hasPermission('view-event-calendar') || hasPermission('manage-own-events') || hasPermission('manage-any-events');
    const canManageAnnouncements = hasPermission('manage-announcements') || hasPermission('view-announcements') || hasPermission('manage-own-announcements') || hasPermission('manage-any-announcements');

    const canViewCalendar = canManageEvents || canManageHolidays;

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
                id: 'attendance',
                show: canManageAttendances,
                title: t('My Attendance'),
                value: stats?.my_attendance || 0,
                subtitle: t('Days this month'),
                icon: Clock,
                url: canManageAttendances ? route('hrm.attendances.index') : undefined,
                color: 'blue'
            },
            {
                id: 'leave',
                show: canManageLeaves,
                title: t('Approved Leave'),
                value: stats?.total_approved_leave_month || 0,
                subtitle: t('Current month leave'),
                icon: Calendar,
                url: canManageLeaves ? route('hrm.leave-applications.index') : undefined,
                color: 'emerald'
            },
            {
                id: 'pending',
                show: canManageLeaves,
                title: t('Pending Requests'),
                value: stats?.pending_requests || 0,
                subtitle: t('Awaiting approval'),
                icon: AlertCircle,
                url: canManageLeaves ? route('hrm.leave-applications.index') : undefined,
                color: 'amber'
            },
            {
                id: 'absent',
                show: canManageAttendances,
                title: t('Absent Days'),
                value: stats?.total_absent_days || 0,
                subtitle: t('This month'),
                icon: XCircle,
                url: canManageAttendances ? route('hrm.attendances.index') : undefined,
                color: 'rose'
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
                id: 'awards',
                show: canManageAwards,
                title: t('Total Awards'),
                value: stats?.total_awards || 0,
                subtitle: t('This month'),
                icon: Award,
                url: canManageAwards ? route('hrm.awards.index') : undefined,
                color: 'emerald'
            },
            {
                id: 'warnings',
                show: canManageWarnings,
                title: t('Total Warnings'),
                value: stats?.total_warnings || 0,
                subtitle: t('This year'),
                icon: Shield,
                url: canManageWarnings ? route('hrm.warnings.index') : undefined,
                color: 'amber'
            },
            {
                id: 'complaints',
                show: canManageComplaints,
                title: t('Total Complaints'),
                value: stats?.total_complaints || 0,
                subtitle: t('This year'),
                icon: MessageSquare,
                url: canManageComplaints ? route('hrm.complaints.index') : undefined,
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

    const getAttendanceStatusBadgeClass = (status?: string) => {
        switch (status?.toLowerCase()) {
            case 'present':
                return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20';
            case 'absent':
                return 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20';
            case 'half day':
                return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-400 dark:ring-amber-500/20';
            default:
                return 'bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-950/40 dark:text-gray-400 dark:ring-gray-500/20';
        }
    };

    const renderCalendarCard = (customClass = '') => (
        <Card className={`${customClass} shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between`.trim()}>
            <div>
                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                            <CalendarDays className="h-4 w-4" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold">{t('Company Calendar')}</CardTitle>
                            <CardDescription className="text-xs mt-0.5">{t('Upcoming events, schedules, and holidays')}</CardDescription>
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

    const renderAnnouncementsCard = (customClass = '') => (
        <Card className={`${customClass} shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between`.trim()}>
            <div>
                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50">
                            <FileText className="h-4 w-4" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold">{t('Announcements')}</CardTitle>
                            <CardDescription className="text-xs mt-0.5">{t('Latest company notifications')}</CardDescription>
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
                        <div className="space-y-3 h-[420px] overflow-y-auto pr-0.5">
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
                        <div className="flex flex-1 h-[420px] flex-col items-center justify-center text-center p-6">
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
            breadcrumbs={[{ label: t('Employee Dashboard') }]}
            pageTitle={t('Employee Dashboard')}
            pageDescription={t('Track your attendance, leave balances, performance goals, and employee announcements.')}
        >
            <Head title={t('Employee Dashboard')} />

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
                    {/* Left: Employee Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={UserIcon}>
                            {t('Hrm Management')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('HRM')}</span> {t('Dashboard')}
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            {canManageAttendances && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                    onClick={() => router.visit(route('hrm.attendances.index'))}
                                >
                                    <Clock className="h-3.5 w-3.5 text-primary" />
                                    <span>{t('My Attendance')}</span>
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
                                    <span>{t('Leave Requests')}</span>
                                </Button>
                            )}
                            {canManageHolidays && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                    onClick={() => router.visit(route('hrm.holidays.index'))}
                                >
                                    <CalendarDays className="h-3.5 w-3.5 text-primary" />
                                    <span>{t('Holidays')}</span>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Right: Personal Efficiency / Clock KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-medium text-muted-foreground">
                                    {isClockedIn ? t('Live Shift') : clockOutTime ? t('Shift Completed') : t('Monthly Attendance')}
                                </span>
                                <BadgeUI
                                    className={isClockedIn
                                        ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                        : "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-500/20"
                                    }
                                    icon={isClockedIn ? Target : Clock}
                                >
                                    {isClockedIn ? t('Clocked In') : t('Status')}
                                </BadgeUI>
                            </div>
                            <div className="text-xl font-bold text-primary">
                                {isClockedIn ? (clockInTime ? formatTime(clockInTime) : '--:--') : `${stats?.my_attendance || 0} ${t('days')}`}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                                {isClockedIn
                                    ? t('Currently clocked in')
                                    : clockOutTime
                                        ? (totalWorkingHours || t('Shift ended'))
                                        : t('Attended this month')}
                            </div>
                        </div>

                        {/* Employee Desk Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 240 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="emp-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="emp-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <filter id="emp-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                </defs>

                                <ellipse cx="120" cy="70" rx="90" ry="50" fill="url(#emp-ambient-glow)" />
                                <ellipse cx="120" cy="124" rx="90" ry="6" fill={primaryColor} fillOpacity="0.18" />

                                {/* Desk Attendance Clipboard */}
                                <g transform="translate(48, 20)" filter="url(#emp-shadow)">
                                    <rect x="0" y="6" width="78" height="94" rx="8" fill="#ffffff" />
                                    <rect x="0" y="6" width="78" height="94" rx="8" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />

                                    <rect x="25" y="2" width="28" height="8" rx="2.5" fill="#cbd5e1" />
                                    <rect x="31" y="0" width="16" height="4" rx="1.5" fill="#64748b" />

                                    {/* Checklist item 1 */}
                                    <rect x="10" y="20" width="10" height="10" rx="2.5" fill="#d1fae5" stroke="#10b77f" strokeWidth="0.75" />
                                    <path d="M 12.5 25 L 14.5 27 L 17.5 22.5" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                    <rect x="24" y="23" width="42" height="3.5" rx="1.75" fill="#334155" />

                                    {/* Checklist item 2 */}
                                    <rect x="10" y="36" width="10" height="10" rx="2.5" fill="#d1fae5" stroke="#10b77f" strokeWidth="0.75" />
                                    <path d="M 12.5 41 L 14.5 43 L 17.5 38.5" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                    <rect x="24" y="39" width="36" height="3.5" rx="1.75" fill="#334155" />

                                    {/* Checklist item 3 */}
                                    <rect x="10" y="52" width="10" height="10" rx="2.5" fill="#eff6ff" stroke="#3b82f6" strokeWidth="0.75" />
                                    <path d="M 12.5 57 L 14.5 59 L 17.5 54.5" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                    <rect x="24" y="55" width="40" height="3.5" rx="1.75" fill="#334155" />

                                    {/* Checklist item 4 */}
                                    <rect x="10" y="68" width="10" height="10" rx="2.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.75" />
                                    <rect x="24" y="71" width="28" height="3.5" rx="1.75" fill="#94a3b8" />

                                    <rect x="10" y="85" width="58" height="4.5" rx="2.25" fill="#e2e8f0" />
                                    <rect x="10" y="85" width="46" height="4.5" rx="2.25" fill="url(#emp-primary-grad)" />
                                </g>

                                {/* Side Floating Badge Card */}
                                <g transform="translate(144, 40)" filter="url(#emp-shadow)">
                                    <rect width="64" height="48" rx="8" fill="#1e293b" />
                                    <rect width="64" height="48" rx="8" stroke="#475569" strokeWidth="1" fill="none" />
                                    <circle cx="20" cy="24" r="10" fill={primaryColor} fillOpacity="0.2" />
                                    <path d="M 16 24 L 19 27 L 24 21" stroke={primaryColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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

            {/* Primary Metrics Row */}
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

            {/* Secondary Records Row */}
            {visibleSecondaryStats.length > 0 && (
                <div className={`grid grid-cols-1 ${visibleSecondaryStats.length === 2 ? 'sm:grid-cols-2' : visibleSecondaryStats.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : ''} gap-4 sm:gap-6 mb-6`}>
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

            {/* Clock In / Out Section */}
            {(canClockIn || canClockOut) && (
                <Card className="shadow-xs border-gray-300 dark:border-gray-600 mb-6 overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                <Clock className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold">{t('Today\'s Attendance & Shift')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5">{t('Manage your clock-in, clock-out, and daily work hours')}</CardDescription>
                            </div>
                        </div>
                        <BadgeUI
                            className={isClockedIn
                                ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                : clockOutTime
                                    ? "bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-500/20"
                                    : "bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-950/40 dark:text-gray-400 dark:ring-gray-500/20"
                            }
                        >
                            {isClockedIn ? t('Clocked In') : clockOutTime ? t('Completed') : t('Not Clocked In')}
                        </BadgeUI>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                            {/* Left Side - Clock Status & Action */}
                            <div className="space-y-4">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                    <div className="flex items-center gap-3.5 min-w-0">
                                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${isClockedIn
                                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 ring-4 ring-emerald-500/10'
                                                : clockOutTime
                                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400'
                                                    : 'bg-muted text-muted-foreground'
                                            }`}>
                                            {clockOutTime ? (
                                                <CheckCircle2 className="h-6 w-6" />
                                            ) : (
                                                <Clock className={`h-6 w-6 ${isClockedIn ? 'animate-pulse' : ''}`} />
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            {clockOutTime ? (
                                                <div>
                                                    <h3 className="text-base font-semibold text-foreground">{t('Daily Shift Completed')}</h3>
                                                    <p className="text-xs text-muted-foreground mt-0.5">
                                                        {t('Total Duration')}: <span className="font-semibold text-foreground">{totalWorkingHours}</span>
                                                    </p>
                                                </div>
                                            ) : isClockedIn ? (
                                                <div>
                                                    <h3 className="text-base font-semibold text-foreground">{t('Currently Working')}</h3>
                                                    <p className="text-xs text-muted-foreground mt-0.5">
                                                        {t('Clocked in at')}: <span className="font-semibold text-foreground">{formatDateTime(clockTime)}</span>
                                                    </p>
                                                </div>
                                            ) : (
                                                <div>
                                                    <h3 className="text-base font-semibold text-foreground">{t('Not Clocked In')}</h3>
                                                    <p className="text-xs text-muted-foreground mt-0.5">
                                                        {t('Ready to begin your work day?')}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action button */}
                                    {!clockOutTime && stats?.attendance_data?.can_clock && ((isClockedIn && canClockOut) || (!isClockedIn && canClockIn)) && (
                                        <Button
                                            onClick={handleClockAction}
                                            className={`h-10 px-5 gap-2 text-xs font-semibold cursor-pointer shadow-xs shrink-0 ${isClockedIn
                                                    ? 'bg-red-600 hover:bg-red-700 text-white'
                                                    : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                                                }`}
                                        >
                                            {isClockedIn ? (
                                                <>
                                                    <Square className="h-3.5 w-3.5" />
                                                    <span>{t('Clock Out')}</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Play className="h-3.5 w-3.5" />
                                                    <span>{t('Clock In')}</span>
                                                </>
                                            )}
                                        </Button>
                                    )}
                                </div>

                                {/* Shift info tags / notifications */}
                                {clockOutTime ? (
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                            <span className="text-[11px] text-muted-foreground">{t('Clock In')}</span>
                                            <p className="text-xs font-semibold text-foreground mt-0.5">{formatDateTime(clockInTime)}</p>
                                        </div>
                                        <div className="p-3 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60">
                                            <span className="text-[11px] text-muted-foreground">{t('Clock Out')}</span>
                                            <p className="text-xs font-semibold text-foreground mt-0.5">{formatDateTime(clockOutTime)}</p>
                                        </div>
                                    </div>
                                ) : !stats?.attendance_data?.can_clock ? (
                                    <div className="p-3.5 rounded-xl border border-amber-200/80 bg-amber-50/50 dark:border-amber-900/40 dark:bg-amber-950/20 text-xs text-amber-800 dark:text-amber-300 space-y-1">
                                        {stats?.attendance_data?.is_on_leave ? (
                                            <div className="flex items-center gap-2 font-medium">
                                                <Calendar className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                                                <span>{t('You are on approved leave today')}</span>
                                            </div>
                                        ) : stats?.attendance_data?.is_holiday ? (
                                            <div className="flex items-center gap-2 font-medium">
                                                <CalendarDays className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                                                <span>{t('Today is a public or company holiday')}</span>
                                            </div>
                                        ) : stats?.attendance_data?.is_non_working_day ? (
                                            <div className="flex items-center gap-2 font-medium">
                                                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                                                <span>{t('Today is not a scheduled working day')}</span>
                                            </div>
                                        ) : null}
                                    </div>
                                ) : null}
                            </div>

                            {/* Right Side - Shift Timings & Guidelines */}
                            <div className="p-4 sm:p-5 rounded-xl border border-blue-200/60 bg-blue-50/40 dark:border-blue-900/40 dark:bg-blue-950/20 space-y-3">
                                <div className="flex items-center justify-between pb-2.5 border-b border-blue-200/60 dark:border-blue-900/40">
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                        <h4 className="text-xs font-semibold text-blue-900 dark:text-blue-300">{t('Shift Schedule')}</h4>
                                    </div>
                                    <BadgeUI className="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                                        {stats?.attendance_data?.shift_start_time ? formatTime(stats.attendance_data.shift_start_time) : '--:--'} - {stats?.attendance_data?.shift_end_time ? formatTime(stats.attendance_data.shift_end_time) : '--:--'}
                                    </BadgeUI>
                                </div>
                                <div className="space-y-2 text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                                    <div className="flex items-start gap-2">
                                        <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                                        <span>{t('You can clock in and clock out only once per day.')}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                                        <span>{t('If you forget to clock out, the system will automatically record your shift end time.')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Paired Section 1: Recent Attendance & My Leave Requests */}
            {(canManageAttendances || canManageLeaves) && (
                <div className={`grid grid-cols-1 ${canManageAttendances && canManageLeaves ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Recent Attendance */}
                    {canManageAttendances && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                            <Clock className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Recent Attendance')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Your recorded daily attendance logs')}</CardDescription>
                                        </div>
                                    </div>
                                    {canManageAttendances && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                            onClick={() => router.visit(route('hrm.attendances.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {stats?.recent_attendance && stats.recent_attendance.length > 0 ? (
                                        <div className="space-y-3 h-[380px] overflow-y-auto pr-0.5">
                                            {stats.recent_attendance.map((attendance, index) => (
                                                <div
                                                    key={index}
                                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between gap-2">
                                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                                                            <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" />
                                                            <span>{formatDate(attendance.date)}</span>
                                                        </div>
                                                        <BadgeUI className={getAttendanceStatusBadgeClass(attendance.status)}>
                                                            {t(attendance.status?.charAt(0).toUpperCase() + (attendance.status?.slice(1) || ''))}
                                                        </BadgeUI>
                                                    </div>
                                                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-0.5">
                                                        <span>
                                                            {attendance.clock_in && attendance.clock_out
                                                                ? `${formatTime(attendance.clock_in)} - ${formatTime(attendance.clock_out)}`
                                                                : attendance.clock_in
                                                                ? `${formatTime(attendance.clock_in)} - --:--`
                                                                : t('No attendance recorded')
                                                            }
                                                        </span>
                                                        {attendance.total_hour ? (
                                                            <span className="font-semibold text-foreground">
                                                                {attendance.total_hour} {t('hrs')}
                                                            </span>
                                                        ) : null}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 h-[380px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Clock className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No attendance records found')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Your daily attendance history will display here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* My Leave Requests */}
                    {canManageLeaves && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50">
                                            <Calendar className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('My Leave Requests')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Status of your submitted leave applications')}</CardDescription>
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
                                        <div className="space-y-3 h-[380px] overflow-y-auto pr-0.5">
                                            {stats.recent_leave_applications.map((leave, index) => (
                                                <div
                                                    key={index}
                                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 space-y-2 transition-colors"
                                                >
                                                    <div className="flex items-center justify-between gap-2">
                                                        <RandomBadgeUI name={leave.leave_type} />
                                                        <BadgeUI className={getLeaveStatusBadgeClass(leave.status)}>
                                                            {t(leave.status.charAt(0).toUpperCase() + leave.status.slice(1))}
                                                        </BadgeUI>
                                                    </div>
                                                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-0.5">
                                                        <div className="flex items-center gap-1.5">
                                                            <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                                            <span>
                                                                {leave.start_date === leave.end_date
                                                                    ? formatDate(leave.start_date)
                                                                    : `${formatDate(leave.start_date)} - ${formatDate(leave.end_date)}`
                                                                }
                                                            </span>
                                                        </div>
                                                        <span className="font-semibold text-foreground">
                                                            {leave.total_days} {t('day')}{leave.total_days > 1 ? 's' : ''}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 h-[380px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Calendar className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No leave applications found')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Your leave request history and status will appear here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {/* Paired Section 2: My Awards & My Warnings */}
            {(canManageAwards || canManageWarnings) && (
                <div className={`grid grid-cols-1 ${canManageAwards && canManageWarnings ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* My Awards */}
                    {canManageAwards && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                            <Award className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('My Awards')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Recognitions and performance awards')}</CardDescription>
                                        </div>
                                    </div>
                                    {canManageAwards && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                            onClick={() => router.visit(route('hrm.awards.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {stats?.recent_awards && stats.recent_awards.length > 0 ? (
                                        <div className="space-y-3 h-[320px] overflow-y-auto pr-0.5">
                                            {stats.recent_awards.map((award, index) => (
                                                <div
                                                    key={index}
                                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 flex items-center justify-between gap-3 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                                            <Award className="h-4 w-4" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-semibold text-foreground truncate">{award.award_type}</p>
                                                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                                                                <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                                                <span>{formatDate(award.award_date)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <BadgeUI className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20 shrink-0">
                                                        {t('Received')}
                                                    </BadgeUI>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 h-[320px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Award className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No awards found')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Honors and recognitions received will be listed here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* My Warnings */}
                    {canManageWarnings && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50">
                                            <Shield className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('My Warnings')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Formal notices and workplace warnings')}</CardDescription>
                                        </div>
                                    </div>
                                    {canManageWarnings && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                            onClick={() => router.visit(route('hrm.warnings.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {stats?.recent_warnings && stats.recent_warnings.length > 0 ? (
                                        <div className="space-y-3 h-[320px] overflow-y-auto pr-0.5">
                                            {stats.recent_warnings.map((warning, index) => (
                                                <div
                                                    key={index}
                                                    className="p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 flex items-center justify-between gap-3 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/50">
                                                            <Shield className="h-4 w-4" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-semibold text-foreground truncate">{warning.warning_type}</p>
                                                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                                                                <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                                                                <span>{formatDate(warning.warning_date)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20 shrink-0">
                                                        {t('Notice')}
                                                    </BadgeUI>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-1 h-[320px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Shield className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No warnings found')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Your compliance record is clean with no active warnings')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {/* Section 3: Company Calendar & Announcements */}
            {(canViewCalendar || canManageAnnouncements) && (
                canViewCalendar && canManageAnnouncements ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
                        {renderCalendarCard('lg:col-span-8')}
                        {renderAnnouncementsCard('lg:col-span-4')}
                    </div>
                ) : canViewCalendar ? (
                    <div className="mb-6">
                        {renderCalendarCard('w-full')}
                    </div>
                ) : (
                    <div className="mb-6">
                        {renderAnnouncementsCard('w-full')}
                    </div>
                )
            )}
        </AuthenticatedLayout>
    );
}