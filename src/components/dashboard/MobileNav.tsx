"use client";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, ChefHat } from "lucide-react";
import { Sidebar } from "./Sidebar";
import Link from "next/link";

export function MobileNav() {
  return (
    <div className="flex items-center justify-between w-full">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-linear-to-br from-amber-500 to-orange-500 text-white shadow-sm">
          <ChefHat className="h-4 w-4" />
        </div>
        <span className="font-bold tracking-tight">RestoSupply</span>
      </Link>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-4 w-4" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72">
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Main navigation
          </SheetDescription>
          <Sidebar className="border-none" />
        </SheetContent>
      </Sheet>
    </div>
  );
}
