// components/Skeleton.tsx
export default function Skeleton({ className = "h-6 w-full bg-slate-200 animate-pulse rounded" }: { className?: string }) {
  return <div className={className} />;
}
