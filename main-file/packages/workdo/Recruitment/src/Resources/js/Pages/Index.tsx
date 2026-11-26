import React, { useState, useEffect, useMemo } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import BadgeUI from '@/components/badge-ui';
import { Button } from '@/components/ui/button';
import StatCard, { StatCardColor } from '@/components/stat-card';
import { PieChart } from '@/components/charts';
import CalendarView from '@/components/calendar-view';
import SocialLinks from '@/components/SocialLinks';
import {
    Users,
    Briefcase,
    Calendar,
    CalendarDays,
    UserCheck,
    TrendingUp,
    Clock,
    AlertTriangle,
    Target,
    CheckCircle2,
    Copy,
    Check,
    ExternalLink,
    ChevronRight,
    Award,
    QrCode,
    Sparkles,
    type LucideIcon
} from 'lucide-react';
import { toast } from 'sonner';
import QRCode from 'qrcode';

interface DashboardData {
    overview: {
        totalCandidates: number;
        activeJobPostings: number;
        pendingInterviews: number;
        completedOnboardings: number;
    };
    candidatesByStatus: {
        applied: number;
        shortlisted: number;
        interviewScheduled: number;
        hired: number;
        rejected: number;
    };
    onboardingStatus: {
        pending: number;
        inProgress: number;
        completed: number;
    };
    calendarEvents: any[];
    hiringFunnel?: {
        applications: number;
        shortlisted: number;
        interviewed: number;
        hired: number;
    };
    alerts: {
        overdueInterviews: number;
        pendingReviews: number;
        incompleteOnboardings: number;
        expiringJobs: number;
    };
}

interface RecruitmentProps {
    message: string;
    dashboardData?: DashboardData;
    careerUrl?: string;
    welcomeCard?: {
        card_title: string;
        card_description: string;
        button_text: string;
        button_icon: string;
    };
}

