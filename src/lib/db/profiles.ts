import { getDoc, getDocs, onSnapshot, orderBy, query, updateDoc, type Unsubscribe } from "firebase/firestore";
import type { LinkItem, Profile, ProfileEdit } from "../types";
import { validateUsername } from "../username";
import { linksCol, profileRef, toLink, toProfile, usernameRef } from "./refs";

/** Calls back with the profile now and on every change; null when the account has no page. */
export function subscribeProfile(uid: string, onData: (profile: Profile | null) => void, onError: () => void): Unsubscribe {
  return onSnapshot(profileRef(uid), (snap) => onData(snap.exists() ? toProfile(snap.data()) : null), onError);
}

export async function updateProfile(uid: string, edit: ProfileEdit) {
  await updateDoc(profileRef(uid), edit);
}

/** Everything a visitor sees, or null when nobody has that username. */
export async function getPublicPage(input: string): Promise<{ profile: Profile; links: LinkItem[] } | null> {
  const username = input.toLowerCase();
  if (validateUsername(username)) return null;
  const name = await getDoc(usernameRef(username));
  if (!name.exists()) return null;

  const uid = name.data().uid as string;
  const [profile, links] = await Promise.all([getDoc(profileRef(uid)), getDocs(query(linksCol(uid), orderBy("order")))]);
  if (!profile.exists()) return null;
  return { profile: toProfile(profile.data()), links: links.docs.map((d) => toLink(d.id, d.data())) };
}
