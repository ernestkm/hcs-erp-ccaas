<?php

namespace App\Http\Controllers;

use App\Models\HelpdeskTicket;
use App\Models\Order;
use App\Models\Plan;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function Dashboard(Request $request)
    {
        if(Auth::user()->type === 'superadmin') {
            return $this->superAdminDashboard($request);
        }

        return $this->regularDashboard();
    }

    private function superAdminDashboard(Request $request = null)
    {
        $revenueYear = (int) ($request?->input('revenue_year') ?? request('revenue_year', now()->year));
        $ticketYear = (int) ($request?->input('ticket_year') ?? request('ticket_year', now()->year));

        $orderData = Order::selectRaw('MONTH(created_at) as month, SUM(price) as payments')
            ->whereYear('created_at', $revenueYear)
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->keyBy('month');

        $months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        $chartData = [];
        $isDemo = config('app.is_demo');

        for ($i = 1; $i <= 12; $i++) {
            if ($isDemo) {
                $chartData[] = [
                    'month' => $months[$i-1],
                    'payments' => rand(500, 5000)
                ];
            } else {
                $chartData[] = [
                    'month' => $months[$i-1],
                    'payments' => $orderData[$i]->payments ?? 0
                ];
            }
        }

        try {
            $ticketStatusCounts = HelpdeskTicket::selectRaw('status, count(*) as count')
                ->groupBy('status')
                ->pluck('count', 'status');

            if ($isDemo && $ticketStatusCounts->isEmpty()) {
                $ticketStatusCounts = collect([
                    'open' => 6,
                    'in_progress' => 4,
                    'resolved' => 5,
                    'closed' => 2,
                ]);
            }

            $ticketMonthlyRaw = HelpdeskTicket::selectRaw('MONTH(created_at) as month, COUNT(*) as count, SUM(CASE WHEN status IN ("resolved", "closed") THEN 1 ELSE 0 END) as resolved_count')
                ->whereYear('created_at', $ticketYear)
                ->groupBy('month')
                ->orderBy('month')
                ->get()
                ->keyBy('month');

            $ticketChartData = [];
            for ($i = 1; $i <= 12; $i++) {
                if ($isDemo) {
                    $tickets = rand(4, 18);
                    $ticketChartData[] = [
                        'month' => $months[$i-1],
                        'tickets' => $tickets,
                        'resolved' => rand(2, $tickets),
                    ];
                } else {
                    $ticketChartData[] = [
                        'month' => $months[$i-1],
                        'tickets' => (int)($ticketMonthlyRaw[$i]->count ?? 0),
                        'resolved' => (int)($ticketMonthlyRaw[$i]->resolved_count ?? 0),
                    ];
                }
            }
        } catch (\Throwable $e) {
            $ticketStatusCounts = collect();
            $ticketChartData = [];
            for ($i = 1; $i <= 12; $i++) {
                $ticketChartData[] = [
                    'month' => $months[$i-1],
                    'tickets' => 0,
                    'resolved' => 0,
                ];
            }
        }

        $ticketStatusData = [
            [
                'status' => 'open',
                'name' => __('Open'),
                'value' => (int)($ticketStatusCounts['open'] ?? 0),
                'color' => '#ef4444',
            ],
            [
                'status' => 'in_progress',
                'name' => __('In Progress'),
                'value' => (int)($ticketStatusCounts['in_progress'] ?? 0),
                'color' => '#f59e0b',
            ],
            [
                'status' => 'resolved',
                'name' => __('Resolved'),
                'value' => (int)($ticketStatusCounts['resolved'] ?? 0),
                'color' => '#10b981',
            ],
            [
                'status' => 'closed',
                'name' => __('Closed'),
                'value' => (int)($ticketStatusCounts['closed'] ?? 0),
                'color' => '#6b7280',
            ],
        ];

        $currentYear = (int) now()->year;
        $availableYears = range($currentYear, $currentYear - 4);

        return Inertia::render('SuperAdminDashboard', [
            'stats' => [
                'order_payments' => Order::sum('price') ?? 0,
                'total_orders' => Order::count(),
                'total_plans' => Plan::count(),
                'total_companies' => User::where('type', 'company')->count(),
            ],
            'chartData' => $chartData,
            'ticketStatusData' => $ticketStatusData,
            'ticketChartData' => $ticketChartData,
            'selectedRevenueYear' => $revenueYear,
            'selectedTicketYear' => $ticketYear,
            'availableYears' => $availableYears,
        ]);
    }

    private function regularDashboard()
    {
        $packagesPath = base_path('packages/workdo');

        // find dashboard menu from all  active package and redirect if found
        if (is_dir($packagesPath)) {
            foreach (glob($packagesPath . '/*/src/Resources/js/menus/company-menu.ts') as $menuFile) {
                preg_match('/packages\/workdo\/([^\/]+)\//', $menuFile, $moduleMatch);
                $moduleName = $moduleMatch[1] ?? null;
                    $content = file_get_contents($menuFile);
                    if (preg_match("/parent:\s*['\"]dashboard['\"]/", $content)) {
                        preg_match("/href:\s*route\(['\"]([^'\"]+)['\"]/", $content, $routeMatch);
                        preg_match("/permission:\s*['\"]([^'\"]+)['\"]/", $content, $permMatch);
                        if (!empty($routeMatch[1]) && !empty($permMatch[1]) &&  Module_is_active($moduleName) && Auth::user()->can($permMatch[1])) {
                            return redirect()->route($routeMatch[1]);
                        }
                }
            }
        }

        return Inertia::render('dashboard');
    }
}
