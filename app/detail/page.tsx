import type { Metadata } from "next";
import { Suspense } from "react";
import DetailContent from "./DetailContent";

export const metadata: Metadata = { title: "Detail Berita" };

function DetailSkeleton() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10">
        <div className="mx-auto max-w-3xl animate-pulse space-y-4">
          <div className="h-8 w-3/4 rounded bg-surface" />
          <div className="h-4 w-1/3 rounded bg-surface" />
          <div className="aspect-video w-full rounded-xl bg-surface" />
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-surface" />
            <div className="h-4 w-full rounded bg-surface" />
            <div className="h-4 w-2/3 rounded bg-surface" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function DetailPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <DetailContent searchParams={searchParams} />
    </Suspense>
  );
}
