import { addDoc, increment, limit, onSnapshot, orderBy, query, updateDoc, where, type Unsubscribe } from "firebase/firestore";
import { describeVisit } from "../visit";
import type { AnalyticsEvent } from "../types";
import { eventsCol, linkRef, profileRef } from "./refs";

const MAX_EVENTS = 5000;

/** Counts must never break or slow down a visitor's page, so failures are ignored. */
async function quietly(...writes: Array<Promise<unknown>>) {
  await Promise.allSettled(writes);
}

export async function trackView(uid: string) {
  await quietly(
    updateDoc(profileRef(uid), { views: increment(1) }),
    describeVisit().then((visit) => addDoc(eventsCol(uid), { type: "view", ...visit })),
  );
}

export async function trackClick(uid: string, linkId: string) {
  await quietly(
    updateDoc(linkRef(uid, linkId), { clicks: increment(1) }),
    describeVisit().then((visit) => addDoc(eventsCol(uid), { type: "click", linkId, ...visit })),
  );
}

/** Events since `sinceMs`. Newest first, so a very busy page drops the oldest ones past the limit. */
export function subscribeEvents(uid: string, sinceMs: number, onData: (events: AnalyticsEvent[]) => void, onError: () => void): Unsubscribe {
  return onSnapshot(
    query(eventsCol(uid), where("ts", ">=", sinceMs), orderBy("ts", "desc"), limit(MAX_EVENTS)),
    (snap) => onData(snap.docs.map((d) => d.data() as AnalyticsEvent)),
    onError,
  );
}
