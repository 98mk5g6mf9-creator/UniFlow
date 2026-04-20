import { defaultProfile, type ProfileData } from "./profile-default";

const STORAGE_KEY = "uniflow-profile";
const PROFILE_EVENT = "uniflow-profile-change";
let cachedProfileRaw: string | null | undefined;
let cachedProfileSnapshot: ProfileData = defaultProfile;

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
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedProfileRaw) {
    return cachedProfileSnapshot;
  }

  const stored = safeParseProfile(raw);
  cachedProfileRaw = raw;
  cachedProfileSnapshot = stored ? { ...defaultProfile, ...stored } : defaultProfile;
  return cachedProfileSnapshot;
}

export function saveProfile(update: Partial<ProfileData>): ProfileData {
  if (typeof window === "undefined") {
    return { ...defaultProfile, ...update };
  }
  const next = { ...loadProfile(), ...update };
  const raw = JSON.stringify(next);
  cachedProfileRaw = raw;
  cachedProfileSnapshot = next;
  window.localStorage.setItem(STORAGE_KEY, raw);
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
