export type CommunityDiscussion = {
  id: string;
  title: string;
  summary: string;
  tag: string;
  activity: string;
  participants: string;
};

export type StudyHelpRequest = {
  id: string;
  title: string;
  summary: string;
  subject: string;
  urgency: string;
  replies: string;
};

export type CommunityContributor = {
  id: string;
  name: string;
  role: string;
  detail: string;
  score: string;
};

export type CommunityTopic = {
  label: string;
  activity: string;
};

export type CommunityCategory = {
  label: string;
  description: string;
};

export const featuredDiscussions: CommunityDiscussion[] = [
  {
    id: "fd-1",
    title: "Come state organizzando il ripasso pre-esame di Analisi II?",
    summary:
      "Thread curatoriale con schemi, materiali condivisi e consigli su come alternare teoria, esercizi e simulazioni.",
    tag: "Focus studio",
    activity: "42 interventi oggi",
    participants: "8 gruppi attivi",
  },
  {
    id: "fd-2",
    title: "Sessione collettiva per progettare una settimana di studio sostenibile",
    summary:
      "Discussione pratica per chi vuole distribuire lezioni, revisioni e community senza andare in overload.",
    tag: "Metodo",
    activity: "17 nuovi contributi",
    participants: "Milano · Bologna",
  },
  {
    id: "fd-3",
    title: "Raccolta di note e risorse affidabili per studenti del primo anno",
    summary:
      "Materiali ordinati per facolta, suggeriti dagli studenti piu attivi e aggiornati con feedback rapidi.",
    tag: "Risorse",
    activity: "Salvato da 126 studenti",
    participants: "4 facolta coinvolte",
  },
];

export const studyHelpRequests: StudyHelpRequest[] = [
  {
    id: "help-1",
    title: "Cerco confronto veloce su esercizi di Statistica",
    summary:
      "Bloccato sulla parte di distribuzioni. Mi servirebbe un check prima della simulazione di venerdi.",
    subject: "Statistica",
    urgency: "Oggi",
    replies: "6 risposte utili",
  },
  {
    id: "help-2",
    title: "Qualcuno condivide un setup efficace per i progetti di gruppo?",
    summary:
      "Sto cercando un flusso pratico tra task, revisioni e incontri per evitare caos nelle consegne.",
    subject: "Project workflow",
    urgency: "Questa settimana",
    replies: "11 suggerimenti",
  },
  {
    id: "help-3",
    title: "Feedback su piano studio per sessione breve",
    summary:
      "Ho tre esami ravvicinati e vorrei capire come distribuire ripassi, sonno e community senza perdere ritmo.",
    subject: "Pianificazione",
    urgency: "Domani",
    replies: "9 feedback",
  },
];

export const topContributors: CommunityContributor[] = [
  {
    id: "tc-1",
    name: "Marta",
    role: "Design del Prodotto",
    detail: "Condivide recap chiari e thread ben moderati.",
    score: "88 punti",
  },
  {
    id: "tc-2",
    name: "Luca",
    role: "Ingegneria Informatica",
    detail: "Aiuta con schemi, esercizi e review di metodo.",
    score: "81 punti",
  },
  {
    id: "tc-3",
    name: "Sara",
    role: "Economia",
    detail: "Tiene vive le discussioni su planning e case study.",
    score: "76 punti",
  },
];

export const trendingTopics: CommunityTopic[] = [
  { label: "Analisi II", activity: "In crescita" },
  { label: "Sessione estiva", activity: "Molto attiva" },
  { label: "Gruppi progetto", activity: "12 thread aperti" },
  { label: "Metodi di ripasso", activity: "Trend settimanale" },
  { label: "Stanze campus", activity: "Nuove attivazioni" },
];

export const communityCategories: CommunityCategory[] = [
  {
    label: "STEM",
    description: "Problemi, prove, laboratori e materiali condivisi.",
  },
  {
    label: "Business",
    description: "Case study, appunti, gruppi revisione e planning.",
  },
  {
    label: "Creativo",
    description: "Portfolio review, consegne e feedback di progetto.",
  },
  {
    label: "Scienze umane",
    description: "Discussioni sui testi, sintesi e supporto esami.",
  },
];
