import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import FrontendHeader from './FrontendHeader';
import FrontendFooter from './FrontendFooter';
import { getImagePath } from '@/utils/helpers';

interface FrontendLayoutProps {
    children: React.ReactNode;
    title: string;
    description?: string;
    currentPage?: string;
}

export default function FrontendLayout({ children, title, description = 'Find your dream job with us', currentPage }: FrontendLayoutProps) {
    const { props } = usePage();
    const userSlug = props.userSlug as string;
    const settings = props.settings as any;
    const recruitmentSettings = props.recruitmentSettings as any;

    const metaTitle = recruitmentSettings?.meta_title || title;
    const metaDescription = recruitmentSettings?.meta_description || description;
    const metaKeywords = recruitmentSettings?.meta_keywords || '';
    const metaImageUrl = recruitmentSettings?.meta_image ? getImagePath(recruitmentSettings.meta_image) : null;

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Head title={`${settings?.site_title || 'Careers'} - ${title}`}>
                {metaKeywords && <meta name="keywords" content={metaKeywords} />}
                {metaDescription && <meta name="description" content={metaDescription} />}
                {settings?.favicon && <link rel="icon" href={getImagePath(settings.favicon)} />}

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:title" content={metaTitle} />
                {metaKeywords && <meta property="og:keywords" content={metaKeywords} />}
                {metaDescription && <meta property="og:description" content={metaDescription} />}
                {metaImageUrl && <meta property="og:image" content={metaImageUrl} />}
            </Head>

            <FrontendHeader currentPage={currentPage} />

            <main className="flex-1">
                {children}
            </main>

            <FrontendFooter />
        </div>
    );
}