import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTranslation } from 'react-i18next';
import { MapPin } from 'lucide-react';
import { JobLocation } from './types';
import BadgeUI from '@/components/badge-ui';

interface ViewProps {
    joblocation: JobLocation;
}

export default function View({ joblocation }: ViewProps) {
    const { t } = useTranslation();

    return (
        <DialogContent className="max-w-2xl">
            <DialogHeader className="pb-4 border-b">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <DialogTitle className="text-xl font-semibold">{t('Job Location Details')}</DialogTitle>
                    </div>
                </div>
            </DialogHeader>

            <div className="py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('Name')}</label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-zinc-100">{joblocation.name}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('Postal Code')}</label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-zinc-100">{joblocation.postal_code || '-'}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('Address')}</label>
                            <p className={`mt-1 text-sm ${joblocation.remote_work ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-900 dark:text-zinc-100'
                                }`}>
                                {joblocation.remote_work ? t('Remote Work') : (joblocation.address || '-')}
                            </p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('Type')}</label>
                            <div className="mt-1">
                                <BadgeUI className={`${joblocation.remote_work ? 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20' : 'bg-orange-50 text-orange-700 ring-orange-600/20 dark:bg-orange-500/10 dark:text-orange-400 dark:ring-orange-500/20'
                                    }`}>
                                    {joblocation.remote_work ? t('Remote') : t('On-site')}
                                </BadgeUI>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('Country')}</label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-zinc-100">{joblocation.country || '-'}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('State')}</label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-zinc-100">{joblocation.state || '-'}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('City')}</label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-zinc-100">{joblocation.city || '-'}</p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-zinc-400">{t('Status')}</label>
                            <div className="mt-1">
                                <BadgeUI className={`${joblocation.status ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20' : 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-400 dark:ring-rose-500/20'
                                    }`}>
                                    {joblocation.status ? t('Active') : t('Inactive')}
                                </BadgeUI>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DialogContent>
    );
}