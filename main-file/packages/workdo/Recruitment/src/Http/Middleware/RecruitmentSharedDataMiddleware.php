<?php

namespace Workdo\Recruitment\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Workdo\Recruitment\Models\RecruitmentSetting;
use App\Models\User;
use App\Classes\Module;

class RecruitmentSharedDataMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $host = $request->getHost();
        $appHost = parse_url(config('app.url'), PHP_URL_HOST);
        $isCustomDomain = $host && $host !== $appHost && !in_array($host, ['localhost', '127.0.0.1']);

        if ($isCustomDomain) {
            $setting = RecruitmentSetting::where('key', 'custom_domain')
                ->where('value', $host)
                ->first();

            if ($setting) {
                $customUser = User::find($setting->created_by);
                if ($customUser) {
                    if ($request->route()) {
                        $existingParameters = $request->route()->parameters();
                        unset($existingParameters['userSlug']);
                        $request->route()->parameters = array_merge(
                            ['userSlug' => $customUser->slug],
                            $existingParameters
                        );
                    }

                    $this->shareData($request, $customUser, $customUser->slug);

                    $currentRouteName = $request->route()?->getName();
                    $path = trim($request->path(), '/');

                    // On custom domains, only allow recruitment careers routes
                    if ($currentRouteName && !str_starts_with($currentRouteName, 'recruitment.frontend.')) {
                        return redirect()->route('recruitment.frontend.careers.jobs.index');
                    }
                }
            }
        }

        // Standard slug-based routing on primary domain
        $currentRouteName = $request->route()?->getName();
        if ($currentRouteName && str_starts_with($currentRouteName, 'recruitment.frontend.')) {
            $userId = $this->getUserIdFromRequest($request);

            $user = User::find($userId);
            $userSlug = $request->route('userSlug') ?? $user?->slug;
            $this->shareData($request, $user, $userSlug);
        }

        return $next($request);
    }

    private function shareData(Request $request, ?User $user, ?string $userSlug): void
    {
        if (!$user) {
            return;
        }

        $userId = $user->id;
        $sanitizedUserSlug = $userSlug ? htmlspecialchars($userSlug, ENT_QUOTES, 'UTF-8') : null;

        $recruitmentSettings = $this->getRecruitmentSettings($userId);

        Inertia::share([
            'recruitmentSettings' => $recruitmentSettings,
            'userSlug' => $sanitizedUserSlug,
            'companyAllSetting' => getCompanyAllSetting($userId),
            'auth' => [
                'user' => ['activatedPackages' => ActivatedModule($userId ?? null)],
            ],
            'packages' => (new Module())->allModules(),
            'imageUrlPrefix' => $user ? getImageUrlPrefix() : url('/'),
            'settings' => [
                'header' => [
                    'logo' => $recruitmentSettings['logo_dark'],
                    'site_title' => $recruitmentSettings['title_text'],
                ],
                'footer' => [
                    'footer_text' => $recruitmentSettings['footer_text'],
                ],
                'favicon' => $recruitmentSettings['favicon'],
                'site_title' => $recruitmentSettings['title_text'],
            ],
        ]);
    }

    private function getUserIdFromRequest(Request $request): int
    {
        $userSlug = $request->route('userSlug');
        if ($userSlug) {
            try {
                $user = User::where('slug', $userSlug)->first();
                if ($user) {
                    return $user->id;
                }
            } catch (\Exception $e) {
                \Log::error('Database error in RecruitmentSharedDataMiddleware: ' . $e->getMessage());
                abort(500, 'Database error');
            }
        }
        
        abort(404, 'Recruitment page not found');
    }

    private function getRecruitmentSettings($userId)
    {
        $settings = RecruitmentSetting::where('created_by', $userId)->pluck('value', 'key');

        return [
            'logo_dark' => $settings['logo_dark'] ?? 'packages/workdo/Recruitment/src/Resources/images/logo.png',
            'favicon' => $settings['favicon'] ?? 'packages/workdo/Recruitment/src/Resources/images/favicon.png',
            'title_text' => $settings['title_text'] ?? 'Careers',
            'footer_text' => $settings['footer_text'] ?? '© ' . date('Y') . ' WorkDo. All rights reserved.',
            'meta_title' => $settings['meta_title'] ?? '',
            'meta_description' => $settings['meta_description'] ?? '',
            'meta_keywords' => $settings['meta_keywords'] ?? '',
            'meta_image' => $settings['meta_image'] ?? 'packages/workdo/Recruitment/src/Resources/images/logo.png',
        ];
    }
}
