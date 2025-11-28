import { Sidebar } from "@/components/dashboard/Sidebar";
import { MobileNav } from "@/components/dashboard/MobileNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-muted/30">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 flex-col md:flex sticky top-0 h-screen">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative">
        {/* Mobile Header */}
        <div className="p-4 md:hidden border-b bg-background/80 backdrop-blur-xl sticky top-0 z-40">
          <MobileNav />
        </div>

        {/* Page Content */}
        <div className="relative">{children}</div>
      </main>
    </div>
  );
}
