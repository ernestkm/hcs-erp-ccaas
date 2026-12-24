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

interface LeadReportsProps {
    [key: string]: unknown;
    weeklyConversions: any[];
    sourcesConversion: any[];
    monthlyLeads: any[];
    staffLeads: any[];
    pipelineLeads: any[];
}

export default function LeadReports() {
    const { t } = useTranslation();
    const { weeklyConversions, sourcesConversion, monthlyLeads, staffLeads, pipelineLeads } = usePage<LeadReportsProps>().props;
    const isMobile = useIsMobile();

    const [selectedMonth, setSelectedMonth] = useState('all');
    const [fromDate, setFromDate] = useState(new URLSearchParams(window.location.search).get('from_date') || '');
    const [toDate, setToDate] = useState(new URLSearchParams(window.location.search).get('to_date') || '');
    const [filteredStaffLeads, setFilteredStaffLeads] = useState(staffLeads);

    useEffect(() => {
        setFilteredStaffLeads(staffLeads);
    }, [staffLeads]);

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
                {label: t('Reports'), url: route('lead.reports.index')},
                {label: t('Lead Reports')}
            ]}
            pageTitle={t('Lead Reports')}
            pageDescription={t('View lead conversions, source performance, staff activities, and stage reports.')}
        >
            <Head title={t('Lead Reports')} />

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="flex flex-wrap w-full h-auto justify-start gap-1 p-1 sm:grid sm:grid-cols-3 sm:gap-0 bg-muted/50 rounded-lg border border-border/50">
                    <TabsTrigger value="general" className="flex-1 sm:flex-none">{t('General Report')}</TabsTrigger>
                    <TabsTrigger value="staff" className="flex-1 sm:flex-none">{t('Staff Report')}</TabsTrigger>
                    <TabsTrigger value="pipeline" className="flex-1 sm:flex-none">{t('Pipeline Report')}</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold">{t('This Week Leads Conversions')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <PieChart
                                    data={weeklyConversions}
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
                                <CardTitle className="text-lg font-semibold">{t('Sources Conversion')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <BarChart
                                    data={sourcesConversion}
                                    dataKey="value"
                                    xAxisKey="name"
                                    color="#8884d8"
                                    height={300}
                                    showGrid={true}
                                    showTooltip={true}
                                />
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="shadow-sm rounded-xl border border-border/50 bg-card overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between gap-3 flex-wrap">
                            <CardTitle className="text-lg font-semibold">{t('Per Month Lead')}</CardTitle>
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
                                data={selectedMonth === 'all' ? monthlyLeads :
                                    [{
                                        name: months.find(m => m.value.toString() === selectedMonth)?.label + ' 2024',
                                        leads: monthlyLeads?.find(item => item.month === parseInt(selectedMonth))?.leads || 0
                                    }]}
                                dataKey="leads"
                                xAxisKey="name"
                                color="#ff6b9d"
                                height={400}
                                showGrid={true}
                                showTooltip={true}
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
                                            router.get(route('lead.reports.leads'), {
                                                from_date: fromDate,
                                                to_date: toDate
                                            }, {
                                                preserveState: true,
                                                preserveScroll: true,
                                                only: ['staffLeads'],
                                                onSuccess: (page) => {
                                                    setFilteredStaffLeads(page.props.staffLeads as any);
                                                }
                                            });
                                        } else {
                                            alert(t('Please select both from and to dates'));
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
                                data={filteredStaffLeads}
                                dataKey="leads"
                                xAxisKey="name"
                                color="#00C49F"
                                height={400}
                                showGrid={true}
                                showTooltip={true}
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
                                data={pipelineLeads}
                                dataKey="leads"
                                xAxisKey="name"
                                color="#ff7300"
                                height={400}
                                showGrid={true}
                                showTooltip={true}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </AuthenticatedLayout>
    );
}