import { getMenuItemsWithStock } from "@/actions/menu";
import { Cashier } from "@/components/sales/Cashier";
import { ShoppingCart, Sparkles } from "lucide-react";

export default async function SalesPage() {
  const menuItems = await getMenuItemsWithStock();

  return (
    <div className="min-h-screen">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-br from-amber-500/10 to-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-60 h-60 bg-linear-to-tr from-violet-500/10 to-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6 md:p-8 lg:p-10 space-y-6">
        {/* Header Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium tracking-wide uppercase">
              Point of Sale
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-linear-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Cashier
              </h1>
              <p className="text-muted-foreground">
                Select items and process orders quickly
              </p>
            </div>
          </div>
        </div>

        {/* Cashier Interface */}
        <Cashier menuItems={menuItems} />
      </div>
    </div>
  );
}
