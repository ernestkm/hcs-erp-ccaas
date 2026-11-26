import React from 'react';
import { Head, useForm, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from '@/layouts/authenticated-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InputError } from '@/components/ui/input-error';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DatePicker } from '@/components/ui/date-picker';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, CalendarDays, Package, Calculator, Clock, FileText, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '@/utils/helpers';
import BadgeUI from '@/components/badge-ui';

interface Account {
    id: number;
    account_code: string;
    account_name: string;
    is_active: boolean;
}

interface JournalEntryItem {
    id: number;
    account_id: number;
    description: string;
    debit_amount: number;
    credit_amount: number;
}

interface JournalEntry {
    id: number;
    journal_date: string;
    description: string;
    reference_type: string;
    total_debit: number;
    total_credit: number;
    items: JournalEntryItem[];
}

interface LineItem {
    account_id: string;
    description: string;
    debit_amount: string;
    credit_amount: string;
}

interface EditManualJournalEntryProps {
    entry: JournalEntry;
    accounts: Account[];
    [key: string]: any;
}

export default function Edit() {
    const { t } = useTranslation();
    const { entry, accounts } = usePage<EditManualJournalEntryProps>().props;

    const { data, setData, put, processing, errors } = useForm({
        journal_date: entry.journal_date,
        description: entry.description || '',
        reference_type: entry.reference_type || '',
        items: entry.items.map((item) => ({
            account_id: item.account_id ? item.account_id.toString() : '',
            description: item.description || '',
            debit_amount: item.debit_amount != null && Number(item.debit_amount) > 0 ? item.debit_amount.toString() : '',
            credit_amount: item.credit_amount != null && Number(item.credit_amount) > 0 ? item.credit_amount.toString() : ''
        })) as LineItem[]
    });

    const activeAccounts = accounts.filter((a) => a.is_active);

    const calculateTotals = () => {
        let totalDebit = 0;
        let totalCredit = 0;
        data.items.forEach((item) => {
            totalDebit += parseFloat(item.debit_amount) || 0;
            totalCredit += parseFloat(item.credit_amount) || 0;
        });
        return { totalDebit, totalCredit };
    };

    const { totalDebit, totalCredit } = calculateTotals();
    const isBalanced = totalDebit > 0 && Math.abs(totalDebit - totalCredit) == 0;

    const handleItemChange = (index: number, field: keyof LineItem, value: string) => {
        const newItems = [...data.items];
        const updatedItem = { ...newItems[index], [field]: value };
        if (field === 'debit_amount' && value !== '') {
            updatedItem.credit_amount = '';
        } else if (field === 'credit_amount' && value !== '') {
            updatedItem.debit_amount = '';
        }
        newItems[index] = updatedItem;
        setData('items', newItems);
    };

    const addLineItem = () => {
        setData('items', [...data.items, { account_id: '', description: '', debit_amount: '', credit_amount: '' }]);
    };

    const removeLineItem = (index: number) => {
        if (data.items.length > 2) {
            setData('items', data.items.filter((_, i) => i !== index));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('double-entry.manual-journal-entries.update', entry.id));
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Double Entry') },
                { label: t('Ledger Summary'), url: route('double-entry.ledger-summary.index') },
                { label: t('Edit Manual Journal Entry') }
            ]}
            pageTitle={t('Edit Manual Journal Entry')}
            pageDescription={t('Update the manual journal entry details and balanced debit and credit line items.')}
            backUrl={route('double-entry.ledger-summary.index')}
        >
            <Head title={t('Edit Manual Journal Entry')} />

            <div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
                        {/* Left Column - Main Details & Line Items */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Journal Entry Details Card */}
                            <Card className="border border-border shadow-md rounded-xl overflow-hidden bg-card">
                                <CardHeader className="p-2.5 sm:p-4 border-b border-border/50 bg-muted/10">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                            <CalendarDays className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Journal Entry Details')}
                                            </CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-2.5 sm:p-6 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="journal_date" required className="text-sm font-medium text-foreground">
                                                {t('Journal Date')}
                                            </Label>
                                            <DatePicker
                                                id="journal_date"
                                                value={data.journal_date}
                                                onChange={(value) => setData('journal_date', value)}
                                                required
                                            />
                                            <InputError message={errors.journal_date} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="reference_type" required className="text-sm font-medium text-foreground">
                                                {t('Reference Type')}
                                            </Label>
                                            <Input
                                                id="reference_type"
                                                type="text"
                                                value={data.reference_type}
                                                onChange={(e) => setData('reference_type', e.target.value)}
                                                placeholder={t('e.g., adjustment, correction')}
                                                maxLength={50}
                                                required
                                                className="w-full"
                                            />
                                            <InputError message={errors.reference_type} />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="description" required className="text-sm font-medium text-foreground">
                                            {t('Description')}
                                        </Label>
                                        <Textarea
                                            id="description"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            rows={2}
                                            placeholder={t('Enter description (minimum 5 characters)...')}
                                            className="w-full resize-none"
                                        />
                                        <InputError message={errors.description} />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Journal Items Card */}
                            <Card className="border border-border shadow-md rounded-xl overflow-hidden bg-card">
                                <CardHeader className="p-2.5 sm:p-4 border-b border-border/50 bg-muted/10">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                                <Package className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-base font-semibold text-foreground">
                                                    {t('Journal Line Items')}
                                                </CardTitle>
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            onClick={addLineItem}
                                            variant="default"
                                            size="sm"
                                            className="rounded-lg flex items-center gap-1.5"
                                        >
                                            <Plus className="h-4 w-4" /> {t('Add Item')}
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-2.5 sm:p-6">
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full">
                                            <thead>
                                                <tr className="border-b border-border">
                                                    <th className="px-2 py-2 text-left text-sm font-semibold text-foreground sm:px-4 sm:py-3 w-[30%]">
                                                        {t('Account')} <span className="text-red-500">*</span>
                                                    </th>
                                                    <th className="px-2 py-2 text-left text-sm font-semibold text-foreground sm:px-4 sm:py-3 w-[30%]">
                                                        {t('Description')}
                                                    </th>
                                                    <th className="px-2 py-2 text-right text-sm font-semibold text-foreground sm:px-4 sm:py-3 w-[18%]">
                                                        {t('Debit')}
                                                    </th>
                                                    <th className="px-2 py-2 text-right text-sm font-semibold text-foreground sm:px-4 sm:py-3 w-[18%]">
                                                        {t('Credit')}
                                                    </th>
                                                    <th className="px-2 py-2 text-center text-sm font-semibold text-foreground sm:px-4 sm:py-3 w-[4%]">
                                                        {t('Action')}
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {data.items.map((item, index) => (
                                                    <tr key={index} className="hover:bg-muted/30 transition-colors">
                                                        <td className="px-2 py-2 sm:px-4 sm:py-3 align-top">
                                                            <Select
                                                                value={item.account_id}
                                                                onValueChange={(value) => handleItemChange(index, 'account_id', value)}
                                                            >
                                                                <SelectTrigger className="w-full">
                                                                    <SelectValue placeholder={t('Select account')} />
                                                                </SelectTrigger>
                                                                <SelectContent searchable>
                                                                    {activeAccounts.map((account) => (
                                                                        <SelectItem key={account.id} value={account.id.toString()}>
                                                                            {account.account_code} - {account.account_name}
                                                                        </SelectItem>
                                                                    ))}
                                                                </SelectContent>
                                                            </Select>
                                                            <InputError message={(errors as any)[`items.${index}.account_id`]} />
                                                        </td>
                                                        <td className="px-2 py-2 sm:px-4 sm:py-3 align-top">
                                                            <Input
                                                                type="text"
                                                                value={item.description}
                                                                onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                                                                placeholder={t('Line item description')}
                                                                maxLength={255}
                                                                className="w-full text-sm"
                                                            />
                                                            <InputError message={(errors as any)[`items.${index}.description`]} />
                                                        </td>
                                                        <td className="px-2 py-2 sm:px-4 sm:py-3 align-top">
                                                            <Input
                                                                type="number"
                                                                step="0.01"
                                                                min="0"
                                                                value={item.debit_amount}
                                                                onChange={(e) => handleItemChange(index, 'debit_amount', e.target.value)}
                                                                placeholder="0.00"
                                                                className="w-full text-right text-sm"
                                                            />
                                                            <InputError message={(errors as any)[`items.${index}.debit_amount`]} />
                                                        </td>
                                                        <td className="px-2 py-2 sm:px-4 sm:py-3 align-top">
                                                            <Input
                                                                type="number"
                                                                step="0.01"
                                                                min="0"
                                                                value={item.credit_amount}
                                                                onChange={(e) => handleItemChange(index, 'credit_amount', e.target.value)}
                                                                placeholder="0.00"
                                                                className="w-full text-right text-sm"
                                                            />
                                                            <InputError message={(errors as any)[`items.${index}.credit_amount`]} />
                                                        </td>
                                                        <td className="px-2 py-2 sm:px-4 sm:py-3 text-center align-top">
                                                            {data.items.length > 2 && (
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() => removeLineItem(index)}
                                                                    className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 h-8 w-8 p-0"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <InputError message={errors.items as string} className="mt-2" />

                                    <button
                                        type="button"
                                        onClick={addLineItem}
                                        className="w-full py-3 mt-4 border border-dashed border-primary/30 dark:border-primary/50 rounded-xl text-sm font-medium text-primary bg-primary/10 hover:bg-primary/25 hover:border-primary/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                        <Plus className="h-4 w-4" /> {t('Add another item')}
                                    </button>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column - Summary & Details Cards */}
                        <div className="space-y-6 lg:sticky lg:top-6 self-start">
                            {/* Summary Card */}
                            <Card className="border border-border shadow-md rounded-xl overflow-hidden bg-card">
                                <CardHeader className="p-2.5 sm:p-4 border-b border-border/50 bg-muted/10">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                            <Calculator className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Journal Summary')}
                                            </CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-2.5 sm:p-6 space-y-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">{t('Total Debit')}</span>
                                        <span className="font-semibold text-foreground">{formatCurrency(totalDebit)}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">{t('Total Credit')}</span>
                                        <span className="font-semibold text-foreground">{formatCurrency(totalCredit)}</span>
                                    </div>
                                    <Separator className="my-2" />
                                    <div className="flex justify-between items-center pt-1">
                                        <span className="font-medium text-foreground text-sm">{t('Balance Status')}</span>
                                        <BadgeUI className={`${isBalanced
                                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 ring-emerald-200'
                                            : 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400  ring-red-200'
                                            }`}>
                                            {isBalanced ? t('Balanced') : t('Unbalanced')}
                                        </BadgeUI>
                                    </div>
                                    {!isBalanced && (
                                        <div className="flex justify-between items-center text-xs text-red-600 dark:text-red-400 pt-1">
                                            <span>{t('Difference')}</span>
                                            <span className="font-semibold">{formatCurrency(Math.abs(totalDebit - totalCredit))}</span>
                                        </div>
                                    )}
                                    <InputError message={errors.balance} />
                                </CardContent>
                            </Card>

                            {/* Reference Details Card */}
                            <Card className="border border-border shadow-md rounded-xl overflow-hidden bg-card">
                                <CardHeader className="p-2.5 sm:p-4 border-b border-border/50 bg-muted/10">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                            <Clock className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Reference Details')}
                                            </CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-2.5 sm:p-6 space-y-3">
                                    <div>
                                        <span className="text-xs text-muted-foreground block mb-1">{t('Reference Type')}</span>
                                        {data.reference_type ? (
                                            <p className="text-xs font-medium text-foreground capitalize">
                                                {data.reference_type}
                                            </p>
                                        ) : (
                                            <p className="text-xs text-muted-foreground italic">
                                                {t('No reference specified.')}
                                            </p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Description Notes Card */}
                            <Card className="border border-border shadow-md rounded-xl overflow-hidden bg-card">
                                <CardHeader className="p-2.5 sm:p-4 border-b border-border/50 bg-muted/10">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                            <FileText className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base font-semibold text-foreground">
                                                {t('Additional Notes')}
                                            </CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-2.5 sm:p-6">
                                    {data.description ? (
                                        <p className="text-xs text-muted-foreground break-words whitespace-pre-line">
                                            {data.description}
                                        </p>
                                    ) : (
                                        <p className="text-xs text-muted-foreground italic">
                                            {t('No additional notes.')}
                                        </p>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Actions and Footer */}
                    <div className="flex justify-between items-center border-t border-border/60 pt-6 mt-6">
                        {data.items.length > 0 ? (
                            <div className="flex items-center gap-2 text-sm text-primary font-medium">
                                <CheckCircle2 className="h-4.5 w-4.5" />
                                <span>
                                    {data.items.length} {data.items.length === 1 ? t('item added') : t('items added')}
                                </span>
                            </div>
                        ) : (
                            <div className="text-sm text-muted-foreground">
                                {t('No items added yet')}
                            </div>
                        )}
                        <div className="flex items-center gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.visit(route('double-entry.ledger-summary.index'))}
                                className="rounded-lg shadow-sm"
                            >
                                {t('Cancel')}
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing || !isBalanced || data.items.length < 2}
                                className="rounded-lg shadow-sm flex items-center justify-center min-w-[140px]"
                            >
                                {processing ? (
                                    <>
                                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary-foreground mr-2"></div>
                                        <span>{t('Updating...')}</span>
                                    </>
                                ) : (
                                    <span>{t('Update Entry')}</span>
                                )}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
