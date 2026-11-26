import { useState, useEffect, useRef } from 'react';
import { Building2, Calculator, Users, CreditCard, UserCheck, FolderOpen, ChevronLeft, ChevronRight } from 'lucide-react';

interface FeaturesProps {
    settings?: any;
}

const FEATURES_VARIANTS = {
    features1: {
        section: 'bg-white dark:bg-zinc-900 py-20',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        title: 'text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center',
        subtitle: 'text-lg text-gray-600 dark:text-gray-400 mb-16 text-center max-w-3xl mx-auto',
        grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
        layout: 'grid'
    },
    features2: {
        section: 'bg-gray-50 dark:bg-zinc-950 py-20',
        container: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8',
        title: 'text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center',
        subtitle: 'text-lg text-gray-600 dark:text-gray-400 mb-16 text-center',
        grid: 'space-y-8',
        layout: 'list'
    },
    features3: {
        section: 'bg-white dark:bg-zinc-900 py-20',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        title: 'text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center',
        subtitle: 'text-lg text-gray-600 dark:text-gray-400 mb-16 text-center',
        grid: 'grid grid-cols-1 md:grid-cols-2 gap-8',
        layout: 'cards'
    },
    features4: {
        section: 'bg-gray-900 dark:bg-zinc-950 py-20',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        title: 'text-3xl md:text-4xl font-bold text-white dark:text-gray-100 mb-6',
        subtitle: 'text-lg text-gray-300 dark:text-gray-400 mb-16',
        grid: 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center',
        layout: 'split'
    },
    features5: {
        section: 'bg-gray-50 dark:bg-zinc-950 py-12 sm:py-16 md:py-20 overflow-hidden',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        title: 'text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-3 sm:mb-6 text-center',
        subtitle: 'text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 md:mb-16 text-center max-w-3xl mx-auto',
        grid: 'relative overflow-hidden w-full',
        layout: 'carousel'
    }
};

