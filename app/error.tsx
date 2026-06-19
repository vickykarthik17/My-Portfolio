"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8 bg-background">
      <AlertTriangle className="text-primary" size={48} />
      <div className="text-center max-w-md">
        <h2 className="font-display text-2xl font-bold mb-2">
          Something went wrong
        </h2>
        <p className="text-muted-foreground text-sm mb-1">
          An unexpected error occurred while loading the page.
        </p>
        {error.message && (
          <p className="text-xs text-muted-foreground font-mono mt-2">
            {error.message}
          </p>
        )}
      </div>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
