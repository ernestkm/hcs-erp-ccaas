import { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from '@/layouts/authenticated-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Clipboard, Mic, PhoneCall, Volume2 } from 'lucide-react';
import { toast } from 'sonner';

interface RecentCall {
    id: number;
    call_sid: string | null;
    from_number: string | null;
    to_number: string | null;
    status: string | null;
    updated_at: string;
}

interface Props {
    [key: string]: unknown;
    telephonyProvider: string;
    mockEnabled: boolean;
    webhooks: Record<string, Record<string, string>>;
    recentCalls: RecentCall[];
}

export default function Index() {
    const { t } = useTranslation();
    const { telephonyProvider, mockEnabled, webhooks, recentCalls } = usePage<Props>().props;
    const [speech, setSpeech] = useState('');
    const [from, setFrom] = useState('+10000000000');
    const [to, setTo] = useState('+10000000001');
    const [reply, setReply] = useState('');
    const [simulating, setSimulating] = useState(false);
    const [copied, setCopied] = useState('');

    const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

    const simulate = () => {
        if (! speech.trim()) {
            toast.error(t('Speak as the caller'));
            return;
        }

        setSimulating(true);
        router.post(route('ai-assistant.voice.simulate'), {
            speech: speech.trim(),
            from,
            to,
        }, {
            preserveScroll: true,
            onSuccess: (page: any) => {
                const content = page.props?.reply?.content ?? '';
                setReply(content);
                setSimulating(false);
            },
            onError: (errors) => {
                setSimulating(false);
                toast.error(errors.error || t('Unable to simulate the call.'));
            },
        });
    };

    const speakReply = () => {
        if (! canSpeak || ! reply) {
            return;
        }

        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(reply);
        utterance.lang = document.documentElement.lang || 'en';
        window.speechSynthesis.speak(utterance);
    };

    const copy = async (key: string, value: string) => {
        if (! value || ! navigator.clipboard) {
            return;
        }

        await navigator.clipboard.writeText(value);
        setCopied(key);
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('Veyra') }, { label: t('Voice console') }]}
            pageTitle={t('Veyra Voice')}
            pageDescription={t('Operations, spoken.')}
        >
            <Head title={t('Veyra Voice')} />

            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="veyra-surface border-veyra-teal/40">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg text-veyra-ink">
                            <Mic className="h-5 w-5" />
                            {t('Simulate a call')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="veyra-call-from">{t('From')}</Label>
                                <Input id="veyra-call-from" value={from} onChange={(event) => setFrom(event.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="veyra-call-to">{t('To')}</Label>
                                <Input id="veyra-call-to" value={to} onChange={(event) => setTo(event.target.value)} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="veyra-call-speech">{t('Speak as the caller')}</Label>
                            <textarea
                                id="veyra-call-speech"
                                rows={4}
                                value={speech}
                                onChange={(event) => setSpeech(event.target.value)}
                                className="w-full rounded-xl border border-veyra-ink/15 bg-white p-3 text-sm text-veyra-ink outline-none focus:border-veyra-teal focus:ring-2 focus:ring-veyra-teal/20"
                                placeholder={t('Type what the caller says')}
                            />
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" onClick={simulate} disabled={! mockEnabled || simulating} className="veyra-accent">
                                <PhoneCall className="mr-2 h-4 w-4" />
                                {simulating ? t('Simulating...') : t('Simulate')}
                            </Button>
                            <Button type="button" variant="outline" onClick={speakReply} disabled={! reply || ! canSpeak}>
                                <Volume2 className="mr-2 h-4 w-4" />
                                {t('Speak')}
                            </Button>
                        </div>
                        {reply && (
                            <div className="rounded-xl border border-veyra-teal/30 bg-white p-4 text-sm text-veyra-ink">
                                <p className="veyra-mono mb-1 text-[10px] uppercase tracking-wide text-veyra-ink/60">Veyra</p>
                                <p className="whitespace-pre-wrap">{reply}</p>
                            </div>
                        )}
                        {! mockEnabled && (
                            <p className="text-xs text-veyra-ink/60">
                                {t('Mock simulator')} {t('is disabled for this workspace.')}
                            </p>
                        )}
                    </CardContent>
                </Card>

                <Card className="veyra-surface border-veyra-teal/40">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg text-veyra-ink">
                            <PhoneCall className="h-5 w-5" />
                            {t('Webhook endpoints')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-veyra-ink/70">
                            {t('Active provider')}: <span className="veyra-mono">{telephonyProvider}</span>
                        </p>
                        {Object.entries(webhooks).map(([provider, endpoints]) => (
                            <div key={provider} className="space-y-2">
                                <p className="text-xs font-semibold uppercase tracking-wide text-veyra-ink/60">{provider}</p>
                                {Object.entries(endpoints).map(([type, url]) => {
                                    const key = `${provider}-${type}`;

                                    return (
                                        <div key={key} className="flex items-center gap-2">
                                            <code className="min-w-0 flex-1 overflow-hidden rounded-lg bg-white px-3 py-2 text-xs text-veyra-ink/80 text-ellipsis whitespace-nowrap">
                                                {url || t('Set a public webhook URL in Veyra Voice Settings.')}
                                            </code>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                onClick={() => copy(key, url)}
                                                disabled={! url}
                                                aria-label={t('Copy')}
                                            >
                                                <Clipboard className="h-4 w-4" />
                                            </Button>
                                            {copied === key && <span className="text-xs text-veyra-ink/60">{t('Copied')}</span>}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            <Card className="veyra-surface border-veyra-teal/40 mt-4">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg text-veyra-ink">
                        <PhoneCall className="h-5 w-5" />
                        {t('Phone calls')}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {recentCalls.length === 0 ? (
                        <p className="py-6 text-center text-sm text-veyra-ink/60">{t('No calls recorded yet')}</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-veyra-ink">
                                <thead>
                                    <tr className="border-b border-veyra-ink/10 text-xs uppercase tracking-wide text-veyra-ink/60">
                                        <th className="py-2">{t('Call SID')}</th>
                                        <th className="py-2">{t('From')}</th>
                                        <th className="py-2">{t('To')}</th>
                                        <th className="py-2">{t('Status')}</th>
                                        <th className="py-2">{t('Updated')}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentCalls.map((call) => (
                                        <tr key={call.id} className="border-b border-veyra-ink/5">
                                            <td className="veyra-mono py-2 pr-3 text-xs">{call.call_sid ?? '—'}</td>
                                            <td className="py-2 pr-3">{call.from_number ?? '—'}</td>
                                            <td className="py-2 pr-3">{call.to_number ?? '—'}</td>
                                            <td className="py-2 pr-3">{call.status ?? '—'}</td>
                                            <td className="veyra-mono py-2 text-xs">{call.updated_at}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </AuthenticatedLayout>
    );
}
