import React, { useMemo, useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';
import StatCard, { StatCardColor } from '@/components/stat-card';
import { LineChart } from '@/components/charts';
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
    TrendingUp,
    ShoppingBag,
    CheckCircle2,
    Receipt,
    type LucideIcon,
    Store,
    Calendar
} from 'lucide-react';
import { formatDate, formatCurrency } from '@/utils/helpers';

interface MonthlyOrderItem {
    month: string;
    orders: number;
}

interface ClientDashboardProps {
    stats: {
        total_purchases: number;
        total_spent: number;
        avg_order_value: number;
    };
    recentPurchases: Array<{
        id: number;
        sale_number: string;
        total: number;
        created_at: string;
        warehouse?: { name: string };
    }>;
    purchasedProducts: Array<{
        name: string;
        sku: string;
        total_quantity: number;
        total_spent: number;
        orders_count: number;
    }>;
    monthlyOrders?: MonthlyOrderItem[];
    selectedOrderYear?: number;
    availableYears?: number[];
}

export default function ClientDashboard({
    stats,
    recentPurchases,
    purchasedProducts,
    monthlyOrders = [],
    selectedOrderYear,
    availableYears = []
}: ClientDashboardProps) {
    const { t } = useTranslation();
    const { adminAllSetting, companyAllSetting } = usePage().props as any;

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
                order_year: year
            },
            {
                preserveState: true,
                preserveScroll: true
            }
        );
    };

    const statsList: Array<{
        id: string;
        title: string;
        value: string | number;
        subtitle: string;
        icon: LucideIcon;
        color: StatCardColor;
    }> = [
        {
            id: 'total_purchases',
            title: t('Total Purchases'),
            value: stats?.total_purchases || 0,
            subtitle: t('Orders placed'),
            icon: ShoppingCart,
            color: 'blue'
        },
        {
            id: 'total_spent',
            title: t('Total Spent'),
            value: formatCurrency(stats?.total_spent || 0),
            subtitle: t('Lifetime spending'),
            icon: DollarSign,
            color: 'emerald'
        },
        {
            id: 'avg_order_value',
            title: t('Avg Order Value'),
            value: formatCurrency(stats?.avg_order_value || 0),
            subtitle: t('Per transaction'),
            icon: TrendingUp,
            color: 'purple'
        }
    ];

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('POS') }, { label: t('Dashboard') }]}
            pageTitle={t('Dashboard')}
            pageDescription={t('Overview of your purchases, order history, and POS transaction details.')}
        >
            <Head title={t('Client Dashboard')} />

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
                    {/* Left: Customer Info */}
                    <div className="space-y-2">
                        <BadgeUI className="bg-primary/15 text-primary ring-primary/25 dark:bg-primary/20 dark:text-primary dark:ring-primary/30" icon={Store}>
                            {t('Purchase & Inventory')}
                        </BadgeUI>
                        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                            <span className="text-primary">{t('POS')}</span> {t('Dashboard')}
                        </h1>
                    </div>

                    {/* Right: Spent KPI Pill & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">
                        <div className="rounded-lg border border-primary/20 bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xs p-3.5 flex flex-col gap-1 min-w-[170px]">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-medium text-muted-foreground">{t('Total Spent')}</span>
                                <BadgeUI
                                    className="bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-400 dark:ring-emerald-500/20"
                                    icon={CheckCircle2}
                                >
                                    {t('Settled')}
                                </BadgeUI>
                            </div>
                            <div className="text-xl font-bold text-primary">
                                {formatCurrency(stats?.total_spent || 0)}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                                {stats?.total_purchases || 0} {t('purchases made')}
                            </div>
                        </div>

                        {/* Customer Shopping Illustration SVG */}
                        <div className="hidden sm:block shrink-0">
                            <svg
                                viewBox="0 0 260 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <radialGradient id="client-pos-ambient-glow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
                                        <stop offset="70%" stopColor={primaryColor} stopOpacity="0.08" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
                                    </radialGradient>
                                    <linearGradient id="client-pos-primary-grad" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor={primaryColor} />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.75" />
                                    </linearGradient>
                                </defs>

                                <ellipse cx="130" cy="68" rx="85" ry="50" fill="url(#client-pos-ambient-glow)" />
                                <ellipse cx="130" cy="116" rx="70" ry="10" fill="currentColor" fillOpacity="0.1" />

                                <g transform="translate(75, 40)">
                                    <path d="M18 16 C18 4 38 4 38 16" fill="none" stroke={primaryColor} strokeWidth="3" strokeLinecap="round" />
                                    <path d="M6 16 L50 16 L44 68 L12 68 Z" fill="url(#client-pos-primary-grad)" />
                                    <path d="M28 16 L28 68" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" />
                                    <circle cx="28" cy="40" r="8" fill="white" fillOpacity="0.25" />
                                    <path d="M25 40 L27 42 L32 37" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </g>

                                <g transform="translate(125, 48)">
                                    <path d="M16 14 C16 4 32 4 32 14" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
                                    <path d="M5 14 L43 14 L38 58 L10 58 Z" fill="currentColor" fillOpacity="0.12" />
                                    <rect x="16" y="28" width="16" height="3" rx="1.5" fill={primaryColor} />
                                    <rect x="18" y="35" width="12" height="2" rx="1" fill="currentColor" fillOpacity="0.3" />
                                </g>

                                <g transform="translate(155, 30)">
                                    <rect x="0" y="0" width="58" height="36" rx="5" fill="#0f172a" className="dark:fill-zinc-900" />
                                    <rect x="0" y="7" width="58" height="7" fill={primaryColor} />
                                    <rect x="6" y="21" width="12" height="7" rx="1.5" fill="#fbbf24" />
                                    <rect x="22" y="24" width="20" height="2.5" rx="1" fill="white" fillOpacity="0.5" />
                                    <circle cx="48" cy="25" r="3.5" fill="#ef4444" fillOpacity="0.8" />
                                    <circle cx="52" cy="25" r="3.5" fill="#f59e0b" fillOpacity="0.8" />
                                </g>

                                <g transform="translate(48, 55)">
                                    <circle cx="12" cy="12" r="12" fill="#fbbf24" />
                                    <circle cx="12" cy="12" r="9" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
                                    <text x="12" y="16" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="bold">$</text>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {statsList.map((stat) => (
                        <StatCard
                            key={stat.id}
                            title={stat.title}
                            value={stat.value}
                            subtitle={stat.subtitle}
                            color={stat.color}
                            icon={stat.icon}
                        />
                    ))}
                </div>

                {/* Monthly POS Orders Count Line Chart with Year Switcher */}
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
                                    {t('Monthly breakdown of your POS orders for')} {selectedYear}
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

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* My Purchased Products */}
                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                        <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                            <div className="flex items-center gap-2.5">
                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <Package className="h-5 w-5" />
                                </div>
                                <div>
                                    <CardTitle className="text-base font-semibold text-foreground">
                                        {t('My Purchased Products')}
                                    </CardTitle>
                                    <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                        {t('Frequently ordered items and total expenditure')}
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4">
                            {purchasedProducts && purchasedProducts.length > 0 ? (
                                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                                    {purchasedProducts.slice(0, 10).map((product, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors"
                                        >
                                            <div className="min-w-0 flex-1 pr-3">
                                                <h4 className="font-medium text-sm text-foreground truncate">
                                                    {product.name}
                                                </h4>
                                                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                    <span>{product.total_quantity} {t('units')}</span>
                                                    <span>•</span>
                                                    <span>{product.orders_count} {t('orders')}</span>
                                                    {product.sku && (
                                                        <>
                                                            <span>•</span>
                                                            <span className="font-mono">{product.sku}</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                                                    {formatCurrency(product.total_spent)}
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
                                    <p className="text-sm font-medium text-foreground">{t('No purchases yet')}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{t('Your purchased products will appear here once orders are placed.')}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent Transactions */}
                    <Card className="shadow-xs border-gray-300 dark:border-gray-600 flex flex-col justify-between">
                        <CardHeader className="flex flex-row items-center justify-between pb-3.5 border-b border-gray-200 dark:border-gray-700/60">
                            <div className="flex items-center gap-2.5">
                                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <Receipt className="h-5 w-5" />
                                </div>
                                <div>
                                    <CardTitle className="text-base font-semibold text-foreground">
                                        {t('Recent Transactions')}
                                    </CardTitle>
                                    <CardDescription className="text-xs text-muted-foreground mt-0.5">
                                        {t('Latest purchase receipts and settled orders')}
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4">
                            {recentPurchases && recentPurchases.length > 0 ? (
                                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                                    {recentPurchases.slice(0, 5).map((purchase) => (
                                        <div
                                            key={purchase.id}
                                            className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-card/60 hover:bg-muted/40 transition-colors"
                                        >
                                            <div className="min-w-0 flex-1 pr-3">
                                                <h4 className="font-medium text-sm text-foreground font-mono">
                                                    {purchase.sale_number}
                                                </h4>
                                                <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                                                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/80">
                                                        <Calendar className="h-3 w-3 opacity-60" />
                                                        <span>{formatDate(purchase.created_at)}</span>
                                                    </div>
                                                    {purchase.warehouse?.name && (
                                                        <>
                                                            <span>•</span>
                                                            <RandomBadgeUI name={purchase.warehouse.name} />
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <p className="text-sm font-bold text-foreground">
                                                    {formatCurrency(purchase.total)}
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
                                    <p className="text-sm font-medium text-foreground">{t('No recent purchases')}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{t('Your transactions will appear here once purchases are made.')}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}