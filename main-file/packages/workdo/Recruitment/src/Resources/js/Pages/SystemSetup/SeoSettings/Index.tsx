import { useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Search, Save, AlertCircle, CheckCircle2, Globe } from 'lucide-react';
import MediaPicker from '@/components/MediaPicker';
import { getImagePath } from '@/utils/helpers';
import SystemSetupSidebar from '../SystemSetupSidebar';

interface SeoSettings {
    metaTitle: string;
    metaKeywords: string;
    metaDescription: string;
    metaImage: string;
}

interface SettingsProps {
    settings: SeoSettings;
    auth: any;
}

export default function SeoSettingsPage() {
    const { t } = useTranslation();
    const { settings, auth } = usePage<SettingsProps>().props;
    const [isLoading, setIsLoading] = useState(false);
    const canEdit = auth?.user?.permissions?.includes('manage-recruitment-seo-settings');

    const [formSettings, setFormSettings] = useState<SeoSettings>({
        metaTitle: settings?.metaTitle || '',
        metaKeywords: settings?.metaKeywords || '',
        metaDescription: settings?.metaDescription || '',
        metaImage: settings?.metaImage || '',
    });

    useEffect(() => {
        if (settings) {
            setFormSettings({
                metaTitle: settings?.metaTitle || '',
                metaKeywords: settings?.metaKeywords || '',
                metaDescription: settings?.metaDescription || '',
                metaImage: settings?.metaImage || '',
            });
        }
    }, [settings]);

    const handleInputChange = (name: string, value: string) => {
        setFormSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleMediaSelect = (url: string | string[]) => {
        const urlString = Array.isArray(url) ? url[0] || '' : url;
        setFormSettings(prev => ({ ...prev, metaImage: urlString }));
    };

    const getDescriptionStatus = () => {
        const length = formSettings.metaDescription.length;
        if (length === 0) return { status: 'empty', color: 'text-muted-foreground', icon: AlertCircle };
        if (length < 120) return { status: 'short', color: 'text-orange-500', icon: AlertCircle };
        if (length <= 160) return { status: 'good', color: 'text-green-500', icon: CheckCircle2 };
        return { status: 'long', color: 'text-red-500', icon: AlertCircle };
    };

    const getKeywordsCount = () => {
        return formSettings.metaKeywords.split(',').filter(k => k.trim()).length;
    };

    const saveSettings = () => {
        if (!formSettings.metaTitle.trim()) {
            toast.error(t('Meta Title is required'));
            return;
        }

        if (!formSettings.metaDescription.trim()) {
            toast.error(t('Meta Description is required'));
            return;
        }

        setIsLoading(true);

        router.post(route('recruitment.seo-settings.update'), {
            settings: formSettings
        }, {
            preserveScroll: true,
            onSuccess: (page) => {
                setIsLoading(false);
            },
            onError: (errors) => {
                setIsLoading(false);
            }
        });
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Recruitment'), url: route('recruitment.index') },
                { label: t('System Setup') },
                { label: t('SEO Settings') }
            ]}
            pageTitle={t('System Setup')}
            pageDescription={t('Manage recruitment system setup and configuration settings.')}
        >
            <Head title={t('SEO Settings')} />

            <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-64 flex-shrink-0">
                    <SystemSetupSidebar activeItem="seo-settings" />
                </div>

                <div className="flex-1">
                    <Card>
                        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-2.5 sm:p-6">
                            <div className="w-full sm:w-auto">
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Search className="h-5 w-5 flex-shrink-0" />
                                    <span>{t('SEO Settings')}</span>
                                </CardTitle>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {t('Configure SEO settings to improve your website\'s search engine visibility')}
                                </p>
                            </div>
                            {canEdit && (
                                <Button className="w-full sm:w-auto" onClick={saveSettings} disabled={isLoading} size="sm">
                                    <Save className="h-4 w-4 mr-2" />
                                    {isLoading ? t('Saving...') : t('Save Changes')}
                                </Button>
                            )}
                        </CardHeader>
                        <CardContent className="p-2.5 sm:p-6 pt-0 sm:pt-0">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                <div className="lg:col-span-2 space-y-6">
                                    {/* Meta Title */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="metaTitle" required>{t('Meta Title')}</Label>
                                            <span className={`text-sm ${
                                                formSettings.metaTitle.length > 60 ? 'text-red-500' :
                                                formSettings.metaTitle.length > 50 ? 'text-orange-500' : 'text-green-500'
                                            }`}>
                                                {formSettings.metaTitle.length}/60
                                            </span>
                                        </div>
                                        <Input
                                            id="metaTitle"
                                            value={formSettings.metaTitle}
                                            onChange={(e) => handleInputChange('metaTitle', e.target.value)}
                                            placeholder={t('Enter page title for search engines')}
                                            maxLength={60}
                                            disabled={!canEdit}
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            {t('Appears as the clickable headline in search results')}
                                        </p>
                                    </div>

                                    {/* Meta Description */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="metaDescription" required>{t('Meta Description')}</Label>
                                            <div className="flex items-center gap-1">
                                                {(() => {
                                                    const { color, icon: Icon } = getDescriptionStatus();
                                                    return (
                                                        <>
                                                            <Icon className={`h-4 w-4 ${color}`} />
                                                            <span className={`text-sm ${color}`}>
                                                                {formSettings.metaDescription.length}/160
                                                            </span>
                                                        </>
                                                    );
                                                })()}
                                            </div>
                                        </div>
                                        <Textarea
                                            id="metaDescription"
                                            value={formSettings.metaDescription}
                                            onChange={(e) => handleInputChange('metaDescription', e.target.value)}
                                            placeholder={t('Write a compelling description that summarizes your page content...')}
                                            maxLength={160}
                                            rows={3}
                                            disabled={!canEdit}
                                            className="resize-none"
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            {t('Appears below the title in search results. Optimal length: 120-160 characters')}
                                        </p>
                                    </div>

                                    {/* Meta Keywords */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="metaKeywords">{t('Meta Keywords')}</Label>
                                            <Badge variant="outline">{getKeywordsCount()} {t('keywords')}</Badge>
                                        </div>
                                        <Input
                                            id="metaKeywords"
                                            value={formSettings.metaKeywords}
                                            onChange={(e) => handleInputChange('metaKeywords', e.target.value)}
                                            placeholder={t('seo, optimization, website, keywords')}
                                            disabled={!canEdit}
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            {t('Comma-separated keywords relevant to your content')}
                                        </p>
                                    </div>

                                    {/* Meta Image */}
                                    <div className="space-y-2">
                                        <Label>{t('Meta Image')}</Label>
                                        <MediaPicker
                                            value={formSettings.metaImage}
                                            onChange={handleMediaSelect}
                                            placeholder={t('Select image for social media sharing...')}
                                            showPreview={false}
                                            disabled={!canEdit}
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            {t('Image displayed when sharing on social media. Recommended: 1200x630px')}
                                        </p>
                                    </div>
                                </div>

                                {/* Preview Column */}
                                <div className="lg:col-span-1">
                                    <div className="sticky top-4 space-y-6">
                                        <Card>
                                            <CardContent className="pt-6">
                                                <div className="flex items-center gap-2 mb-4">
                                                    <Globe className="h-4 w-4 text-primary" />
                                                    <h3 className="text-base font-medium">{t('SEO Preview')}</h3>
                                                </div>

                                                {/* Search Result Preview */}
                                                <div className="space-y-4">
                                                    <div className="border rounded-md p-3 bg-white dark:bg-zinc-900 border-border">
                                                        <div className="text-xs text-green-600 dark:text-green-400 mb-1">
                                                            {typeof window !== 'undefined' ? window.location.host : 'example.com'}
                                                        </div>
                                                        <div className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer line-clamp-1">
                                                            {formSettings.metaTitle || t('Your page title will appear here')}
                                                        </div>
                                                        <div className="text-xs text-gray-600 dark:text-zinc-400 mt-1 line-clamp-2">
                                                            {formSettings.metaDescription || t('Your meta description will appear here in search results...')}
                                                        </div>
                                                    </div>

                                                    {/* Social Media Preview */}
                                                    {formSettings.metaImage && (
                                                        <div className="border rounded-md bg-white dark:bg-zinc-900 border-border p-3">
                                                            <div className="text-xs text-muted-foreground mb-2">{t('Social Media Preview')}</div>
                                                            <img
                                                                src={getImagePath(formSettings.metaImage)}
                                                                alt="Social preview"
                                                                className="w-full h-24 object-contain rounded mb-2 bg-gray-100 dark:bg-zinc-800"
                                                            />
                                                            <div className="space-y-1">
                                                                <div className="text-sm font-medium text-gray-900 dark:text-zinc-100 line-clamp-1">
                                                                    {formSettings.metaTitle || t('Your page title')}
                                                                </div>
                                                                <div className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-2">
                                                                    {formSettings.metaDescription || t('Your description...')}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* SEO Tips */}
                                                    <div className="border rounded-md p-3 bg-blue-50/50 dark:bg-blue-950/30 border-blue-200/50 dark:border-blue-900/50">
                                                        <div className="text-xs font-medium text-blue-900 dark:text-blue-300 mb-2">{t('SEO Tips')}</div>
                                                        <ul className="text-xs text-blue-700 dark:text-blue-400 space-y-1">
                                                            <li>• {t('Title: 50-60 characters optimal')}</li>
                                                            <li>• {t('Description: 150-160 characters')}</li>
                                                            <li>• {t('Include target keywords early')}</li>
                                                            <li>• {t('Image: 590x300px works well')}</li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
