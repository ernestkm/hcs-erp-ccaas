import { useState } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { useDeleteHandler } from '@/hooks/useDeleteHandler';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { DataTable } from "@/components/ui/data-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, Printer, Calendar, Plus, ChevronDown, ChevronRight, Edit, Trash2, CheckCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ConfirmationDialog } from '@/components/ui/confirmation-dialog';
import NoRecordsFound from '@/components/no-records-found';
import { FilterButton } from '@/components/ui/filter-button';
import { Pagination } from "@/components/ui/pagination";
import { PerPageSelector } from '@/components/ui/per-page-selector';
import { SearchInput } from "@/components/ui/search-input";
import { formatDate, formatCurrency } from '@/utils/helpers';
import BadgeUI from '@/components/badge-ui';
import RandomBadgeUI from '@/components/random-badge-ui';

interface Account {
    id: number;
    account_code: string;
    account_name: string;
}

interface JournalEntryItem {
    id: number;
    journal_entry_id: number;
    account_id: number;
    account_code?: string;
    account_name?: string;
    description: string;
    debit_amount: number;
    credit_amount: number;
}

interface JournalEntry {
    id: number;
    journal_number: string;
    journal_date: string;
    entry_type: string;
    reference_type: string;
    description: string;
    total_debit: number;
    total_credit: number;
    status: string;
    items: JournalEntryItem[];
}

interface LedgerSummaryProps {
    entries: {
        data: JournalEntry[];
        links: any[];
        meta: any;
    };
    accounts: Account[];
    auth: {
        user: {
            permissions: string[];
        };
    };
}

