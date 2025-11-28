import { getStats } from "@/actions/dashboard";
import Link from "next/link";
import {
  Package,
  AlertTriangle,
  TrendingUp,
  ChefHat,
  ArrowRight,
  ShoppingCart,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";

export default async function DashboardPage() {
  const {
    totalIngredients,
    lowStockIngredients,
    totalMenuItems,
    totalRecipes,
  } = await getStats();

  // Get time-based greeting
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="min-h-screen">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-br from-amber-500/10 to-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-linear-to-tr from-emerald-500/10 to-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6 md:p-8 lg:p-10 space-y-8">
        {/* Header Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium tracking-wide uppercase">
              Dashboard
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-linear-to-r from-foreground via-foreground to-foreground/70 bg-clip-text">
            {greeting}, Chef
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Here&apos;s what&apos;s happening with your restaurant supply today.
            Stay on top of your inventory and keep your kitchen running
            smoothly.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Ingredients Card */}
          <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5 hover:-translate-y-1">
            <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Package className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                  <TrendingUp className="h-3 w-3" />
                  Active
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Ingredients
                </p>
                <p className="text-3xl font-bold tracking-tight mt-1">
                  {totalIngredients}
                </p>
              </div>
              <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(totalIngredients * 2, 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Low Stock Alert Card */}
          <div
            className={`group relative overflow-hidden rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
              lowStockIngredients > 0
                ? "bg-linear-to-br from-red-50 to-card dark:from-red-950/20 dark:to-card border-red-200/50 dark:border-red-900/50 hover:shadow-red-500/10"
                : "bg-card hover:shadow-amber-500/5"
            }`}>
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div
                  className={`p-2.5 rounded-xl ${
                    lowStockIngredients > 0
                      ? "bg-red-500/10 text-red-600 dark:text-red-400"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  }`}>
                  <AlertTriangle className="h-5 w-5" />
                </div>
                {lowStockIngredients > 0 && (
                  <span className="flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400 bg-red-500/10 px-2 py-1 rounded-full animate-pulse">
                    Attention
                  </span>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Low Stock Items
                </p>
                <p
                  className={`text-3xl font-bold tracking-tight mt-1 ${
                    lowStockIngredients > 0
                      ? "text-red-600 dark:text-red-400"
                      : ""
                  }`}>
                  {lowStockIngredients}
                </p>
              </div>
              <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    lowStockIngredients > 0
                      ? "bg-linear-to-r from-red-500 to-orange-500"
                      : "bg-linear-to-r from-amber-500 to-yellow-500"
                  }`}
                  style={{
                    width:
                      totalIngredients > 0
                        ? `${(lowStockIngredients / totalIngredients) * 100}%`
                        : "0%",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Menu Items Card */}
          <Link
            href="/dashboard/menu"
            className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/5 hover:-translate-y-1">
            <div className="absolute inset-0 bg-linear-to-br from-violet-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Menu Items
                </p>
                <p className="text-3xl font-bold tracking-tight mt-1">
                  {totalMenuItems}
                </p>
              </div>
              <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(totalMenuItems * 5, 100)}%` }}
                />
              </div>
            </div>
          </Link>

          {/* Recipes Card */}
          <Link
            href="/dashboard/recipes"
            className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/5 hover:-translate-y-1">
            <div className="absolute inset-0 bg-linear-to-br from-sky-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <ChefHat className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Recipes
                </p>
                <p className="text-3xl font-bold tracking-tight mt-1">
                  {totalRecipes}
                </p>
              </div>
              <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-sky-500 to-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(totalRecipes * 5, 100)}%` }}
                />
              </div>
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            Quick Actions
          </h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/dashboard/sales"
              className="group flex items-center justify-between p-5 rounded-xl border bg-linear-to-br from-amber-500/5 to-orange-500/5 hover:from-amber-500/10 hover:to-orange-500/10 border-amber-200/50 dark:border-amber-900/30 transition-all duration-300 hover:shadow-md hover:shadow-amber-500/10 hover:-translate-y-0.5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-linear-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25">
                  <ShoppingCart className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">Open Cashier</p>
                  <p className="text-sm text-muted-foreground">
                    Process orders & sales
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              href="/dashboard/inventory"
              className="group flex items-center justify-between p-5 rounded-xl border bg-card hover:bg-accent/50 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25">
                  <Package className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">Manage Inventory</p>
                  <p className="text-sm text-muted-foreground">
                    Update stock levels
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              href="/dashboard/menu"
              className="group flex items-center justify-between p-5 rounded-xl border bg-card hover:bg-accent/50 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-linear-to-br from-violet-500 to-purple-500 text-white shadow-lg shadow-violet-500/25">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">View Menu</p>
                  <p className="text-sm text-muted-foreground">
                    Browse all dishes
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>

        {/* Status Banner */}
        {lowStockIngredients > 0 && (
          <div className="relative overflow-hidden rounded-2xl border border-amber-200/50 dark:border-amber-900/50 bg-linear-to-r from-amber-50 via-orange-50 to-amber-50 dark:from-amber-950/30 dark:via-orange-950/20 dark:to-amber-950/30 p-6">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmOTcyMTYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-amber-900 dark:text-amber-100">
                    Inventory Alert
                  </h3>
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    You have {lowStockIngredients} item
                    {lowStockIngredients !== 1 ? "s" : ""} running low. Consider
                    restocking soon.
                  </p>
                </div>
              </div>
              <Link
                href="/dashboard/inventory"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium text-sm transition-colors shadow-lg shadow-amber-500/25">
                View Inventory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
