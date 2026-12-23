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

export default function Dashboard() {
    const { t } = useTranslation();
    const { auth } = usePage<PageProps>().props;
    const firstName = auth?.user?.name?.split(' ')[0];

    return (
        <AuthenticatedLayout header={t('Dashboard')}>
            <Head title={t('Dashboard')} />

            <div className="flex flex-1 flex-col gap-4 h-full">
                <section className="rounded-xl border border-border/70 bg-gradient-to-br from-primary/10 via-background to-background p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                        {t('Hosted Cloud Services')}
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                        {t('Welcome')}{firstName ? `, ${firstName}` : ''}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                        {t('Manage your cloud, telecom and AI services from one place.')}
                    </p>
                    <Button asChild className="mt-5">
                        <Link href={route('product-service.items.index')}>
                            {t('Open the service catalogue')}
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </section>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {quickLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <Card key={link.routeName} className="group transition-colors hover:border-primary/40">
                                <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <CardTitle className="text-base font-semibold leading-tight">
                                            {t(link.label)}
                                        </CardTitle>
                                        <CardDescription className="mt-1">
                                            {t(link.description)}
                                        </CardDescription>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-2">
                                    <Link
                                        href={route(link.routeName)}
                                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                                    >
                                        {t('Open')}
                                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                                    </Link>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
