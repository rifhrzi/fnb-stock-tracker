import { getSalesGroupedByDate } from "@/actions/sales";
import { ReportFolders } from "@/components/reports/ReportFolders";
import { FolderOpen, Sparkles, FileText } from "lucide-react";

export default async function ReportsPage() {
  const salesByDate = await getSalesGroupedByDate();

  return (
    <div className="min-h-screen">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-br from-sky-500/10 to-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-60 h-60 bg-linear-to-tr from-amber-500/10 to-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6 md:p-8 lg:p-10 space-y-6">
        {/* Header Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium tracking-wide uppercase">
              Sales Reports
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-linear-to-br from-sky-500 to-blue-500 text-white shadow-lg shadow-sky-500/25">
              <FolderOpen className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Laporan Penjualan
              </h1>
              <p className="text-muted-foreground">
                Klik folder untuk melihat detail penjualan pada tanggal tersebut
              </p>
            </div>
          </div>
        </div>

        {/* Reports Grid */}
        {salesByDate.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="p-4 rounded-2xl bg-muted/50 mb-4">
              <FileText className="h-12 w-12 text-muted-foreground/50" />
            </div>
            <h3 className="font-semibold text-lg mb-1">Belum Ada Laporan</h3>
            <p className="text-muted-foreground text-sm max-w-md">
              Laporan penjualan akan muncul di sini setelah Anda memproses transaksi pertama melalui kasir.
            </p>
          </div>
        ) : (
          <ReportFolders salesByDate={salesByDate} />
        )}
      </div>
    </div>
  );
}

