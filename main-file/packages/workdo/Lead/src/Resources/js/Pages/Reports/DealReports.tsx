import { useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PieChart, BarChart } from '@/components/charts';
import { Calendar } from 'lucide-react';
import { DatePicker } from "@/components/ui/date-picker";
import { useIsMobile } from '@/hooks/use-mobile';

interface DealReportsProps {
    [key: string]: unknown;
    weeklyDealConversions: any[];
    dealSourcesConversion: any[];
    monthlyDeals: any[];
    staffDeals: any[];
    clientDeals: any[];
    pipelineDeals: any[];
}

export default function DealReports() {
    const { t } = useTranslation();
    const { weeklyDealConversions, dealSourcesConversion, monthlyDeals, staffDeals, clientDeals, pipelineDeals } = usePage<DealReportsProps>().props;
    const isMobile = useIsMobile();

    const [selectedMonth, setSelectedMonth] = useState('all');
    const [fromDate, setFromDate] = useState(new URLSearchParams(window.location.search).get('from_date') || '');
    const [toDate, setToDate] = useState(new URLSearchParams(window.location.search).get('to_date') || '');
    const [filteredStaffDeals, setFilteredStaffDeals] = useState(staffDeals);
    const [filteredClientDeals, setFilteredClientDeals] = useState(clientDeals);

    useEffect(() => {
        setFilteredStaffDeals(staffDeals);
        setFilteredClientDeals(clientDeals);
    }, [staffDeals, clientDeals]);

    const months = [
        { value: 1, label: t('January') },
        { value: 2, label: t('February') },
        { value: 3, label: t('March') },
        { value: 4, label: t('April') },
        { value: 5, label: t('May') },
        { value: 6, label: t('June') },
        { value: 7, label: t('July') },
        { value: 8, label: t('August') },
        { value: 9, label: t('September') },
        { value: 10, label: t('October') },
        { value: 11, label: t('November') },
        { value: 12, label: t('December') }
    ];

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                {label: t('CRM'), url: route('lead.index')},
                {label: t('Reports')},
                {label: t('Deal Reports')}
            ]}
            pageTitle={t('Deal Reports')}
            pageDescription={t('View deal status, conversion metrics, staff performance, and pipeline analytics.')}
        >
            <Head title={t('Deal Reports')} />

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="flex flex-wrap w-full h-auto justify-start gap-1 p-1 sm:grid sm:grid-cols-4 sm:gap-0">
                    <TabsTrigger value="general" className="flex-1 sm:flex-none">{t('General Report')}</TabsTrigger>
                    <TabsTrigger value="staff" className="flex-1 sm:flex-none">{t('Staff Report')}</TabsTrigger>
                    <TabsTrigger value="client" className="flex-1 sm:flex-none">{t('Client Report')}</TabsTrigger>
                    <TabsTrigger value="pipeline" className="flex-1 sm:flex-none">{t('Pipeline Report')}</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold">{t('This Week Deal Status')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <PieChart
                                    data={weeklyDealConversions}
                                    dataKey="value"
                                    nameKey="name"
                                    height={300}
                                    outerRadius={isMobile ? 70 : 100}
                                    showLegend={true}
                                    showTooltip={true}
                                />
                            </CardContent>
                        </Card>

                        <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold">{t('Deal Sources Conversion')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <BarChart
                                    data={dealSourcesConversion}
                                    dataKey="value"
                                    xAxisKey="name"
                                    color="#8884d8"
                                    height={300}
                                />
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between gap-3 flex-wrap">
                            <CardTitle className="text-lg font-semibold">{t('Per Month Deal')}</CardTitle>
                            <Select value={selectedMonth} onValueChange={(value) => setSelectedMonth(value)}>
                                <SelectTrigger className="w-40">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">{t('Select Month')}</SelectItem>
                                    {months.map((month) => (
                                        <SelectItem key={month.value} value={month.value.toString()}>
                                            {month.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </CardHeader>
                        <CardContent>
                            <BarChart
                                data={selectedMonth === 'all' ? monthlyDeals :
                                    [{
                                        name: months.find(m => m.value.toString() === selectedMonth)?.label + ' 2024',
                                        deals: monthlyDeals?.find(item => item.month === parseInt(selectedMonth))?.deals || 0
                                    }]}
                                dataKey="deals"
                                xAxisKey="name"
                                color="#ff6b9d"
                                height={400}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="staff" className="space-y-6">
                    <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                        <CardHeader>
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
                                <div className="flex-1 min-w-[200px]">
                                    <Label htmlFor="from-date" className="text-sm font-medium">{t('From Date')}</Label>
                                    <DatePicker
                                        value={fromDate}
                                        onChange={(value) => setFromDate(value)}
                                        placeholder={t('Select from date')}
                                    />
                                </div>
                                <div className="flex-1 min-w-[200px]">
                                    <Label htmlFor="to-date" className="text-sm font-medium">{t('To Date')}</Label>
                                    <DatePicker
                                        value={toDate}
                                        onChange={(value) => setToDate(value)}
                                        placeholder={t('Select to date')}
                                    />
                                </div>
                                <Button 
                                    onClick={() => {
                                        if (fromDate && toDate) {
                                            router.get(route('lead.reports.deals'), {
                                                from_date: fromDate,
                                                to_date: toDate
                                            }, {
                                                preserveState: true,
                                                preserveScroll: true,
                                                only: ['staffDeals'],
                                                onSuccess: (page) => {
                                                    setFilteredStaffDeals(page.props.staffDeals as any);
                                                }
                                            });
                                        } else {
                                            alert('Please select both from and to dates');
                                        }
                                    }}
                                    className="px-6"
                                >
                                    <Calendar className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
                                    {t('Generate')}
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <BarChart
                                data={filteredStaffDeals}
                                dataKey="deals"
                                xAxisKey="name"
                                color="#00C49F"
                                height={400}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="client" className="space-y-6">
                    <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                        <CardHeader>
                            <CardTitle className="text-lg font-semibold">{t('Clients')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <BarChart
                                data={filteredClientDeals || []}
                                dataKey="deals"
                                xAxisKey="name"
                                color="#8B5CF6"
                                height={400}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="pipeline" className="space-y-6">
                    <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                        <CardHeader>
                            <CardTitle className="text-lg font-semibold">{t('Pipelines')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <BarChart
                                data={pipelineDeals}
                                dataKey="deals"
                                xAxisKey="name"
                                color="#ff7300"
                                height={400}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </AuthenticatedLayout>
    );
}