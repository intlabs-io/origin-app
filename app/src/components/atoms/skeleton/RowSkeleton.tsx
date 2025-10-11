export default function RowSkeleton() {
  return (
    <div
      role="status"
      className="animate-pulse transition-opacity duration-150 opacity-0"
    >
      <div className="w-full h-6 bg-neutral-300 rounded-lg" />
    </div>
  );
}
