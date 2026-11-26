import React, { useMemo, useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart } from '@/components/charts';
import StatCard, { StatCardColor } from '@/components/stat-card';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    CreditCard,
    DollarSign,
    TrendingDown,
    TrendingUp,
    Receipt,
    FileText,
    CheckCircle2,
    Landmark,
    Calendar,
    ChevronRight,
    type LucideIcon
} from 'lucide-react';
import { formatDate, formatCurrency } from '@/utils/helpers';

interface VendorProps {
    stats: {
        total_payments: number;
        total_expenses: number;
        payment_count: number;
    };
    monthlyPayments?: Array<{ month: string; payments: number }>;
    selectedPaymentYear?: number;
    availableYears?: number[];
    recentReturnInvoices?: Array<{
        id: number;
        invoice_number: string;
        amount: number;
        date: string;
        status: string;
    }>;
    recentDebitNotes?: Array<{
        id: number;
        debit_note_number: string;
        amount: number;
        date: string;
        status: string;
    }>;
    vendor?: {
        name: string;
    };
}

export default function VendorDashboard({
    stats,
    monthlyPayments = [],
    selectedPaymentYear,
    availableYears = [],
    recentReturnInvoices = [],
    recentDebitNotes = [],
    vendor
}: VendorProps) {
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

    const [paymentYear, setPaymentYear] = useState<string>(
        String(selectedPaymentYear || new Date().getFullYear())
    );

    useEffect(() => {
        if (selectedPaymentYear) {
            setPaymentYear(String(selectedPaymentYear));
        }
    }, [selectedPaymentYear]);

    const handlePaymentYearChange = (year: string) => {
        setPaymentYear(year);
        router.get(
            route('account.index'),
            {
                payment_year: year
            },
            {
                preserveState: true,
                preserveScroll: true
            }
        );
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
                id: 'total_payments',
                permission: 'manage-vendor-payments',
                title: t('Total Payments Received'),
                value: formatCurrency(stats?.total_payments || 0),
                subtitle: t('Total received disbursements'),
                icon: DollarSign,
                url: hasPermission('manage-vendor-payments') ? route('account.vendor-payments.index') : undefined,
                color: 'teal'
            },
            {
                id: 'total_expenses',
                permission: 'manage-expenses',
                title: t('Total Billed Expenses'),
                value: formatCurrency(stats?.total_expenses || 0),
                subtitle: t('Total purchase expenses'),
                icon: TrendingDown,
                url: hasPermission('manage-expenses') ? route('account.expenses.index') : undefined,
                color: 'rose'
            },
            {
                id: 'payment_count',
                permission: 'manage-vendor-payments',
                title: t('Disbursement Records'),
                value: stats?.payment_count || 0,
                subtitle: t('Processed settlements'),
                icon: CreditCard,
                url: hasPermission('manage-vendor-payments') ? route('account.vendor-payments.index') : undefined,
                color: 'purple'
            }
        ];

    const visibleStats = statsList.filter(item => hasPermission(item.permission));

    return (
        <AuthenticatedLayout
            breadcrumbs={[{label: t('Account')}, {label: t('Dashboard')}]}
            pageTitle={t('Dashboard')}
            pageDescription={t('Overview of vendor bills, payment disbursements, return purchase orders, and debit notes.')}
        >
            <Head title={t('Vendor Dashboard')} />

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
                    {/* Left: Vendor Dashboard Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Landmark}>
                            {t('Accounting & Finance')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('Account')}</span> {t('Dashboard')}
                        </h1>
                    </div>

                    {/* Right: Payments Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        {hasPermission('manage-vendor-payments') && (
                            <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-muted-foreground">{t('Total Received')}</span>
                                    <BadgeUI
                                        className="bg-teal-50 text-teal-700 ring-teal-600/20 dark:bg-teal-950/40 dark:text-teal-400 dark:ring-teal-500/20"
                                        icon={CheckCircle2}
                                    >
                                        {t('Disbursed')}
                                    </BadgeUI>
                                </div>
                                <div className="text-xl font-bold text-teal-600 dark:text-teal-400">
                                    {formatCurrency(stats?.total_payments || 0)}
                                </div>
                                <span className="text-[10px] text-muted-foreground">
                                    {stats?.payment_count || 0} {t('Disbursements')}
                                </span>
                            </div>
                        )}

                        {/* Vendor Logistics & Invoicing Illustration SVG */}
                        <div className="hidden sm:block flex-shrink-0">
                            <svg
                                viewBox="0 0 260 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="vendor-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="vendor-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                    <linearGradient id="vendor-card-grad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                                        <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0.85" />
                                    </linearGradient>
                                    <linearGradient id="vendor-gold-coin" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#fbbf24" />
                                        <stop offset="100%" stopColor="#d97706" />
                                    </linearGradient>
                                    <linearGradient id="vendor-box-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#d97706" />
                                        <stop offset="100%" stopColor="#b45309" />
                                    </linearGradient>
                                    <filter id="vendor-shadow" x="-10%" y="-10%" width="125%" height="125%" filterUnits="userSpaceOnUse">
                                        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.12" />
                                    </filter>
                                </defs>

                                <ellipse cx="140" cy="72" rx="95" ry="55" fill="url(#vendor-ambient-glow)" />
                                <ellipse cx="130" cy="126" rx="100" ry="7" fill={primaryColor} fillOpacity="0.18" />

                                {/* Purchase Bill / PO Card */}
                                <g transform="translate(44, 22)" filter="url(#vendor-shadow)">
                                    <rect x="0" y="8" width="80" height="96" rx="8" fill="#334155" fillOpacity="0.85" />
                                    <rect x="4" y="14" width="72" height="86" rx="5" fill="url(#vendor-card-grad)" />
                                    <rect x="12" y="22" width="34" height="4" rx="2" fill={primaryColor} />
                                    <rect x="54" y="22" width="14" height="4" rx="2" fill="#d97706" />

                                    <rect x="12" y="32" width="38" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="54" y="32" width="14" height="2.5" rx="1.25" fill="#64748b" />
                                    <rect x="12" y="39" width="42" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="58" y="39" width="10" height="2.5" rx="1.25" fill="#64748b" />

                                    <rect x="12" y="52" width="56" height="22" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.75" />
                                    <path d="M 16 68 L 28 62 L 40 65 L 52 56 L 62 58" fill="none" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="52" cy="56" r="2" fill={primaryColor} />

                                    <line x1="12" y1="82" x2="68" y2="82" stroke="#cbd5e1" strokeWidth="0.75" strokeDasharray="2 1.5" />
                                    <rect x="12" y="86" width="24" height="3" rx="1.5" fill="#64748b" />
                                    <rect x="44" y="85" width="24" height="5" rx="2.5" fill="url(#vendor-primary-grad)" />
                                </g>

                                {/* Supply Box Icon / Delivery Card */}
                                <g transform="translate(138, 42)" filter="url(#vendor-shadow)">
                                    <rect x="0" y="0" width="72" height="52" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
                                    {/* Mini Supply Carton */}
                                    <rect x="10" y="10" width="22" height="22" rx="3" fill="url(#vendor-box-grad)" />
                                    <path d="M 10 17 L 32 17" stroke="#fbbf24" strokeWidth="1.2" />
                                    <path d="M 21 10 L 21 32" stroke="#fbbf24" strokeWidth="1.2" />
                                    <circle cx="21" cy="21" r="2" fill="#ffffff" />

                                    {/* Text Lines */}
                                    <rect x="38" y="12" width="24" height="3" rx="1.5" fill="#334155" />
                                    <rect x="38" y="18" width="18" height="2.5" rx="1.25" fill="#94a3b8" />
                                    <rect x="38" y="24" width="26" height="2.5" rx="1.25" fill="#cbd5e1" />

                                    {/* Status Bar */}
                                    <rect x="10" y="38" width="52" height="5" rx="2.5" fill="#f1f5f9" />
                                    <rect x="10" y="38" width="36" height="5" rx="2.5" fill="#10b981" />
                                </g>

                                {/* Stacked Coins */}
                                <g transform="translate(24, 82)">
                                    <ellipse cx="20" cy="30" rx="20" ry="5.5" fill="#b45309" />
                                    <ellipse cx="20" cy="24" rx="20" ry="5.5" fill="url(#vendor-gold-coin)" />
                                    <ellipse cx="20" cy="18" rx="20" ry="5.5" fill="url(#vendor-gold-coin)" />
                                    <text x="20" y="21" fill="#78350f" fontSize="8" fontWeight="bold" textAnchor="middle">$</text>
                                </g>

                                {/* Floating Settlement Badge */}
                                <g transform="translate(192, 14)" filter="url(#vendor-shadow)">
                                    <rect width="58" height="28" rx="8" fill="#ffffff" stroke="#0d9488" strokeOpacity="0.35" strokeWidth="1" />
                                    <circle cx="15" cy="14" r="8" fill="#ccfbf1" />
                                    <path d="M 11 14 L 14 17 L 19 11" fill="none" stroke="#0d9488" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <text x="27" y="13" fill="#0d9488" fontSize="7.5" fontWeight="bold">VERIFIED</text>
                                    <text x="27" y="21" fill="#64748b" fontSize="5" fontWeight="500">VENDOR</text>
                                </g>

                                <path d="M 36 24 Q 36 29 31 29 Q 36 29 36 34 Q 36 29 41 29 Q 36 29 36 24 Z" fill={primaryColor} opacity="0.75" />
                                <circle cx="216" cy="104" r="2.5" fill="#0d9488" opacity="0.45" />
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Vendor Stats Cards */}
            {visibleStats.length > 0 && (
                <div className={`grid grid-cols-1 ${visibleStats.length === 1 ? 'sm:grid-cols-1 max-w-sm' : visibleStats.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-4 sm:gap-6 mb-6`}>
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

            {/* Monthly Disbursement Trend Chart */}
            {hasPermission('manage-vendor-payments') && (
                <Card className="shadow-xs border-gray-300 dark:border-gray-600 mb-6">
                    <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-300 dark:border-gray-600">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 border border-teal-200/60 dark:border-teal-800/50">
                                <TrendingUp className="h-4 w-4" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold sm:text-lg">
                                    {t('Monthly Disbursement Trend')}
                                </CardTitle>
                                <CardDescription className="text-xs mt-0.5">
                                    {t('Historical overview of your received disbursements across recent months')}
                                </CardDescription>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <BadgeUI className="bg-teal-50 text-teal-700 ring-teal-600/20 dark:bg-teal-950/40 dark:text-teal-400 dark:ring-teal-500/20">
                                {t('Disbursements')}
                            </BadgeUI>
                            <Select
                                value={String(paymentYear)}
                                onValueChange={handlePaymentYearChange}
                            >
                                <SelectTrigger className="h-8 w-[100px] text-xs">
                                    <SelectValue placeholder={String(paymentYear)} />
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
                                data={monthlyPayments}
                                height="100%"
                                showTooltip={true}
                                showGrid={true}
                                showDots={true}
                                strokeWidth={2.5}
                                lines={[
                                    { dataKey: 'payments', color: '#0d9488', name: t('Disbursements') }
                                ]}
                                xAxisKey="month"
                                showLegend={true}
                            />
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Return Invoices & Debit Notes Section */}
            {(hasPermission('manage-vendors') || hasPermission('manage-debit-notes')) && (
                <div className={`grid grid-cols-1 ${hasPermission('manage-vendors') && hasPermission('manage-debit-notes') ? 'lg:grid-cols-2' : ''} gap-6 mb-6`}>
                    {/* Recent Return Purchase Invoices */}
                    {hasPermission('manage-vendors') && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                                            <FileText className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Recent Return Purchase Invoices')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">
                                                {t('Processed purchase return orders and adjustments')}
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {(hasPermission('manage-purchase-returns-invoices') || hasPermission('manage-vendors')) && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('purchase-returns.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {recentReturnInvoices && recentReturnInvoices.length > 0 ? (
                                        <div className="max-h-80 overflow-y-auto space-y-2.5 pr-0.5">
                                            {recentReturnInvoices.map((invoice) => (
                                                <div
                                                    key={invoice.id}
                                                    className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors cursor-pointer hover:bg-muted/50 dark:hover:bg-muted/20"
                                                    onClick={() => router.visit(route('purchase-returns.show', invoice.id))}
                                                >
                                                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/50">
                                                            <Receipt className="h-4 w-4" />
                                                        </div>
                                                        <div className="truncate">
                                                            <div className="flex items-center gap-2">
                                                                <p className="font-semibold text-sm text-foreground truncate">
                                                                    {invoice.invoice_number}
                                                                </p>
                                                                <RandomBadgeUI name={invoice.status} />
                                                            </div>
                                                            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80 mt-1">
                                                                <Calendar className="h-3 w-3 opacity-60" />
                                                                <span>{formatDate(invoice.date)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="shrink-0 ltr:pl-3 rtl:pr-3 text-right">
                                                        <div className="text-rose-600 dark:text-rose-400 font-bold text-sm sm:text-base">
                                                            -{formatCurrency(invoice.amount)}
                                                        </div>
                                                        <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-500/20">
                                                            {t('Return')}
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
                                            <p className="text-sm font-semibold text-foreground">{t('No return invoices yet')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Processed purchase invoice returns will appear here')}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </div>
                        </Card>
                    )}

                    {/* Recent Debit Notes */}
                    {hasPermission('manage-debit-notes') && (
                        <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                            <div>
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50">
                                            <CreditCard className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold">{t('Recent Debit Notes')}</CardTitle>
                                            <CardDescription className="text-xs mt-0.5">
                                                {t('Issued debit note adjustments and vendor deductions')}
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {hasPermission('manage-debit-notes') && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('account.debit-notes.index'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {recentDebitNotes && recentDebitNotes.length > 0 ? (
                                        <div className="max-h-80 overflow-y-auto space-y-2.5 pr-0.5">
                                            {recentDebitNotes.map((note) => (
                                                <div
                                                    key={note.id}
                                                    className={`flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 transition-colors ${
                                                        (hasPermission('view-debit-notes') || hasPermission('manage-debit-notes'))
                                                            ? 'cursor-pointer hover:bg-muted/50 dark:hover:bg-muted/20'
                                                            : ''
                                                    }`}
                                                    onClick={
                                                        (hasPermission('view-debit-notes') || hasPermission('manage-debit-notes'))
                                                            ? () => router.visit(route('account.debit-notes.show', note.id))
                                                            : undefined
                                                    }
                                                >
                                                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/50">
                                                            <CreditCard className="h-4 w-4" />
                                                        </div>
                                                        <div className="truncate">
                                                            <div className="flex items-center gap-2">
                                                                <p className="font-semibold text-sm text-foreground truncate">
                                                                    {note.debit_note_number}
                                                                </p>
                                                                <RandomBadgeUI name={note.status} />
                                                            </div>
                                                            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80 mt-1">
                                                                <Calendar className="h-3 w-3 opacity-60" />
                                                                <span>{formatDate(note.date)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="shrink-0 ltr:pl-3 rtl:pr-3 text-right">
                                                        <div className="text-purple-600 dark:text-purple-400 font-bold text-sm sm:text-base">
                                                            +{formatCurrency(note.amount)}
                                                        </div>
                                                        <BadgeUI className="bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-950/40 dark:text-purple-400 dark:ring-purple-500/20">
                                                            {t('Debit')}
                                                        </BadgeUI>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex h-[200px] flex-col items-center justify-center text-center p-6">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground mb-3 ring-1 ring-border/40">
                                                <CreditCard className="h-6 w-6 opacity-60" />
                                            </div>
                                            <p className="text-sm font-semibold text-foreground">{t('No debit notes yet')}</p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                {t('Issued debit notes will appear here')}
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
