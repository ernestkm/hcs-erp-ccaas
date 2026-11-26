<?php

namespace Workdo\AIAssistant\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;
use Workdo\AIAssistant\Services\ConversationService;

final class AIConversationController extends Controller
{
    public function __construct(private readonly ConversationService $conversations) {}

    public function index(): Response|RedirectResponse
    {
        if (! $this->canUse()) {
            return $this->denied();
        }

        return Inertia::render('AIAssistant/Conversations/Index', [
            'conversations' => $this->conversations->index($this->workspaceId(), (int) auth()->id()),
            'canUseVeyra' => true,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        if (! $this->canUse()) {
            return $this->denied();
        }

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:4000'],
            'title' => ['nullable', 'string', 'max:255'],
        ]);

        $message = trim((string) $validated['message']);
        $title = trim((string) ($validated['title'] ?? '')) ?: Str::limit($message, 60);

        $conversation = $this->conversations->create(
            workspaceId: $this->workspaceId(),
            userId: (int) auth()->id(),
            title: $title,
            channel: 'browser',
            metadata: ['source' => 'veyra-launcher'],
        );

        $this->conversations->reply($conversation, $message, [
            'page' => $request->headers->get('referer'),
        ], $this->workspaceId());

        return redirect()->route('ai-assistant.conversations.show', $conversation->id)
            ->with('success', __('Veyra conversation started.'));
    }

    public function show(int $conversation): Response|RedirectResponse
    {
        if (! $this->canUse()) {
            return $this->denied();
        }

        try {
            $record = $this->conversations->find($conversation, $this->workspaceId(), (int) auth()->id());
        } catch (RuntimeException $exception) {
            return redirect()->route('ai-assistant.conversations.index')
                ->with('error', $exception->getMessage());
        }

        return Inertia::render('AIAssistant/Conversations/Show', [
            'conversation' => $record,
            'messages' => $this->conversations->messages($record),
            'canUseVeyra' => true,
        ]);
    }

    public function storeMessage(Request $request, int $conversation): RedirectResponse
    {
        if (! $this->canUse()) {
            return $this->denied();
        }

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:4000'],
        ]);

        try {
            $record = $this->conversations->find($conversation, $this->workspaceId(), (int) auth()->id());
            $this->conversations->reply($record, (string) $validated['message'], [
                'page' => $request->headers->get('referer'),
            ], $this->workspaceId());
        } catch (RuntimeException $exception) {
            return redirect()->back()->with('error', $exception->getMessage());
        }

        return redirect()->back()->with('success', __('Veyra replied.'));
    }

    public function destroy(int $conversation): RedirectResponse
    {
        if (! $this->canUse()) {
            return $this->denied();
        }

        try {
            $this->conversations->destroy($conversation, $this->workspaceId(), (int) auth()->id());

            return redirect()->route('ai-assistant.conversations.index')
                ->with('success', __('Veyra conversation deleted.'));
        } catch (RuntimeException $exception) {
            return redirect()->route('ai-assistant.conversations.index')
                ->with('error', $exception->getMessage());
        }
    }

    private function workspaceId(): int
    {
        return (int) creatorId();
    }

    private function canUse(): bool
    {
        return (bool) auth()->user()?->can('use-veyra-assistant');
    }

    private function denied(): RedirectResponse
    {
        return redirect()->route('dashboard')->with('error', __('Permission denied'));
    }
}
