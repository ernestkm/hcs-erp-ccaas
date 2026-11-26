import React, { useMemo, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';
import StatCard, { StatCardColor } from '@/components/stat-card';
import { LineChart } from '@/components/charts';
import GenerateAvatar from '@/components/generate-avatar';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    DollarSign,
    ShoppingCart,
    Package,
    Users,
    TrendingUp,
    AlertTriangle,
    Plus,
    Store,
    Barcode,
    FileBarChart,
    ChevronRight,
    ChevronLeft,
    ShoppingBag,
    Calendar,
    type LucideIcon
} from 'lucide-react';
import { formatDate, formatCurrency } from '@/utils/helpers';

interface WeekHeatmapHour {
    hour: number;
    hourLabel: string;
    transactions: number;
    itemsSold: number;
    sales: number;
    intensity: number;
}

interface WeekHeatmapDay {
    dayKey: string;
    dayName: string;
    date: string;
    dayTotalTransactions: number;
    dayTotalItems: number;
    dayTotalSales: number;
    dayAvgSale: number;
    weekPercentage: number;
    hours: WeekHeatmapHour[];
}

interface WeekSalesHeatmap {
    weekStart: string;
    weekEnd: string;
    weekNumber: number;
    weekYear: number;
    weekLabel: string;
    weekOffset: number;
    totalWeekTransactions: number;
    totalWeekItems: number;
    totalWeekSales: number;
    days: WeekHeatmapDay[];
}

interface MonthlyOrderItem {
    month: string;
    orders: number;
}

interface PosProps {
    stats: {
        today_sales: number;
        week_sales: number;
        month_sales: number;
        total_sales: number;
        total_revenue: number;
        avg_transaction: number;
        total_products: number;
        low_stock_products?: number;
        total_customers: number;
        walk_in_sales: number;
    };
    topProducts: Array<{
        name: string;
        total_quantity: number;
        total_revenue: number;
    }>;
    recentSales: Array<{
        id: number;
        sale_number: string;
        total: number;
        created_at: string;
        customer?: { name: string };
        warehouse?: { name: string };
    }>;
    salesByStatus: Record<string, number>;
    outOfStockProductsList: Array<{
        product_name: string;
        sku: string;
        warehouse_name: string;
        stock: number;
    }>;
    weekSalesHeatmap?: WeekSalesHeatmap;
    monthlyOrders?: MonthlyOrderItem[];
    selectedOrderYear?: number;
    availableYears?: number[];
}

