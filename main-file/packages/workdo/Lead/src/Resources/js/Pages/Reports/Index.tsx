import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp } from "lucide-react";

export default function Index() {
    const { t } = useTranslation();

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                {label: t('CRM'), url: route('lead.index')},
                {label: t('Reports')}
            ]}
            pageTitle={t('Reports')}
            pageDescription={t('View detailed lead and deal analytics, conversion metrics, and sales reports.')}
        >
            <Head title={t('Reports')} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer" onClick={() => router.get(route('lead.reports.leads'))}>
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                                <TrendingUp className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-lg font-semibold">{t('Lead Reports')}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4 text-sm">{t('View detailed lead analytics and reports')}</p>
                        <Button variant="outline" size="sm">
                            {t('View Reports')}
                        </Button>
                    </CardContent>
                </Card>

                <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer" onClick={() => router.get(route('lead.reports.deals'))}>
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                <BarChart3 className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-lg font-semibold">{t('Deal Reports')}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4 text-sm">{t('View detailed deal analytics and reports')}</p>
                        <Button variant="outline" size="sm">
                            {t('View Reports')}
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}