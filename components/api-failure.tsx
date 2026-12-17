"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "./toast";

/**
 * Rendered when the API couldn't be reached (or errored) while loading a section. It keeps showing
 * the loading skeleton passed as `children` instead of breaking the page, and reports the problem
 * in a toast with a Retry button.
 */
export function ApiFailure({ message, children }: { message: string; children: React.ReactNode }) {
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    toast({ kind: "error", message, action: { label: "Retry", onClick: () => router.refresh() } });
  }, [message, toast, router]);

  return (
    <div aria-busy="true" aria-label="Loading">
      {children}
    </div>
  );
}
