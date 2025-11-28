"use client";

import { useState, useTransition } from "react";
import { processCheckout } from "@/actions/sales";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  CreditCard,
  Receipt,
  Search,
  ChefHat,
  X,
  AlertCircle,
  Package,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { formatIDR } from "@/lib/utils";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string | null;
  maxAvailable: number;
  hasRecipe: boolean;
}

interface CartItem extends MenuItem {
  quantity: number;
}

export function Cashier({ menuItems }: { menuItems: MenuItem[] }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  // Get unique categories
  const categories = Array.from(
    new Set(menuItems.map((item) => item.category).filter(Boolean))
  ) as string[];

  // Filter menu items
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get remaining stock for an item (considering what's in cart)
  const getRemainingStock = (itemId: number) => {
    const menuItem = menuItems.find((i) => i.id === itemId);
    const cartItem = cart.find((i) => i.id === itemId);
    if (!menuItem) return 0;
    return menuItem.maxAvailable - (cartItem?.quantity || 0);
  };

  // Cart operations
  const addToCart = (item: MenuItem) => {
    const remaining = getRemainingStock(item.id);
    
    if (remaining <= 0) {
      toast.error(
        <div className="flex flex-col gap-1">
          <span className="font-semibold">Stok Tidak Cukup</span>
          <span className="text-sm opacity-80">
            {item.name} sudah mencapai batas maksimum
          </span>
        </div>
      );
      return;
    }

    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    const menuItem = menuItems.find((i) => i.id === id);
    
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQuantity = item.quantity + delta;
            // Check stock limit when increasing
            if (delta > 0 && menuItem && newQuantity > menuItem.maxAvailable) {
              toast.error("Stok tidak mencukupi");
              return item;
            }
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Calculate totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Process checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    startTransition(async () => {
      try {
        // Process all items in a single transaction
        const cartItems = cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        }));

        const result = await processCheckout(cartItems, subtotal, tax, total);
        
        if (!result.success) {
          throw new Error(result.message);
        }

        toast.success(
          <div className="flex flex-col gap-1">
            <span className="font-semibold">Order Complete!</span>
            <span className="text-sm opacity-80">
              {totalItems} items • {formatIDR(total)}
            </span>
          </div>
        );
        clearCart();
        router.refresh(); // Refresh to update stock levels
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to process order"
        );
      }
    });
  };

  // Get stock status
  const getStockStatus = (item: MenuItem) => {
    const remaining = getRemainingStock(item.id);
    if (!item.hasRecipe) return { label: "No Recipe", color: "text-muted-foreground", bg: "bg-muted" };
    if (remaining === 0) return { label: "Habis", color: "text-red-600 dark:text-red-400", bg: "bg-red-500/10" };
    if (remaining <= 5) return { label: `Sisa ${remaining}`, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10" };
    return { label: `Stok ${remaining}`, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" };
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-12rem)]">
      {/* Menu Section */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Search and Filters */}
        <div className="space-y-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 bg-background"
            />
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCategory
                  ? "bg-linear-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25"
                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
              }`}
            >
              All Items
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-linear-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25"
                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ChefHat className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">No menu items found</p>
              <p className="text-sm text-muted-foreground/70">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
              {filteredItems.map((item) => {
                const inCart = cart.find((i) => i.id === item.id);
                const remaining = getRemainingStock(item.id);
                const isOutOfStock = item.hasRecipe && remaining === 0;
                const stockStatus = getStockStatus(item);

                return (
                  <button
                    key={item.id}
                    onClick={() => !isOutOfStock && addToCart(item)}
                    disabled={isOutOfStock}
                    className={`group relative p-4 rounded-xl border text-left transition-all duration-200 ${
                      isOutOfStock
                        ? "bg-muted/50 border-muted cursor-not-allowed opacity-60"
                        : inCart
                        ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50 hover:shadow-lg hover:-translate-y-0.5"
                        : "bg-card hover:bg-accent/50 hover:shadow-lg hover:-translate-y-0.5"
                    }`}
                  >
                    {/* Quantity Badge */}
                    {inCart && (
                      <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-linear-to-br from-amber-500 to-orange-500 text-white text-xs font-bold flex items-center justify-center shadow-lg z-10">
                        {inCart.quantity}
                      </div>
                    )}

                    {/* Out of Stock Overlay */}
                    {isOutOfStock && (
                      <div className="absolute inset-0 rounded-xl bg-background/60 flex items-center justify-center z-10">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-semibold">
                          <AlertCircle className="h-3.5 w-3.5" />
                          Stok Habis
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <p className="font-semibold line-clamp-2 leading-tight">
                        {item.name}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                          {formatIDR(item.price)}
                        </span>
                        {item.category && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground truncate max-w-[60px]">
                            {item.category}
                          </span>
                        )}
                      </div>
                      {/* Stock Indicator */}
                      <div className={`flex items-center gap-1 text-xs font-medium ${stockStatus.color}`}>
                        <Package className="h-3 w-3" />
                        <span>{stockStatus.label}</span>
                      </div>
                    </div>
                    {!isOutOfStock && (
                      <div className="absolute inset-0 rounded-xl bg-linear-to-br from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/5 group-hover:to-orange-500/5 transition-all pointer-events-none" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-full lg:w-96 flex flex-col bg-card rounded-2xl border shadow-lg overflow-hidden">
        {/* Cart Header */}
        <div className="p-4 border-b bg-linear-to-r from-amber-500/10 to-orange-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-linear-to-br from-amber-500 to-orange-500 text-white">
                <ShoppingCart className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-bold">Current Order</h2>
                <p className="text-xs text-muted-foreground">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </p>
              </div>
            </div>
            {cart.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[400px] scrollbar-thin">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <Receipt className="h-10 w-10 text-muted-foreground/30 mb-3" />
              <p className="text-muted-foreground text-sm">Cart is empty</p>
              <p className="text-xs text-muted-foreground/70">
                Tap items to add them
              </p>
            </div>
          ) : (
            cart.map((item) => {
              const menuItem = menuItems.find((i) => i.id === item.id);
              const isAtMax = menuItem ? item.quantity >= menuItem.maxAvailable : false;
              
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 group"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.name}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-amber-600 dark:text-amber-400 font-semibold">
                        {formatIDR(item.price * item.quantity)}
                      </p>
                      {isAtMax && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400">
                          Max
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, 1)}
                      disabled={isAtMax}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive transition-all"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              );
            })
          )}
        </div>

        {/* Cart Summary */}
        <div className="border-t p-4 space-y-4 bg-muted/30">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatIDR(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pajak (10%)</span>
              <span>{formatIDR(tax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t">
              <span>Total</span>
              <span className="text-amber-600 dark:text-amber-400">
                {formatIDR(total)}
              </span>
            </div>
          </div>

          <Button
            onClick={handleCheckout}
            disabled={cart.length === 0 || isPending}
            className="w-full h-12 text-base font-semibold bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-amber-500/25 disabled:opacity-50 disabled:shadow-none"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Bayar {formatIDR(total)}
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
