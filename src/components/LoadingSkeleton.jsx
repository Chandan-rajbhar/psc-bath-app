export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E6EE] overflow-hidden animate-pulse">
      <div className="aspect-square bg-[#EEF1F7]" />
      <div className="p-3.5 space-y-2.5">
        <div className="h-2.5 w-20 bg-[#EEF1F7] rounded-full" />
        <div className="h-4 w-full bg-[#EEF1F7] rounded-md" />
        <div className="h-3 w-2/3 bg-[#EEF1F7] rounded-md" />
        <div className="pt-2 border-t border-[#F1F3F8] flex justify-between">
          <div className="h-3 w-20 bg-[#EEF1F7] rounded-full" />
          <div className="h-3 w-12 bg-[#EEF1F7] rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
