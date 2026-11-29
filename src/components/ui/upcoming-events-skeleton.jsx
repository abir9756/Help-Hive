
export default function UpcomingEventsSkeleton() {
  return (
    <section className="border-t border-border px-5 py-12">
      <div className="mx-auto max-w-[1180px]">

        {/* Section Header */}
        <div className="mb-7 flex items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />
            <div className="h-7 w-52 animate-pulse rounded bg-gray-200" />
            <div className="h-3 w-64 animate-pulse rounded bg-gray-200" />
          </div>

          <div className="h-9 w-28 shrink-0 animate-pulse rounded-full bg-white shadow-sm" />
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              {/* Thumbnail */}
              <div className="relative">
                <div className="aspect-[16/9] w-full animate-pulse bg-gray-200" />

                {/* Category */}
                <div className="absolute top-3 left-3 h-6 w-24 animate-pulse rounded-full bg-white/80" />

                {/* Favorite */}
                <div className="absolute top-3 right-3 size-8 animate-pulse rounded-full bg-white/80" />
              </div>

              {/* Event Content */}
              <div className="space-y-4 p-4">

                {/* Date */}
                <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />

                {/* Title */}
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />

                {/* Description */}
                <div className="space-y-2">
                  <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
                  <div className="h-3 w-4/5 animate-pulse rounded bg-gray-200" />
                </div>

                {/* Location */}
                <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />

                {/* View Details */}
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
                  <div className="size-4 animate-pulse rounded-full bg-gray-200" />
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
