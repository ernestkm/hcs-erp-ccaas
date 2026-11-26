import React, { useState, useMemo, useEffect } from 'react';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Head, router, usePage } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, PieChart } from '@/components/charts';
import {
    Building2,
    ShoppingCart,
    CreditCard,
    Crown,
    TrendingUp,
    ChevronRight,
    Headphones,
    type LucideIcon
} from "lucide-react";
import { formatCurrency, formatAdminCurrency } from '@/utils/helpers';
import StatCard, { StatCardColor } from '@/components/stat-card';
import BadgeUI from '@/components/badge-ui';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface TicketStatusItem {
    status: string;
    name: string;
    value: number;
    color: string;
}

interface TicketChartItem {
    month: string;
    tickets: number;
    resolved?: number;
}

interface SuperAdminDashboardProps {
    stats: {
        order_payments: number;
        total_orders: number;
        total_plans: number;
        total_companies: number;
    };
    chartData: Array<{
        month: string;
        orders: number;
        payments: number;
    }>;
    ticketStatusData?: TicketStatusItem[];
    ticketChartData?: TicketChartItem[];
    selectedRevenueYear?: number;
    selectedTicketYear?: number;
    availableYears?: number[];
}

export default function SuperAdminDashboard({
    stats,
    chartData = [],
    ticketStatusData = [],
    ticketChartData = [],
    selectedRevenueYear,
    selectedTicketYear,
    availableYears = []
}: SuperAdminDashboardProps) {
    const { t } = useTranslation();
    const { auth, adminAllSetting, companyAllSetting } = usePage().props as any;
    const userName = auth?.user?.name || 'Admin';

    const primaryColor = useMemo(() => {
        const themeColors: Record<string, string> = {
            blue: '#3b82f6',
            green: '#10b77f',
            purple: '#8b5cf6',
            orange: '#f97316',
            red: '#ef4444'
        };
        const isSuperAdmin = auth?.user?.roles?.includes('superadmin');
        const globalSettings = isSuperAdmin ? adminAllSetting : (companyAllSetting || adminAllSetting);
        if (globalSettings?.themeColor === 'custom') {
            return globalSettings?.customColor || '#10b77f';
        }
        return themeColors[globalSettings?.themeColor] || '#10b77f';
    }, [auth, adminAllSetting, companyAllSetting]);

    const greeting = useMemo(() => {
        const hour = new Date().getHours();
        if (hour < 12) return t('Good Morning');
        if (hour < 18) return t('Good Afternoon');
        return t('Good Evening');
    }, [t]);

    const displayPayment = (amount: number | string) => {
        return formatAdminCurrency(amount) || formatCurrency(amount);
    };

    const revenueChartLines = useMemo(() => [
        { dataKey: 'payments', color: '#3b82f6', name: t('Revenue') }
    ], [t]);

    const defaultTicketChartData: TicketChartItem[] = useMemo(() => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months.map(m => ({ month: m, tickets: 0, resolved: 0 }));
    }, []);

    const activeTicketChartData = useMemo(() => {
        if (ticketChartData && ticketChartData.length > 0) {
            return ticketChartData;
        }
        return defaultTicketChartData;
    }, [ticketChartData, defaultTicketChartData]);

    const ticketChartLines = useMemo(() => [
        { dataKey: 'tickets', color: '#3b82f6', name: t('Tickets') },
        { dataKey: 'resolved', color: '#10b981', name: t('Resolved') }
    ], [t]);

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

    const [ticketYear, setTicketYear] = useState<string>(
        String(selectedTicketYear || new Date().getFullYear())
    );
    const [revenueYear, setRevenueYear] = useState<string>(
        String(selectedRevenueYear || new Date().getFullYear())
    );

    useEffect(() => {
        if (selectedTicketYear) {
            setTicketYear(String(selectedTicketYear));
        }
    }, [selectedTicketYear]);

    useEffect(() => {
        if (selectedRevenueYear) {
            setRevenueYear(String(selectedRevenueYear));
        }
    }, [selectedRevenueYear]);

    const handleTicketYearChange = (year: string) => {
        setTicketYear(year);
        router.get(
            route('dashboard'),
            {
                ticket_year: year,
                revenue_year: revenueYear
            },
            {
                preserveState: true,
                preserveScroll: true
            }
        );
    };

    const handleRevenueYearChange = (year: string) => {
        setRevenueYear(year);
        router.get(
            route('dashboard'),
            {
                ticket_year: ticketYear,
                revenue_year: year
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
        url?: string;
        color: StatCardColor;
    }> = [
            {
                id: 'orders',
                title: t('Total Orders'),
                value: stats.total_orders,
                subtitle: t('Active orders'),
                icon: ShoppingCart,
                url: route('orders.index'),
                color: 'orange'
            },
            {
                id: 'payments',
                title: t('Order Payments'),
                value: displayPayment(stats.order_payments),
                subtitle: t('Received payments'),
                icon: CreditCard,
                color: 'teal'
            },
            {
                id: 'plans',
                title: t('Total Plans'),
                value: stats.total_plans,
                subtitle: t('Active plans'),
                icon: Crown,
                url: route('plans.index'),
                color: 'emerald'
            },
            {
                id: 'companies',
                title: t('Total Companies'),
                value: stats.total_companies,
                subtitle: t('Active companies'),
                icon: Building2,
                url: route('users.index'),
                color: 'rose'
            }
        ];

    const defaultTicketData: TicketStatusItem[] = useMemo(() => [
        { status: 'open', name: t('Open'), value: 0, color: '#ef4444' },
        { status: 'in_progress', name: t('In Progress'), value: 0, color: '#f59e0b' },
        { status: 'resolved', name: t('Resolved'), value: 0, color: '#10b981' },
        { status: 'closed', name: t('Closed'), value: 0, color: '#6b7280' },
    ], [t]);

    const ticketList = useMemo(() => {
        if (ticketStatusData && ticketStatusData.length > 0) {
            return ticketStatusData;
        }
        return defaultTicketData;
    }, [ticketStatusData, defaultTicketData]);

    const totalTickets = useMemo(() => {
        return ticketList.reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
    }, [ticketList]);

    const pieChartData = useMemo(() => {
        return ticketList.filter(item => Number(item.value) > 0);
    }, [ticketList]);

    const bubbles = useMemo(() => {
        return Array.from({ length: 25 }).map((_, i) => {
            const directions = ['up', 'down', 'left', 'right'];
            const dir = directions[i % 4];
            const size = (i % 3 === 0) ? 'w-2.5 h-2.5' : (i % 3 === 1) ? 'w-3.5 h-3.5' : 'w-2 h-2';
            const delay = `-${(i * 0.45).toFixed(2)}s`;
            const duration = `${(5 + (i % 5) * 1.5).toFixed(2)}s`;

            // Initial positions corresponding to direction start points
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

    return (
        <AuthenticatedLayout
            pageTitle={t('Dashboard')}
            pageDescription={t('Overview of orders, revenue, plans, and registered companies.')}
        >
            <Head title={t('Dashboard')} />

            {/* Greetings Banner */}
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
                    {/* Left: User Welcome */}
                    <div className="space-y-1.5">
                        <p className="text-sm font-medium text-muted-foreground">
                            {greeting},
                        </p>
                        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                            <span>{userName}</span>
                            <span className="inline-block animate-wave select-none origin-[70%_70%]">👋</span>
                        </h1>
                        <p className="text-xs text-muted-foreground sm:text-sm">
                            {t("Here's what's happening with your business today.")}
                        </p>
                    </div>

                    {/* Right: Date Badge & Illustration */}
                    <div className="flex items-center gap-4 self-start lg:self-center">

                        {/* Greetings Illustration SVG with Primary Color */}
                        <div className="hidden sm:block flex-shrink-0">
                            <svg
                                viewBox="0 0 260 135"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-24 w-auto select-none sm:h-28"
                            >
                                <defs>
                                    <linearGradient id="greetings-leaf-left" x1="0" y1="1" x2="1" y2="0">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.45" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.12" />
                                    </linearGradient>
                                    <linearGradient id="greetings-leaf-right" x1="0" y1="1" x2="1" y2="0">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.5" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0.15" />
                                    </linearGradient>
                                    <radialGradient id="greetings-halo" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor={primaryColor} stopOpacity="0.18" />
                                        <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
                                    </radialGradient>
                                </defs>

                                {/* Background Soft Glow Halo */}
                                <ellipse cx="155" cy="80" rx="80" ry="50" fill="url(#greetings-halo)" />

                                {/* Background Leaves / Botanical Shapes */}
                                <path
                                    d="M 90 132 C 80 85 75 42 110 26 C 132 60 128 102 112 132 Z"
                                    fill="url(#greetings-leaf-left)"
                                />
                                <path
                                    d="M 100 132 C 94 92 98 58 112 36"
                                    stroke={primaryColor}
                                    strokeWidth="1.5"
                                    strokeOpacity="0.3"
                                    strokeLinecap="round"
                                />

                                <path
                                    d="M 215 132 C 232 88 238 46 208 30 C 188 65 192 106 202 132 Z"
                                    fill="url(#greetings-leaf-right)"
                                />
                                <path
                                    d="M 206 132 C 216 92 214 58 202 42"
                                    stroke={primaryColor}
                                    strokeWidth="1.5"
                                    strokeOpacity="0.3"
                                    strokeLinecap="round"
                                />

                                {/* Desk Line */}
                                <path
                                    d="M 65 132 L 250 132"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    className="text-border"
                                    strokeLinecap="round"
                                />

                                {/* Character Sitting at Desk */}
                                {/* Body / Shirt in Primary Color */}
                                <path
                                    d="M 125 132 C 127 106 136 96 150 92 L 170 92 C 184 96 193 106 195 132 Z"
                                    fill={primaryColor}
                                />
                                {/* Collar V-neck */}
                                <path
                                    d="M 153 92 C 156 100 164 100 167 92"
                                    fill="#fcd5b5"
                                    stroke={primaryColor}
                                    strokeWidth="1.5"
                                />

                                {/* Neck */}
                                <rect x="156" y="80" width="8" height="14" rx="3" fill="#fcd5b5" />

                                {/* Head */}
                                <circle cx="160" cy="68" r="14" fill="#fcd5b5" />

                                {/* Hair */}
                                <path
                                    d="M 148 68 C 146 54 157 49 168 49 C 176 49 178 54 177 62 C 174 61 169 63 167 65 C 160 65 153 66 148 68 Z"
                                    fill="#1e293b"
                                />

                                {/* Face Feature */}
                                <circle cx="156" cy="67" r="1.5" fill="#334155" />
                                <path
                                    d="M 153 73 Q 157 76 161 73"
                                    stroke="#334155"
                                    strokeWidth="1"
                                    strokeLinecap="round"
                                    fill="none"
                                />

                                {/* Arms Forward on Desk */}
                                <path
                                    d="M 132 108 C 130 118 135 125 146 127 L 152 127"
                                    stroke={primaryColor}
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M 188 108 C 190 118 185 125 174 127 L 168 127"
                                    stroke={primaryColor}
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                />

                                {/* Hands */}
                                <circle cx="150" cy="127" r="3.5" fill="#fcd5b5" />
                                <circle cx="170" cy="127" r="3.5" fill="#fcd5b5" />

                                {/* Laptop Base and Lid */}
                                <path d="M 140 128 L 180 128 L 176 132 L 144 132 Z" fill="#334155" />
                                <path d="M 144 105 L 176 105 L 178 128 L 142 128 Z" fill="#1e293b" />
                                <rect x="146" y="108" width="28" height="17" rx="1.5" fill="#64748b" fillOpacity="0.4" />
                                <circle cx="160" cy="117" r="2" fill="white" fillOpacity="0.6" />

                                {/* Floating Analytics Card */}
                                <g transform="translate(198, 16)">
                                    <rect
                                        width="48"
                                        height="42"
                                        rx="8"
                                        className="fill-card stroke-border dark:fill-zinc-800"
                                        strokeWidth="1"
                                    />
                                    {/* Growth Bars in Primary Color */}
                                    <rect x="9" y="24" width="4.5" height="10" rx="1.5" fill={primaryColor} fillOpacity="0.75" />
                                    <rect x="17" y="18" width="4.5" height="16" rx="1.5" fill={primaryColor} fillOpacity="0.85" />
                                    <rect x="25" y="12" width="4.5" height="22" rx="1.5" fill={primaryColor} fillOpacity="0.95" />
                                    <rect x="33" y="6" width="4.5" height="28" rx="1.5" fill={primaryColor} />
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
                {statsList.map((item) => (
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

            {/* Main Content Grid */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Monthly Helpdesk Tickets */}
                <Card className="col-span-12 lg:col-span-8 shadow-xs border-gray-300 dark:border-gray-600">
                    <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-300 dark:border-gray-600">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Headphones className="h-4 w-4" />
                                </div>
                                <CardTitle className="text-base font-semibold sm:text-lg">
                                    {t('Monthly Helpdesk Tickets')}
                                </CardTitle>
                            </div>
                            <CardDescription className="text-xs">
                                {t('Monthly overview of support requests and resolutions')}
                            </CardDescription>
                        </div>

                        {/* Color Indicators & Year Switcher */}
                        <div className="flex flex-wrap items-center gap-3">
                            {/* Color Indicators */}
                            <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/30 px-2.5 py-1 text-xs">
                                <div className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-[#3b82f6] ring-2 ring-[#3b82f6]/20" />
                                    <span className="text-xs font-medium text-muted-foreground">{t('Tickets')}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-[#10b981] ring-2 ring-[#10b981]/20" />
                                    <span className="text-xs font-medium text-muted-foreground">{t('Resolved')}</span>
                                </div>
                            </div>

                            {/* Year Switcher */}
                            <Select
                                value={String(ticketYear)}
                                onValueChange={handleTicketYearChange}
                            >
                                <SelectTrigger className="h-8 w-[100px] text-xs">
                                    <SelectValue placeholder={String(ticketYear)} />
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

                    <CardContent className="pt-2">
                        <div className="h-[260px] sm:h-[320px] pt-5">
                            <LineChart
                                data={activeTicketChartData}
                                dataKey="tickets"
                                height="100%"
                                showTooltip={true}
                                showGrid={true}
                                showDots={true}
                                strokeWidth={2.5}
                                lines={ticketChartLines}
                                xAxisKey="month"
                                showLegend={true}
                            />
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-12 lg:col-span-4 shadow-xs flex flex-col justify-between border-gray-300 dark:border-gray-600">
                    <div>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Headphones className="h-4 w-4" />
                                    </div>
                                    <CardTitle className="text-base font-semibold sm:text-lg">
                                        {t('Helpdesk Tickets')}
                                    </CardTitle>
                                </div>
                                <CardDescription className="text-xs">
                                    {t('Status wise ticket distribution')}
                                </CardDescription>
                            </div>
                            <BadgeUI className="bg-primary/10 text-primary ring-primary/20">
                                {t('Total')}: {totalTickets}
                            </BadgeUI>
                        </CardHeader>

                        <CardContent className="pt-2 border-y border-gray-300 dark:border-gray-600">
                            {totalTickets > 0 && pieChartData.length > 0 ? (
                                <div className="h-[150px] w-full flex items-center justify-center">
                                    <PieChart
                                        data={pieChartData}
                                        dataKey="value"
                                        nameKey="name"
                                        height={200}
                                        donut={true}
                                        innerRadius={48}
                                        outerRadius={72}
                                        showTooltip={true}
                                    />
                                </div>
                            ) : (
                                <div className="flex h-[200px] flex-col items-center justify-center text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted/60 text-muted-foreground mb-2">
                                        <Headphones className="h-6 w-6 opacity-60" />
                                    </div>
                                    <p className="text-sm font-medium text-foreground">{t('No tickets recorded')}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {t('Tickets submitted will appear here status wise')}
                                    </p>
                                </div>
                            )}

                            {/* Status Wise Breakdown Grid */}
                            <div className="grid grid-cols-2 gap-2 mt-3">
                                {ticketList.map((item) => {
                                    const percentage = totalTickets > 0
                                        ? Math.round((Number(item.value) / totalTickets) * 100)
                                        : 0;

                                    return (
                                        <div
                                            key={item.status}
                                            onClick={() => router.visit(route('helpdesk-tickets.index', { status: item.status }))}
                                            className="group flex items-center justify-between rounded-lg border border-border/60 bg-card p-2.5 transition-all duration-150 hover:bg-muted/40 hover:border-border cursor-pointer"
                                        >
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span
                                                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                <div className="truncate">
                                                    <p className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-[10px] text-muted-foreground">
                                                        {percentage}%
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="text-xs font-bold text-foreground">
                                                {item.value}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </div>

                    {/* Footer link to manage helpdesk tickets */}
                    <div className="p-6 pt-3">
                        <Button
                            variant="outline"
                            className="w-full justify-between text-xs font-medium border-border/70 hover:bg-muted/40"
                            onClick={() => router.visit(route('helpdesk-tickets.index'))}
                        >
                            <span className="flex items-center gap-2">
                                <Headphones className="h-3.5 w-3.5 text-muted-foreground" />
                                {t('Manage Helpdesk Tickets')}
                            </span>
                            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                        </Button>
                    </div>
                </Card>
            </div>
            <div className="mt-6 grid grid-cols-1">
                <Card className="shadow-xs border-gray-300 dark:border-gray-600">
                    <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-300 dark:border-gray-600">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <TrendingUp className="h-4 w-4" />
                                </div>
                                <CardTitle className="text-base font-semibold sm:text-lg">
                                    {t('Monthly Revenue')}
                                </CardTitle>
                            </div>
                            <CardDescription className="text-xs">
                                {t('Monthly breakdown of payment revenue')}
                            </CardDescription>
                        </div>

                        {/* Year Switcher */}
                        <Select
                            value={String(revenueYear)}
                            onValueChange={handleRevenueYearChange}
                        >
                            <SelectTrigger className="h-8 w-[100px] text-xs">
                                <SelectValue placeholder={String(revenueYear)} />
                            </SelectTrigger>
                            <SelectContent>
                                {yearOptions.map((yr) => (
                                    <SelectItem key={yr} value={String(yr)} className="text-xs">
                                        {yr}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </CardHeader>

                    <CardContent className="pt-2">
                        <div className="h-[260px] sm:h-[320px]">
                            <LineChart
                                data={chartData}
                                dataKey="payments"
                                height="100%"
                                showTooltip={true}
                                showGrid={true}
                                showDots={true}
                                strokeWidth={2.5}
                                lines={revenueChartLines}
                                xAxisKey="month"
                                showLegend={true}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
