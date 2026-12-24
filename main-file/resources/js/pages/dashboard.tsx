import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Head, Link, usePage } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { PageProps } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    ArrowRight,
    FolderKanban,
    LifeBuoy,
    Package,
    Sparkles,
    Users,
    Wallet,
} from "lucide-react";

const quickLinks = [
    {
        label: 'Products & Services',
        description: 'Cloud, connectivity and service catalogue',
        routeName: 'product-service.items.index',
        icon: Package,
    },
    {
        label: 'Finance',
        description: 'Invoices, payments, expenses and reports',
        routeName: 'account.index',
        icon: Wallet,
    },
    {
        label: 'Sales & CRM',
        description: 'Leads, deals and the pipeline',
        routeName: 'lead.index',
        icon: Users,
    },
    {
        label: 'Support',
        description: 'Tickets and customer conversations',
        routeName: 'support-tickets.index',
        icon: LifeBuoy,
    },
    {
        label: 'Projects',
        description: 'Delivery, tasks and timesheets',
        routeName: 'project.dashboard.index',
        icon: FolderKanban,
    },
    {
        label: 'Veyra AI',
        description: 'Assistant, speech and voice settings',
        routeName: 'ai-assistant.settings.index',
        icon: Sparkles,
    },
];

function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
}

export default function Dashboard() {
    const { t } = useTranslation();
    const { auth } = usePage<PageProps>().props;
    const firstName = auth?.user?.name?.split(' ')[0];

    return (
        <AuthenticatedLayout header={t('Dashboard')}>
            <Head title={t('Dashboard')} />

            <div className="flex flex-1 flex-col gap-5">
                <section className="relative overflow-hidden rounded-xl border border-border/70 bg-card p-5 shadow-sm sm:p-6">
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-primary" aria-hidden="true" />
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                                {t('Hosted Cloud Services')}
                            </p>
                            <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                                {t(getGreeting())}{firstName ? `, ${firstName}` : ''}
                            </h2>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                                {t('Manage your cloud, telecom and AI services from one place.')}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Button asChild>
                                <Link href={route('product-service.items.index')}>
                                    {t('Open the service catalogue')}
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline">
                                <Link href={route('ai-assistant.settings.index')}>
                                    <Sparkles className="h-4 w-4 text-[#06b6d4]" aria-hidden="true" />
                                    {t('Ask Veyra')}
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="workspace-modules-heading">
                    <div className="mb-3 flex items-end justify-between gap-3">
                        <div>
                            <h2 id="workspace-modules-heading" className="font-display text-base font-semibold tracking-tight">
                                {t('Workspace modules')}
                            </h2>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                                {t('Jump into the areas you use most.')}
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {quickLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                                <Link
                                    key={link.routeName}
                                    href={route(link.routeName)}
                                    className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                >
                                    <Card className="flex h-full flex-col transition-[border-color,box-shadow] duration-150 group-hover:border-primary/40 group-hover:shadow-md motion-reduce:transition-none">
                                        <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                                <Icon className="h-4 w-4" aria-hidden="true" />
                                            </span>
                                            <div className="min-w-0">
                                                <CardTitle className="text-base font-semibold leading-tight">
                                                    {t(link.label)}
                                                </CardTitle>
                                                <CardDescription className="mt-1 text-[13px] leading-relaxed">
                                                    {t(link.description)}
                                                </CardDescription>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="mt-auto pt-1">
                                            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                                                {t('Open')}
                                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                                            </span>
                                        </CardContent>
                                    </Card>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
