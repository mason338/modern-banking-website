// Demo sign-in: any Access ID and password open the dashboard. Nothing is
// checked on a server, so this must never guard real account data.
const KEY = "bank-demo-signed-in";
let memory = false;

/** Any login opens the dashboard as long as both boxes are filled in. */
export function canSignIn(accessId: string, password: string): boolean {
  return accessId.trim().length > 0 && password.length > 0;
}

export function isSignedIn(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(KEY) === "1" || memory;
  } catch {
    return memory;
  }
}

export function markSignedIn(): void {
  memory = true;
  try {
    window.sessionStorage.setItem(KEY, "1");
  } catch {
    // memory copy is enough for this visit
  }
}

export function clearSignedIn(): void {
  memory = false;
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // nothing stored
  }
}
