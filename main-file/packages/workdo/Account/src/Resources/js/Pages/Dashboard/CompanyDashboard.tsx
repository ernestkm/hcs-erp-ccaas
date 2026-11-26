import React, { useMemo, useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart } from '@/components/charts';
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
    UserCheck,
    Building2,
    CreditCard,
    ArrowUpCircle,
    ArrowDownCircle,
    TrendingUp,
    TrendingDown,
    ChevronRight,
    Receipt,
    Wallet,
    ArrowDownLeft,
    ArrowUpRight,
    Landmark,
    FileBarChart,
    Calculator,
    Calendar,
    type LucideIcon
} from 'lucide-react';
import { formatDate, formatCurrency } from '@/utils/helpers';

interface AccountProps {
    message?: string;
    stats?: {
        total_items?: number;
        active_items?: number;
        inactive_items?: number;
        total_clients?: number;
        total_vendors?: number;
        total_customer_payment?: number;
        total_vendor_payment?: number;
        total_revenue?: number;
        total_expense?: number;
        net_profit?: number;
    };
    monthlyVendorPayments?: Array<{ month: string; vendor_payments: number }>;
    monthlyCustomerPayments?: Array<{ month: string; customer_payments: number }>;
    selectedCustomerPaymentYear?: number;
    selectedVendorPaymentYear?: number;
    availableYears?: number[];
    recentRevenues?: Array<{ id: number; title: string; description: string; amount: number; date: string }>;
    recentExpenses?: Array<{ id: number; title: string; description: string; amount: number; date: string }>;
    recent_items?: Array<{
        id: number;
        name: string;
        created_at: string;
    }>;
}

