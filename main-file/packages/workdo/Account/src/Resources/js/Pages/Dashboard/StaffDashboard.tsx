import React, { useMemo } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import StatCard, { StatCardColor } from '@/components/stat-card';
import BadgeUI from '@/components/badge-ui';
import {
    Users,
    Building2,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Receipt,
    Wallet,
    ArrowDownLeft,
    ArrowUpRight,
    UserCheck,
    Briefcase,
    Activity,
    type LucideIcon,
    Landmark,
    Calculator,
    FileBarChart,
    Calendar
} from 'lucide-react';
import { formatDate, formatCurrency } from '@/utils/helpers';

interface StaffProps {
    stats: {
        total_clients: number;
        total_vendors: number;
        monthly_revenue: number;
        monthly_expense: number;
    };
    recentActivities: Array<{
        type: string;
        title: string;
        amount: number;
        date: string;
    }>;
}

export default function StaffDashboard({ stats, recentActivities = [] }: StaffProps) {
    const { t } = useTranslation();
    const { adminAllSetting, companyAllSetting, auth } = usePage().props as any;

    const hasPermission = (permission: string) => {
        return auth?.user?.permissions?.includes(permission);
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

    const netProfit = (stats?.monthly_revenue || 0) - (stats?.monthly_expense || 0);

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
                id: 'monthly_revenue',
                permission: 'manage-revenues',
                title: t('Monthly Revenue'),
                value: formatCurrency(stats?.monthly_revenue || 0),
                subtitle: t('Current month'),
                icon: TrendingUp,
                color: 'emerald',
                url: hasPermission('manage-revenues') ? route('account.revenues.index') : undefined
            },
            {
                id: 'monthly_expense',
                permission: 'manage-expenses',
                title: t('Monthly Expense'),
                value: formatCurrency(stats?.monthly_expense || 0),
                subtitle: t('Current month'),
                icon: TrendingDown,
                color: 'rose',
                url: hasPermission('manage-expenses') ? route('account.expenses.index') : undefined
            },
            {
                id: 'clients',
                permission: 'manage-customers',
                title: t('Total Clients'),
                value: stats?.total_clients || 0,
                subtitle: t('Active clients'),
                icon: UserCheck,
                color: 'blue',
                url: hasPermission('manage-customers') ? route('account.customers.index') : undefined
            },
            {
                id: 'vendors',
                permission: 'manage-vendors',
                title: t('Total Vendors'),
                value: stats?.total_vendors || 0,
                subtitle: t('Active vendors'),
                icon: Building2,
                color: 'purple',
                url: hasPermission('manage-vendors') ? route('account.vendors.index') : undefined
            }
        ];

    const visibleStats = statsList.filter(item => hasPermission(item.permission));

    return (
        <AuthenticatedLayout
            breadcrumbs={[{label: t('Account')}, {label: t('Dashboard')}]}
            pageTitle={t('Dashboard')}
            pageDescription={t('Overview of accounting stats, clients, vendors, and transaction activity.')}
        >
            <Head title={t('Staff Dashboard')} />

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
                    {/* Left: Staff Dashboard Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Landmark}>
                            {t('Accounting & Finance')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('Account')}</span> {t('Dashboard')}
                        </h1>
                        {(hasPermission('manage-bank-accounts') || hasPermission('manage-chart-of-accounts') || hasPermission('manage-account-reports')) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {hasPermission('manage-bank-accounts') && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('account.bank-accounts.index'))}
                                    >
                                        <Landmark className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Bank Accounts')}</span>
                                    </Button>
                                )}
                                {hasPermission('manage-chart-of-accounts') && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('account.chart-of-accounts.index'))}
                                    >
                                        <Calculator className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Chart Of Accounts')}</span>
                                    </Button>
                                )}
                                {hasPermission('manage-account-reports') && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('account.reports.index'))}
                                    >
                                        <FileBarChart className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Reports')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Net Cash Flow Summary & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {/* Net Cash Flow Card */}
                        {(hasPermission('manage-revenues') || hasPermission('manage-expenses')) && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">{t('Net Cash Flow')}</span>
                                    {netProfit >= 0 ? (
                                        <BadgeUI
                                            className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                            icon={TrendingUp}
                                        >
                                            {t('Positive')}
                                        </BadgeUI>
                                    ) : (
                                        <BadgeUI
                                            className="bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20"
                                            icon={TrendingDown}
                                        >
                                            {t('Deficit')}
                                        </BadgeUI>
                                    )}
                                </div>
                                <div className={`text-xl font-bold ${netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {formatCurrency(netProfit)}
                                </div>
                            </div>
                        )}

                        {/* Staff Illustration SVG */}
                        <div className="hidden sm:block flex-shrink-0">
                            <svg
                                viewBox="0 0 260 135"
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
                                    <linearGradient id="staff-card-grad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                                        <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0.85" />
                                    </linearGradient>
                                    <linearGradient id="staff-gold-coin" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#fbbf24" />
                                        <stop offset="100%" stopColor="#d97706" />
                                    </linearGradient>
                                    <filter id="staff-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                </defs>

                                <ellipse cx="140" cy="72" rx="95" ry="55" fill="url(#staff-ambient-glow)" />
                                <ellipse cx="130" cy="126" rx="100" ry="7" fill={primaryColor} fillOpacity="0.18" />

                                {/* Folder / Ledger */}
                                <g transform="translate(48, 24)" filter="url(#staff-shadow)">
                                    <rect x="0" y="8" width="78" height="94" rx="8" fill="#334155" fillOpacity="0.85" />
                                    <rect x="4" y="14" width="70" height="84" rx="5" fill="url(#staff-card-grad)" />
                                    <rect x="12" y="22" width="30" height="4" rx="2" fill={primaryColor} />
                                    <rect x="54" y="22" width="12" height="4" rx="2" fill="#10b981" />

                                    <rect x="12" y="32" width="36" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="52" y="32" width="14" height="2.5" rx="1.25" fill="#64748b" />
                                    <rect x="12" y="39" width="40" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="56" y="39" width="10" height="2.5" rx="1.25" fill="#64748b" />

                                    {/* Mini Bars */}
                                    <rect x="12" y="52" width="56" height="24" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <rect x="18" y="64" width="6" height="8" rx="1.5" fill="#10b981" fillOpacity="0.7" />
                                    <rect x="28" y="58" width="6" height="14" rx="1.5" fill={primaryColor} />
                                    <rect x="38" y="66" width="6" height="6" rx="1.5" fill="#ef4444" fillOpacity="0.7" />
                                    <rect x="48" y="60" width="6" height="12" rx="1.5" fill="#10b981" />
                                    <rect x="56" y="56" width="6" height="16" rx="1.5" fill={primaryColor} />

                                    <line x1="12" y1="83" x2="68" y2="83" stroke="#cbd5e1" strokeWidth="0.75" strokeDasharray="2 1.5" />
                                    <rect x="12" y="87" width="24" height="3" rx="1.5" fill="#64748b" />
                                    <rect x="44" y="86" width="24" height="5" rx="2.5" fill="url(#staff-primary-grad)" />
                                </g>

                                {/* Calculator Device */}
                                <g transform="translate(138, 34)" filter="url(#staff-shadow)">
                                    <rect x="0" y="0" width="60" height="86" rx="10" fill="#ffffff" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" />
                                    <rect x="6" y="8" width="48" height="20" rx="5" fill="#0f172a" />
                                    <text x="50" y="22" fill="#34d399" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="end">7,180.00</text>

                                    <rect x="7" y="34" width="12" height="9" rx="2.5" fill="#f1f5f9" />
                                    <text x="13" y="40.5" fill="#475569" fontSize="6" fontWeight="bold" textAnchor="middle">C</text>
                                    <rect x="23" y="34" width="12" height="9" rx="2.5" fill="#f1f5f9" />
                                    <text x="29" y="40.5" fill="#475569" fontSize="6" fontWeight="bold" textAnchor="middle">%</text>
                                    <rect x="39" y="34" width="14" height="9" rx="2.5" fill={primaryColor} fillOpacity="0.15" />
                                    <text x="46" y="40.5" fill={primaryColor} fontSize="7" fontWeight="bold" textAnchor="middle">÷</text>

                                    <rect x="7" y="46" width="12" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="13" y="52.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">7</text>
                                    <rect x="23" y="46" width="12" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="29" y="52.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">8</text>
                                    <rect x="39" y="46" width="14" height="9" rx="2.5" fill={primaryColor} fillOpacity="0.15" />
                                    <text x="46" y="52.5" fill={primaryColor} fontSize="7" fontWeight="bold" textAnchor="middle">×</text>

                                    <rect x="7" y="58" width="12" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="13" y="64.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">4</text>
                                    <rect x="23" y="58" width="12" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="29" y="64.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">5</text>
                                    <rect x="39" y="58" width="14" height="9" rx="2.5" fill={primaryColor} fillOpacity="0.15" />
                                    <text x="46" y="64.5" fill={primaryColor} fontSize="7" fontWeight="bold" textAnchor="middle">-</text>

                                    <rect x="7" y="70" width="12" height="10" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="13" y="77" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">1</text>
                                    <rect x="23" y="70" width="12" height="10" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="29" y="77" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">0</text>
                                    <rect x="39" y="70" width="14" height="10" rx="3" fill="url(#staff-primary-grad)" />
                                    <text x="46" y="77.5" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle">=</text>
                                </g>

                                {/* Coins Stack */}
                                <g transform="translate(26, 82)">
                                    <ellipse cx="20" cy="30" rx="20" ry="5.5" fill="#b45309" />
                                    <ellipse cx="20" cy="24" rx="20" ry="5.5" fill="url(#staff-gold-coin)" />
                                    <ellipse cx="20" cy="18" rx="20" ry="5.5" fill="url(#staff-gold-coin)" />
                                    <text x="20" y="21" fill="#78350f" fontSize="8" fontWeight="bold" textAnchor="middle">$</text>
                                </g>

                                {/* Floating Staff Badge */}
                                <g transform="translate(192, 12)" filter="url(#staff-shadow)">
                                    <rect width="56" height="28" rx="8" fill="#ffffff" stroke="#10b981" strokeOpacity="0.35" strokeWidth="1" />
                                    <circle cx="15" cy="14" r="8" fill="#d1fae5" />
                                    <path d="M 11 15 L 14 12 L 18 14 L 19 11" fill="none" stroke="#059669" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    <text x="27" y="13" fill="#059669" fontSize="7.5" fontWeight="bold">+15.2%</text>
                                    <text x="27" y="21" fill="#64748b" fontSize="5" fontWeight="500">GROWTH</text>
                                </g>

                                <path d="M 36 24 Q 36 29 31 29 Q 36 29 36 34 Q 36 29 41 29 Q 36 29 36 24 Z" fill={primaryColor} opacity="0.75" />
                                <circle cx="216" cy="98" r="2.5" fill="#10b981" opacity="0.45" />
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Financial Stats Cards */}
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

            {/* Monthly Summary & Recent Activities */}
            {(hasPermission('manage-revenues') || hasPermission('manage-expenses')) && (
                <div className={`grid grid-cols-1 ${hasPermission('manage-revenues') && hasPermission('manage-expenses') ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Monthly Financial Breakdown */}
                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                        <div>
                            <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-300 dark:border-gray-600">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                        <Activity className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-base font-semibold sm:text-lg">
                                            {t('Monthly Financial Performance')}
                                        </CardTitle>
                                        <CardDescription className="text-xs mt-0.5">
                                            {t('Revenue vs expense breakdown for the current month')}
                                        </CardDescription>
                                    </div>
                                </div>
                                <BadgeUI className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20">
                                    {t('Summary')}
                                </BadgeUI>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-3">
                                {/* Revenue Block */}
                                {hasPermission('manage-revenues') && (
                                    <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors">
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                                <TrendingUp className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm text-foreground">{t('Revenue')}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{t('Total received this month')}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-emerald-600 dark:text-emerald-400 font-bold text-base">
                                                {formatCurrency(stats?.monthly_revenue || 0)}
                                            </div>
                                            <BadgeUI className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20">
                                                {t('Inflow')}
                                            </BadgeUI>
                                        </div>
                                    </div>
                                )}

                                {/* Expense Block */}
                                {hasPermission('manage-expenses') && (
                                    <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors">
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                                                <TrendingDown className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm text-foreground">{t('Expense')}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{t('Total disbursed this month')}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-rose-600 dark:text-rose-400 font-bold text-base">
                                                {formatCurrency(stats?.monthly_expense || 0)}
                                            </div>
                                            <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20">
                                                {t('Outflow')}
                                            </BadgeUI>
                                        </div>
                                    </div>
                                )}

                                {/* Net Profit Block */}
                                {(hasPermission('manage-revenues') && hasPermission('manage-expenses')) && (
                                    <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-primary/25 bg-gradient-to-r from-primary/5 via-primary/8 to-primary/5 dark:from-primary/10 dark:to-primary/5">
                                        <div className="flex items-center gap-3.5">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/20">
                                                <DollarSign className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="font-semibold text-sm text-foreground">{t('Net Margin')}</p>
                                                    <BadgeUI
                                                        className={netProfit >= 0
                                                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20'
                                                            : 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20'
                                                        }
                                                    >
                                                        {netProfit >= 0 ? t('Surplus') : t('Deficit')}
                                                    </BadgeUI>
                                                </div>
                                                <p className="text-xs text-muted-foreground mt-0.5">{t('Current month net balance')}</p>
                                            </div>
                                        </div>
                                        <div className={`font-bold text-base ${netProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                                            {formatCurrency(netProfit)}
                                        </div>
                                    </div>
                                )}

                                {/* Monthly Activity Proportion Bar */}
                                {(hasPermission('manage-revenues') && hasPermission('manage-expenses')) && (() => {
                                    const total = (stats?.monthly_revenue || 0) + (stats?.monthly_expense || 0);
                                    const revPct = total > 0 ? Math.round(((stats?.monthly_revenue || 0) / total) * 100) : 50;
                                    const expPct = total > 0 ? 100 - revPct : 50;
                                    return (
                                        <div className="pt-2">
                                            <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1.5 font-medium">
                                                <span>{t('Inflow vs Outflow Ratio')}</span>
                                                <span>{revPct}% / {expPct}%</span>
                                            </div>
                                            <div className="h-2 w-full rounded-full bg-muted overflow-hidden flex">
                                                <div className="h-full bg-emerald-500 rounded-l-full transition-all duration-500" style={{ width: `${revPct}%` }} />
                                                <div className="h-full bg-rose-500 rounded-r-full transition-all duration-500" style={{ width: `${expPct}%` }} />
                                            </div>
                                        </div>
                                    );
                                })()}
                            </CardContent>
                        </div>
                    </Card>

                    {/* Recent Activities */}
                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                        <div>
                            {(() => {
                                const visibleActivities = recentActivities.filter(a =>
                                    a.type === 'Revenue' ? hasPermission('manage-revenues') : hasPermission('manage-expenses')
                                );
                                return (
                                    <>
                                        <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                                                    <Receipt className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-base font-semibold sm:text-lg">
                                                        {t('Recent Activities')}
                                                    </CardTitle>
                                                    <CardDescription className="text-xs mt-0.5">
                                                        {t('Latest transaction entries and postings')}
                                                    </CardDescription>
                                                </div>
                                            </div>
                                            <BadgeUI className="bg-primary/10 text-primary ring-primary/20 dark:bg-primary/20 dark:text-primary dark:ring-primary/30">
                                                {t('Live Feed')}
                                            </BadgeUI>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            {visibleActivities.length > 0 ? (
                                                <div className="max-h-80 overflow-y-auto space-y-2.5 pr-0.5">
                                                    {visibleActivities.map((activity, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors"
                                                        >
                                                            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                                                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.type === 'Revenue'
                                                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50'
                                                                    : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50'
                                                                    }`}>
                                                                    {activity.type === 'Revenue' ? (
                                                                        <ArrowDownLeft className="h-4 w-4" />
                                                                    ) : (
                                                                        <ArrowUpRight className="h-4 w-4" />
                                                                    )}
                                                                </div>
                                                                <div className="truncate">
                                                                    <div className="flex items-center gap-2">
                                                                        <p className="font-semibold text-sm text-foreground truncate">
                                                                            {activity.title}
                                                                        </p>
                                                                        <BadgeUI className={activity.type === 'Revenue'
                                                                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20'
                                                                            : 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20'
                                                                        }>
                                                                            {activity.type}
                                                                        </BadgeUI>
                                                                    </div>
                                                                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80 mt-1">
                                                                        <Calendar className="h-3 w-3 opacity-60" />
                                                                        <span>{formatDate(activity.date)}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="shrink-0 ltr:pl-3 rtl:pr-3 text-right">
                                                                <div className={`font-bold text-sm sm:text-base ${activity.type === 'Revenue' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                                                                    }`}>
                                                                    {activity.type === 'Revenue' ? '+' : '-'}{formatCurrency(activity.amount)}
                                                                </div>
                                                                <span className="text-[10px] text-muted-foreground block">
                                                                    {activity.type === 'Revenue' ? t('Inflow') : t('Outflow')}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                        <DollarSign className="h-6 w-6 opacity-60" />
                                                    </div>
                                                    <p className="text-sm font-semibold text-foreground">{t('No recent activities')}</p>
                                                    <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                        {t('Recent accounting activities will appear here')}
                                                    </p>
                                                </div>
                                            )}
                                        </CardContent>
                                    </>
                                );
                            })()}
                        </div>
                    </Card>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
