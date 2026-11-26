import { useEffect, useRef, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import AuthenticatedLayout from '@/layouts/authenticated-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Mic, Send, Volume2 } from 'lucide-react';
import { toast } from 'sonner';

interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
    created_at: string;
}

interface Conversation {
    id: number;
    title: string;
    channel: string;
    provider: string | null;
    model: string | null;
    status: string;
    updated_at: string;
}

interface Props {
    [key: string]: unknown;
    conversation: Conversation;
    messages: Message[];
}

type SpeechResultLike = {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

export default function Show() {
    const { t } = useTranslation();
    const { conversation, messages } = usePage<Props>().props;
    const [message, setMessage] = useState('');
    const [listening, setListening] = useState(false);
    const recognitionRef = useRef<any>(null);

    const SpeechRecognition = typeof window !== 'undefined'
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;
    const canListen = Boolean(SpeechRecognition);
    const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

    useEffect(() => {
        return () => {
            recognitionRef.current?.stop();
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const startListening = () => {
        if (! SpeechRecognition) {
            toast.error(t('Browser voice is not supported in this browser.'));
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = document.documentElement.lang || 'en';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.onresult = (event: SpeechResultLike) => {
            const transcript = event.results[0]?.[0]?.transcript ?? '';
            if (transcript) {
                setMessage((current) => (current ? `${current} ${transcript}` : transcript));
            }
        };
        recognition.onerror = () => setListening(false);
        recognition.onend = () => setListening(false);

        recognitionRef.current = recognition;
        setListening(true);
        recognition.start();
    };

    const speak = (content: string) => {
        if (! canSpeak || ! content) {
            return;
        }

        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(content);
        utterance.lang = document.documentElement.lang || 'en';
        window.speechSynthesis.speak(utterance);
    };

    const send = () => {
        const content = message.trim();

        if (! content) {
            toast.error(t('Message cannot be empty.'));
            return;
        }

        recognitionRef.current?.stop();
        router.post(route('ai-assistant.messages.store', conversation.id), { message: content }, {
            preserveScroll: true,
            onSuccess: () => setMessage(''),
        });
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[
                { label: t('Veyra'), url: route('ai-assistant.conversations.index') },
                { label: conversation.title },
            ]}
            pageTitle={conversation.title}
            pageDescription={t('Operations, spoken.')}
        >
            <Head title={conversation.title} />

            <Card className="veyra-surface border-veyra-teal/40">
                <CardHeader className="flex flex-row items-center justify-between gap-3">
                    <CardTitle className="flex items-center gap-2 text-lg text-veyra-ink">
                        <Bot className="h-5 w-5" />
                        {t('Conversation')}
                    </CardTitle>
                    <p className="veyra-mono text-xs text-veyra-ink/60">
                        #{conversation.id} · {conversation.channel} · {conversation.provider ?? 'mock'}
                    </p>
                </CardHeader>
                <CardContent className="space-y-5">
                    <div className="max-h-[55vh] space-y-3 overflow-y-auto pr-1">
                        {messages.map((item) => (
                            <div
                                key={item.id}
                                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${item.role === 'user'
                                    ? 'ml-auto bg-veyra-ink text-white'
                                    : 'mr-auto border border-veyra-teal/30 bg-white text-veyra-ink'}`}
                            >
                                <p className="veyra-mono mb-1 text-[10px] uppercase tracking-wide opacity-70">
                                    {item.role}
                                </p>
                                <p className="whitespace-pre-wrap">{item.content}</p>
                                {item.role === 'assistant' && canSpeak && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => speak(item.content)}
                                        className="mt-2 text-veyra-ink"
                                    >
                                        <Volume2 className="mr-2 h-4 w-4" />
                                        {t('Speak')}
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="space-y-3 border-t border-veyra-ink/10 pt-4">
                        <label htmlFor="veyra-message" className="text-sm font-medium text-veyra-ink">
                            {t('Type or speak your request')}
                        </label>
                        <textarea
                            id="veyra-message"
                            rows={3}
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            className="w-full rounded-xl border border-veyra-ink/15 bg-white p-3 text-sm text-veyra-ink outline-none focus:border-veyra-teal focus:ring-2 focus:ring-veyra-teal/20"
                            placeholder={t('Type or speak your request')}
                        />
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" onClick={send} className="veyra-accent">
                                <Send className="mr-2 h-4 w-4" />
                                {t('Send')}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={listening ? () => {
                                    recognitionRef.current?.stop();
                                    setListening(false);
                                } : startListening}
                                disabled={! canListen}
                            >
                                <Mic className="mr-2 h-4 w-4" />
                                {listening ? t('Stop listening') : t('Speak')}
                            </Button>
                            <Button asChild variant="outline" type="button">
                                <Link href={route('ai-assistant.conversations.index')}>{t('Conversations')}</Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </AuthenticatedLayout>
    );
}
