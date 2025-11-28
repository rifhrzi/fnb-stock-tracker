import { getSalesByDate } from "@/actions/sales";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Receipt,
  TrendingUp,
  Clock,
  ShoppingBag,
  Banknote,
  FileText,
} from "lucide-react";
import { formatIDR } from "@/lib/utils";

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;

  // Validate date format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    notFound();
  }

  const { sales, summary } = await getSalesByDate(date);

  const formatDate = (dateString: string) => {
    const dateObj = new Date(dateString);
    return dateObj.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (isoString: string) => {
    const dateObj = new Date(isoString);
    return dateObj.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-br from-sky-500/10 to-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-60 h-60 bg-linear-to-tr from-emerald-500/10 to-teal-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6 md:p-8 lg:p-10 space-y-6">
        {/* Back Button */}
        <Link
          href="/dashboard/reports"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Laporan
        </Link>

        {/* Header Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
            <Calendar className="h-4 w-4" />
            <span className="text-sm font-medium tracking-wide uppercase">
              Laporan Harian
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {formatDate(date)}
          </h1>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-5 rounded-2xl border bg-card shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Receipt className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                Total Transaksi
              </span>
            </div>
            <p className="text-3xl font-bold">{summary.totalTransactions}</p>
          </div>

          <div className="p-5 rounded-2xl border bg-card shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                Total Pendapatan
              </span>
            </div>
            <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatIDR(summary.totalRevenue)}
            </p>
          </div>

          <div className="p-5 rounded-2xl border bg-card shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <Banknote className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                Total Pajak
              </span>
            </div>
            <p className="text-3xl font-bold">{formatIDR(summary.totalTax)}</p>
          </div>

          <div className="p-5 rounded-2xl border bg-card shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                Item Terjual
              </span>
            </div>
            <p className="text-3xl font-bold">{summary.itemsSold}</p>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Daftar Transaksi
          </h2>

          {sales.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center rounded-2xl border bg-card">
              <Receipt className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">
                Tidak ada transaksi pada tanggal ini
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sales.map((sale, index) => (
                <div
                  key={sale.id}
                  className="p-5 rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-br from-amber-500 to-orange-500 text-white font-bold text-sm shadow-md">
                        #{sales.length - index}
                      </div>
                      <div>
                        <p className="font-semibold">Transaksi #{sale.id}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {formatTime(sale.createdAt.toISOString())}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {formatIDR(sale.total)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Subtotal: {formatIDR(sale.subtotal)} + Pajak:{" "}
                        {formatIDR(sale.tax)}
                      </p>
                    </div>
                  </div>

                  {/* Items Table */}
                  <div className="rounded-xl overflow-hidden border bg-muted/30">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="px-4 py-2 text-left font-medium text-muted-foreground">
                            Item
                          </th>
                          <th className="px-4 py-2 text-center font-medium text-muted-foreground">
                            Qty
                          </th>
                          <th className="px-4 py-2 text-right font-medium text-muted-foreground">
                            Harga
                          </th>
                          <th className="px-4 py-2 text-right font-medium text-muted-foreground">
                            Subtotal
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sale.items.map((item) => (
                          <tr
                            key={item.id}
                            className="border-b last:border-0"
                          >
                            <td className="px-4 py-3 font-medium">
                              {item.name}
                            </td>
                            <td className="px-4 py-3 text-center">
                              {item.quantity}x
                            </td>
                            <td className="px-4 py-3 text-right text-muted-foreground">
                              {formatIDR(item.price)}
                            </td>
                            <td className="px-4 py-3 text-right font-semibold">
                              {formatIDR(item.subtotal)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

