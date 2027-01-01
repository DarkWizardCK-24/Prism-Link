import { readFileSync } from "node:fs";
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, increment, setDoc, setLogLevel, updateDoc, writeBatch, type Firestore } from "firebase/firestore";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { validateUsername } from "@/lib/username";

let env: RulesTestEnvironment;
/** Mia owns the page in every test, Leo is another signed-in user and the visitor is signed out. */
let mia: Firestore;
let leo: Firestore;
let visitor: Firestore;

const profile = (uid: string, username: string) => ({ uid, username, displayName: username, views: 0, createdAt: 1 });
const link = { title: "Site", url: "https://a.b", order: 0, active: true, clicks: 0, createdAt: 1 };
const event = () => ({ type: "click", linkId: "l1", ts: Date.now(), day: "2026-01-31", ref: "Direct", device: "mobile", country: "IN" });

function signUp(db: Firestore, uid: string, username: string, extra = {}) {
  const batch = writeBatch(db);
  batch.set(doc(db, "usernames", username), { uid });
  batch.set(doc(db, "users", uid), { ...profile(uid, username), ...extra });
  return batch.commit();
}

function rename(db: Firestore, uid: string, from: string, to: string) {
  const batch = writeBatch(db);
  batch.set(doc(db, "usernames", to), { uid });
  batch.delete(doc(db, "usernames", from));
  batch.update(doc(db, "users", uid), { username: to });
  return batch.commit();
}

beforeAll(async () => {
  setLogLevel("error");
  env = await initializeTestEnvironment({ projectId: "demo-prismlink", firestore: { rules: readFileSync("firestore.rules", "utf8") } });
  mia = env.authenticatedContext("mia-id").firestore() as unknown as Firestore;
  leo = env.authenticatedContext("leo-id").firestore() as unknown as Firestore;
  visitor = env.unauthenticatedContext().firestore() as unknown as Firestore;
});

beforeEach(async () => {
  await env.clearFirestore();
  await signUp(mia, "mia-id", "mia");
  await setDoc(doc(mia, "users/mia-id/links/l1"), link);
});

afterAll(() => env.cleanup());

describe("signing up", () => {
  it("creates a username and its profile together", async () => {
    await assertSucceeds(signUp(leo, "leo-id", "leo"));
  });

  it("refuses taken names, other people's accounts and invented view counts", async () => {
    await assertFails(signUp(leo, "leo-id", "mia"));
    await assertFails(signUp(leo, "someone-else", "leo"));
    await assertFails(signUp(visitor, "leo-id", "leo"));
    await assertFails(signUp(leo, "leo-id", "leo", { views: 1000 }));
  });

  it("refuses a name without a profile, and a profile without its name", async () => {
    await assertFails(setDoc(doc(leo, "usernames/leo"), { uid: "leo-id" }));
    await assertFails(setDoc(doc(mia, "usernames/spare"), { uid: "mia-id" }));
    await assertFails(setDoc(doc(leo, "users/leo-id"), profile("leo-id", "mia")));
  });

  it("agrees with the app about which names are allowed", async () => {
    for (const name of ["leo.2_", "ab", "Leo", "a".repeat(25), "admin", "_next", "dashboard", "robots.txt", "sitemap.xml", "favicon.ico", "icon.svg"]) {
      const attempt = signUp(leo, "leo-id", name);
      await (validateUsername(name) === null ? assertSucceeds(attempt) : assertFails(attempt));
      await env.withSecurityRulesDisabled(async (admin) => {
        await admin.firestore().doc("users/leo-id").delete();
        await admin.firestore().doc(`usernames/${name}`).delete();
      });
    }
  });
});

describe("changing the username", () => {
  it("swaps the old name for the new one", async () => {
    await assertSucceeds(rename(mia, "mia-id", "mia", "mia.rivera"));
    expect((await getDoc(doc(visitor, "usernames/mia"))).exists()).toBe(false);
  });

  it("can't take someone's name, drop your own or point at an unregistered one", async () => {
    await signUp(leo, "leo-id", "leo");
    await assertFails(rename(leo, "leo-id", "leo", "mia"));
    await assertFails(deleteDoc(doc(mia, "usernames/mia")));
    await assertFails(deleteDoc(doc(leo, "usernames/mia")));
    await assertFails(updateDoc(doc(mia, "users/mia-id"), { username: "other" }));
  });
});

