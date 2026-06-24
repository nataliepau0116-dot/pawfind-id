"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

type UniqueIdAutoRefreshProps = {
  windowEndsAt: number;
};

export function UniqueIdAutoRefresh({ windowEndsAt }: UniqueIdAutoRefreshProps) {
  const router = useRouter();

  useEffect(() => {
    const delay = Math.max(1000, windowEndsAt - Date.now() + 1200);
    const timeoutId = window.setTimeout(() => {
      router.refresh();
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [router, windowEndsAt]);

  return null;
}
