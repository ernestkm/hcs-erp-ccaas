<?php

namespace Workdo\Pos\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Workdo\Pos\Models\Pos;
use Workdo\ProductService\Models\ProductServiceItem;
use App\Models\User;
use Carbon\Carbon;
use Workdo\Pos\Models\PosPayment;
use Workdo\Pos\Models\PosItem;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        if (Auth::user()->can('manage-pos-dashboard')) {
            $user = Auth::user();
            $userType = $user->type;

            // Route to appropriate dashboard based on user type
            switch ($userType) {
                case 'company':
                    return $this->companyDashboard($request);
                case 'client':
                default:
                    return $this->clientDashboard($request);
            }
        }
    }

    private function companyDashboard(Request $request = null)
    {
        $creatorId = creatorId();
        $today = Carbon::today();
        $thisWeek = Carbon::now()->startOfWeek();
        $thisMonth = Carbon::now()->startOfMonth();

        // Sales Analytics
        $todaySales = PosPayment::where('created_by', $creatorId)
            ->whereDate('created_at', $today)
            ->sum('discount_amount');

        $weekSales = PosPayment::where('created_by', $creatorId)
            ->where('created_at', '>=', $thisWeek)
            ->sum('discount_amount');

        $monthSales = PosPayment::where('created_by', $creatorId)
            ->where('created_at', '>=', $thisMonth)
            ->sum('discount_amount');

        $totalSales = PosPayment::where('created_by', $creatorId)->count();
        $totalRevenue = PosPayment::where('created_by', $creatorId)->sum('discount_amount');

        $isDemo = config('app.is_demo');
        if ($isDemo) {
            if ($todaySales == 0) $todaySales = rand(500, 2000) + rand(0, 99) / 100;
            if ($weekSales == 0) $weekSales = rand(5000, 15000) + rand(0, 99) / 100;
            if ($monthSales == 0) $monthSales = rand(20000, 50000) + rand(0, 99) / 100;
            if ($totalSales == 0) $totalSales = rand(50, 150);
            if ($totalRevenue == 0) $totalRevenue = rand(100000, 500000) + rand(0, 99) / 100;
        }

        $avgTransaction = $totalSales > 0 ? $totalRevenue / $totalSales : 0;

        // Product Stats
        $totalProducts = ProductServiceItem::where('created_by', $creatorId)
            ->where('type', '!=', 'service')
            ->count();
        
        if ($isDemo && $totalProducts == 0) {
            $totalProducts = rand(20, 50);
        }

        // Top Products
        $topProducts = DB::table('pos_items')
            ->join('pos', 'pos_items.pos_id', '=', 'pos.id')
            ->join('product_service_items', 'pos_items.product_id', '=', 'product_service_items.id')
            ->where('pos.created_by', $creatorId)
            ->select(
                'product_service_items.name',
                DB::raw('SUM(pos_items.quantity) as total_quantity'),
                DB::raw('SUM(pos_items.total_amount) as total_revenue')
            )
            ->groupBy('pos_items.product_id', 'product_service_items.name')
            ->orderBy('total_quantity', 'desc')
            ->limit(5)
            ->get();

        // Recent Sales
        $recentSales = Pos::with(['customer:id,name', 'warehouse:id,name', 'payment:pos_id,discount_amount'])
            ->where('created_by', $creatorId)
            ->latest()
            ->limit(5)
            ->get()
            ->map(function ($sale) {
                $sale->total = PosPayment::where('pos_id', $sale->id)->sum('discount_amount');
                return $sale;
            });

        // Sales by Status
        $salesByStatus = Pos::where('created_by', $creatorId)
            ->select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();



        // Customer Stats
        $totalCustomers = User::whereHas('roles', function ($query) {
            $query->where('name', 'client');
        })->where('created_by', $creatorId)->count();

        if ($isDemo && $totalCustomers == 0) {
            $totalCustomers = rand(20, 100);
        }

        $walkInSales = Pos::where('created_by', $creatorId)
            ->whereNull('customer_id')
            ->count();

        // Week Sales Heatmap (by hour & day) with week switcher
        $weekOffset = (int) ($request?->input('week_offset') ?? request('week_offset', 0));
        $startOfWeek = Carbon::now()->startOfWeek(Carbon::MONDAY)->addWeeks($weekOffset);
        $endOfWeek = (clone $startOfWeek)->endOfWeek(Carbon::SUNDAY);

        $weekStartStr = $startOfWeek->format('Y-m-d');
        $endOfWeekStr = $endOfWeek->format('Y-m-d');
        $weekLabel = $startOfWeek->format('M d') . ' – ' . $endOfWeek->format('M d, Y');
        $weekNumber = (int) $startOfWeek->format('W');
        $weekYear = (int) $startOfWeek->format('Y');

        $salesInWeek = Pos::where('created_by', $creatorId)
            ->whereBetween('created_at', [$startOfWeek->copy()->startOfDay(), $endOfWeek->copy()->endOfDay()])
            ->with(['items', 'payment'])
            ->get();

        $totalWeekTransactions = $salesInWeek->count();
        $totalWeekSales = $salesInWeek->sum(function ($s) {
            return $s->payment ? (float) $s->payment->discount_amount : 0;
        });
        $totalWeekItems = $salesInWeek->sum(function ($s) {
            return $s->items ? (int) $s->items->sum('quantity') : 1;
        });

        $useDemoHeatmap = ($isDemo && $totalWeekTransactions == 0);

        $dayNames = [
            1 => ['key' => 'mon', 'name' => 'Mon'],
            2 => ['key' => 'tue', 'name' => 'Tue'],
            3 => ['key' => 'wed', 'name' => 'Wed'],
            4 => ['key' => 'thu', 'name' => 'Thu'],
            5 => ['key' => 'fri', 'name' => 'Fri'],
            6 => ['key' => 'sat', 'name' => 'Sat'],
            7 => ['key' => 'sun', 'name' => 'Sun'],
        ];

        $rawMatrix = [];
        for ($d = 1; $d <= 7; $d++) {
            $rawMatrix[$d] = [
                'transactions' => 0,
                'items' => 0,
                'sales' => 0.0,
                'hours' => []
            ];
            for ($h = 0; $h < 24; $h++) {
                $rawMatrix[$d]['hours'][$h] = [
                    'transactions' => 0,
                    'items' => 0,
                    'sales' => 0.0
                ];
            }
        }

        if ($useDemoHeatmap) {
            $demoTotalTx = 0;
            $demoTotalItems = 0;
            $demoTotalSales = 0.0;
            for ($d = 1; $d <= 7; $d++) {
                for ($h = 0; $h < 24; $h++) {
                    $tx = 0;
                    $items = 0;
                    $sales = 0.0;
                    if ($h >= 8 && $h <= 22) {
                        $isPeak = ($h >= 12 && $h <= 14) || ($h >= 18 && $h <= 21);
                        $tx = $isPeak ? rand(3, 8) : rand(1, 4);
                        $items = $tx * rand(1, 3);
                        $sales = round($items * rand(15, 45) + rand(0, 99) / 100, 2);
                    } elseif ($h >= 6 && $h < 8) {
                        if (rand(0, 1)) {
                            $tx = rand(1, 2);
                            $items = $tx * rand(1, 2);
                            $sales = round($items * rand(10, 25), 2);
                        }
                    }
                    $rawMatrix[$d]['hours'][$h] = [
                        'transactions' => $tx,
                        'items' => $items,
                        'sales' => $sales
                    ];
                    $rawMatrix[$d]['transactions'] += $tx;
                    $rawMatrix[$d]['items'] += $items;
                    $rawMatrix[$d]['sales'] += $sales;
                    $demoTotalTx += $tx;
                    $demoTotalItems += $items;
                    $demoTotalSales += $sales;
                }
            }
            $totalWeekTransactions = $demoTotalTx;
            $totalWeekItems = $demoTotalItems;
            $totalWeekSales = $demoTotalSales;
        } else {
            foreach ($salesInWeek as $sale) {
                $cDate = Carbon::parse($sale->created_at);
                $d = (int) $cDate->dayOfWeekIso;
                $h = (int) $cDate->format('G');

                $amt = $sale->payment ? (float) $sale->payment->discount_amount : 0;
                $itemsCount = $sale->items ? (int) $sale->items->sum('quantity') : 1;

                $rawMatrix[$d]['hours'][$h]['transactions']++;
                $rawMatrix[$d]['hours'][$h]['items'] += $itemsCount;
                $rawMatrix[$d]['hours'][$h]['sales'] += $amt;

                $rawMatrix[$d]['transactions']++;
                $rawMatrix[$d]['items'] += $itemsCount;
                $rawMatrix[$d]['sales'] += $amt;
            }
        }

        $maxTxInCell = 1;
        for ($d = 1; $d <= 7; $d++) {
            for ($h = 0; $h < 24; $h++) {
                if ($rawMatrix[$d]['hours'][$h]['transactions'] > $maxTxInCell) {
                    $maxTxInCell = $rawMatrix[$d]['hours'][$h]['transactions'];
                }
            }
        }

        $formattedDays = [];
        for ($d = 1; $d <= 7; $d++) {
            $dayDate = (clone $startOfWeek)->addDays($d - 1);
            $dTx = $rawMatrix[$d]['transactions'];
            $dItems = $rawMatrix[$d]['items'];
            $dSales = round($rawMatrix[$d]['sales'], 2);
            $dAvg = $dTx > 0 ? round($dSales / $dTx, 2) : 0;
            $dPct = $totalWeekSales > 0 ? round(($dSales / $totalWeekSales) * 100, 1) : ($totalWeekTransactions > 0 ? round(($dTx / $totalWeekTransactions) * 100, 1) : 0);

            $hoursList = [];
            for ($h = 0; $h < 24; $h++) {
                $cell = $rawMatrix[$d]['hours'][$h];
                $tx = $cell['transactions'];
                $intensity = 0;
                if ($tx > 0) {
                    $ratio = $tx / $maxTxInCell;
                    if ($ratio <= 0.25) $intensity = 1;
                    elseif ($ratio <= 0.50) $intensity = 2;
                    elseif ($ratio <= 0.75) $intensity = 3;
                    else $intensity = 4;
                }

                $hoursList[] = [
                    'hour' => $h,
                    'hourLabel' => str_pad($h, 2, '0', STR_PAD_LEFT),
                    'transactions' => $tx,
                    'itemsSold' => $cell['items'],
                    'sales' => round($cell['sales'], 2),
                    'intensity' => $intensity,
                ];
            }

            $formattedDays[] = [
                'dayKey' => $dayNames[$d]['key'],
                'dayName' => $dayNames[$d]['name'],
                'date' => $dayDate->format('Y-m-d'),
                'dayTotalTransactions' => $dTx,
                'dayTotalItems' => $dItems,
                'dayTotalSales' => $dSales,
                'dayAvgSale' => $dAvg,
                'weekPercentage' => $dPct,
                'hours' => $hoursList
            ];
        }

        $weekSalesHeatmap = [
            'weekStart' => $weekStartStr,
            'weekEnd' => $endOfWeekStr,
            'weekNumber' => $weekNumber,
            'weekYear' => $weekYear,
            'weekLabel' => $weekLabel,
            'weekOffset' => $weekOffset,
            'totalWeekTransactions' => $totalWeekTransactions,
            'totalWeekItems' => $totalWeekItems,
            'totalWeekSales' => round($totalWeekSales, 2),
            'days' => $formattedDays
        ];

        // Month-wise orders count with year switcher
        $currentYear = (int) Carbon::now()->year;
        $availableYears = range($currentYear, $currentYear - 4);
        $selectedOrderYear = (int) ($request?->input('order_year') ?? request('order_year', $currentYear));

        $monthlyOrders = [];
        $months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        if ($isDemo) {
            for ($m = 1; $m <= 12; $m++) {
                $monthlyOrders[] = [
                    'month' => $months[$m - 1],
                    'orders' => rand(15, 85),
                ];
            }
        } else {
            $monthlyOrdersRaw = Pos::where('created_by', $creatorId)
                ->whereYear('created_at', $selectedOrderYear)
                ->selectRaw('MONTH(created_at) as month, count(*) as count')
                ->groupBy('month')
                ->pluck('count', 'month');

            for ($m = 1; $m <= 12; $m++) {
                $monthlyOrders[] = [
                    'month' => $months[$m - 1],
                    'orders' => (int) ($monthlyOrdersRaw[$m] ?? 0),
                ];
            }
        }

        // Out of stock products warehouse wise
        $outOfStockProductsList = ProductServiceItem::where('created_by', $creatorId)
            ->where('type', '!=', 'service')
            ->with(['warehouseStocks.warehouse'])
            ->orderBy('created_at', 'desc')
            ->get()
            ->flatMap(function ($product) {
                return $product->warehouseStocks
                    ->filter(function ($stock) {
                        return $stock->quantity == 0;
                    })
                    ->map(function ($stock) use ($product) {
                        return [
                            'product_name' => $product->name,
                            'sku' => $product->sku ?? 'N/A',
                            'warehouse_name' => $stock->warehouse->name ?? 'Unknown',
                            'stock' => $stock->quantity
                        ];
                    });
            })

            ->values();
        return Inertia::render('Pos/Dashboard/Index', [
            'stats' => [
                'today_sales' => $todaySales,
                'week_sales' => $weekSales,
                'month_sales' => $monthSales,
                'total_sales' => $totalSales,
                'total_revenue' => $totalRevenue,
                'avg_transaction' => $avgTransaction,
                'total_products' => $totalProducts,
                'total_customers' => $totalCustomers,
                'walk_in_sales' => $walkInSales,
            ],
            'topProducts' => $topProducts,
            'recentSales' => $recentSales,
            'salesByStatus' => $salesByStatus,
            'outOfStockProductsList' => $outOfStockProductsList,
            'weekSalesHeatmap' => $weekSalesHeatmap,
            'monthlyOrders' => $monthlyOrders,
            'selectedOrderYear' => $selectedOrderYear,
            'availableYears' => $availableYears,
        ]);
    }

    private function clientDashboard(Request $request = null)
    {
        $userId = Auth::id();
        $creatorId = creatorId();

        // Client's purchase stats
        $clientSales = Pos::where('customer_id', $userId)
            ->where('created_by', $creatorId)
            ->with(['items.product'])
            ->get();

        $totalPurchases = $clientSales->count();
        $totalSpent = $clientSales->sum(function ($sale) {
            return $sale->items->sum('total_amount');
        });

        $isDemo = config('app.is_demo');
        if ($isDemo) {
            if ($totalPurchases == 0) $totalPurchases = rand(5, 15);
            if ($totalSpent == 0) $totalSpent = rand(5000, 15000) + rand(0, 99) / 100;
        }

        $avgOrderValue = $totalPurchases > 0 ? $totalSpent / $totalPurchases : 0;

        // Recent purchases
        $recentPurchases = Pos::where('customer_id', $userId)
            ->where('created_by', $creatorId)
            ->with(['warehouse:id,name', 'items.product:id,name,sku'])
            ->latest()
            ->limit(5)
            ->get()
            ->map(function ($sale) {
                $sale->total = $sale->items->sum('total_amount');
                return $sale;
            });

        // Purchased products
        $purchasedProducts = PosItem::whereHas('sale', function ($query) use ($userId, $creatorId) {
            $query->where('customer_id', $userId)->where('created_by', $creatorId);
        })
            ->with('product')
            ->get()
            ->groupBy('product_id')
            ->map(function ($items) {
                $product = $items->first()->product;
                return [
                    'name' => $product->name,
                    'sku' => $product->sku,
                    'total_quantity' => $items->sum('quantity'),
                    'total_spent' => $items->sum('total_amount'),
                    'orders_count' => $items->pluck('pos_id')->unique()->count()
                ];
            })
            ->sortByDesc('total_spent')
            ->take(10)
            ->values();

        // Month-wise orders count with year switcher for client
        $currentYear = (int) Carbon::now()->year;
        $availableYears = range($currentYear, $currentYear - 4);
        $selectedOrderYear = (int) ($request?->input('order_year') ?? request('order_year', $currentYear));

        $monthlyOrders = [];
        $months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        if ($isDemo) {
            for ($m = 1; $m <= 12; $m++) {
                $monthlyOrders[] = [
                    'month' => $months[$m - 1],
                    'orders' => rand(2, 8),
                ];
            }
        } else {
            $monthlyOrdersRaw = Pos::where('customer_id', $userId)
                ->where('created_by', $creatorId)
                ->whereYear('created_at', $selectedOrderYear)
                ->selectRaw('MONTH(created_at) as month, count(*) as count')
                ->groupBy('month')
                ->pluck('count', 'month');

            for ($m = 1; $m <= 12; $m++) {
                $monthlyOrders[] = [
                    'month' => $months[$m - 1],
                    'orders' => (int) ($monthlyOrdersRaw[$m] ?? 0),
                ];
            }
        }

        return Inertia::render('Pos/Dashboard/ClientDashboard', [
            'stats' => [
                'total_purchases' => $totalPurchases,
                'total_spent' => $totalSpent,
                'avg_order_value' => $avgOrderValue,
            ],
            'recentPurchases' => $recentPurchases,
            'purchasedProducts' => $purchasedProducts,
            'monthlyOrders' => $monthlyOrders,
            'selectedOrderYear' => $selectedOrderYear,
            'availableYears' => $availableYears,
        ]);
    }
}
