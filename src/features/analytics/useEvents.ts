import { useEffect, useState } from "react";
import { subscribeEvents } from "@/lib/db/events";
import type { AnalyticsEvent } from "@/lib/types";
import { periodStart } from "./summarize";

/** The page's events for the last `range` days, live; null while loading. */
export function useEvents(uid: string, range: number) {
  const [result, setResult] = useState<{ events: AnalyticsEvent[] | null; failed: boolean }>({ events: null, failed: false });

  useEffect(() => {
    const unsubscribe = subscribeEvents(
      uid,
      periodStart(range, Date.now()),
      (events) => setResult({ events, failed: false }),
      () => setResult({ events: null, failed: true }),
    );
    return () => {
      unsubscribe();
      setResult({ events: null, failed: false });
    };
  }, [uid, range]);

  return result;
}
