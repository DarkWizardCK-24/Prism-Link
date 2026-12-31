import { collection, doc, type DocumentData } from "firebase/firestore";
import { db } from "../firebase";
import { LINK_DEFAULTS, PROFILE_DEFAULTS, type LinkItem, type Profile } from "../types";

// Where everything lives. The access rules for these paths are in firestore.rules.
export const usernameRef = (username: string) => doc(db, "usernames", username);
export const profileRef = (uid: string) => doc(db, "users", uid);
export const linksCol = (uid: string) => collection(db, "users", uid, "links");
export const linkRef = (uid: string, id: string) => doc(db, "users", uid, "links", id);
export const eventsCol = (uid: string) => collection(db, "users", uid, "events");

// The rules only let the owner write these documents, so their shape is trusted.
export const toProfile = (data: DocumentData) => ({ ...PROFILE_DEFAULTS, ...data }) as DocumentData as Profile;
export const toLink = (id: string, data: DocumentData) => ({ ...LINK_DEFAULTS, ...data, id }) as DocumentData as LinkItem;
