export class UsernameTakenError extends Error {
  constructor() {
    super("That username is already taken.");
    this.name = "UsernameTakenError";
  }
}

const INCORRECT_LOGIN = "Incorrect email or password.";
const PERMISSION_DENIED = "Permission denied. Check your Firestore security rules.";

const MESSAGES: Record<string, string> = {
  "auth/invalid-credential": INCORRECT_LOGIN,
  "auth/wrong-password": INCORRECT_LOGIN,
  "auth/user-not-found": INCORRECT_LOGIN,
  "auth/invalid-login-credentials": INCORRECT_LOGIN,
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/weak-password": "Password should be at least 6 characters.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/too-many-requests": "Too many attempts. Please try again in a moment.",
  "auth/network-request-failed": "Network error. Check your connection.",
  "permission-denied": PERMISSION_DENIED,
  "firestore/permission-denied": PERMISSION_DENIED,
};

/** A message to show the user for anything thrown by Firebase or by our own checks. */
export function errorMessage(err: unknown, fallback = "Something went wrong. Please try again."): string {
  const { code = "", message = "" } = (err ?? {}) as { code?: string; message?: string };
  return MESSAGES[code] ?? (message || fallback);
}
