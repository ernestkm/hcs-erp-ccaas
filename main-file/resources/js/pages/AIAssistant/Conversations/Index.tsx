import { Head, Link, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from '@/layouts/authenticated-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Trash2 } from 'lucide-react';

interface Conversation {
    id: number;
    title: string;
    channel: string;
    provider: string | null;
    model: string | null;
    status: string;
    messages_count: number;
    updated_at: string;
}

interface Paginator<T> {
    data: T[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

interface Props {
    [key: string]: unknown;
    conversations: Paginator<Conversation>;
}

export default function Index() {
    const { t } = useTranslation();
    const { conversations } = usePage<Props>().props;

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('Veyra') }, { label: t('Conversations') }]}
            pageTitle={t('Veyra conversations')}
            pageDescription={t('Operations, spoken.')}
        >
            <Head title={t('Veyra conversations')} />

            <Card className="veyra-surface border-veyra-teal/40">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg text-veyra-ink">
                        <Bot className="h-5 w-5" />
                        {t('Conversations')}
                    </CardTitle>
                    <Button asChild size="sm" className="veyra-accent">
                        <Link href={route('ai-assistant.voice.index')}>{t('Voice console')}</Link>
                    </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                    {conversations.data.length === 0 ? (
                        <p className="py-8 text-center text-sm text-veyra-ink/60">{t('No conversations yet')}</p>
                    ) : (
                        <div className="divide-y divide-veyra-ink/10">
                            {conversations.data.map((conversation) => (
                                <div key={conversation.id} className="flex items-center justify-between gap-3 py-3">
                                    <Link
                                        href={route('ai-assistant.conversations.show', conversation.id)}
                                        className="min-w-0 flex-1"
                                    >
                                        <p className="truncate font-medium text-veyra-ink">{conversation.title}</p>
                                        <p className="veyra-mono mt-1 text-xs text-veyra-ink/60">
                                            #{conversation.id} · {conversation.channel} · {conversation.messages_count}
                                        </p>
                                    </Link>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => {
                                            if (window.confirm(t('Delete'))) {
                                                router.delete(route('ai-assistant.conversations.destroy', conversation.id));
                                            }
                                        }}
                                        aria-label={t('Delete')}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}

                    {conversations.links.length > 1 && (
                        <div className="flex flex-wrap gap-1 pt-2">
                            {conversations.links.map((link, index) => (
                                <Button
                                    key={`${link.label}-${index}`}
                                    type="button"
                                    size="sm"
                                    variant={link.active ? 'default' : 'outline'}
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url)}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </AuthenticatedLayout>
    );
}
