
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="min-h-[calc(100svh-104px)] bg-brand-surface">

      {/* Hero Section */}
      <section className="bg-brand px-5 py-20 text-white">
        <div className="mx-auto max-w-[1180px]">
          <div className="max-w-2xl">

            {/* Badge */}
            <Skeleton className="mb-5 h-7 w-48 rounded-full bg-white/15" />

            {/* Heading */}
            <div className="space-y-2">
              <Skeleton className="h-11 w-full max-w-[480px] bg-white/20 md:h-14" />
              <Skeleton className="h-11 w-52 bg-brand-light/30 md:h-14 md:w-64" />
            </div>

            {/* Description */}
            <div className="mt-6 space-y-2">
              <Skeleton className="h-4 w-full max-w-[390px] bg-white/15" />
              <Skeleton className="h-4 w-80 max-w-full bg-white/15" />
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Skeleton className="h-10 w-32 rounded-full bg-brand-light/40" />
              <Skeleton className="h-10 w-32 rounded-full bg-white/15" />
            </div>

          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="mx-auto max-w-[1180px] px-5 py-10 md:py-12">

        {/* Heading and Available Events */}
        <div className="mb-7 flex items-end justify-between gap-4">
          <div className="space-y-3">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-8 w-64 max-w-full" />
            <Skeleton className="h-4 w-52 max-w-full" />
          </div>

          <div className="hidden rounded-xl border border-border bg-card p-3 sm:block">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="mt-2 h-6 w-10" />
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-[42px] w-full rounded-xl" />
          <Skeleton className="h-[42px] w-full rounded-xl sm:w-24 sm:shrink-0" />
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {["w-16", "w-20", "w-32", "w-20", "w-16", "w-20", "w-16", "w-24"].map(
            (width, index) => (
              <Skeleton
                key={index}
                className={`h-7 ${width} rounded-full`}
              />
            )
          )}
        </div>

        {/* Event Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              {/* Event Image */}
              <div className="relative">
                <Skeleton className="aspect-[16/9] w-full rounded-none" />

                <Skeleton className="absolute top-3 left-3 h-6 w-24 rounded-full" />

                <Skeleton className="absolute top-3 right-3 size-8 rounded-full" />
              </div>

              {/* Event Details */}
              <div className="space-y-4 p-4">

                {/* Date */}
                <Skeleton className="h-3 w-28" />

                {/* Title */}
                <Skeleton className="h-5 w-3/4" />

                {/* Description */}
                <div className="space-y-2">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-4/5" />
                </div>

                {/* Location */}
                <Skeleton className="h-3 w-28" />

                {/* View Details */}
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="size-4 rounded-full" />
                </div>

              </div>
            </div>
          ))}
        </div>

      </section>
    </main>
  );
}
