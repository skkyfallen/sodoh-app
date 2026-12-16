import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      aria-busy="true"
      className="flex min-h-[60vh] flex-1 flex-col bg-[var(--page)] px-gutter-sm py-section-sm sm:px-gutter-md md:px-gutter-lg md:py-section-md lg:px-gutter-xl"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col">
        <Skeleton className="h-12 w-3/4 max-w-xl sm:h-20" />
        <div className="mt-inset-xl flex flex-col gap-inset-relaxed sm:flex-row sm:items-end sm:justify-between">
          <Skeleton className="h-5 w-full max-w-2xl" />
          <Skeleton className="h-12 w-40 shrink-0" />
        </div>
        <Skeleton className="mt-inset-xl min-h-[280px] flex-1 rounded-[24px_72px_24px_24px] sm:min-h-[380px]" />
      </div>
    </div>
  );
}
