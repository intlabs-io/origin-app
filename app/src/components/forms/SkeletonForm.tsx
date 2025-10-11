export default function SkeletonForm() {
  return (
    <div className="bg-background rounded-md p-4">
      <div className={`grid grid-cols-2 gap-4`}>
        <div className="h-10 w-full animate-pulse rounded bg-neutral-200" />
        <div className="h-10 w-full animate-pulse rounded bg-neutral-200" />
        <div className="col-span-2 h-10 w-full animate-pulse rounded bg-neutral-200" />
        <div className="h-10 w-full animate-pulse rounded bg-neutral-200" />
        <div className="h-10 w-full animate-pulse rounded bg-neutral-200" />
        <div className="col-span-2 h-24 w-full animate-pulse rounded bg-neutral-200" />
      </div>
    </div>
  );
}
