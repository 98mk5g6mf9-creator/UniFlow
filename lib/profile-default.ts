export type ProfileData = {
  name: string;
  course: string;
  university: string;
  focus: string;
  streak: string;
  communityScore: string;
  universityId: string;
  courseId: string;
  universityCode: string;
  universityName: string;
  courseName: string;
  classNumber: string;
};

export const defaultProfile: ProfileData = {
  name: "Marta Rossi",
  course: "Design del Prodotto",
  university: "Politecnico di Milano",
  focus: "Product UX",
  streak: "12 giorni",
  communityScore: "88",
  universityId: "",
  courseId: "",
  universityCode: "",
  universityName: "Politecnico di Milano",
  courseName: "Design del Prodotto",
  classNumber: "",
};
