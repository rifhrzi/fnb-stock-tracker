"use client";

import Link from "next/link";
import { Folder, Receipt, TrendingUp, Calendar, ChevronRight } from "lucide-react";
import { formatIDR } from "@/lib/utils";

interface DaySales {
  date: string;
  totalSales: number;
  totalRevenue: number;
  transactions: {
    id: number;
    total: number;
    itemCount: number;
    time: string;
  }[];
}

export function ReportFolders({ salesByDate }: { salesByDate: DaySales[] }) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString("id-ID", { month: "short" }),
      year: date.getFullYear(),
      weekday: date.toLocaleDateString("id-ID", { weekday: "long" }),
      full: date.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    };
  };

  const isToday = (dateString: string) => {
    const today = new Date().toISOString().split("T")[0];
    return dateString === today;
  };

  const isYesterday = (dateString: string) => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return dateString === yesterday.toISOString().split("T")[0];
  };

  const getDateLabel = (dateString: string) => {
    if (isToday(dateString)) return "Hari Ini";
    if (isYesterday(dateString)) return "Kemarin";
    return null;
  };

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {salesByDate.map((day) => {
        const dateInfo = formatDate(day.date);
        const dateLabel = getDateLabel(day.date);

        return (
          <Link
            key={day.date}
            href={`/dashboard/reports/${day.date}`}
            className="group relative"
          >
            {/* Folder Shape */}
            <div className="relative">
              {/* Folder Tab */}
              <div className="absolute -top-3 left-4 w-24 h-5 bg-linear-to-r from-amber-400 to-amber-500 rounded-t-lg shadow-sm z-0" />
              
              {/* Folder Body */}
              <div className="relative bg-linear-to-br from-amber-100 to-amber-200 dark:from-amber-900/40 dark:to-amber-800/30 rounded-xl rounded-tl-none border-2 border-amber-300/50 dark:border-amber-700/50 shadow-lg group-hover:shadow-xl group-hover:shadow-amber-500/20 transition-all duration-300 group-hover:-translate-y-1 overflow-hidden">
                {/* Folder Inner Shadow */}
                <div className="absolute inset-0 bg-linear-to-b from-white/20 to-transparent pointer-events-none" />
                
                {/* Content */}
                <div className="relative p-5 space-y-4">
                  {/* Date Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-white/80 dark:bg-black/20 shadow-inner">
                        <span className="text-2xl font-bold text-amber-700 dark:text-amber-300 leading-none">
                          {dateInfo.day}
                        </span>
                        <span className="text-xs font-medium text-amber-600 dark:text-amber-400 uppercase">
                          {dateInfo.month}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-amber-900 dark:text-amber-100">
                          {dateInfo.weekday}
                        </p>
                        <p className="text-xs text-amber-700 dark:text-amber-300">
                          {dateInfo.year}
                        </p>
                      </div>
                    </div>
                    {dateLabel && (
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-amber-500 text-white shadow-sm">
                        {dateLabel}
                      </span>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="space-y-2 pt-2 border-t border-amber-300/50 dark:border-amber-700/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                        <Receipt className="h-4 w-4" />
                        <span className="text-sm">Transaksi</span>
                      </div>
                      <span className="font-bold text-amber-900 dark:text-amber-100">
                        {day.totalSales}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                        <TrendingUp className="h-4 w-4" />
                        <span className="text-sm">Pendapatan</span>
                      </div>
                      <span className="font-bold text-amber-900 dark:text-amber-100">
                        {formatIDR(day.totalRevenue)}
                      </span>
                    </div>
                  </div>

                  {/* View Details Hint */}
                  <div className="flex items-center justify-center gap-1 pt-2 text-xs text-amber-600 dark:text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Lihat Detail</span>
                    <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Folder Lines Decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-amber-300/50 via-amber-400/50 to-amber-300/50" />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

