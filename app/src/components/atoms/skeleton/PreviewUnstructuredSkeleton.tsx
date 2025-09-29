export default function PreviewUnstructuredSkeleton() {
  return (
    <div
      role="status"
      className="animate-pulse transition-opacity duration-150 opacity-0"
    >
      <div className="grid grid-cols-12 gap-3 h-full">
        <div className="col-span-3 overflow-y-auto h-full">
          <div className="h-screen bg-neutral-300 rounded-lg my-4" />
        </div>
        <div className="col-span-9 h-full">
          <div className="h-screen bg-neutral-300 rounded-lg my-4" />
        </div>
      </div>
    </div>
  );
}