export default function RecruitmentIndex({ message, dashboardData, careerUrl, welcomeCard }: RecruitmentProps) {
    const { t } = useTranslation();
    const { adminAllSetting, companyAllSetting, auth } = usePage().props as any;

    const [qrCodeUrl, setQrCodeUrl] = useState('');
    const [copied, setCopied] = useState(false);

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

    const canManageCandidates = hasPermission('manage-candidates') || hasPermission('view-candidates') || hasPermission('manage-any-candidates') || hasPermission('manage-own-candidates');
    const canManageJobPostings = hasPermission('manage-job-postings') || hasPermission('view-job-postings') || hasPermission('manage-any-job-postings') || hasPermission('manage-own-job-postings');
    const canManageInterviews = hasPermission('manage-interviews') || hasPermission('view-interviews') || hasPermission('manage-any-interviews') || hasPermission('manage-own-interviews');
    const canManageOnboardings = hasPermission('manage-candidate-onboardings') || hasPermission('view-candidate-onboardings') || hasPermission('manage-any-candidate-onboardings') || hasPermission('manage-own-candidate-onboardings');
    const canManageOffers = hasPermission('manage-offers') || hasPermission('view-offers') || hasPermission('manage-any-offers') || hasPermission('manage-own-offers');

    const copyJobPortalLink = () => {
        navigator.clipboard.writeText(careerUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast.success(t('Career portal link copied!'));
    };

    useEffect(() => {
        QRCode.toDataURL(careerUrl, { width: 180, margin: 1 })
            .then(setQrCodeUrl)
            .catch(() => {
                // silently handle
            });
    }, [careerUrl]);

    const candidateStatusChart = useMemo(() => [
        { name: t('Applied'), value: dashboardData?.candidatesByStatus?.applied || 0, color: '#64748b' },
        { name: t('Shortlisted'), value: dashboardData?.candidatesByStatus?.shortlisted || 0, color: '#3b82f6' },
        { name: t('Interview'), value: dashboardData?.candidatesByStatus?.interviewScheduled || 0, color: '#f59e0b' },
        { name: t('Hired'), value: dashboardData?.candidatesByStatus?.hired || 0, color: '#10b77f' },
        { name: t('Rejected'), value: dashboardData?.candidatesByStatus?.rejected || 0, color: '#ef4444' }
    ], [dashboardData?.candidatesByStatus, t]);

    const onboardingChart = useMemo(() => [
        { name: t('Pending'), value: dashboardData?.onboardingStatus?.pending || 0, color: '#f59e0b' },
        { name: t('In Progress'), value: dashboardData?.onboardingStatus?.inProgress || 0, color: '#3b82f6' },
        { name: t('Completed'), value: dashboardData?.onboardingStatus?.completed || 0, color: '#10b77f' }
    ], [dashboardData?.onboardingStatus, t]);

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
            id: 'candidates',
            show: canManageCandidates,
            title: t('Total Candidates'),
            value: dashboardData?.overview?.totalCandidates || 0,
            subtitle: `${dashboardData?.candidatesByStatus?.applied || 0} ${t('new applications')}`,
            icon: Users,
            url: canManageCandidates ? route('recruitment.candidates.index') : undefined,
            color: 'blue'
        },
        {
            id: 'jobs',
            show: canManageJobPostings,
            title: t('Active Job Postings'),
            value: dashboardData?.overview?.activeJobPostings || 0,
            subtitle: t('Published & active'),
            icon: Briefcase,
            url: canManageJobPostings ? route('recruitment.job-postings.index') : undefined,
            color: 'teal'
        },
        {
            id: 'interviews',
            show: canManageInterviews,
            title: t('Scheduled Interviews'),
            value: dashboardData?.overview?.pendingInterviews || 0,
            subtitle: t('Pending sessions'),
            icon: Calendar,
            url: canManageInterviews ? route('recruitment.interviews.index') : undefined,
            color: 'amber'
        },
        {
            id: 'onboardings',
            show: canManageOnboardings,
            title: t('Completed Onboardings'),
            value: dashboardData?.overview?.completedOnboardings || 0,
            subtitle: `${dashboardData?.onboardingStatus?.pending || 0} ${t('pending completion')}`,
            icon: UserCheck,
            url: canManageOnboardings ? route('recruitment.candidate-onboardings.index') : undefined,
            color: 'emerald'
        }
    ];

    const visibleStats = statsList.filter(item => item.show);

    const funnel = dashboardData?.hiringFunnel;
    const totalFunnelApplications = funnel?.applications || 0;
    const shortlistedRate = totalFunnelApplications > 0 ? Math.round(((funnel?.shortlisted || 0) / totalFunnelApplications) * 100) : 0;
    const interviewRate = totalFunnelApplications > 0 ? Math.round(((funnel?.interviewed || 0) / totalFunnelApplications) * 100) : 0;
    const hiredRate = totalFunnelApplications > 0 ? Math.round(((funnel?.hired || 0) / totalFunnelApplications) * 100) : 0;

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
            description: `${t('Interview')}: ${event.title} - ${t('Status')}: ${t(event.status)}`,
            type: 'Interview',
        })) || [];
    }, [dashboardData?.calendarEvents, t]);

    const activeCandidateChartData = candidateStatusChart.filter(item => item.value > 0);
    const activeOnboardingChartData = onboardingChart.filter(item => item.value > 0);

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('Recruitment Dashboard') }]}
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
                    {/* Left: Recruitment Info & Quick Actions */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Briefcase}>
                            {t('HR Management')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('Recruitment')}</span> {t('Dashboard')}
                        </h1>
                        {(canManageCandidates || canManageJobPostings || canManageInterviews || canManageOnboardings || canManageOffers) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {canManageCandidates && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.candidates.index'))}
                                    >
                                        <Users className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Candidates')}</span>
                                    </Button>
                                )}
                                {canManageJobPostings && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.job-postings.index'))}
                                    >
                                        <Briefcase className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Job Postings')}</span>
                                    </Button>
                                )}
                                {canManageInterviews && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.interviews.index'))}
                                    >
                                        <Calendar className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Interviews')}</span>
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
                                        <span>{t('Onboardings')}</span>
                                    </Button>
                                )}
                                {canManageOffers && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('recruitment.offers.index'))}
                                    >
                                        <Award className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Offers')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Pipeline KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {(canManageCandidates || canManageJobPostings) && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">{t('Candidate Pipeline')}</span>
                                    <BadgeUI
                                        className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                        icon={Target}
                                    >
                                        {t('Active')}
                                    </BadgeUI>
                                </div>
                                <div className="text-xl font-bold text-primary">
                                    {dashboardData?.overview?.totalCandidates || 0}
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                    {dashboardData?.overview?.activeJobPostings || 0} {t('active openings')}
                                </div>
                            </div>
                        )}

                        {/* Recruitment Theme Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 250 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="recruitment-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="recruitment-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <filter id="recruitment-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                </defs>

                                <ellipse cx="125" cy="70" rx="95" ry="52" fill="url(#recruitment-ambient-glow)" />
                                <ellipse cx="125" cy="124" rx="95" ry="6.5" fill={primaryColor} fillOpacity="0.18" />

                                {/* Candidate Profile & Pipeline Board */}
                                <g transform="translate(35, 18)" filter="url(#recruitment-shadow)">
                                    <rect x="0" y="4" width="98" height="92" rx="10" fill="#ffffff" />
                                    <rect x="0" y="4" width="98" height="92" rx="10" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />

                                    {/* Candidate Card 1 */}
                                    <rect x="10" y="14" width="78" height="22" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <circle cx="21" cy="25" r="5" fill={primaryColor} fillOpacity="0.85" />
                                    <rect x="30" y="21" width="34" height="3" rx="1.5" fill="#334155" />
                                    <rect x="30" y="27" width="22" height="2" rx="1" fill="#94a3b8" />
                                    <circle cx="80" cy="25" r="3" fill="#10b77f" />

                                    {/* Candidate Card 2 */}
                                    <rect x="10" y="42" width="78" height="22" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <circle cx="21" cy="53" r="5" fill="#3b82f6" fillOpacity="0.85" />
                                    <rect x="30" y="49" width="30" height="3" rx="1.5" fill="#334155" />
                                    <rect x="30" y="55" width="20" height="2" rx="1" fill="#94a3b8" />
                                    <circle cx="80" cy="53" r="3" fill="#f59e0b" />

                                    {/* Bottom Progress Tracker */}
                                    <rect x="10" y="74" width="78" height="12" rx="3" fill="#f1f5f9" />
                                    <rect x="10" y="74" width="56" height="12" rx="3" fill="url(#recruitment-primary-grad)" />
                                    <text x="49" y="83" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">HIRED</text>
                                </g>

                                {/* Floating Interview Badge */}
                                <g transform="translate(148, 28)" filter="url(#recruitment-shadow)">
                                    <rect width="72" height="66" rx="10" fill="#1e293b" />
                                    <rect width="72" height="66" rx="10" stroke="#475569" strokeWidth="1" fill="none" />

                                    {/* Calendar Icon Top */}
                                    <rect x="24" y="10" width="24" height="20" rx="3" fill={primaryColor} fillOpacity="0.2" stroke={primaryColor} strokeWidth="1" />
                                    <line x1="28" y1="7" x2="28" y2="12" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" />
                                    <line x1="44" y1="7" x2="44" y2="12" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" />
                                    <circle cx="36" cy="21" r="2.5" fill="#ffffff" />

                                    {/* Status Pill */}
                                    <rect x="12" y="38" width="48" height="18" rx="4" fill="#334155" />
                                    <circle cx="20" cy="47" r="3" fill="#10b77f" />
                                    <text x="38" y="50" fill="#f8fafc" fontSize="7.5" fontWeight="600" textAnchor="middle">SCHEDULED</text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Career Portal Sharing Bar */}
            {(canManageJobPostings || canManageCandidates) && (
                <Card className="shadow-xs border-gray-200/80 dark:border-gray-700/60 p-4 sm:p-5 mb-6 bg-card/60">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                        {/* Left: Info & Action Buttons */}
                        <div className="flex-1 space-y-3.5">
                            <div className="flex items-start sm:items-center gap-3.5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/20 ring-1 ring-primary/20">
                                    <Briefcase className="h-5 w-5" />
                                </div>
                                <div className="space-y-0.5">
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-base font-semibold text-foreground">
                                            {welcomeCard?.card_title || t('Public Career Portal')}
                                        </h2>
                                        <BadgeUI className="bg-primary/10 text-primary ring-primary/20 dark:bg-primary/20 dark:text-primary dark:ring-primary/30">
                                            {t('Online')}
                                        </BadgeUI>
                                    </div>
                                    <p className="text-xs text-muted-foreground max-w-2xl">
                                        {welcomeCard?.card_description || t('Share your branded job portal link or QR code with candidates to accept applications online.')}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={copyJobPortalLink}
                                    className="h-9 gap-1.5 text-xs font-medium border-border/80 hover:bg-muted/60 cursor-pointer shadow-xs"
                                >
                                    {copied ? (
                                        <>
                                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                                            <span className="text-emerald-600 font-semibold">{t('Copied!')}</span>
                                        </>
                                    ) : (
                                        <>
                                            {welcomeCard?.button_icon ? (
                                                <SocialLinks icon={welcomeCard.button_icon} className="h-3.5 w-3.5 text-muted-foreground" />
                                            ) : (
                                                <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                                            )}
                                            <span>{welcomeCard?.button_text || t('Copy Portal Link')}</span>
                                        </>
                                    )}
                                </Button>

                                <Button
                                    size="sm"
                                    className="h-9 gap-1.5 text-xs font-medium cursor-pointer shadow-xs"
                                    onClick={() => window.open(careerUrl, '_blank')}
                                >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>{t('Visit Portal')}</span>
                                </Button>
                            </div>
                        </div>

                        {/* Right: Dedicated QR Code Box (Always Visible without hover) */}
                        {careerUrl && qrCodeUrl && (
                            <div className="flex items-center gap-3 self-start md:self-center p-2.5 rounded-xl border border-border/80 bg-background/80 dark:bg-zinc-900/80 shadow-xs shrink-0">
                                <div className="p-1.5 bg-white rounded-lg shadow-xs">
                                    <img src={qrCodeUrl} alt="QR Code" className="w-16 h-16 sm:w-20 sm:h-20" />
                                </div>
                                <div className="space-y-1 pr-1">
                                    <BadgeUI className="bg-primary/10 text-primary ring-primary/20 dark:bg-primary/20 dark:text-primary dark:ring-primary/30">
                                        {t('Scan & Apply')}
                                    </BadgeUI>
                                    <p className="text-xs font-medium text-foreground">{t('QR Portal Access')}</p>
                                    <p className="text-[11px] text-muted-foreground">{t('Scan on mobile to visit')}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            )}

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

            {/* Calendar and Status Overview Section */}
            {(canManageInterviews || canManageCandidates || canManageOnboardings) && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
                    {/* Interview Calendar */}
                    {canManageInterviews && (
                        <Card className={`${canManageCandidates || canManageOnboardings ? 'lg:col-span-8' : 'lg:col-span-12'} shadow-xs border-gray-200/80 dark:border-gray-700/60 flex flex-col justify-between`}>
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/50">
                                            <CalendarDays className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Interview Calendar')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Scheduled candidate interviews and timetable')}</CardDescription>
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
                                        height={430}
                                    />
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Status Overview Charts Card */}
                    {(canManageCandidates || canManageOnboardings) && (
                        <Card className={`${canManageInterviews ? 'lg:col-span-4' : 'lg:col-span-12'} shadow-xs border-gray-200/80 dark:border-gray-700/60 flex flex-col justify-between`}>
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50">
                                            <Target className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Status Overview')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Candidate stages & onboarding')}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4 space-y-5">
                                    {/* Candidate Status Donut */}
                                    {canManageCandidates && (
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                                                    <Users className="h-3.5 w-3.5 text-primary" />
                                                    {t('Candidate Pipeline')}
                                                </span>
                                                <span className="text-[11px] text-muted-foreground font-medium">
                                                    {dashboardData?.overview?.totalCandidates || 0} {t('total')}
                                                </span>
                                            </div>
                                            {activeCandidateChartData.length > 0 ? (
                                                <>
                                                    <PieChart
                                                        data={activeCandidateChartData}
                                                        dataKey="value"
                                                        nameKey="name"
                                                        height={200}
                                                        donut={true}
                                                        innerRadius={48}
                                                        outerRadius={72}
                                                        showTooltip={true}
                                                        showLegend={false}
                                                    />
                                                    <div className="grid grid-cols-2 gap-1.5 mt-3">
                                                        {candidateStatusChart.map((item, index) => (
                                                            <div key={index} className="flex items-center justify-between p-1.5 rounded-lg bg-card/60 border border-border/50 text-xs">
                                                                <div className="flex items-center gap-1.5 min-w-0">
                                                                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                                                                    <span className="text-muted-foreground truncate">{item.name}</span>
                                                                </div>
                                                                <span className="font-semibold text-foreground ml-1">{item.value}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="py-6 text-center text-xs text-muted-foreground">
                                                    {t('No candidate status data')}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {canManageCandidates && canManageOnboardings && (
                                        <div className="border-t border-border/60"></div>
                                    )}

                                    {/* Onboarding Progress Donut */}
                                    {canManageOnboardings && (
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                                                    <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                                                    {t('Onboarding Progress')}
                                                </span>
                                                <span className="text-[11px] text-muted-foreground font-medium">
                                                    {(dashboardData?.onboardingStatus?.pending || 0) + (dashboardData?.onboardingStatus?.inProgress || 0) + (dashboardData?.onboardingStatus?.completed || 0)} {t('total')}
                                                </span>
                                            </div>
                                            {activeOnboardingChartData.length > 0 ? (
                                                <>
                                                    <PieChart
                                                        data={activeOnboardingChartData}
                                                        dataKey="value"
                                                        nameKey="name"
                                                        height={200}
                                                        donut={true}
                                                        innerRadius={48}
                                                        outerRadius={72}
                                                        showTooltip={true}
                                                        showLegend={false}
                                                    />
                                                    <div className="space-y-1.5 mt-3">
                                                        <div className="flex items-center justify-between p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                                                <span className="text-foreground font-medium">{t('Pending')}</span>
                                                            </div>
                                                            <span className="font-bold text-amber-600 dark:text-amber-400">{dashboardData?.onboardingStatus?.pending || 0}</span>
                                                        </div>
                                                        <div className="flex items-center justify-between p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                                                <span className="text-foreground font-medium">{t('In Progress')}</span>
                                                            </div>
                                                            <span className="font-bold text-blue-600 dark:text-blue-400">{dashboardData?.onboardingStatus?.inProgress || 0}</span>
                                                        </div>
                                                        <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                                                <span className="text-foreground font-medium">{t('Completed')}</span>
                                                            </div>
                                                            <span className="font-bold text-emerald-600 dark:text-emerald-400">{dashboardData?.onboardingStatus?.completed || 0}</span>
                                                        </div>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="py-6 text-center text-xs text-muted-foreground">
                                                    {t('No onboarding data')}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}

            {/* Hiring Funnel Card */}
            {canManageCandidates && (
                <Card className="shadow-xs border-gray-200/80 dark:border-gray-700/60 mb-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 border border-teal-200/60 dark:border-teal-800/50">
                                <TrendingUp className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold">{t('Hiring Pipeline Funnel')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5">{t('Conversion rates across candidate recruitment stages')}</CardDescription>
                            </div>
                        </div>
                        {canManageCandidates && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5 cursor-pointer"
                                onClick={() => router.visit(route('recruitment.candidates.index'))}
                            >
                                {t('View Pipeline')}
                                <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                            </Button>
                        )}
                    </CardHeader>
                    <CardContent className="pt-5">
                        {totalFunnelApplications > 0 ? (
                            <div className="space-y-4">
                                {/* Stage 1: Applications */}
                                <div className="p-3.5 rounded-xl border border-border/80 bg-card/60 space-y-2">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-500/10 text-gray-600 dark:text-gray-300">
                                                <Users className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">{t('Applications Received')}</p>
                                                <p className="text-xs text-muted-foreground">{t('Initial candidate pool')}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-sm font-bold text-foreground">
                                                {funnel?.applications || 0} {t('Candidates')}
                                            </span>
                                            <span className="block text-[11px] text-muted-foreground">100% {t('of total')}</span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-muted/60 rounded-full h-2 overflow-hidden">
                                        <div className="bg-gray-500 h-2 rounded-full transition-all" style={{ width: '100%' }}></div>
                                    </div>
                                </div>

                                {/* Stage 2: Shortlisted */}
                                <div className="p-3.5 rounded-xl border border-blue-200/80 dark:border-blue-800/60 bg-blue-50/40 dark:bg-blue-950/20 space-y-2">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400">
                                                <Target className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">{t('Shortlisted')}</p>
                                                <p className="text-xs text-muted-foreground">{t('Screening & resume review passed')}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-sm font-bold text-blue-700 dark:text-blue-300">
                                                {funnel?.shortlisted || 0} {t('Candidates')}
                                            </span>
                                            <span className="block text-[11px] text-blue-600 dark:text-blue-400 font-medium">{shortlistedRate}% {t('conversion')}</span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-blue-100 dark:bg-blue-950 rounded-full h-2 overflow-hidden">
                                        <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, shortlistedRate))}%` }}></div>
                                    </div>
                                </div>

                                {/* Stage 3: Interviewed */}
                                <div className="p-3.5 rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-2">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                                                <Calendar className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">{t('Interview Scheduled / Conducted')}</p>
                                                <p className="text-xs text-muted-foreground">{t('Technical and HR rounds completed')}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-sm font-bold text-amber-700 dark:text-amber-300">
                                                {funnel?.interviewed || 0} {t('Candidates')}
                                            </span>
                                            <span className="block text-[11px] text-amber-600 dark:text-amber-400 font-medium">{interviewRate}% {t('conversion')}</span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-amber-100 dark:bg-amber-950 rounded-full h-2 overflow-hidden">
                                        <div className="bg-amber-500 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, interviewRate))}%` }}></div>
                                    </div>
                                </div>

                                {/* Stage 4: Hired */}
                                <div className="p-3.5 rounded-xl border border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                                                <CheckCircle2 className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-foreground">{t('Hired & Accepted')}</p>
                                                <p className="text-xs text-muted-foreground">{t('Offer accepted and onboarded')}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                                                {funnel?.hired || 0} {t('Candidates')}
                                            </span>
                                            <span className="block text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">{hiredRate}% {t('final hire rate')}</span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-emerald-100 dark:bg-emerald-950 rounded-full h-2 overflow-hidden">
                                        <div className="bg-emerald-500 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, hiredRate))}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-8 text-center">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                    <TrendingUp className="h-6 w-6 opacity-60" />
                                </div>
                                <p className="text-sm font-semibold text-foreground">{t('No funnel data available')}</p>
                                <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                    {t('Funnel statistics will compute as candidates progress through recruitment stages')}
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* Attention Required Card */}
            {(canManageOnboardings || canManageInterviews) && (
                <Card className="shadow-xs border-amber-200/80 dark:border-amber-800/60 bg-amber-50/30 dark:bg-amber-950/20">
                    <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-amber-200/60 dark:border-amber-800/40">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/60 dark:border-amber-800/50">
                                <AlertTriangle className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold text-amber-900 dark:text-amber-200">{t('Attention Required')}</CardTitle>
                                <CardDescription className="text-xs mt-0.5 text-amber-700/80 dark:text-amber-400">{t('Recruitment workflows and pending tasks')}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <div className="space-y-3">
                            {canManageOnboardings && (dashboardData?.onboardingStatus?.pending || 0) > 0 && (
                                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-card/90 dark:bg-zinc-900/90 rounded-xl border border-amber-200 dark:border-amber-800/50 shadow-xs">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                                            <Clock className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-foreground">{t('Pending Candidate Onboardings')}</p>
                                            <p className="text-xs text-muted-foreground">{dashboardData?.onboardingStatus?.pending} {t('new hires waiting for onboarding checklist completion')}</p>
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => router.visit(route('recruitment.candidate-onboardings.index'))}
                                        className="h-8 text-xs font-medium border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/50 cursor-pointer"
                                    >
                                        {t('Review Onboardings')}
                                        <ChevronRight className="h-3 w-3 rtl:rotate-180 ml-1" />
                                    </Button>
                                </div>
                            )}

                            {canManageInterviews && (dashboardData?.overview?.pendingInterviews || 0) > 0 && (
                                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-card/90 dark:bg-zinc-900/90 rounded-xl border border-blue-200 dark:border-blue-800/50 shadow-xs">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400">
                                            <Calendar className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-foreground">{t('Pending Interviews Scheduled')}</p>
                                            <p className="text-xs text-muted-foreground">{dashboardData?.overview?.pendingInterviews} {t('sessions awaiting interview conduct')}</p>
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

                            {!(
                                (canManageOnboardings && (dashboardData?.onboardingStatus?.pending || 0) > 0) ||
                                (canManageInterviews && (dashboardData?.overview?.pendingInterviews || 0) > 0)
                            ) && (
                                <div className="flex flex-col items-center justify-center py-6 text-center">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-2.5">
                                        <CheckCircle2 className="h-6 w-6" />
                                    </div>
                                    <p className="text-sm font-semibold text-foreground">{t('All recruitment tasks are up to date!')}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5 max-w-sm">
                                        {t('No pending bottlenecks or overdue onboarding checklists.')}
                                    </p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}
        </AuthenticatedLayout>
    );
}
