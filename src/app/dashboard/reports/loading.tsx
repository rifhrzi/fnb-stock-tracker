import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-linear-to-br from-sky-500/10 to-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-60 h-60 bg-linear-to-tr from-amber-500/10 to-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative p-6 md:p-8 lg:p-10 space-y-6">
        {/* Header Skeleton */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-28" />
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-10 w-56" />
              <Skeleton className="h-4 w-80" />
            </div>
          </div>
        </div>

        {/* Folders Skeleton */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="relative">
              <Skeleton className="absolute -top-3 left-4 w-24 h-5 rounded-t-lg" />
              <Skeleton className="h-44 rounded-xl rounded-tl-none" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

