export type University = {
  id: string;
  name: string;
  city: string;
  students: string;
};

export type Course = {
  id: string;
  name: string;
  area: string;
  semesters: number;
};

export type ChatMessage = {
  id: string;
  author: string;
  role: string;
  text: string;
  time: string;
};

export const universities: University[] = [
  {
    id: "polimi",
    name: "Politecnico di Milano",
    city: "Milano",
    students: "48k",
  },
  { id: "bologna", name: "Universita di Bologna", city: "Bologna", students: "85k" },
  { id: "padova", name: "Universita di Padova", city: "Padova", students: "62k" },
  { id: "sapienza", name: "La Sapienza", city: "Roma", students: "110k" },
];

export const courses: Course[] = [
  { id: "ingegneria", name: "Ingegneria Informatica", area: "STEM", semesters: 6 },
  { id: "economia", name: "Economia e Management", area: "Business", semesters: 6 },
  { id: "design", name: "Design del Prodotto", area: "Creativo", semesters: 6 },
  { id: "psicologia", name: "Psicologia", area: "Sociale", semesters: 6 },
];

export const weekSchedule = [
  {
    day: "Lun",
    focus: "Analisi + laboratorio",
    slots: [
      { time: "09:00", title: "Lezione Analisi II" },
      { time: "11:30", title: "Review esercizi" },
      { time: "16:00", title: "Laboratorio" },
    ],
  },
  {
    day: "Mar",
    focus: "Progetto + community",
    slots: [
      { time: "10:00", title: "Sprint progetto" },
      { time: "14:30", title: "Sessione studio" },
      { time: "18:00", title: "Chat globale" },
    ],
  },
  {
    day: "Mer",
    focus: "Micro-step + quiz",
    slots: [
      { time: "09:30", title: "Ripasso" },
      { time: "13:00", title: "Quiz autovalutazione" },
      { time: "17:00", title: "Gruppo corso" },
    ],
  },
  {
    day: "Gio",
    focus: "Focus profondo",
    slots: [
      { time: "08:30", title: "Studio senza notifiche" },
      { time: "12:00", title: "Mock exam" },
      { time: "16:30", title: "Recap personale" },
    ],
  },
  {
    day: "Ven",
    focus: "Allineamento + planning",
    slots: [
      { time: "09:00", title: "Revisione note" },
      { time: "12:30", title: "Planner settimana" },
      { time: "15:00", title: "Chat universita" },
    ],
  },
];

export const globalChat: ChatMessage[] = [
  {
    id: "g1",
    author: "Giulia",
    role: "Design",
    text: "Qualcuno ha un template per presentazioni?",
    time: "09:18",
  },
  {
    id: "g2",
    author: "Luca",
    role: "Ingegneria",
    text: "Sto facendo un recap di Analisi, condivido appunti tra poco.",
    time: "09:42",
  },
  {
    id: "g3",
    author: "Sara",
    role: "Economia",
    text: "Gruppo studio oggi alle 18:00, chi si unisce?",
    time: "10:05",
  },
];

export const universityChats: Record<string, ChatMessage[]> = {
  polimi: [
    {
      id: "u1",
      author: "Marco",
      role: "Meccanica",
      text: "Aula per esercitazioni di Fisica aggiornata?",
      time: "11:02",
    },
    {
      id: "u2",
      author: "Elisa",
      role: "Bio",
      text: "Caffe veloce prima di Algebra?",
      time: "11:18",
    },
  ],
  bologna: [
    {
      id: "u3",
      author: "Paolo",
      role: "Storia",
      text: "Ho caricato i riassunti di Storia moderna.",
      time: "09:51",
    },
  ],
  padova: [
    {
      id: "u4",
      author: "Chiara",
      role: "Psicologia",
      text: "Nuovo orario per laboratorio da lunedi.",
      time: "08:44",
    },
  ],
  sapienza: [
    {
      id: "u5",
      author: "Davide",
      role: "Giurisprudenza",
      text: "Sessione di ripasso domani alle 17.",
      time: "12:20",
    },
  ],
};

export const courseChats: Record<string, ChatMessage[]> = {
  ingegneria: [
    {
      id: "c1",
      author: "Vera",
      role: "Secondo anno",
      text: "Esercizi di algoritmi, chi vuole una review?",
      time: "15:02",
    },
  ],
  economia: [
    {
      id: "c2",
      author: "Nico",
      role: "Primo anno",
      text: "Cercasi gruppo per marketing case study.",
      time: "16:11",
    },
  ],
  design: [
    {
      id: "c3",
      author: "Marta",
      role: "Terzo anno",
      text: "Sto preparando i mockup del progetto finale.",
      time: "17:26",
    },
  ],
  psicologia: [
    {
      id: "c4",
      author: "Filippo",
      role: "Tutor",
      text: "Reminder: test statistica venerdi.",
      time: "13:50",
    },
  ],
};

export { defaultProfile as profile } from "./profile-default";

export const settings = [
  { id: "s1", title: "Notifiche smart", description: "Silenzia durante focus time." },
  { id: "s2", title: "Modalita esame", description: "Blocca le distrazioni per 90 minuti." },
  { id: "s3", title: "Backup note", description: "Sync automatico ogni sera." },
];


export const globalNotes = [
  {
    id: "note-1",
    title: "Analisi 1 — Integrali: tecniche + esempi",
    course: "Analisi 1",
    topic: "Integrali",
    tags: ["teoria", "esercizi"],
    content: "• Sostituzione\n• Parti\n• Fratti semplici\n\nEsempi: ∫x e^x dx, ∫(2x)/(x^2+1) dx ...",
    author: "Community UniFlow",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
  },
  {
    id: "note-2",
    title: "Economia Aziendale — Bilancio in 10 punti",
    course: "Economia Aziendale",
    topic: "Bilancio",
    tags: ["riassunto"],
    content: "1) Stato patrimoniale\n2) Conto economico\n3) Principio di competenza ...",
    author: "Community UniFlow",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 7,
  },
];