export default function AccountIndex({
    message,
    stats,
    monthlyVendorPayments = [],
    monthlyCustomerPayments = [],
    selectedCustomerPaymentYear,
    selectedVendorPaymentYear,
    availableYears = [],
    recentRevenues = [],
    recentExpenses = [],
    recent_items
}: AccountProps) {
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

    const [customerPaymentYear, setCustomerPaymentYear] = useState<string>(
        String(selectedCustomerPaymentYear || new Date().getFullYear())
    );
    const [vendorPaymentYear, setVendorPaymentYear] = useState<string>(
        String(selectedVendorPaymentYear || new Date().getFullYear())
    );

    useEffect(() => {
        if (selectedCustomerPaymentYear) {
            setCustomerPaymentYear(String(selectedCustomerPaymentYear));
        }
    }, [selectedCustomerPaymentYear]);

    useEffect(() => {
        if (selectedVendorPaymentYear) {
            setVendorPaymentYear(String(selectedVendorPaymentYear));
        }
    }, [selectedVendorPaymentYear]);

    const handleCustomerPaymentYearChange = (year: string) => {
        setCustomerPaymentYear(year);
        router.get(
            route('account.index'),
            {
                customer_payment_year: year,
                vendor_payment_year: vendorPaymentYear
            },
            {
                preserveState: true,
                preserveScroll: true
            }
        );
    };

    const handleVendorPaymentYearChange = (year: string) => {
        setVendorPaymentYear(year);
        router.get(
            route('account.index'),
            {
                customer_payment_year: customerPaymentYear,
                vendor_payment_year: year
            },
            {
                preserveState: true,
                preserveScroll: true
            }
        );
    };

    const hasPermission = (permission: string) => {
        return auth?.user?.permissions?.includes(permission);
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
                id: 'revenue',
                permission: 'manage-revenues',
                title: t('Total Revenue'),
                value: formatCurrency(stats?.total_revenue || 0),
                subtitle: t('Incoming revenue'),
                icon: TrendingUp,
                url: hasPermission('manage-revenues') ? route('account.revenues.index') : undefined,
                color: 'emerald'
            },
            {
                id: 'expense',
                permission: 'manage-expenses',
                title: t('Total Expense'),
                value: formatCurrency(stats?.total_expense || 0),
                subtitle: t('Outgoing expense'),
                icon: TrendingDown,
                url: hasPermission('manage-expenses') ? route('account.expenses.index') : undefined,
                color: 'rose'
            },
            {
                id: 'customer_payments',
                permission: 'manage-customer-payments',
                title: t('Customer Payments'),
                value: formatCurrency(stats?.total_customer_payment || 0),
                subtitle: t('Received payments'),
                icon: ArrowDownCircle,
                url: hasPermission('manage-customer-payments') ? route('account.customer-payments.index') : undefined,
                color: 'teal'
            },
            {
                id: 'vendor_payments',
                permission: 'manage-vendor-payments',
                title: t('Vendor Payments'),
                value: formatCurrency(stats?.total_vendor_payment || 0),
                subtitle: t('Paid to vendors'),
                icon: ArrowUpCircle,
                url: hasPermission('manage-vendor-payments') ? route('account.vendor-payments.index') : undefined,
                color: 'amber'
            },
            {
                id: 'clients',
                permission: 'manage-customers',
                title: t('Total Clients'),
                value: stats?.total_clients || 0,
                subtitle: t('Active clients'),
                icon: UserCheck,
                url: hasPermission('manage-customers') ? route('account.customers.index') : undefined,
                color: 'blue'
            },
            {
                id: 'vendors',
                permission: 'manage-vendors',
                title: t('Total Vendors'),
                value: stats?.total_vendors || 0,
                subtitle: t('Active vendors'),
                icon: Building2,
                url: hasPermission('manage-vendors') ? route('account.vendors.index') : undefined,
                color: 'purple'
            }
        ];

    const visibleStats = statsList.filter(item => hasPermission(item.permission));
    const netProfitValue = stats?.net_profit ?? ((stats?.total_revenue || 0) - (stats?.total_expense || 0));

    return (
        <AuthenticatedLayout
            breadcrumbs={[{label: t('Account Dashboard')}]}
            pageTitle={t('Account Dashboard')}
            pageDescription={t('Track financial performance, revenues, expenses, clients, and vendor activity.')}
        >
            <Head title={t('Account Dashboard')} />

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
                    {/* Left: Account Dashboard Info */}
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
                                    {netProfitValue >= 0 ? (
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
                                <div className={`text-xl font-bold ${netProfitValue >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                    {formatCurrency(netProfitValue)}
                                </div>
                            </div>
                        )}

                        {/* Account Dashboard Illustration SVG */}
                        <div className="hidden sm:block flex-shrink-0">
                            <svg
                                viewBox="0 0 260 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="acc-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="acc-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <linearGradient id="acc-card-grad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                                        <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0.85" />
                                    </linearGradient>
                                    <linearGradient id="acc-screen-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#0f172a" />
                                        <stop offset="100%" stopColor="#1e293b" />
                                    </linearGradient>
                                    <linearGradient id="acc-gold-coin-1" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#fbbf24" />
                                        <stop offset="50%" stopColor="#f59e0b" />
                                        <stop offset="100%" stopColor="#d97706" />
                                    </linearGradient>
                                    <linearGradient id="acc-gold-coin-2" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#fde68a" />
                                        <stop offset="100%" stopColor="#f59e0b" />
                                    </linearGradient>
                                    <linearGradient id="acc-emerald-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#34d399" />
                                        <stop offset="100%" stopColor="#059669" />
                                    </linearGradient>
                                    <filter id="acc-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                    <filter id="acc-shadow-sm" x="-15%" y="-15%" width="130%" height="130%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0f172a" floodOpacity="0.08" />
                                    </filter>
                                </defs>

                                {/* Ambient Glow */}
                                <ellipse cx="140" cy="72" rx="95" ry="55" fill="url(#acc-ambient-glow)" />

                                {/* Platform Base */}
                                <ellipse cx="130" cy="126" rx="100" ry="7" fill={primaryColor} fillOpacity="0.18" />
                                <ellipse cx="130" cy="126" rx="75" ry="4.5" fill={primaryColor} fillOpacity="0.25" />

                                {/* 1. FINANCIAL REPORT / INVOICE CLIPBOARD */}
                                <g transform="translate(48, 22)" filter="url(#acc-shadow)">
                                    <rect x="0" y="8" width="76" height="96" rx="8" fill="#334155" fillOpacity="0.85" />
                                    <rect x="0" y="8" width="76" height="96" rx="8" stroke="#475569" strokeWidth="1" fill="none" />
                                    <rect x="4" y="14" width="68" height="86" rx="5" fill="url(#acc-card-grad)" />

                                    <rect x="23" y="4" width="30" height="9" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.75" />
                                    <rect x="31" y="1" width="14" height="5" rx="2" fill="#64748b" />
                                    <circle cx="38" cy="8.5" r="1.5" fill="#475569" />

                                    <rect x="10" y="22" width="28" height="4" rx="2" fill={primaryColor} />
                                    <rect x="52" y="22" width="14" height="4" rx="2" fill="#10b981" fillOpacity="0.8" />

                                    <rect x="10" y="32" width="34" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="50" y="32" width="16" height="2.5" rx="1.25" fill="#64748b" />

                                    <rect x="10" y="39" width="38" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="54" y="39" width="12" height="2.5" rx="1.25" fill="#64748b" />

                                    <rect x="10" y="46" width="30" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="52" y="46" width="14" height="2.5" rx="1.25" fill="#64748b" />

                                    {/* Mini Financial Chart on Sheet */}
                                    <rect x="10" y="54" width="56" height="22" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <path d="M 14 70 L 25 64 L 36 67 L 48 59 L 60 61" fill="none" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M 14 70 L 25 64 L 36 67 L 48 59 L 60 61 L 60 73 L 14 73 Z" fill={primaryColor} fillOpacity="0.12" />
                                    <circle cx="48" cy="59" r="2" fill={primaryColor} />
                                    <circle cx="60" cy="61" r="2" fill={primaryColor} />

                                    <line x1="10" y1="81" x2="66" y2="81" stroke="#cbd5e1" strokeWidth="0.75" strokeDasharray="2 1.5" />
                                    <rect x="10" y="85" width="22" height="3" rx="1.5" fill="#64748b" />
                                    <rect x="42" y="84" width="24" height="5" rx="2.5" fill="url(#acc-primary-grad)" />
                                </g>

                                {/* 2. FINANCIAL CALCULATOR */}
                                <g transform="translate(136, 32)" filter="url(#acc-shadow)">
                                    <rect x="0" y="0" width="62" height="88" rx="12" fill="#ffffff" />
                                    <rect x="0" y="0" width="62" height="88" rx="12" stroke={primaryColor} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />

                                    <rect x="6" y="8" width="50" height="22" rx="6" fill="url(#acc-screen-grad)" />
                                    <text x="12" y="18" fill="#38bdf8" fontSize="6" fontFamily="monospace" fontWeight="bold">TAX</text>
                                    <text x="51" y="24" fill="#34d399" fontSize="9.5" fontFamily="monospace" fontWeight="bold" textAnchor="end">8,420.50</text>

                                    <rect x="36" y="11" width="15" height="4" rx="1" fill="#475569" fillOpacity="0.6" />
                                    <line x1="41" y1="11" x2="41" y2="15" stroke="#334155" strokeWidth="0.5" />
                                    <line x1="46" y1="11" x2="46" y2="15" stroke="#334155" strokeWidth="0.5" />

                                    {/* Buttons */}
                                    <rect x="7" y="35" width="13" height="9" rx="2.5" fill="#f1f5f9" />
                                    <text x="13.5" y="41.5" fill="#475569" fontSize="6" fontWeight="bold" textAnchor="middle">C</text>
                                    <rect x="24" y="35" width="13" height="9" rx="2.5" fill="#f1f5f9" />
                                    <text x="30.5" y="41.5" fill="#475569" fontSize="6" fontWeight="bold" textAnchor="middle">%</text>
                                    <rect x="41" y="35" width="14" height="9" rx="2.5" fill={primaryColor} fillOpacity="0.15" />
                                    <text x="48" y="41.5" fill={primaryColor} fontSize="7" fontWeight="bold" textAnchor="middle">÷</text>

                                    <rect x="7" y="47" width="13" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="13.5" y="53.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">7</text>
                                    <rect x="24" y="47" width="13" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="30.5" y="53.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">8</text>
                                    <rect x="41" y="47" width="14" height="9" rx="2.5" fill={primaryColor} fillOpacity="0.15" />
                                    <text x="48" y="53.5" fill={primaryColor} fontSize="7" fontWeight="bold" textAnchor="middle">×</text>

                                    <rect x="7" y="59" width="13" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="13.5" y="65.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">4</text>
                                    <rect x="24" y="59" width="13" height="9" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="30.5" y="65.5" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">5</text>
                                    <rect x="41" y="59" width="14" height="9" rx="2.5" fill={primaryColor} fillOpacity="0.15" />
                                    <text x="48" y="65.5" fill={primaryColor} fontSize="7" fontWeight="bold" textAnchor="middle">-</text>

                                    <rect x="7" y="71" width="13" height="10" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="13.5" y="78" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">1</text>
                                    <rect x="24" y="71" width="13" height="10" rx="2.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.5" />
                                    <text x="30.5" y="78" fill="#334155" fontSize="6.5" fontWeight="600" textAnchor="middle">0</text>
                                    <rect x="41" y="71" width="14" height="10" rx="3" fill="url(#acc-primary-grad)" />
                                    <text x="48" y="78.5" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle">=</text>
                                </g>

                                {/* 3. STACK OF COINS */}
                                <g transform="translate(26, 78)" filter="url(#acc-shadow-sm)">
                                    <path d="M 0 32 C 0 35.5 10 38 22 38 C 34 38 44 35.5 44 32 L 44 38 C 44 41.5 34 44 22 44 C 10 44 0 41.5 0 38 Z" fill="#b45309" />
                                    <ellipse cx="22" cy="32" rx="22" ry="6" fill="url(#acc-gold-coin-2)" />
                                    <ellipse cx="22" cy="32" rx="19" ry="5" fill="none" stroke="#fef08a" strokeWidth="0.75" opacity="0.8" />

                                    <path d="M 0 24 C 0 27.5 10 30 22 30 C 34 30 44 27.5 44 24 L 44 30 C 44 33.5 34 36 22 36 C 10 36 0 33.5 0 30 Z" fill="#b45309" />
                                    <ellipse cx="22" cy="24" rx="22" ry="6" fill="url(#acc-gold-coin-2)" />
                                    <ellipse cx="22" cy="24" rx="19" ry="5" fill="none" stroke="#fef08a" strokeWidth="0.75" opacity="0.8" />

                                    <path d="M 0 16 C 0 19.5 10 22 22 22 C 34 22 44 19.5 44 16 L 44 22 C 44 25.5 34 28 22 28 C 10 28 0 25.5 0 22 Z" fill="#d97706" />
                                    <ellipse cx="22" cy="16" rx="22" ry="6" fill="url(#acc-gold-coin-1)" />
                                    <ellipse cx="22" cy="16" rx="19" ry="5" fill="none" stroke="#fef08a" strokeWidth="1" opacity="0.9" />
                                    <text x="22" y="19" fill="#78350f" fontSize="9" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">$</text>
                                </g>

                                {/* Secondary Emerald Coin Stack */}
                                <g transform="translate(108, 92)" filter="url(#acc-shadow-sm)">
                                    <path d="M 0 16 C 0 19 8 21 18 21 C 28 21 36 19 36 16 L 36 21 C 36 24 28 26 18 26 C 8 26 0 24 0 21 Z" fill="#047857" />
                                    <ellipse cx="18" cy="16" rx="18" ry="5" fill="url(#acc-emerald-grad)" />

                                    <path d="M 0 10 C 0 13 8 15 18 15 C 28 15 36 13 36 10 L 36 15 C 36 18 28 20 18 20 C 8 20 0 18 0 15 Z" fill="#047857" />
                                    <ellipse cx="18" cy="10" rx="18" ry="5" fill="#10b981" />
                                    <ellipse cx="18" cy="10" rx="15" ry="4" fill="none" stroke="#a7f3d0" strokeWidth="0.8" opacity="0.9" />
                                    <text x="18" y="12.5" fill="#064e3b" fontSize="7.5" fontWeight="bold" textAnchor="middle">$</text>
                                </g>

                                {/* 4. FLOATING PROFIT / ANALYTICS BADGE */}
                                <g transform="translate(192, 10)" filter="url(#acc-shadow)">
                                    <rect width="58" height="30" rx="8" fill="#ffffff" />
                                    <rect width="58" height="30" rx="8" stroke="#10b981" strokeOpacity="0.35" strokeWidth="1" fill="none" />

                                    <rect x="5" y="6" width="18" height="18" rx="5" fill="#d1fae5" />
                                    <path d="M 9 17 L 14 11 L 18 14 L 19 10" fill="none" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

                                    <text x="27" y="15" fill="#059669" fontSize="8" fontWeight="bold">+28.4%</text>
                                    <text x="27" y="23" fill="#64748b" fontSize="5.5" fontWeight="500">PROFIT</text>
                                </g>

                                {/* 5. SPARKLES & ACCENTS */}
                                <path d="M 36 24 Q 36 29 31 29 Q 36 29 36 34 Q 36 29 41 29 Q 36 29 36 24 Z" fill={primaryColor} opacity="0.75" />
                                <path d="M 224 56 Q 224 60 220 60 Q 224 60 224 64 Q 224 60 228 60 Q 224 60 224 56 Z" fill="#fbbf24" opacity="0.85" />
                                <circle cx="132" cy="18" r="2.5" fill={primaryColor} opacity="0.4" />
                                <circle cx="212" cy="98" r="3" fill="#10b981" opacity="0.45" />
                                <circle cx="28" cy="62" r="2" fill={primaryColor} opacity="0.5" />
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Financial Stats Cards */}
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

            {/* Charts Section */}
            {(hasPermission('manage-customer-payments') || hasPermission('manage-vendor-payments')) && (
                <div className="grid grid-cols-1 gap-6 mb-6">
                    {/* Monthly Customer Payments */}
                    {hasPermission('manage-customer-payments') && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                            <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-300 dark:border-gray-600">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                        <TrendingUp className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-base font-semibold sm:text-lg">
                                            {t('Monthly Customer Payments')}
                                        </CardTitle>
                                        <CardDescription className="text-xs mt-0.5">
                                            {t('Monthly overview of inflow and client receivables')}
                                        </CardDescription>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <BadgeUI className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20">
                                        {t('Inflow')}
                                    </BadgeUI>
                                    <Select
                                        value={String(customerPaymentYear)}
                                        onValueChange={handleCustomerPaymentYearChange}
                                    >
                                        <SelectTrigger className="h-8 w-[100px] text-xs">
                                            <SelectValue placeholder={String(customerPaymentYear)} />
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
                                        data={monthlyCustomerPayments}
                                        height="100%"
                                        showTooltip={true}
                                        showGrid={true}
                                        showDots={true}
                                        strokeWidth={2.5}
                                        lines={[
                                            { dataKey: 'customer_payments', color: '#10b77f', name: t('Customer Payments') }
                                        ]}
                                        xAxisKey="month"
                                        showLegend={true}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Monthly Vendor Payments */}
                    {hasPermission('manage-vendor-payments') && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                            <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-300 dark:border-gray-600">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                                        <CreditCard className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-base font-semibold sm:text-lg">
                                            {t('Monthly Vendor Payments')}
                                        </CardTitle>
                                        <CardDescription className="text-xs mt-0.5">
                                            {t('Monthly overview of disbursements and vendor payables')}
                                        </CardDescription>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20">
                                        {t('Outflow')}
                                    </BadgeUI>
                                    <Select
                                        value={String(vendorPaymentYear)}
                                        onValueChange={handleVendorPaymentYearChange}
                                    >
                                        <SelectTrigger className="h-8 w-[100px] text-xs">
                                            <SelectValue placeholder={String(vendorPaymentYear)} />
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
                                        data={monthlyVendorPayments}
                                        height="100%"
                                        showTooltip={true}
                                        showGrid={true}
                                        showDots={true}
                                        strokeWidth={2.5}
                                        lines={[
                                            { dataKey: 'vendor_payments', color: '#ef4444', name: t('Vendor Payments') }
                                        ]}
                                        xAxisKey="month"
                                        showLegend={true}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            )}

            {/* Recent Revenues & Expenses */}
            {(hasPermission('manage-revenues') || hasPermission('manage-expenses')) && (
                <div className={`grid grid-cols-1 ${hasPermission('manage-revenues') && hasPermission('manage-expenses') ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Recent Revenues */}
                    {hasPermission('manage-revenues') && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                            <ArrowDownLeft className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Recent Revenues')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Latest incoming transactions')}</CardDescription>
                                        </div>
                                    </div>
                                    {hasPermission('manage-revenues') && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('account.revenues.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {recentRevenues && recentRevenues.length > 0 ? (
                                        <div className="max-h-80 overflow-y-auto space-y-2.5 pr-0.5">
                                            {recentRevenues.slice(0, 5).map((revenue) => (
                                                <div
                                                    key={revenue.id}
                                                    className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50">
                                                            <Receipt className="h-4 w-4" />
                                                        </div>
                                                        <div className="truncate">
                                                            <p className="font-semibold text-sm text-foreground truncate">
                                                                {revenue.title}
                                                            </p>
                                                            <p className="text-xs text-muted-foreground truncate mt-0.5">
                                                                {revenue.description}
                                                            </p>
                                                            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80 mt-1">
                                                                <Calendar className="h-3 w-3 opacity-60" />
                                                                <span>{formatDate(revenue.date)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="shrink-0 ltr:pl-3 rtl:pr-3 text-right">
                                                        <div className="text-emerald-600 dark:text-emerald-400 font-bold text-sm sm:text-base">
                                                            +{formatCurrency(revenue.amount)}
                                                        </div>
                                                        <BadgeUI className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20">
                                                            {t('Inflow')}
                                                        </BadgeUI>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Receipt className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No revenue recorded')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Recent revenue entries will appear here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Recent Expenses */}
                    {hasPermission('manage-expenses') && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                                            <ArrowUpRight className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Recent Expenses')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">{t('Latest outgoing expenditures')}</CardDescription>
                                        </div>
                                    </div>
                                    {hasPermission('manage-expenses') && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('account.expenses.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {recentExpenses && recentExpenses.length > 0 ? (
                                        <div className="max-h-80 overflow-y-auto space-y-2.5 pr-0.5">
                                            {recentExpenses.slice(0, 5).map((expense) => (
                                                <div
                                                    key={expense.id}
                                                    className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                                                            <Wallet className="h-4 w-4" />
                                                        </div>
                                                        <div className="truncate">
                                                            <p className="font-semibold text-sm text-foreground truncate">
                                                                {expense.title}
                                                            </p>
                                                            <p className="text-xs text-muted-foreground truncate mt-0.5">
                                                                {expense.description}
                                                            </p>
                                                            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80 mt-1">
                                                                <Calendar className="h-3 w-3 opacity-60" />
                                                                <span>{formatDate(expense.date)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="shrink-0 ltr:pl-3 rtl:pr-3 text-right">
                                                        <div className="text-rose-600 dark:text-rose-400 font-bold text-sm sm:text-base">
                                                            -{formatCurrency(expense.amount)}
                                                        </div>
                                                        <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20">
                                                            {t('Outflow')}
                                                        </BadgeUI>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <Wallet className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No expenses recorded')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Recent expense entries will appear here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}
                </div>
            )}
        </AuthenticatedLayout>
    );
}
