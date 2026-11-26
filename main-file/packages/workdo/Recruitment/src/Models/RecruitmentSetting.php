<?php

namespace Workdo\Recruitment\Models;

use App\Models\User;
use Exception;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class RecruitmentSetting extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
        'created_by',
    ];

    public static function getCareerUrl($userSlug)
    {

        $companyId = User::where('slug', $userSlug)->value('id');

        if (!$companyId) {
            return '#';
        }

        $customDomain = self::where('key', 'custom_domain')
            ->where('created_by', $companyId)
            ->value('value');

        if (!empty($customDomain)) {
            return 'https://' . $customDomain;
        }

        return route('recruitment.frontend.careers.jobs.index', [
            'userSlug' => $userSlug
        ]);
    }

    public static function getCareerRoutesPrefix()
    {
        $appHost = parse_url(config('app.url'), PHP_URL_HOST);
        $currentHost = request()->getHost();
        $isCustomDomain = false;
        try{
            $isCustomDomain = self::where('key', 'custom_domain')->where('value', $currentHost)->exists();
        }catch(Exception $e){
            // 
        }
        $isRecruitmentCustomDomain = $currentHost && $currentHost !== $appHost && !in_array($currentHost, ['localhost', '127.0.0.1']) && $isCustomDomain;

        return $isRecruitmentCustomDomain ? '' : '{userSlug}/careers';
    }
}
