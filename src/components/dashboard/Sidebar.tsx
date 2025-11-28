"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  UtensilsCrossed,
  FileText,
  ShoppingCart,
  ChefHat,
  FolderOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/dashboard",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: ShoppingCart,
    label: "Cashier",
    href: "/dashboard/sales",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: FolderOpen,
    label: "Reports",
    href: "/dashboard/reports",
    color: "from-sky-500 to-blue-500",
  },
  {
    icon: Package,
    label: "Inventory",
    href: "/dashboard/inventory",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: UtensilsCrossed,
    label: "Menu",
    href: "/dashboard/menu",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: FileText,
    label: "Recipes",
    href: "/dashboard/recipes",
    color: "from-sky-500 to-blue-500",
  },
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "min-h-screen border-r bg-background/80 backdrop-blur-xl",
        className
      )}
    >
      {/* Logo Section */}
      <div className="p-6 border-b">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-linear-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25 group-hover:shadow-amber-500/40 transition-shadow">
            <ChefHat className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-lg tracking-tight">RestoSupply</h2>
            <p className="text-xs text-muted-foreground">Supply Management</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="p-4 space-y-1">
        <p className="px-3 mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Navigation
        </p>
        {sidebarItems.map((item) => {
          // Dashboard should only be active on exact match
          const isActive = item.href === "/dashboard" 
            ? pathname === "/dashboard"
            : pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-linear-to-r from-amber-500/10 to-orange-500/10 text-amber-700 dark:text-amber-400"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <div
                className={cn(
                  "p-1.5 rounded-lg transition-all duration-200",
                  isActive
                    ? `bg-linear-to-br ${item.color} text-white shadow-sm`
                    : "bg-muted group-hover:bg-muted-foreground/10"
                )}
              >
                <item.icon className="h-4 w-4" />
              </div>
              <span>{item.label}</span>
              {isActive && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-amber-500" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-muted/30">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-linear-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            R
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Restaurant</p>
            <p className="text-xs text-muted-foreground truncate">
              Pro Account
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
