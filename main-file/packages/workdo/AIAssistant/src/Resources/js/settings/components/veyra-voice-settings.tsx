import { useCallback, useEffect, useMemo, useState } from 'react';
import { router } from '@inertiajs/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from 'react-i18next';

interface ProviderOption {
    value: string;
    label: string;
}

interface VeyraSettingsPayload {
    providers: {
        assistant: ProviderOption[];
        speech: ProviderOption[];
        telephony: ProviderOption[];
    };
    settings: Record<string, string>;
    storedKeys: Record<string, string>;
    maskedFields: string[];
}

interface VeyraVoiceSettingsProps {
    userSettings?: Record<string, unknown>;
    auth?: {
        user?: {
            permissions?: string[];
        };
    };
}

const assistantFields = [
    { key: 'assistant_model', label: 'Model', placeholder: 'gpt-4o-mini' },
    { key: 'assistant_api_key', label: 'API key', placeholder: 'Leave blank to keep existing' },
    { key: 'assistant_base_url', label: 'Base URL', placeholder: 'https://api.openai.com/v1' },
    { key: 'assistant_timeout', label: 'Timeout (seconds)', placeholder: '30' },
    { key: 'assistant_system_prompt', label: 'System prompt', placeholder: 'You are Veyra...', textarea: true },
];

const speechFields = [
    { key: 'speech_api_key', label: 'Speech API key', placeholder: 'Leave blank to keep existing' },
    { key: 'speech_base_url', label: 'Speech base URL', placeholder: 'https://api.openai.com/v1' },
    { key: 'speech_stt_model', label: 'STT model', placeholder: 'whisper-1' },
    { key: 'speech_tts_model', label: 'TTS model', placeholder: 'gpt-4o-mini-tts' },
    { key: 'speech_voice', label: 'Voice', placeholder: 'alloy' },
    { key: 'speech_output_format', label: 'Output format', placeholder: 'mp3' },
    { key: 'speech_timeout', label: 'Speech timeout (seconds)', placeholder: '30' },
];

const telephonyFieldsByProvider: Record<string, Array<{ key: string; label: string; placeholder: string }>> = {
    mock: [{ key: 'phone_number', label: 'Phone number', placeholder: '+10000000001' }],
    fusionpbx: [
        { key: 'fusionpbx_domain', label: 'FusionPBX domain', placeholder: 'hpbx01.hostedservices.cloud' },
        { key: 'fusionpbx_base_url', label: 'FusionPBX base URL', placeholder: 'https://hpbx01.hostedservices.cloud' },
        { key: 'fusionpbx_api_token', label: 'API token', placeholder: 'Leave blank to keep existing' },
        { key: 'fusionpbx_phone_number', label: 'DID / phone number', placeholder: '+10000000001' },
    ],
    astpp: [
        { key: 'astpp_account_id', label: 'ASTPP account ID', placeholder: '1001' },
        { key: 'astpp_base_url', label: 'ASTPP base URL', placeholder: 'https://telco.hostedservices.cloud' },
        { key: 'astpp_api_token', label: 'API token', placeholder: 'Leave blank to keep existing' },
        { key: 'astpp_phone_number', label: 'DID / phone number', placeholder: '+10000000001' },
    ],
};

const webhookFields = [
    { key: 'telephony_webhook_secret', label: 'Webhook secret', placeholder: 'Leave blank to keep existing' },
    { key: 'telephony_public_url', label: 'Public app URL', placeholder: 'https://erp.hostedservices.cloud' },
];

