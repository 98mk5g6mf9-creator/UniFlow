export type ProfileData = {
  name: string;
  firstName: string;
  lastName: string;
  avatarUrl: string;
  course: string;
  university: string;
  academicYear: string;
  email: string;
  city: string;
  campus: string;
  focus: string;
  streak: string;
  communityScore: string;
  universityId: string;
  courseId: string;
  universityCode: string;
  universityName: string;
  courseName: string;
  classNumber: string;
  appearancePreference: string;
  notificationsEnabled: boolean;
  focusRemindersEnabled: boolean;
  privacyLevel: string;
};

export const defaultProfile: ProfileData = {
  name: "Marta Rossi",
  firstName: "Marta",
  lastName: "Rossi",
  avatarUrl: "",
  course: "Design del Prodotto",
  university: "Politecnico di Milano",
  academicYear: "3 anno",
  email: "marta.rossi@uniflow.app",
  city: "Milano",
  campus: "Bovisa",
  focus: "Product UX",
  streak: "12 giorni",
  communityScore: "88",
  universityId: "",
  courseId: "",
  universityCode: "",
  universityName: "Politecnico di Milano",
  courseName: "Design del Prodotto",
  classNumber: "",
  appearancePreference: "Chiaro caldo",
  notificationsEnabled: true,
  focusRemindersEnabled: true,
  privacyLevel: "Standard",
};