describe("profiles", () => {
  it("are public one at a time, but can't be listed", async () => {
    await assertSucceeds(getDoc(doc(visitor, "users/mia-id")));
    await assertSucceeds(getDoc(doc(visitor, "usernames/mia")));
    await assertFails(getDocs(collection(visitor, "users")));
    await assertFails(getDocs(collection(visitor, "usernames")));
  });

  it("are edited by their owner only", async () => {
    await assertSucceeds(updateDoc(doc(mia, "users/mia-id"), { bio: "Hi", theme: "mint" }));
    await assertFails(updateDoc(doc(leo, "users/mia-id"), { bio: "Hacked" }));
    await assertFails(updateDoc(doc(visitor, "users/mia-id"), { bio: "Hacked" }));
    await assertFails(updateDoc(doc(mia, "users/mia-id"), { createdAt: 5 }));
  });

  it("count one view at a time, for everyone", async () => {
    await assertSucceeds(updateDoc(doc(visitor, "users/mia-id"), { views: increment(1) }));
    await assertSucceeds(updateDoc(doc(mia, "users/mia-id"), { views: increment(1) }));
    await assertFails(updateDoc(doc(visitor, "users/mia-id"), { views: increment(2) }));
    await assertFails(updateDoc(doc(mia, "users/mia-id"), { views: 9999 }));
    await assertFails(updateDoc(doc(visitor, "users/mia-id"), { views: increment(1), bio: "Hacked" }));
  });
});

describe("links", () => {
  it("are public and managed by their owner only", async () => {
    await assertSucceeds(getDocs(collection(visitor, "users/mia-id/links")));
    await assertSucceeds(updateDoc(doc(mia, "users/mia-id/links/l1"), { title: "New", order: 3, groupId: "g" }));
    await assertFails(updateDoc(doc(leo, "users/mia-id/links/l1"), { url: "https://evil.com" }));
    await assertFails(addDoc(collection(leo, "users/mia-id/links"), link));
    await assertFails(deleteDoc(doc(leo, "users/mia-id/links/l1")));
    await assertSucceeds(deleteDoc(doc(mia, "users/mia-id/links/l1")));
  });

  it("count one click at a time", async () => {
    await assertSucceeds(updateDoc(doc(visitor, "users/mia-id/links/l1"), { clicks: increment(1) }));
    await assertFails(updateDoc(doc(visitor, "users/mia-id/links/l1"), { clicks: increment(5) }));
    await assertFails(updateDoc(doc(mia, "users/mia-id/links/l1"), { clicks: 9999 }));
    await assertFails(addDoc(collection(mia, "users/mia-id/links"), { ...link, clicks: 10 }));
  });
});

describe("analytics events", () => {
  const add = (extra = {}) => addDoc(collection(visitor, "users/mia-id/events"), { ...event(), ...extra });

  it("are added by anyone and read by the owner only", async () => {
    await assertSucceeds(add());
    await assertSucceeds(getDocs(collection(mia, "users/mia-id/events")));
    await assertFails(getDocs(collection(leo, "users/mia-id/events")));
    await assertFails(getDocs(collection(visitor, "users/mia-id/events")));
  });

  it("must be well formed and recent", async () => {
    const threeDays = 3 * 24 * 3_600_000;
    for (const bad of [{ type: "like" }, { device: "tv" }, { country: "India" }, { ref: "x".repeat(61) }, { linkId: 5 }, { linkId: "x".repeat(129) }, { extra: 1 }, { ts: Date.now() - threeDays }, { ts: Date.now() + threeDays }]) {
      await assertFails(add(bad));
    }
  });
});

it("everything else is closed", async () => {
  await assertFails(getDoc(doc(mia, "other/thing")));
  await assertFails(setDoc(doc(mia, "other/thing"), { a: 1 }));
});
