import { useEffect, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Bot, Mic, MicOff, Send, Volume2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

type SpeechResultLike = {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

export default function VeyraAssistantLauncher() {
    const { t } = useTranslation();
    const { auth } = usePage().props as any;
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [listening, setListening] = useState(false);
    const [speaking, setSpeaking] = useState(false);
    const recognitionRef = useRef<any>(null);

    const canUse = auth?.user?.permissions?.includes('use-veyra-assistant') || auth?.user?.type === 'superadmin';
    const SpeechRecognition = typeof window !== 'undefined'
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;
    const canListen = Boolean(SpeechRecognition);
    const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

    const stopListening = () => {
        recognitionRef.current?.stop();
        recognitionRef.current = null;
        setListening(false);
    };

    const stopSpeaking = () => {
        if (canSpeak) {
            window.speechSynthesis.cancel();
        }
        setSpeaking(false);
    };

    useEffect(() => {
        return () => {
            stopListening();
            stopSpeaking();
        };
    }, []);

    useEffect(() => {
        if (!open) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
                stopListening();
                stopSpeaking();
            }
        };

        window.addEventListener('keydown', onKeyDown);

        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open]);

    if (!canUse) {
        return null;
    }

    const startListening = () => {
        if (!SpeechRecognition) {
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
        recognition.onerror = () => {
            setListening(false);
            toast.error(t('Browser voice is not supported in this browser.'));
        };
        recognition.onend = () => setListening(false);

        recognitionRef.current = recognition;
        setListening(true);
        recognition.start();
    };

    const speak = (text: string) => {
        if (!canSpeak || !text) {
            return;
        }

        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = document.documentElement.lang || 'en';
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        setSpeaking(true);
        window.speechSynthesis.speak(utterance);
    };

    const send = () => {
        const content = message.trim();
        if (!content) {
            toast.error(t('Message cannot be empty.'));
            return;
        }

        stopListening();
        stopSpeaking();
        router.post(route('ai-assistant.conversations.store'), { message: content }, {
            preserveScroll: true,
            onSuccess: () => {
                setMessage('');
                setOpen(false);
            },
        });
    };

    return (
        <>
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setOpen(true)}
                className="gap-2 border-veyra-teal/60 bg-veyra-cloud text-veyra-ink hover:bg-veyra-teal/15"
                aria-label={t('Open Veyra')}
            >
                <Bot className="h-4 w-4" />
                <span className="hidden lg:inline">{t('Ask Veyra')}</span>
            </Button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-veyra-ink/40 p-3 sm:items-center sm:p-6" role="presentation">
                    <div
                        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-veyra-teal/40 bg-white shadow-2xl"
                        role="dialog"
                        aria-modal="true"
                        aria-label={t('Veyra')}
                    >
                        <div className="flex items-center justify-between bg-veyra-ink px-5 py-4 text-white">
                            <div>
                                <p className="text-base font-semibold">{t('Veyra')}</p>
                                <p className="text-xs text-white/70">{t('Operations, spoken.')}</p>
                            </div>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                    setOpen(false);
                                    stopListening();
                                    stopSpeaking();
                                }}
                                className="text-white hover:bg-white/10 hover:text-white"
                                aria-label={t('Close')}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="space-y-4 p-5">
                            <div className="flex flex-wrap gap-2">
                                <Button asChild variant="outline" size="sm" onClick={() => setOpen(false)}>
                                    <Link href={route('ai-assistant.conversations.index')}>{t('Conversations')}</Link>
                                </Button>
                                <Button asChild variant="outline" size="sm" onClick={() => setOpen(false)}>
                                    <Link href={route('ai-assistant.voice.index')}>{t('Voice console')}</Link>
                                </Button>
                            </div>

                            <label htmlFor="veyra-launcher-message" className="block text-sm font-medium text-veyra-ink">
                                {t('Type or speak your request')}
                            </label>
                            <textarea
                                id="veyra-launcher-message"
                                rows={4}
                                value={message}
                                onChange={(event) => setMessage(event.target.value)}
                                className="w-full rounded-xl border border-veyra-ink/15 bg-veyra-cloud/60 p-3 text-sm text-veyra-ink outline-none focus:border-veyra-teal focus:ring-2 focus:ring-veyra-teal/20"
                                placeholder={t('Type or speak your request')}
                            />

                            <div className="flex flex-wrap items-center gap-2">
                                <Button type="button" onClick={send} className="veyra-accent">
                                    <Send className="mr-2 h-4 w-4" />
                                    {t('Send')}
                                </Button>
                                <Button type="button" variant="outline" onClick={listening ? stopListening : startListening} disabled={!canListen}>
                                    {listening ? <MicOff className="mr-2 h-4 w-4" /> : <Mic className="mr-2 h-4 w-4" />}
                                    {listening ? t('Stop listening') : t('Speak')}
                                </Button>
                                <Button type="button" variant="outline" onClick={stopSpeaking} disabled={!speaking}>
                                    <Volume2 className="mr-2 h-4 w-4" />
                                    {speaking ? t('Veyra is speaking') : t('Speak')}
                                </Button>
                                {!canListen && (
                                    <span className="text-xs text-muted-foreground">
                                        {t('Browser voice is not supported in this browser.')}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
