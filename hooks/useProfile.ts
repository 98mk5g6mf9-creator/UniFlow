"use client";

import { useSyncExternalStore } from "react";
import { defaultProfile } from "../lib/profile-default";
import { getProfileSnapshot, subscribeProfile } from "../lib/profile-store";

export function useProfile() {
  return useSyncExternalStore(
    subscribeProfile,
    getProfileSnapshot,
    () => defaultProfile
  );
}
