import { defaultProfile, type ProfileData } from "./profile-default";

const STORAGE_KEY = "uniflow-profile";
const PROFILE_EVENT = "uniflow-profile-change";

function safeParseProfile(raw: string | null): ProfileData | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as ProfileData;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function loadProfile(): ProfileData {
  if (typeof window === "undefined") {
    return defaultProfile;
  }
  const stored = safeParseProfile(window.localStorage.getItem(STORAGE_KEY));
  return stored ?? defaultProfile;
}

export function saveProfile(update: Partial<ProfileData>): ProfileData {
  if (typeof window === "undefined") {
    return { ...defaultProfile, ...update };
  }
  const next = { ...loadProfile(), ...update };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(PROFILE_EVENT));
  return next;
}

export function subscribeProfile(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(PROFILE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PROFILE_EVENT, handler);
  };
}

export function getProfileSnapshot() {
  return loadProfile();
}
