export default function Loading() {
  return (
    <div className="space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="h-12 w-56 animate-pulse rounded-2xl bg-muted" />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="h-[320px] animate-pulse rounded-3xl bg-white/80" />
          <div className="h-[320px] animate-pulse rounded-3xl bg-white/80" />
        </div>
      </div>
    </div>
  );
}

