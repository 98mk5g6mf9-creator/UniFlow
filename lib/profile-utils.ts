import type { ProfileData } from "./profile-default";

export type ProfileBadgeId = "founder" | "cofounder" | "moderator";

export type ProfileBadge = {
  id: ProfileBadgeId;
  label: string;
};

export function getProfileCourse(profile: ProfileData) {
  return profile.courseName || profile.course;
}

export function getProfileDisplayName(profile: ProfileData) {
  const fullName = [profile.firstName, profile.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();
  return fullName || profile.name;
}

export function getProfileUniversity(profile: ProfileData) {
  return profile.universityName || profile.university;
}

export function getProfileStudyPath(profile: ProfileData) {
  return [getProfileUniversity(profile), getProfileCourse(profile)]
    .filter(Boolean)
    .join(" · ");
}

export function hasProfileStudyPath(profile: ProfileData) {
  return Boolean(profile.universityId || profile.courseId);
}

export function getProfileAcademicSubtitle(profile: ProfileData) {
  return [
    getProfileUniversity(profile),
    getProfileCourse(profile),
    profile.academicYear,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function getProfileInitials(profile: ProfileData) {
  const displayName = getProfileDisplayName(profile);

  return displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

const founderEmails = new Set(["marta.rossi@uniflow.app"]);
const cofounderEmails = new Set<string>([]);
const moderatorEmails = new Set(["marta.rossi@uniflow.app"]);

export function getProfileBadges(profile: ProfileData): ProfileBadge[] {
  const email = profile.email.trim().toLowerCase();
  const badges: ProfileBadge[] = [];

  if (founderEmails.has(email)) {
    badges.push({ id: "founder", label: "Founder" });
  }

  if (cofounderEmails.has(email)) {
    badges.push({ id: "cofounder", label: "Cofounder" });
  }

  if (moderatorEmails.has(email)) {
    badges.push({ id: "moderator", label: "Moderatore" });
  }

  return badges;
}
