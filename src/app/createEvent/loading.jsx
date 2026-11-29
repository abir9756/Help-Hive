
import { Skeleton } from "@/components/ui/skeleton";
import {
  CalendarDays,
  HeartHandshake,
  Image as ImageIcon,
  Mail,
  MapPin,
  Sparkles,
  Tag,
} from "lucide-react";

export default function Loading() {
  return (
    <main className="min-h-[calc(100svh-104px)] bg-brand-surface px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2">
            <Sparkles size={16} className="text-brand-ink" />
            <Skeleton className="h-3 w-28" />
          </div>

          <Skeleton className="h-10 w-80 max-w-full rounded-lg" />

          <div className="mt-4 space-y-2">
            <Skeleton className="h-4 w-full max-w-xl" />
            <Skeleton className="h-4 w-4/5 max-w-lg" />
          </div>
        </div>

        {/* Form Card */}
        <div className="overflow-hidden rounded-[32px] border border-border bg-card shadow-[0_30px_70px_-45px_rgba(10,61,43,0.5)]">

          {/* Card Header */}
          <div className="border-b border-border bg-brand-soft/40 px-6 py-6 sm:px-9">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="mt-3 h-4 w-64 max-w-full" />
          </div>

          {/* Form Fields */}
          <div className="space-y-7 p-6 sm:p-9">

            {/* Event Title */}
            <div>
              <Skeleton className="mb-3 h-4 w-28" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>

            {/* Category and Date */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              <div>
                <Skeleton className="mb-3 h-4 w-28" />
                <div className="relative">
                  <Tag
                    size={18}
                    className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-muted/50"
                  />
                  <Skeleton className="h-12 w-full rounded-xl" />
                </div>
              </div>

              <div>
                <Skeleton className="mb-3 h-4 w-24" />
                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-muted/50"
                  />
                  <Skeleton className="h-12 w-full rounded-xl" />
                </div>
                <Skeleton className="mt-3 h-3 w-44" />
              </div>
            </div>

            {/* Location */}
            <div>
              <Skeleton className="mb-3 h-4 w-28" />
              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-muted/50"
                />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>
            </div>

            {/* Thumbnail */}
            <div>
              <Skeleton className="mb-3 h-4 w-52" />
              <div className="relative">
                <ImageIcon
                  size={18}
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-brand-muted/50"
                />
                <Skeleton className="h-12 w-full rounded-xl" />
              </div>
              <Skeleton className="mt-3 h-3 w-64 max-w-full" />
            </div>

            {/* Description */}
            <div>
              <Skeleton className="mb-3 h-4 w-36" />
              <Skeleton className="h-32 w-full rounded-xl" />
              <Skeleton className="mt-3 h-3 w-56 max-w-full" />
            </div>

            {/* Organizer Information */}
            <div className="rounded-xl border border-border bg-brand-soft/40 p-5">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-brand-soft">
                  <Mail size={20} className="text-brand-ink" />
                </div>

                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-64 max-w-full" />
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <Skeleton className="mt-1 size-4 shrink-0 rounded-sm" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-full max-w-lg" />
                <Skeleton className="h-3 w-3/4 max-w-md" />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
              <Skeleton className="h-12 w-full rounded-full sm:w-32" />
              <Skeleton className="h-12 w-full rounded-full sm:w-56 bg-brand/20" />
            </div>

          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-6 flex justify-center">
          <Skeleton className="h-3 w-80 max-w-full" />
        </div>

      </div>
    </main>
  );
}
