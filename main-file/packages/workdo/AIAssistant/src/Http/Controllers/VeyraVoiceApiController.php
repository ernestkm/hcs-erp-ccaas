<?php

namespace Workdo\AIAssistant\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;
use Workdo\AIAssistant\Support\SpeechManager;

final class VeyraVoiceApiController extends Controller
{
    public function __construct(private readonly SpeechManager $speech) {}

    public function health(): JsonResponse
    {
        return response()->json([
            'status' => 'ok',
            'service' => 'veyra-voice-api',
            'providers' => ['mock', 'openai-compatible'],
            'api_key_configured' => trim((string) config('veyra.voice.api_key')) !== '',
        ]);
    }

    public function stt(Request $request): JsonResponse
    {
        $this->authorize($request);

        $validated = $request->validate([
            'audio' => ['required', 'file', 'max:20480'],
            'language' => ['sometimes', 'nullable', 'string', 'max:16'],
            'provider' => ['sometimes', 'string', 'in:mock,openai-compatible'],
            'workspace_id' => ['sometimes', 'nullable', 'integer', 'min:1'],
        ]);

        $workspaceId = isset($validated['workspace_id']) ? (int) $validated['workspace_id'] : null;
        $engine = $this->speech->driver($validated['provider'] ?? null, $workspaceId);
        $result = $engine->transcribe(
            $request->file('audio'),
            $validated['language'] ?? null,
        );

        return response()->json([
            'text' => $result->text,
            'provider' => $result->provider,
            'model' => $result->model,
            'language' => $result->language,
            'metadata' => $result->metadata,
        ]);
    }

    public function tts(Request $request): SymfonyResponse
    {
        $this->authorize($request);

        $validated = $request->validate([
            'text' => ['required', 'string', 'max:4000'],
            'voice' => ['sometimes', 'nullable', 'string', 'max:64'],
            'provider' => ['sometimes', 'string', 'in:mock,openai-compatible'],
            'workspace_id' => ['sometimes', 'nullable', 'integer', 'min:1'],
        ]);

        $workspaceId = isset($validated['workspace_id']) ? (int) $validated['workspace_id'] : null;
        $engine = $this->speech->driver($validated['provider'] ?? null, $workspaceId);
        $result = $engine->synthesize((string) $validated['text'], $validated['voice'] ?? null);

        return response($result->content, Response::HTTP_OK)
            ->header('Content-Type', $result->mimeType)
            ->header('Content-Disposition', 'inline')
            ->header('Cache-Control', 'no-store')
            ->header('X-Veyra-Provider', $result->provider)
            ->header('X-Veyra-Model', $result->model)
            ->header('X-Veyra-Voice', $result->voice);
    }

    private function authorize(Request $request): void
    {
        $configured = trim((string) config('veyra.voice.api_key'));
        $provided = trim((string) ($request->header('X-Veyra-API-Key') ?: $request->bearerToken()));

        abort_unless(
            $configured !== '' && $provided !== '' && hash_equals($configured, $provided),
            401,
            'Invalid Veyra voice API key.',
        );
    }
}
