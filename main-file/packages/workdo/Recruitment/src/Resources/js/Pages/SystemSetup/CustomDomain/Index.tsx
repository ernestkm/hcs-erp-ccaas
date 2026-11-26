import { useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Save, Info, Copy, Check } from 'lucide-react';
import SystemSetupSidebar from '../SystemSetupSidebar';
import BadgeUI from '@/components/badge-ui';

interface SettingsProps {
    customDomain: string;
    serverIp?: string;
    auth: any;
}

export default function CustomDomainPage() {
    const { t } = useTranslation();
    const { customDomain, serverIp, auth } = usePage<SettingsProps>().props;
    const [isLoading, setIsLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const canEdit = auth?.user?.permissions?.includes('manage-recruitment-custom-domain');

    const [domain, setDomain] = useState(customDomain || '');

    useEffect(() => {
        setDomain(customDomain || '');
    }, [customDomain]);

    const handleCopyIp = () => {
        if (serverIp) {
            navigator.clipboard.writeText(serverIp);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const saveSettings = () => {
        setIsLoading(true);

        router.post(route('recruitment.custom-domain.update'), {
            custom_domain: domain
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setIsLoading(false);
            },
            onError: () => {
                setIsLoading(false);
            }
        });
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Recruitment'), url: route('recruitment.index') },
                { label: t('System Setup') },
                { label: t('Custom Domain Settings') }
            ]}
            pageTitle={t('System Setup')}
            pageDescription={t('Manage recruitment system setup and configuration settings.')}
        >
            <Head title={t('Custom Domain Settings')} />

            <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-64 flex-shrink-0">
                    <SystemSetupSidebar activeItem="custom-domain" />
                </div>

                <div className="flex-1">
                    <Card>
                        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-2.5 sm:p-6">
                            <div className="w-full sm:w-auto">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Globe className="h-5 w-5 flex-shrink-0" />
                                    <span>{t('Custom Domain Settings')}</span>
                                </CardTitle>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {t('Point your custom domain to your recruitment careers page')}
                                </p>
                            </div>
                            {canEdit && (
                                <Button className="w-full sm:w-auto" onClick={saveSettings} disabled={isLoading} size="sm">
                                    <Save className="h-4 w-4 mr-2" />
                                    {isLoading ? t('Saving...') : t('Save Changes')}
                                </Button>
                            )}
                        </CardHeader>
                        <CardContent className="p-2.5 sm:p-6 pt-0 sm:pt-0 space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="custom_domain">{t('Custom Domain')}</Label>
                                <Input
                                    id="custom_domain"
                                    value={domain}
                                    onChange={(e) => setDomain(e.target.value)}
                                    placeholder={t('e.g. careers.yourdomain.com or yourdomain.com')}
                                    disabled={!canEdit}
                                />
                                <p className="text-xs text-muted-foreground">
                                    {t('Enter your custom domain without http:// or https:// (e.g. careers.example.com)')}
                                </p>
                            </div>

                            <div className="border rounded-md p-4 bg-muted/40 space-y-3">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <Info className="h-4 w-4 text-primary" />
                                    <span>{t('Domain Setup Instructions')}</span>
                                </div>
                                <ul className="text-xs text-muted-foreground space-y-2 list-disc list-inside">
                                    <li>
                                        {t('For a root domain (e.g. example.com): Create an')} <span className="font-semibold text-foreground">{t('A Record')}</span> {t('pointing to your server IP')}{' '}
                                        <BadgeUI>
                                            {serverIp}
                                        </BadgeUI>
                                        <BadgeUI className="ms-2" onClick={handleCopyIp}>
                                            {copied ? <Check className='h-3 w-3 text-green-600' /> : <Copy className='h-3 w-3' onClick={handleCopyIp} />}
                                        </BadgeUI> .
                                    </li>
                                    <li>
                                        {t('For a subdomain (e.g. careers.example.com): You can create a')} <span className="font-semibold text-foreground">{t('CNAME Record')}</span> {t('pointing to your application host domain or an')} <span className="font-semibold text-foreground">{t('A Record')}</span> {t('pointing to the server IP')}.
                                    </li>
                                    <li>{t('Ensure your web server and SSL certificates are properly configured to accept traffic for your custom domain.')}</li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
