"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 p-10 text-center">
      <h2 className="text-xl font-semibold">تعذر تحميل بيانات المريض</h2>
      <p className="text-sm text-muted-foreground">
        check the server then try again later
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
