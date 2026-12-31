import { createUserWithEmailAndPassword, deleteUser } from "firebase/auth";
import { getDoc, runTransaction } from "firebase/firestore";
import { UsernameTakenError } from "../errors";
import { auth, db } from "../firebase";
import { PROFILE_DEFAULTS, type Profile } from "../types";
import { validateUsername } from "../username";
import { profileRef, usernameRef } from "./refs";

function parseUsername(input: string) {
  const username = input.trim().toLowerCase();
  const problem = validateUsername(username);
  if (problem) throw new Error(problem);
  return username;
}

export async function createAccount(input: { email: string; password: string; username: string; displayName: string }) {
  const username = parseUsername(input.username);
  // Checked before the sign-in account exists; the transaction below settles any race.
  if ((await getDoc(usernameRef(username))).exists()) throw new UsernameTakenError();

  const { user } = await createUserWithEmailAndPassword(auth, input.email, input.password);
  const profile: Profile = {
    ...PROFILE_DEFAULTS,
    uid: user.uid,
    username,
    displayName: input.displayName.trim() || username,
    bio: "",
    avatarUrl: "",
    theme: "aurora",
    buttonStyle: "glass",
    buttonShape: "pill",
    views: 0,
    createdAt: Date.now(),
  };

  try {
    await runTransaction(db, async (tx) => {
      if ((await tx.get(usernameRef(username))).exists()) throw new UsernameTakenError();
      tx.set(usernameRef(username), { uid: user.uid });
      tx.set(profileRef(user.uid), profile);
    });
  } catch (err) {
    // Don't leave a sign-in account behind that has no page.
    await deleteUser(user).catch(() => undefined);
    throw err;
  }
}

export async function changeUsername(uid: string, current: string, input: string) {
  const next = parseUsername(input);
  await runTransaction(db, async (tx) => {
    if ((await tx.get(usernameRef(next))).exists()) throw new UsernameTakenError();
    tx.set(usernameRef(next), { uid });
    tx.delete(usernameRef(current));
    tx.update(profileRef(uid), { username: next });
  });
}