export default function Index() {
    const { t } = useTranslation();
    const { entries, accounts, auth } = usePage<LedgerSummaryProps>().props;
    const urlParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: urlParams.get('search') || '',
        status: urlParams.get('status') || '',
        date_range: (() => {
            const fromDate = urlParams.get('date_from');
            const toDate = urlParams.get('date_to');
            return (fromDate && toDate) ? `${fromDate} - ${toDate}` : '';
        })()
    });

    const [perPage] = useState(urlParams.get('per_page') || '10');
    const [sortField, setSortField] = useState(urlParams.get('sort') || '');
    const [sortDirection, setSortDirection] = useState(urlParams.get('direction') || 'desc');
    const [showFilters, setShowFilters] = useState(false);
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

    const { deleteState, openDeleteDialog, closeDeleteDialog, confirmDelete } = useDeleteHandler({
        routeName: 'double-entry.manual-journal-entries.destroy',
        defaultMessage: t('Are you sure you want to delete this journal entry?')
    });

    const handleFilter = () => {
        const filterParams: any = { ...filters };
        if (filters.date_range) {
            const [fromDate, toDate] = filters.date_range.split(' - ');
            filterParams.date_from = fromDate;
            filterParams.date_to = toDate;
        }
        delete filterParams.date_range;
        router.get(route('double-entry.ledger-summary.index'), {
            ...filterParams,
            per_page: perPage,
            sort: sortField,
            direction: sortDirection
        }, {
            preserveState: true,
            replace: true
        });
    };

    const handleSort = (field: string) => {
        const direction = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
        setSortField(field);
        setSortDirection(direction);
        const filterParams: any = { ...filters };
        if (filters.date_range) {
            const [fromDate, toDate] = filters.date_range.split(' - ');
            filterParams.date_from = fromDate;
            filterParams.date_to = toDate;
        }
        delete filterParams.date_range;
        router.get(route('double-entry.ledger-summary.index'), {
            ...filterParams,
            per_page: perPage,
            sort: field,
            direction
        }, {
            preserveState: true,
            replace: true
        });
    };

    const clearFilters = () => {
        setFilters({ search: '', status: '', date_range: '' });
        router.get(route('double-entry.ledger-summary.index'), { per_page: perPage });
    };

    const toggleRow = (id: number) => {
        setExpandedRows((prev) => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    const handleEditClick = (e: React.MouseEvent, entryId: number) => {
        e.stopPropagation();
        router.visit(route('double-entry.manual-journal-entries.edit', entryId));
    };

    const handlePostClick = (e: React.MouseEvent, entryId: number) => {
        e.stopPropagation();
        router.post(route('double-entry.manual-journal-entries.post', entryId));
    };

    const handleDeleteClick = (e: React.MouseEvent, entryId: number) => {
        e.stopPropagation();
        openDeleteDialog(entryId);
    };

    const getStatusBadgeClasses = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'posted':
                return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/30 dark:text-emerald-400 dark:ring-emerald-800';
            case 'draft':
                return 'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950/30 dark:text-amber-400 dark:ring-amber-800';
            case 'reversed':
            case 'cancelled':
                return 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/30 dark:text-rose-400 dark:ring-rose-800';
            default:
                return 'bg-zinc-50 text-zinc-700 ring-zinc-600/20 dark:bg-zinc-800/60 dark:text-zinc-300 dark:ring-zinc-700';
        }
    };

    const tableColumns = [
        {
            key: 'expand',
            header: '',
            className: 'w-10 px-2 text-center',
            render: (_: any, entry: JournalEntry) => (
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleRow(entry.id);
                    }}
                    className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                    {expandedRows.has(entry.id) ? (
                        <ChevronDown className="h-4 w-4" />
                    ) : (
                        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                    )}
                </button>
            )
        },
        {
            key: 'journal_number',
            header: t('#Journal'),
            sortable: true,
            render: (value: string) => (
                <BadgeUI className="bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-950/30 dark:text-blue-400 dark:ring-blue-800 normal-case">
                    {value}
                </BadgeUI>
            )
        },
        {
            key: 'journal_date',
            header: t('Date'),
            sortable: true,
            render: (value: string) => (
                <div className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{formatDate(value)}</span>
                </div>
            )
        },
        {
            key: 'entry_type',
            header: t('Type'),
            sortable: true,
            render: (value: string) => value ? (
                <BadgeUI className={value === 'automatic'
                    ? 'bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-950/40 border-sky-200 dark:border-sky-800/50 ring-sky-200'
                    : 'bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-950/40 border-green-200 dark:border-green-800/50 ring-green-200'
                }>
                    {value}
                </BadgeUI>
            ) : '-'
        },
        {
            key: 'reference_type',
            header: t('Reference'),
            sortable: false,
            render: (value: string) => value ? <RandomBadgeUI className="capitalize" name={value.replaceAll('_', ' ')} /> : '-'
        },
        {
            key: 'description',
            header: t('Description'),
            sortable: false,
            render: (value: string) => (
                <span className="text-sm text-muted-foreground line-clamp-1" title={value}>
                    {value || '-'}
                </span>
            )
        },
        {
            key: 'total_debit',
            header: t('Total Debit'),
            sortable: true,
            className: 'text-right',
            render: (value: number) => (
                <span className="font-semibold text-rose-600 dark:text-rose-400">
                    {formatCurrency(value)}
                </span>
            )
        },
        {
            key: 'total_credit',
            header: t('Total Credit'),
            sortable: true,
            className: 'text-right',
            render: (value: number) => (
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {formatCurrency(value)}
                </span>
            )
        },
        {
            key: 'status',
            header: t('Status'),
            sortable: true,
            className: 'text-center',
            render: (value: string) => value ? (
                <BadgeUI className={getStatusBadgeClasses(value)}>
                    {value === 'posted' ? t('Posted') : (value === 'draft' ? t('Draft') : (value === 'reversed' ? t('Reversed') : value))}
                </BadgeUI>
            ) : '-'
        },
        {
            key: 'actions',
            header: t('Actions'),
            className: 'text-center',
            render: (_: any, entry: JournalEntry) => 
                entry.status === 'draft' ? (
                    <div className="flex items-center justify-center gap-1">
                        <TooltipProvider>
                            <Tooltip delayDuration={0}>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={(e) => handlePostClick(e, entry.id)}
                                        className="h-8 w-8 p-0 text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                                    >
                                        <CheckCircle className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{t('Post')}</p>
                                </TooltipContent>
                            </Tooltip>

                            <Tooltip delayDuration={0}>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={(e) => handleEditClick(e, entry.id)}
                                        className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                                    >
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{t('Edit')}</p>
                                </TooltipContent>
                            </Tooltip>

                            <Tooltip delayDuration={0}>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={(e) => handleDeleteClick(e, entry.id)}
                                        className="h-8 w-8 p-0 text-destructive hover:text-destructive dark:text-red-400 dark:hover:text-red-300"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{t('Delete')}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </div>
                ) : (
                <span className="text-muted-foreground text-xs">-</span>
            )
        }
    ];

    const renderExpandedRow = (entry: JournalEntry) => (
        <div className="overflow-hidden rounded-lg border border-border/60 bg-background shadow-xs m-2">
            <Table>
                <TableHeader className="bg-muted/50">
                    <TableRow className="border-border/60">
                        <TableHead className="px-4 py-2.5 text-left font-semibold">{t('Account Code')}</TableHead>
                        <TableHead className="px-4 py-2.5 text-left font-semibold">{t('Account Name')}</TableHead>
                        <TableHead className="px-4 py-2.5 text-left font-semibold">{t('Description')}</TableHead>
                        <TableHead className="px-4 py-2.5 text-right font-semibold">{t('Debit')}</TableHead>
                        <TableHead className="px-4 py-2.5 text-right font-semibold">{t('Credit')}</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {entry.items && entry.items.length > 0 ? (
                        entry.items.map((item, idx) => (
                            <TableRow key={idx} className="hover:bg-muted/20 border-border/40 transition-colors">
                                <TableCell className="px-4 py-2.5">
                                    <RandomBadgeUI name={item.account_code || '-'} />
                                </TableCell>
                                <TableCell className="px-4 py-2.5 font-medium text-foreground">{item.account_name || '-'}</TableCell>
                                <TableCell className="px-4 py-2.5 text-muted-foreground">{item.description || '-'}</TableCell>
                                <TableCell className="px-4 py-2.5 text-right font-medium text-rose-600 dark:text-rose-400">
                                    {Number(item.debit_amount) > 0 ? formatCurrency(item.debit_amount) : '-'}
                                </TableCell>
                                <TableCell className="px-4 py-2.5 text-right font-medium text-emerald-600 dark:text-emerald-400">
                                    {Number(item.credit_amount) > 0 ? formatCurrency(item.credit_amount) : '-'}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={5} className="px-4 py-4 text-center text-xs text-muted-foreground">
                                {t('No line items found')}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Double Entry') },
                { label: t('Ledger Summary') }
            ]}
            pageTitle={t('Ledger Summary')}
            pageDescription={t('View and analyze general ledger transaction details, balance records, debit and credit summaries.')}
            pageActions={
                <>
                    {auth.user?.permissions?.includes('print-ledger-summary') && (
                        <Button variant="outline" size="sm" onClick={() => {
                            const [fromDate, toDate] = filters.date_range ? filters.date_range.split(' - ') : ['', ''];
                            const printUrl = route('double-entry.ledger-summary.print') + `?from_date=${fromDate}&to_date=${toDate}&status=${filters.status}&download=pdf`;
                            window.open(printUrl, '_blank');
                        }}>
                            <Printer className="h-4 w-4 mr-2" />
                            {t('Download PDF')}
                        </Button>
                    )}
                    <Button
                        size="sm"
                        onClick={() => router.visit(route('double-entry.manual-journal-entries.create'))}
                        className="gap-2"
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </>
            }
        >
            <Head title={t('Ledger Summary')} />

            <Card className="shadow-sm border-gray-200/50 dark:border-zinc-800/50">
                <CardContent className="p-2.5 border-b border-border/40 bg-muted/[0.02] sm:p-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="w-full md:max-w-md">
                            <SearchInput
                                value={filters.search}
                                onChange={(value) => setFilters({ ...filters, search: value })}
                                onSearch={handleFilter}
                                placeholder={t('Search journal entries...')}
                            />
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <PerPageSelector
                                routeName="double-entry.ledger-summary.index"
                                filters={filters}
                            />
                            <div className="relative">
                                <FilterButton
                                    showFilters={showFilters}
                                    onToggle={() => setShowFilters(!showFilters)}
                                />
                                {(() => {
                                    const activeFilters = [filters.status, filters.date_range].filter(f => f !== '' && f !== null && f !== undefined).length;
                                    return activeFilters > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                                            {activeFilters}
                                        </span>
                                    );
                                })()}
                            </div>
                        </div>
                    </div>
                </CardContent>

                {showFilters && (
                    <CardContent className="p-2.5 bg-blue-50/30 border-b sm:p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('Status')}</label>
                                <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                                    <SelectTrigger>
                                        <SelectValue placeholder={t('Filter by Status')} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">{t('Draft')}</SelectItem>
                                        <SelectItem value="posted">{t('Posted')}</SelectItem>
                                        <SelectItem value="reversed">{t('Reversed')}</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('Date Range')}</label>
                                <DateRangePicker
                                    value={filters.date_range}
                                    onChange={(value) => setFilters({ ...filters, date_range: value })}
                                    placeholder={t('Select date range')}
                                />
                            </div>
                            <div className="flex items-end gap-2">
                                <Button onClick={handleFilter} size="sm">{t('Apply')}</Button>
                                <Button variant="outline" onClick={clearFilters} size="sm">{t('Clear')}</Button>
                            </div>
                        </div>
                    </CardContent>
                )}

                <CardContent className="p-0">
                    <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 max-h-[70vh] rounded-none w-full">
                        <DataTable
                            data={entries?.data || []}
                            columns={tableColumns}
                            onSort={handleSort}
                            sortKey={sortField}
                            sortDirection={sortDirection as 'asc' | 'desc'}
                            className="rounded-none border-0 shadow-none"
                            expandedRows={expandedRows}
                            renderExpandedRow={renderExpandedRow}
                            rowProps={(entry) => ({
                                className: "cursor-pointer hover:bg-muted/40 transition-colors",
                                onClick: () => toggleRow(entry.id)
                            })}
                            emptyState={
                                <NoRecordsFound
                                    icon={FileText}
                                    title={t('No ledger entries found')}
                                    description={t('No journal entries found for the selected filters.')}
                                    hasFilters={!!(filters.search || filters.status || filters.date_range)}
                                    onClearFilters={clearFilters}
                                    className="h-auto"
                                />
                            }
                        />
                    </div>
                </CardContent>

                <CardContent className="p-2.5 border-t bg-gray-50/30 dark:bg-zinc-900/10 sm:px-4 sm:py-3">
                    <Pagination
                        data={entries || { data: [], links: [], meta: {} }}
                        routeName="double-entry.ledger-summary.index"
                        filters={{
                            search: filters.search,
                            status: filters.status,
                            date_from: filters.date_range ? filters.date_range.split(' - ')[0] : '',
                            date_to: filters.date_range ? filters.date_range.split(' - ')[1] : '',
                            per_page: perPage,
                            sort: sortField,
                            direction: sortDirection
                        }}
                    />
                </CardContent>
            </Card>

            <ConfirmationDialog
                open={deleteState.isOpen}
                onOpenChange={closeDeleteDialog}
                title={t('Delete Journal Entry')}
                message={deleteState.message}
                confirmText={t('Delete')}
                onConfirm={confirmDelete}
                variant="destructive"
            />
        </AuthenticatedLayout>
    );
}
