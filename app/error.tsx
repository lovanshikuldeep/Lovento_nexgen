"use client";

import { useEffect } from "react";
import { useToast } from "@/components/toast";
import { BlockSkeleton } from "@/components/skeletons";

/**
 * Backstop for anything unexpected that still throws while rendering a page. Instead of a dead-end
 * error screen we keep the layout, show a loading skeleton and report the problem in a toast.
 * (Expected API failures are already handled inline by <ApiBoundary>.)
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { toast } = useToast();
  const message = error.message?.startsWith("We couldn't reach")
    ? error.message
    : "Something went wrong while loading this page. Please try again.";

  useEffect(() => {
    toast({ kind: "error", message, action: { label: "Retry", onClick: reset } });
  }, [message, reset, toast]);

  return (
    <div className="container-page space-y-6 py-12" aria-busy="true" aria-label="Loading">
      <BlockSkeleton className="h-10 w-1/3 rounded" />
      <BlockSkeleton className="h-80 rounded-xl" />
    </div>
  );
}
