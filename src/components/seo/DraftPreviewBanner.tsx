import Link from "next/link";

export default function DraftPreviewBanner({ redirectPath }: { redirectPath: string }) {
  const exitHref = `/api/disable-draft?redirect=${encodeURIComponent(redirectPath)}`;

  return (
    <div className="fixed bottom-4 right-4 z-[9990] flex items-center gap-3 rounded-full bg-neutral-950/95 px-4 py-2 text-xs font-medium text-white shadow-xl ring-1 ring-white/15 backdrop-blur-md">
      <span className="inline-block h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
      <span>Draft Preview Mode</span>
      <Link
        href={exitHref}
        prefetch={false}
        className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25 transition-colors"
      >
        Exit Preview
      </Link>
    </div>
  );
}
