export default function StatCardSkeleton() {
  return (
    <div
      role="status"
      className="animate-pulse transition-opacity duration-150 opacity-0"
    >
      <div className="h-44 bg-neutral-300 rounded-lg my-4" />
    </div>
  );
}
