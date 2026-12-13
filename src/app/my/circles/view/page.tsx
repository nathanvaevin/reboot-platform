import { Suspense } from "react";
import { CircleSession } from "@/components/circle/Session";

export default function CirclePage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-sand/60" />}>
      <CircleSession />
    </Suspense>
  );
}
