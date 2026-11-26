import { Head, usePage } from '@inertiajs/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CookieConsent from "@/components/cookie-consent";
import { getAdminSetting, getImagePath } from '@/utils/helpers';
import { BrandProvider, useBrand } from '@/contexts/brand-context';

interface CustomPage {
    id: number;
    title: string;
    slug: string;
    content: string;
    meta_title: string;
    meta_description: string;
    is_active: boolean;
}

interface LandingPageSettings {
    company_name?: string;
    contact_email?: string;
    contact_phone?: string;
    contact_address?: string;
    config_sections?: {
        sections?: any;
        colors?: {
            primary: string;
            secondary: string;
            accent: string;
        };
    };
}

interface ShowProps {
    page: CustomPage;
    landingPageSettings?: LandingPageSettings;
}

function ShowContent({ page, landingPageSettings }: ShowProps) {
    const { settings: brandSettings } = useBrand();
    const { adminAllSetting } = usePage().props as any;
    const favicon = getAdminSetting('favicon');
    const faviconUrl = favicon ? getImagePath(favicon) : null;

    // Apply color settings from landing page
    const colorScheme = landingPageSettings?.config_sections?.colors || {
        primary: '#10b77f',
        secondary: '#059669',
        accent: '#065f46'
    };

    const dir = brandSettings?.layoutDirection === 'rtl' ? 'rtl' : 'ltr';

    return (
        <div
            className={`${dir} min-h-screen bg-white dark:bg-zinc-950 text-gray-900 dark:text-gray-100 flex flex-col w-full`}
            data-theme={brandSettings?.themeMode}
            dir={dir}
            style={{
                direction: dir,
                '--color-primary': colorScheme.primary,
                '--color-secondary': colorScheme.secondary,
                '--color-accent': colorScheme.accent
            } as React.CSSProperties}
        >
            <Head title={page.meta_title || page.title}>
                {page.meta_description && <meta name="description" content={page.meta_description} />}
                {faviconUrl && <link rel="icon" type="image/x-icon" href={faviconUrl} />}
            </Head>
            
            <Header key="header" settings={landingPageSettings} />
            
            <section className="flex-1 py-8 sm:py-12 md:py-16 lg:py-20 w-full overflow-x-hidden">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="text-center mb-6 sm:mb-8 md:mb-12">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 sm:mb-6 break-words">
                            {page.title}
                        </h1>
                    </div>
                    
                    <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none dark:prose-invert w-full">
                        <div 
                            dangerouslySetInnerHTML={{ __html: page.content }}
                            className="text-gray-700 dark:text-gray-300 leading-relaxed break-words overflow-x-auto [&_img]:max-w-full [&_img]:h-auto [&_iframe]:max-w-full [&_pre]:max-w-full [&_pre]:overflow-x-auto"
                        />
                    </div>
                </div>
            </section>
            
            <Footer key="footer" settings={landingPageSettings} />
            
            <CookieConsent settings={adminAllSetting || {}} />
        </div>
    );
}

export default function Show(props: ShowProps) {
    return (
        <BrandProvider>
            <ShowContent {...props} />
        </BrandProvider>
    );
}