export default function VeyraVoiceSettings({ auth }: VeyraVoiceSettingsProps) {
    const { t } = useTranslation();
    const canEdit = Boolean(auth?.user?.permissions?.includes('manage-veyra-voice-settings'));
    const [payload, setPayload] = useState<VeyraSettingsPayload | null>(null);
    const [values, setValues] = useState<Record<string, string>>({});
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const load = useCallback(async () => {
        try {
            const response = await fetch(route('ai-assistant.settings.veyra.index'));
            if (!response.ok) {
                throw new Error(`Veyra settings request failed with ${response.status}`);
            }
            const data = (await response.json()) as VeyraSettingsPayload;
            setPayload(data);
            setValues(data.settings ?? {});
            setError('');
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : t('Unable to load Veyra settings.'));
        }
    }, [t]);

    useEffect(() => {
        void load();
    }, [load]);

    const telephonyFields = useMemo(
        () => telephonyFieldsByProvider[values.telephony_provider ?? 'mock'] ?? telephonyFieldsByProvider.mock,
        [values.telephony_provider],
    );

    const setField = (key: string, value: string) => {
        setValues((current) => ({ ...current, [key]: value }));
    };

    const submit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSaving(true);
        router.post(
            route('ai-assistant.settings.veyra.store'),
            { settings: values },
            {
                preserveScroll: true,
                onFinish: () => setSaving(false),
                onSuccess: () => void load(),
            },
        );
    };

    if (error && !payload) {
        return <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-400">{error}</div>;
    }

    if (!payload) {
        return <div className="text-sm text-muted-foreground">{t('Loading Veyra settings...')}</div>;
    }

    const renderField = (field: { key: string; label: string; placeholder: string; textarea?: boolean }) => (
        <div className="space-y-2" key={field.key}>
            <Label htmlFor={`veyra-${field.key}`}>{t(field.label)}</Label>
            {field.textarea ? (
                <Textarea
                    id={`veyra-${field.key}`}
                    value={values[field.key] ?? ''}
                    placeholder={field.placeholder}
                    disabled={!canEdit}
                    onChange={(event) => setField(field.key, event.target.value)}
                />
            ) : (
                <Input
                    id={`veyra-${field.key}`}
                    value={values[field.key] ?? ''}
                    placeholder={field.placeholder}
                    disabled={!canEdit}
                    onChange={(event) => setField(field.key, event.target.value)}
                />
            )}
        </div>
    );

    const renderSelect = (
        keyName: string,
        label: string,
        options: ProviderOption[],
    ) => (
        <div className="space-y-2">
            <Label htmlFor={`veyra-${keyName}`}>{t(label)}</Label>
            <Select
                value={values[keyName] ?? options[0]?.value ?? ''}
                disabled={!canEdit}
                onValueChange={(value) => setField(keyName, value)}
            >
                <SelectTrigger id={`veyra-${keyName}`}>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold">{t('Veyra Voice')}</h2>
                <Badge variant="outline">{t('Operations, spoken.')}</Badge>
            </div>

            {error ? <div className="text-sm text-red-400">{error}</div> : null}

            <Card className="bg-[#F6F7FB] text-[#151632] dark:bg-card dark:text-foreground">
                <CardHeader>
                    <CardTitle>{t('Assistant provider')}</CardTitle>
                    <CardDescription>{t('Choose the engine that answers spoken requests.')}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                    {renderSelect('assistant_provider', 'Assistant provider', payload.providers.assistant)}
                    {assistantFields.map(renderField)}
                </CardContent>
            </Card>

            <Card className="bg-[#F6F7FB] text-[#151632] dark:bg-card dark:text-foreground">
                <CardHeader>
                    <CardTitle>{t('Speech provider')}</CardTitle>
                    <CardDescription>{t('Provider for the REST speech endpoints at voice-api.hostedservices.cloud.')}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                    {renderSelect('speech_provider', 'Speech provider', payload.providers.speech)}
                    {speechFields.map(renderField)}
                </CardContent>
            </Card>

            <Card className="bg-[#F6F7FB] text-[#151632] dark:bg-card dark:text-foreground">
                <CardHeader>
                    <CardTitle>{t('Telephony provider')}</CardTitle>
                    <CardDescription>{t('Self-hosted FusionPBX or ASTPP integration.')}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                    {renderSelect('telephony_provider', 'Telephony provider', payload.providers.telephony)}
                    {telephonyFields.map(renderField)}
                    {webhookFields.map(renderField)}
                </CardContent>
            </Card>

            {canEdit ? (
                <div className="flex justify-end">
                    <Button type="submit" disabled={saving} className="bg-[#00BFA5] text-[#151632] hover:bg-[#00a993]">
                        {saving ? t('Saving...') : t('Save Veyra settings')}
                    </Button>
                </div>
            ) : null}
        </form>
    );
}