export default function PosIndex({
    stats,
    topProducts,
    recentSales,
    salesByStatus,
    outOfStockProductsList,
    weekSalesHeatmap,
    monthlyOrders = [],
    selectedOrderYear,
    availableYears = []
}: PosProps) {
    const { t } = useTranslation();
    const { adminAllSetting, companyAllSetting, auth } = usePage().props as any;

    const [selectedYear, setSelectedYear] = useState<string>(
        String(selectedOrderYear || new Date().getFullYear())
    );

    useEffect(() => {
        if (selectedOrderYear) {
            setSelectedYear(String(selectedOrderYear));
        }
    }, [selectedOrderYear]);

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

    const canCreatePos = hasPermission('create-pos') || hasPermission('manage-pos');
    const canManagePosOrders = hasPermission('manage-pos-orders') || hasPermission('view-pos-orders');
    const canManagePosBarcodes = hasPermission('manage-pos-barcodes') || hasPermission('print-pos-barcodes');
    const canViewPosReports = hasPermission('view-pos-reports') || hasPermission('manage-pos-reports');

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

    const handleYearChange = (year: string) => {
        setSelectedYear(year);
        router.get(
            route('pos.index'),
            {
                order_year: year,
                week_offset: weekSalesHeatmap?.weekOffset ?? 0
            },
            {
                preserveState: true,
                preserveScroll: true
            }
        );
    };

    const handleWeekChange = (offset: number) => {
        router.get(
            route('pos.index'),
            {
                order_year: selectedYear,
                week_offset: offset
            },
            {
                preserveState: true,
                preserveScroll: true
            }
        );
    };

    const [hoveredCell, setHoveredCell] = useState<{
        day: WeekHeatmapDay;
        hour: WeekHeatmapHour;
        rect: DOMRect;
    } | null>(null);

    const getTooltipStyle = (rect: DOMRect): React.CSSProperties => {
        if (typeof window === 'undefined') return {};
        const margin = 12;
        const tooltipWidth = Math.min(260, window.innerWidth - margin * 2);

        let left = rect.left + rect.width / 2 - tooltipWidth / 2;
        if (left + tooltipWidth > window.innerWidth - margin) {
            left = window.innerWidth - tooltipWidth - margin;
        }
        if (left < margin) {
            left = margin;
        }

        const spaceAbove = rect.top;
        const spaceBelow = window.innerHeight - rect.bottom;

        const style: React.CSSProperties = {
            position: 'fixed',
            left: `${left}px`,
            zIndex: 99999,
            width: `${tooltipWidth}px`,
            maxWidth: 'calc(100vw - 24px)',
            maxHeight: 'calc(100vh - 24px)',
        };

        if (spaceAbove >= 200 || spaceAbove > spaceBelow) {
            style.bottom = `${Math.max(margin, window.innerHeight - rect.top + 8)}px`;
        } else {
            style.top = `${Math.max(margin, rect.bottom + 8)}px`;
        }

        return style;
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
            id: 'today_revenue',
            permission: 'view-pos-reports',
            title: t('Today Revenue'),
            value: formatCurrency(stats?.today_sales || 0),
            subtitle: `${formatCurrency(stats?.week_sales || 0)} ${t('this week')}`,
            icon: DollarSign,
            url: canViewPosReports ? route('pos.reports.sales') : undefined,
            color: 'emerald'
        },
        {
            id: 'total_sales',
            permission: 'view-pos-orders',
            title: t('Total Sales'),
            value: stats?.total_sales || 0,
            subtitle: `${formatCurrency(stats?.total_revenue || 0)} ${t('revenue')}`,
            icon: ShoppingCart,
            url: canManagePosOrders ? route('pos.orders') : undefined,
            color: 'blue'
        },
        {
            id: 'avg_transaction',
            permission: 'view-pos-reports',
            title: t('Avg Transaction'),
            value: formatCurrency(stats?.avg_transaction || 0),
            subtitle: `${stats?.total_customers || 0} ${t('customers')} • ${stats?.walk_in_sales || 0} ${t('walk-in')}`,
            icon: Users,
            url: canViewPosReports ? route('pos.reports.customers') : undefined,
            color: 'purple'
        },
        {
            id: 'total_products',
            permission: 'view-pos-reports',
            title: t('Total Products'),
            value: stats?.total_products || 0,
            subtitle: `${outOfStockProductsList?.length || 0} ${t('out of stock')}`,
            icon: Package,
            url: canViewPosReports ? route('pos.reports.products') : undefined,
            color: 'amber'
        }
    ];

    const visibleStats = statsList.filter(item => hasPermission(item.permission) || hasPermission('manage-pos-dashboard'));

    const getIntensityClass = (intensity: number) => {
        switch (intensity) {
            case 1:
                return 'bg-[#bbf7d0]/80 dark:bg-emerald-950/70 border border-emerald-200/50 dark:border-emerald-800/50';
            case 2:
                return 'bg-[#86efac] dark:bg-emerald-800/80 border border-emerald-300 dark:border-emerald-700';
            case 3:
                return 'bg-[#34d399] dark:bg-emerald-600 border border-emerald-400 dark:border-emerald-500';
            case 4:
                return 'bg-[#059669] dark:bg-emerald-500 border border-emerald-600 dark:border-emerald-400';
            case 0:
            default:
                return 'bg-emerald-50/50 hover:bg-emerald-100/60 dark:bg-zinc-800/40 dark:hover:bg-zinc-700/60 border border-emerald-100/30 dark:border-zinc-800/50';
        }
    };

    const weekOffset = weekSalesHeatmap?.weekOffset ?? 0;

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('POS Dashboard') }]}
            pageTitle={t('POS Dashboard')}
            pageDescription={t('Monitor point of sale activity, sales performance, purchases, and order statuses.')}
        >
            <Head title={t('POS Dashboard')} />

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
                    {/* Left: POS Info & Quick Actions */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Store}>
                            {t('Purchase & Inventory')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('POS')}</span> {t('Dashboard')}
                        </h1>
                        {(canCreatePos || canManagePosOrders || canManagePosBarcodes || canViewPosReports) && (
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                {canCreatePos && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('pos.create'))}
                                    >
                                        <Plus className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Add POS')}</span>
                                    </Button>
                                )}
                                {canManagePosOrders && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('pos.orders'))}
                                    >
                                        <ShoppingCart className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('POS Orders')}</span>
                                    </Button>
                                )}
                                {canManagePosBarcodes && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('pos.barcode'))}
                                    >
                                        <Barcode className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Print Barcode')}</span>
                                    </Button>
                                )}
                                {canViewPosReports && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-8 gap-1.5 text-xs font-medium border-primary/20 bg-background/80 hover:bg-background hover:border-primary/40 text-foreground shadow-xs dark:bg-zinc-900/80 dark:border-primary/30 dark:hover:bg-zinc-900 cursor-pointer"
                                        onClick={() => router.visit(route('pos.reports.sales'))}
                                    >
                                        <FileBarChart className="h-3.5 w-3.5 text-primary" />
                                        <span>{t('Sales Report')}</span>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Sales KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-medium text-muted-foreground">{t('Today Sales')}</span>
                                <BadgeUI
                                    className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                    icon={TrendingUp}
                                >
                                    {t('Live')}
                                </BadgeUI>
                            </div>
                            <div className="text-xl font-bold text-primary">
                                {formatCurrency(stats?.today_sales || 0)}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                                {stats?.total_sales || 0} {t('orders recorded')}
                            </div>
                        </div>

                        {/* POS Theme Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 260 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="pos-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                    <linearGradient id="pos-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                </defs>

                                <ellipse cx="130" cy="68" rx="85" ry="50" fill="url(#pos-ambient-glow)" />
                                <ellipse cx="130" cy="116" rx="42" ry="10" fill="currentColor" fillOpacity="0.12" />
                                <path d="M118 95 L142 95 L146 114 L114 114 Z" fill="currentColor" fillOpacity="0.22" />

                                <rect x="75" y="24" width="110" height="74" rx="8" fill="currentColor" fillOpacity="0.88" className="text-zinc-900 dark:text-zinc-950" />
                                <rect x="80" y="29" width="100" height="64" rx="5" fill="#0f172a" />

                                <rect x="84" y="33" width="92" height="12" rx="3" fill="url(#pos-primary-grad)" fillOpacity="0.3" />
                                <circle cx="91" cy="39" r="2.5" fill={primaryColor} />
                                <rect x="98" y="37" width="30" height="4" rx="2" fill="white" fillOpacity="0.8" />
                                <rect x="156" y="37" width="16" height="4" rx="2" fill={primaryColor} />

                                <rect x="84" y="49" width="56" height="4" rx="2" fill="white" fillOpacity="0.6" />
                                <rect x="152" y="49" width="20" height="4" rx="2" fill={primaryColor} />

                                <rect x="84" y="57" width="46" height="4" rx="2" fill="white" fillOpacity="0.4" />
                                <rect x="154" y="57" width="18" height="4" rx="2" fill={primaryColor} fillOpacity="0.7" />

                                <rect x="84" y="65" width="50" height="4" rx="2" fill="white" fillOpacity="0.4" />
                                <rect x="150" y="65" width="22" height="4" rx="2" fill={primaryColor} fillOpacity="0.7" />

                                <rect x="84" y="75" width="92" height="13" rx="3" fill={primaryColor} fillOpacity="0.22" />
                                <rect x="88" y="79.5" width="26" height="4" rx="2" fill="white" fillOpacity="0.9" />
                                <rect x="144" y="79.5" width="28" height="4" rx="2" fill={primaryColor} />

                                <g transform="translate(182, 42)">
                                    <path d="M0 0 L24 0 L24 54 L20 51 L16 54 L12 51 L8 54 L4 51 L0 54 Z" fill="white" className="dark:fill-zinc-100" />
                                    <rect x="3" y="6" width="18" height="3" rx="1.5" fill={primaryColor} />
                                    <rect x="3" y="13" width="14" height="2" rx="1" fill="#64748b" />
                                    <rect x="3" y="18" width="16" height="2" rx="1" fill="#64748b" />
                                    <rect x="3" y="23" width="12" height="2" rx="1" fill="#64748b" />
                                    <rect x="3" y="30" width="18" height="1" fill="#cbd5e1" />
                                    <line x1="4" y1="35" x2="4" y2="44" stroke="#334155" strokeWidth="1.5" />
                                    <line x1="7" y1="35" x2="7" y2="44" stroke="#334155" strokeWidth="0.8" />
                                    <line x1="9" y1="35" x2="9" y2="44" stroke="#334155" strokeWidth="2" />
                                    <line x1="13" y1="35" x2="13" y2="44" stroke="#334155" strokeWidth="1" />
                                    <line x1="16" y1="35" x2="16" y2="44" stroke="#334155" strokeWidth="1.8" />
                                    <line x1="20" y1="35" x2="20" y2="44" stroke="#334155" strokeWidth="1" />
                                </g>

                                <g transform="translate(24, 52)">
                                    <rect x="10" y="14" width="36" height="24" rx="6" fill="url(#pos-primary-grad)" />
                                    <rect x="14" y="18" width="28" height="16" rx="3" fill="#ffffff" fillOpacity="0.2" />
                                    <path d="M22 38 L26 56 L34 56 L30 38 Z" fill="currentColor" fillOpacity="0.25" />
                                    <circle cx="28" cy="26" r="3" fill="#ffffff" />
                                    <line x1="46" y1="26" x2="66" y2="26" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="space-y-6">
                {/* Stats Cards */}
                {visibleStats.length > 0 && (
                    <div className={`grid grid-cols-1 sm:grid-cols-2 ${visibleStats.length === 4 ? 'lg:grid-cols-4' : visibleStats.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-4`}>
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

                {/* Sales by Hour & Day Heatmap (Current Week with Week Switcher) */}
                {(canViewPosReports || hasPermission('manage-pos-dashboard')) && (
                    <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-300 dark:border-gray-600">
                            <div>
                                <CardTitle className="text-base font-semibold text-foreground">
                                    {t('Sales by hour & day')}
                                </CardTitle>
                                {/* Heatmap Legend & Mobile Scroll Hint */}
                                <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 mt-1">
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                        <span>{t('Low')}</span>
                                        <div className="flex items-center gap-1">
                                            <div className="h-3.5 w-3.5 rounded-sm bg-[#bbf7d0]/80 dark:bg-emerald-950/70" />
                                            <div className="h-3.5 w-3.5 rounded-sm bg-[#86efac] dark:bg-emerald-800/80" />
                                            <div className="h-3.5 w-3.5 rounded-sm bg-[#34d399] dark:bg-emerald-600" />
                                            <div className="h-3.5 w-3.5 rounded-sm bg-[#059669] dark:bg-emerald-500" />
                                        </div>
                                        <span>{t('High')}</span>
                                    </div>
                                    <span className="text-[11px] text-muted-foreground/70 sm:hidden">
                                        {t('← Scroll hours →')}
                                    </span>
                                </div>
                            </div>

                        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                            {/* Week Switcher Buttons */}
                            <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto gap-1 bg-muted/60 p-1 rounded-lg border border-border/60">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 w-7 p-0 cursor-pointer hover:bg-background text-foreground shrink-0"
                                    onClick={() => handleWeekChange(weekOffset - 1)}
                                    title={t('Previous Week')}
                                >
                                    <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                                </Button>
                                <span className="h-7 px-2.5 text-xs font-medium cursor-pointer text-muted-foreground truncate flex items-center">
                                    {weekSalesHeatmap?.weekLabel || t('Current week')}
                                </span>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 w-7 p-0 cursor-pointer hover:bg-background text-foreground shrink-0"
                                    onClick={() => handleWeekChange(weekOffset + 1)}
                                    title={t('Next Week')}
                                >
                                    <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6 overflow-hidden">
                        {/* Fixed Non-Clipping Heatmap Tooltip rendered via Portal */}
                        {hoveredCell && typeof document !== 'undefined' && createPortal(
                            <>
                                {/* Mobile backdrop to dismiss tooltip on tap outside */}
                                <div
                                    className="fixed inset-0 z-40 sm:hidden"
                                    onClick={() => setHoveredCell(null)}
                                />
                                <div
                                    className="pointer-events-none fixed z-50 rounded-xl border border-border/80 bg-popover/95 p-3.5 shadow-2xl backdrop-blur-md text-xs transition-opacity duration-100"
                                    style={getTooltipStyle(hoveredCell.rect)}
                                >
                                <div className="font-semibold text-foreground text-sm flex items-center justify-between pb-1.5 border-b border-border/50">
                                    <span>{hoveredCell.day.dayName} · {hoveredCell.hour.hourLabel}:00</span>
                                    <span className="text-[10px] font-normal text-muted-foreground flex items-center gap-1">
                                        <Calendar className="h-3 w-3 opacity-60" />
                                        {hoveredCell.day.date}
                                    </span>
                                </div>
                                <div className="py-2 space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">{t('Transactions')}:</span>
                                        <span className="font-semibold text-foreground font-mono">{hoveredCell.hour.transactions}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">{t('Items sold')}:</span>
                                        <span className="font-semibold text-foreground font-mono">{hoveredCell.hour.itemsSold}</span>
                                    </div>
                                    {hoveredCell.hour.sales > 0 && (
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">{t('Sales')}:</span>
                                            <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">{formatCurrency(hoveredCell.hour.sales)}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="pt-2 border-t border-border/50 space-y-1.5">
                                    <div className="font-semibold text-foreground text-[11px]">
                                        {hoveredCell.day.dayName} — {t('Day total')}:
                                    </div>
                                    <div className="flex items-center justify-between text-muted-foreground">
                                        <span>{t('Total transactions')}:</span>
                                        <span className="font-medium text-foreground font-mono">{hoveredCell.day.dayTotalTransactions}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-muted-foreground">
                                        <span>{t('Items sold')}:</span>
                                        <span className="font-medium text-foreground font-mono">{hoveredCell.day.dayTotalItems}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-muted-foreground">
                                        <span>{t('Avg sale')}:</span>
                                        <span className="font-medium text-foreground font-mono">{formatCurrency(hoveredCell.day.dayAvgSale)}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-muted-foreground">
                                        <span>{t('% of this week')}:</span>
                                        <span className="font-medium text-foreground font-mono">{hoveredCell.day.weekPercentage}%</span>
                                    </div>
                                </div>
                                </div>
                            </>,
                            document.body
                        )}

                        {/* Horizontal Scrollable Grid on Mobile with Sticky Day Labels */}
                        <div className="w-full overflow-x-auto pb-2 select-none">
                            <div className="min-w-[700px] sm:min-w-0">
                                {/* Time Header Row */}
                                <div className="grid grid-cols-[44px_repeat(24,1fr)] sm:grid-cols-[48px_repeat(24,1fr)] gap-1 sm:gap-1.5 mb-2 pb-1 border-b border-border/30 items-center">
                                    <div className="sticky ltr:left-0 rtl:right-0 z-10 bg-card text-[10px] sm:text-[11px] font-mono text-muted-foreground truncate pr-1">
                                        00-23
                                    </div>
                                    {Array.from({ length: 24 }).map((_, i) => (
                                        <div
                                            key={i}
                                            className="text-center text-[10px] sm:text-[11px] font-mono text-muted-foreground/80 flex items-center justify-center"
                                        >
                                            {String(i).padStart(2, '0')}
                                        </div>
                                    ))}
                                </div>

                                {/* 7 Day Rows */}
                                <div className="space-y-1.5">
                                    {(weekSalesHeatmap?.days || []).map((day) => (
                                        <div
                                            key={day.dayKey}
                                            className="grid grid-cols-[44px_repeat(24,1fr)] sm:grid-cols-[48px_repeat(24,1fr)] gap-1 sm:gap-1.5 items-center"
                                        >
                                            <div className="sticky ltr:left-0 rtl:right-0 z-10 bg-card text-xs font-medium text-foreground truncate pr-1">
                                                {day.dayName}
                                            </div>
                                            {day.hours.map((hour) => (
                                                <div
                                                    key={hour.hour}
                                                    className={`relative w-full h-7 sm:h-8 rounded-sm sm:rounded-md transition-all duration-150 hover:ring-2 hover:ring-primary/70 hover:z-10 cursor-pointer ${getIntensityClass(hour.intensity)}`}
                                                    onClick={(e) => {
                                                        const rect = e.currentTarget.getBoundingClientRect();
                                                        setHoveredCell(prev => (prev?.day.dayKey === day.dayKey && prev?.hour.hour === hour.hour ? null : { day, hour, rect }));
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        const rect = e.currentTarget.getBoundingClientRect();
                                                        setHoveredCell({ day, hour, rect });
                                                    }}
                                                    onMouseLeave={() => setHoveredCell(null)}
                                                />
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Monthly POS Orders Count Line Chart with Year Switcher */}
            {(canManagePosOrders || hasPermission('manage-pos-dashboard')) && (
                <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                    <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-gray-300 dark:border-gray-600">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                <ShoppingBag className="h-5 w-5" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold text-foreground">
                                    {t('Monthly POS Orders Count')}
                                </CardTitle>
                                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                    {t('Monthly breakdown of POS orders for')} {selectedYear}
                                </CardDescription>
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <BadgeUI className="bg-primary/10 text-primary ring-primary/20 dark:bg-primary/20 dark:text-primary dark:ring-primary/30">
                                {t('Orders')}
                            </BadgeUI>
                            <Select
                                value={String(selectedYear)}
                                onValueChange={handleYearChange}
                            >
                                <SelectTrigger className="h-8 w-[100px] text-xs">
                                    <SelectValue placeholder={String(selectedYear)} />
                                </SelectTrigger>
                                <SelectContent>
                                    {yearOptions.map((year) => (
                                        <SelectItem key={year} value={String(year)} className="text-xs">
                                            {year}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <div className="h-[260px] sm:h-[300px]">
                            <LineChart
                                data={monthlyOrders || []}
                                height="100%"
                                showTooltip={true}
                                showGrid={true}
                                showDots={true}
                                strokeWidth={2.5}
                                lines={[
                                    { dataKey: 'orders', color: primaryColor, name: t('Orders') }
                                ]}
                                xAxisKey="month"
                                showLegend={true}
                            />
                        </div>
                    </CardContent>
                </Card>
            )}

                {/* Out of Stock Products Warehouse Wise */}
                {(canViewPosReports || hasPermission('manage-pos-dashboard')) && (
                    <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                    <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-gray-300 dark:border-gray-600">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
                                <AlertTriangle className="h-5 w-5" />
                            </div>
                            <div>
                                <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
                                    <span>{t('Out of Stock Products (Warehouse Wise)')}</span>
                                </CardTitle>
                                <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                    {t('Inventory items that need immediate restocking')}
                                </CardDescription>
                            </div>
                        </div>
                        {outOfStockProductsList?.length > 0 && (
                            <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/10 dark:bg-rose-950/30 dark:text-rose-400 dark:ring-rose-800/20 self-start sm:self-auto">
                                {outOfStockProductsList.length} {t('Items')}
                            </BadgeUI>
                        )}
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="space-y-3">
                            {outOfStockProductsList && outOfStockProductsList.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {outOfStockProductsList.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors"
                                        >
                                            <div className="flex items-start sm:items-center gap-3">
                                                <div className="h-2.5 w-2.5 rounded-full bg-rose-500 shrink-0 mt-1 sm:mt-0 ring-4 ring-rose-500/20" />
                                                <div>
                                                    <h4 className="font-medium text-sm text-foreground">
                                                        {item.product_name}
                                                    </h4>
                                                    <div className="mt-1 flex flex-wrap items-center gap-2">
                                                        <span className="text-muted-foreground">{t('SKU')}: <BadgeUI>{item.sku}</BadgeUI></span>
                                                        <span className="text-muted-foreground/40">•</span>
                                                        <div className="flex items-center gap-1">
                                                            <span className="text-muted-foreground">{t('Warehouse')}:</span>
                                                            <RandomBadgeUI name={item.warehouse_name} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-left sm:text-right shrink-0">
                                                <BadgeUI className="bg-rose-50 text-rose-700 ring-rose-600/10 dark:bg-rose-950/30 dark:text-rose-400 dark:ring-rose-800/20">
                                                    {item.stock} {t('units')}
                                                </BadgeUI>
                                                <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium mt-1">{t('Out of Stock')}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12 text-muted-foreground">
                                    <div className="h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-3">
                                        <Package className="h-6 w-6 text-muted-foreground/60" />
                                    </div>
                                    <p className="text-sm font-medium text-foreground">{t('All items in stock')}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{t('No out of stock products detected across warehouses.')}</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

                {/* Recent Activity */}
                {((canViewPosReports || hasPermission('manage-pos-dashboard')) || (canManagePosOrders || hasPermission('manage-pos-dashboard'))) && (
                    <div className={`grid grid-cols-1 ${(canViewPosReports || hasPermission('manage-pos-dashboard')) && (canManagePosOrders || hasPermission('manage-pos-dashboard')) ? 'lg:grid-cols-2' : ''} gap-6`}>
                        {/* Top Selling Products */}
                        {(canViewPosReports || hasPermission('manage-pos-dashboard')) && (
                            <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                            <div className="flex items-center gap-2.5">
                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <Package className="h-5 w-5" />
                                </div>
                                <div>
                                    <CardTitle className="text-base font-semibold text-foreground">
                                        {t('Top Selling Products')}
                                    </CardTitle>
                                    <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                        {t('Highest volume items sold through POS')}
                                    </CardDescription>
                                </div>
                            </div>
                            {canViewPosReports && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                    onClick={() => router.visit(route('pos.reports.products'))}
                                >
                                    {t('View All')}
                                    <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                </Button>
                            )}
                        </CardHeader>
                        <CardContent className="pt-4">
                            {topProducts && topProducts.length > 0 ? (
                                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                                    {topProducts.slice(0, 5).map((product, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <GenerateAvatar name={`#${index + 1}`} />
                                                <div className="min-w-0">
                                                    <h4 className="font-medium text-sm text-foreground truncate">
                                                        {product.name}
                                                    </h4>
                                                    <p className="text-xs text-muted-foreground mt-0.5">
                                                        {product.total_quantity} {t('units sold')}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right shrink-0 pl-3">
                                                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                                                    {formatCurrency(product.total_revenue)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12 text-muted-foreground">
                                    <div className="h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-3">
                                        <Package className="h-6 w-6 text-muted-foreground/60" />
                                    </div>
                                    <p className="text-sm font-medium text-foreground">{t('No product data')}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{t('Top products will appear here once sales are completed.')}</p>
                                </div>
                            )}
                                </CardContent>
                            </Card>
                        )}

                        {/* Recent Transactions */}
                        {(canManagePosOrders || hasPermission('manage-pos-dashboard')) && (
                            <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                                <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                            <ShoppingCart className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Recent Transactions')}
                                            </CardTitle>
                                            <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                                {t('Latest POS orders and register checkouts')}
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {canManagePosOrders && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted/60 gap-1 h-8 px-2.5"
                                            onClick={() => router.visit(route('pos.orders'))}
                                        >
                                            {t('View All')}
                                            <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                                        </Button>
                                    )}
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {recentSales && recentSales.length > 0 ? (
                                        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                                            {recentSales.slice(0, 5).map((sale) => (
                                                <div
                                                    key={sale.id}
                                                    className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors"
                                                >
                                                    <div className="min-w-0 flex-1 pr-3">
                                                        <div className="flex items-center gap-2">
                                                            <h4 className="font-medium text-sm text-foreground font-mono">
                                                                {sale.sale_number}
                                                            </h4>
                                                            <RandomBadgeUI name={sale.customer?.name || t('Walk-in')} />
                                                        </div>
                                                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                                                            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80">
                                                                <Calendar className="h-3 w-3 opacity-60" />
                                                                <span>{formatDate(sale.created_at)}</span>
                                                            </div>
                                                            {sale.warehouse?.name && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span>{sale.warehouse.name}</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="text-right shrink-0">
                                                        <p className="text-sm font-bold text-foreground">
                                                            {formatCurrency(sale.total)}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12 text-muted-foreground">
                                            <div className="h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-3">
                                                <ShoppingCart className="h-6 w-6 text-muted-foreground/60" />
                                            </div>
                                            <p className="text-sm font-medium text-foreground">{t('No recent sales')}</p>
                                            <p className="text-xs text-muted-foreground mt-0.5">{t('New POS transactions will appear here automatically.')}</p>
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