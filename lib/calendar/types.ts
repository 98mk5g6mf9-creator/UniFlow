export type CalendarView = "day" | "week" | "month" | "agenda" | "exams" | "workload";
export type EventType = "study" | "exam" | "deadline" | "review" | "group";
export type EventStatus = "planned" | "in_progress" | "done";
export type Priority = "low" | "medium" | "high";

export type UniFlowEvent = {
  id: string;
  title: string;

  type: EventType;
  status: EventStatus;
  priority: Priority;

  courseId?: string;
  courseName?: string;

  start: string; // ISO
  end: string;   // ISO
  allDay?: boolean;

  estimatedMinutes?: number;
  actualMinutes?: number;

  notes?: string;

  linkedNoteIds?: string[];
  groupId?: string;

  reminders?: { minutesBefore: number }[];

  createdAt: string;
  updatedAt: string;
};