export default function Features({ settings }: FeaturesProps) {
    const sectionData = settings?.config_sections?.sections?.features || {};
    const variant = sectionData.variant || 'features1';
    const config = FEATURES_VARIANTS[variant as keyof typeof FEATURES_VARIANTS] || FEATURES_VARIANTS.features1;
    
    const title = sectionData.title || 'Powerful Features';
    const subtitle = sectionData.subtitle || 'Everything your business needs in one integrated platform';
    const colors = settings?.config_sections?.colors || { primary: '#10b77f', secondary: '#059669', accent: '#f59e0b' };
    const [currentSlide, setCurrentSlide] = useState(0);
    const [slideWidth, setSlideWidth] = useState(344);
    const [isRTL, setIsRTL] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    useEffect(() => {
        const checkRTL = () => {
            if (typeof document !== 'undefined') {
                const dir = document.documentElement.dir || document.body.dir || 'ltr';
                setIsRTL(dir === 'rtl');
            }
        };

        const updateSlideWidth = () => {
            checkRTL();
            if (cardRef.current) {
                const style = window.getComputedStyle(cardRef.current);
                const marginRight = parseFloat(style.marginRight) || 0;
                const marginLeft = parseFloat(style.marginLeft) || 0;
                const gap = Math.max(marginRight, marginLeft);
                const width = cardRef.current.offsetWidth + gap;
                if (width > 0) {
                    setSlideWidth(width);
                }
            } else if (typeof window !== 'undefined') {
                if (window.innerWidth < 640) {
                    setSlideWidth(Math.min(window.innerWidth - 64, 320) + 16);
                } else {
                    setSlideWidth(344);
                }
            }
        };

        updateSlideWidth();
        window.addEventListener('resize', updateSlideWidth);
        const timer = setTimeout(updateSlideWidth, 100);
        return () => {
            window.removeEventListener('resize', updateSlideWidth);
            clearTimeout(timer);
        };
    }, []);
    
    const defaultFeatures = [
        { title: 'ERP Management', description: 'Complete enterprise resource planning', icon: 'Building2' },
        { title: 'Accounting', description: 'Advanced financial management', icon: 'Calculator' },
        { title: 'CRM System', description: 'Customer relationship management', icon: 'Users' }
    ];
    
    const features = sectionData.features?.length > 0 ? sectionData.features : defaultFeatures;
    const duplicatedFeatures = [...features, ...features]; // Duplicate for infinite scroll
    
    // Auto slide for carousel
    useEffect(() => {
        if (config.layout === 'carousel' && features.length > 1) {
            const interval = setInterval(() => {
                setCurrentSlide(prev => {
                    const next = prev + 1;
                    if (next >= features.length) {
                        setTimeout(() => setCurrentSlide(0), 500);
                        return next;
                    }
                    return next;
                });
            }, 4000);
            return () => clearInterval(interval);
        }
    }, [config.layout, features.length]);

    const getIcon = (iconName: string) => {
        const icons = { Building2, Calculator, Users, CreditCard, UserCheck, FolderOpen };
        return icons[iconName as keyof typeof icons] || Building2;
    };

    const renderFeature = (feature: any, index: number) => {
        const IconComponent = getIcon(feature.icon);

        if (config.layout === 'grid') {
            return (
                <div key={index} className="text-center p-6 hover:bg-gray-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
                        <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                </div>
            );
        }

        if (config.layout === 'list') {
            return (
                <div key={index} className="flex items-start space-x-6 rtl:space-x-reverse p-6 bg-white dark:bg-zinc-900 border border-transparent dark:border-zinc-800 rounded-lg shadow-sm">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
                        <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{feature.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                    </div>
                </div>
            );
        }

        if (config.layout === 'cards') {
            return (
                <div key={index} className="bg-white dark:bg-zinc-900 border border-transparent dark:border-zinc-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="w-14 h-14 mb-6 rounded-lg flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
                        <IconComponent className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">{feature.description}</p>
                </div>
            );
        }

        if (config.layout === 'split') {
            return (
                <div key={index} className="flex items-center space-x-4 rtl:space-x-reverse p-4 bg-gray-800 dark:bg-zinc-900 border border-transparent dark:border-zinc-800 rounded-lg">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
                        <IconComponent className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white dark:text-gray-100 mb-1">{feature.title}</h3>
                        <p className="text-gray-300 dark:text-gray-400 text-sm">{feature.description}</p>
                    </div>
                </div>
            );
        }

        if (config.layout === 'carousel') {
            return (
                <div
                    key={index}
                    ref={index === 0 ? cardRef : null}
                    className="flex-shrink-0 w-[calc(100vw-4rem)] max-w-[320px] sm:w-80 mr-4 rtl:mr-0 rtl:ml-4 sm:mr-6 sm:rtl:ml-6 group select-none"
                >
                    <div className="bg-white dark:bg-zinc-900 p-5 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-zinc-800 hover:border-gray-200 dark:hover:border-zinc-700 transform hover:-translate-y-2 h-full flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${colors.primary}15` }}>
                                <IconComponent className="h-6 w-6 sm:h-8 sm:w-8" style={{ color: colors.primary }} />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 sm:mb-4 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">{feature.title}</h3>
                            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-4 sm:mb-6">{feature.description}</p>
                        </div>
                        <div className="w-12 h-1 rounded-full transition-all duration-300" style={{ backgroundColor: colors.primary }}></div>
                    </div>
                </div>
            );
        }

        return null;
    };

    if (config.layout === 'split') {
        return (
            <section className={config.section}>
                <div className={config.container}>
                    <div className={config.grid}>
                        <div>
                            <h2 className={config.title}>{title}</h2>
                            <p className={config.subtitle}>{subtitle}</p>
                        </div>
                        <div className="space-y-4">
                            {features.map((feature: any, index: number) => renderFeature(feature, index))}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (config.layout === 'carousel') {
        const nextSlide = () => {
            setCurrentSlide(prev => {
                const next = prev + 1;
                if (next >= features.length) {
                    setTimeout(() => setCurrentSlide(0), 500);
                    return next;
                }
                return next;
            });
        };
        
        const prevSlide = () => {
            setCurrentSlide(prev => {
                if (prev === 0) {
                    setCurrentSlide(features.length);
                    setTimeout(() => setCurrentSlide(features.length - 1), 50);
                    return features.length - 1;
                }
                return prev - 1;
            });
        };

        const handleTouchStart = (e: React.TouchEvent) => {
            setTouchEnd(null);
            setTouchStart(e.targetTouches[0].clientX);
        };

        const handleTouchMove = (e: React.TouchEvent) => {
            setTouchEnd(e.targetTouches[0].clientX);
        };

        const handleTouchEnd = () => {
            if (!touchStart || !touchEnd) return;
            const distance = touchStart - touchEnd;
            if (distance > 50) {
                if (isRTL) prevSlide(); else nextSlide();
            } else if (distance < -50) {
                if (isRTL) nextSlide(); else prevSlide();
            }
        };
        
        return (
            <section className={config.section}>
                <div className={config.container}>
                    <h2 className={config.title}>{title}</h2>
                    <p className={config.subtitle}>{subtitle}</p>
                    <div
                        className="relative"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <div className={config.grid}>
                            <div 
                                className={`flex transition-transform duration-500 ease-in-out mb-5 ${currentSlide >= features.length ? 'transition-none' : ''}`}
                                style={{ transform: `translateX(${isRTL ? currentSlide * slideWidth : -currentSlide * slideWidth}px)` }}
                            >
                                {duplicatedFeatures.map((feature: any, index: number) => renderFeature(feature, index))}
                            </div>
                        </div>
                        <button
                            onClick={prevSlide}
                            aria-label="Previous slide"
                            className={`hidden sm:flex absolute top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center rounded-full shadow-xl transition-all hover:scale-110 border bg-white/95 dark:bg-zinc-800/95 hover:bg-white dark:hover:bg-zinc-800 text-gray-800 dark:text-gray-200 border-gray-100 dark:border-zinc-700 ${
                                isRTL ? 'right-[-8px] lg:right-[-20px] left-auto' : 'left-[-8px] lg:left-[-20px] right-auto'
                            }`}
                        >
                            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 rtl:rotate-180" />
                        </button>
                        <button
                            onClick={nextSlide}
                            aria-label="Next slide"
                            className={`hidden sm:flex absolute top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center rounded-full shadow-xl transition-all hover:scale-110 border bg-white/95 dark:bg-zinc-800/95 hover:bg-white dark:hover:bg-zinc-800 text-gray-800 dark:text-gray-200 border-gray-100 dark:border-zinc-700 ${
                                isRTL ? 'left-[-8px] lg:left-[-20px] right-auto' : 'right-[-8px] lg:right-[-20px] left-auto'
                            }`}
                        >
                            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 rtl:rotate-180" />
                        </button>
                        <div className="flex items-center justify-center mt-6 sm:mt-8 space-x-3 rtl:space-x-reverse">
                            <button
                                onClick={prevSlide}
                                aria-label="Previous slide mobile"
                                className="sm:hidden w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 shadow-md border border-gray-100 dark:border-zinc-700"
                            >
                                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                            </button>
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                {features.map((_: any, index: number) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        aria-label={`Go to slide ${index + 1}`}
                                        className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                                            currentSlide === index ? 'scale-125' : 'hover:scale-110'
                                        }`}
                                        style={{ backgroundColor: currentSlide === index ? colors.primary : '#d1d5db' }}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={nextSlide}
                                aria-label="Next slide mobile"
                                className="sm:hidden w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 shadow-md border border-gray-100 dark:border-zinc-700"
                            >
                                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        );
    }
    
    return (
        <section className={config.section}>
            <div className={config.container}>
                <h2 className={config.title}>{title}</h2>
                <p className={config.subtitle}>{subtitle}</p>
                <div className={config.grid}>
                    {features.map((feature: any, index: number) => renderFeature(feature, index))}
                </div>
            </div>
        </section>
    );
}