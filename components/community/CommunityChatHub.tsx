"use client";

import { useMemo, useState } from "react";
import { useProfile } from "../../hooks/useProfile";
import { useUniversityCourseAutocomplete } from "../forms/useUniversityCourseAutocomplete";
import {
  courseChats,
  courses,
  globalChat,
  type ChatMessage,
  universities,
  universityChats,
} from "../../lib/mock-data";
import CommunityContextPanel from "./CommunityContextPanel";
import CommunityLiveRooms from "./CommunityLiveRooms";
import CommunityMessageThread from "./CommunityMessageThread";

type ChatScope = "global" | "university" | "course";

type ChatRoom = {
  key: string;
  title: string;
  subtitle: string;
  detail: string;
  messages: ChatMessage[];
};

const scopeOptions: Array<{ id: ChatScope; label: string; helper: string }> = [
  { id: "global", label: "Globale", helper: "Feed condiviso tra tutti gli studenti." },
  { id: "university", label: "Universita", helper: "Chat dedicata al tuo ateneo." },
  { id: "course", label: "Corso", helper: "Discussioni operative sul corso scelto." },
];

function isKnownUniversity(id: string) {
  return universities.some((university) => university.id === id);
}

function isKnownCourse(id: string) {
  return courses.some((course) => course.id === id);
}

function buildRoom(
  scope: ChatScope,
  universityId: string,
  universityName: string,
  courseId: string,
  courseName: string,
  customMessages: Record<string, ChatMessage[]>
): ChatRoom {
  if (scope === "university") {
    const university = universities.find((item) => item.id === universityId);
    const key = `university:${universityId}`;

    return {
      key,
      title: university?.name ?? universityName ?? "Chat Universita",
      subtitle: university
        ? `Chat dell'ateneo per avvisi, supporto locale e vita campus a ${university.city}.`
        : "Chat dell'ateneo per avvisi, supporto locale e informazioni utili.",
      detail: university
        ? `${university.city} · ${university.students} studenti`
        : "Contesto universitario attivo",
      messages: [...(universityChats[universityId] ?? []), ...(customMessages[key] ?? [])],
    };
  }

  if (scope === "course") {
    const course = courses.find((item) => item.id === courseId);
    const key = `course:${courseId}`;

    return {
      key,
      title: course?.name ?? courseName ?? "Chat Corso",
      subtitle: "Chat del corso per materiali, esercizi, sessioni e coordinamento rapido.",
      detail: course
        ? `${course.area} · ${course.semesters} semestri`
        : "Contesto corso attivo",
      messages: [...(courseChats[courseId] ?? []), ...(customMessages[key] ?? [])],
    };
  }

  return {
    key: "global",
    title: "Chat Globale",
    subtitle: "Spazio condiviso per richieste veloci, risorse e discussioni aperte.",
    detail: "Tutti gli atenei · conversazione comune",
    messages: [...globalChat, ...(customMessages.global ?? [])],
  };
}

export default function CommunityChatHub() {
  const profile = useProfile();
  const [scope, setScope] = useState<ChatScope>("global");
  const [selectedUniversityId, setSelectedUniversityId] = useState(
    isKnownUniversity(profile.universityId) ? profile.universityId : universities[0].id
  );
  const [selectedCourseId, setSelectedCourseId] = useState(
    isKnownCourse(profile.courseId) ? profile.courseId : courses[0].id
  );
  const [draftMessage, setDraftMessage] = useState("");
  const [sentMessages, setSentMessages] = useState<Record<string, ChatMessage[]>>({});
  const [selectedUniversityName, setSelectedUniversityName] = useState(
    profile.universityName ||
      universities.find((item) => item.id === selectedUniversityId)?.name ||
      ""
  );
  const [selectedCourseName, setSelectedCourseName] = useState(
    profile.courseName || courses.find((item) => item.id === selectedCourseId)?.name || ""
  );

  const {
    courseOptions,
    courseQuery,
    handleCourseQueryChange,
    handleCourseSelect,
    handleUniversityQueryChange,
    handleUniversitySelect,
    helper,
    loadingCourses,
    loadingUniversities,
    selectedCourse: selectedCourseSearch,
    selectedUniversity: selectedUniversitySearch,
    universityOptions,
    universityQuery,
  } = useUniversityCourseAutocomplete({
    initialSelection: {
      universityId: selectedUniversityId,
      universityName: selectedUniversityName,
      universityCode: selectedUniversityId,
      courseId: selectedCourseId,
      courseName: selectedCourseName,
    },
    onSelectionChange: (selection) => {
      if (selection.universityId) {
        setSelectedUniversityId(selection.universityId);
      }
      if (selection.universityName) {
        setSelectedUniversityName(selection.universityName);
      }
      setSelectedCourseId(selection.courseId);
      setSelectedCourseName(selection.courseName);
    },
  });

  const activeRoom = useMemo(
    () =>
      buildRoom(
        scope,
        selectedUniversityId,
        selectedUniversityName,
        selectedCourseId,
        selectedCourseName,
        sentMessages
      ),
    [
      scope,
      selectedUniversityId,
      selectedUniversityName,
      selectedCourseId,
      selectedCourseName,
      sentMessages,
    ]
  );

  const selectedUniversity =
    universities.find((item) => item.id === selectedUniversityId) ?? null;
  const selectedCourse = courses.find((item) => item.id === selectedCourseId) ?? null;

  const sendMessage = () => {
    const text = draftMessage.trim();
    if (!text) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `${activeRoom.key}-${Date.now()}`,
      author: "Tu",
      role: "Studente UniFlow",
      text,
      time: new Date().toLocaleTimeString("it-IT", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setSentMessages((current) => ({
      ...current,
      [activeRoom.key]: [...(current[activeRoom.key] ?? []), newMessage],
    }));
    setDraftMessage("");
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_320px]">
        <section className="flex min-h-[760px] flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-surface-strong/96 shadow-soft">
          <header className="border-b border-ink/8 px-6 py-5 md:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted">
                  Community
                </p>
                <div>
                  <h1 className="font-display text-3xl text-ink md:text-[2.35rem]">
                    {activeRoom.title}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                    {activeRoom.subtitle}
                  </p>
                </div>
              </div>
              <div className="rounded-full border border-ink/10 bg-paper px-4 py-2 text-sm text-ink">
                {activeRoom.detail}
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-5 md:px-6">
            <CommunityMessageThread messages={activeRoom.messages} />
          </div>

          <div className="border-t border-ink/8 bg-surface px-4 py-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <div className="rounded-[1.7rem] border border-ink/10 bg-paper p-2 shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <label className="min-w-0 flex-1">
                    <span className="sr-only">Scrivi un messaggio</span>
                    <textarea
                      value={draftMessage}
                      onChange={(event) => setDraftMessage(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" && !event.shiftKey) {
                          event.preventDefault();
                          sendMessage();
                        }
                      }}
                      rows={1}
                      placeholder={`Scrivi in ${activeRoom.title.toLowerCase()}...`}
                      className="min-h-[52px] w-full resize-none bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={sendMessage}
                    className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-paper transition hover:bg-accent-strong"
                  >
                    Invia
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CommunityContextPanel
          activeTitle={activeRoom.title}
          activeDetail={activeRoom.detail}
          profileSummary={`${selectedUniversity?.name ?? selectedUniversityName} · ${selectedCourse?.name ?? selectedCourseName ?? "Nessun corso"}`}
          helper={helper}
          scope={scope}
          scopeOptions={scopeOptions}
          onScopeChange={setScope}
          universityQuery={universityQuery}
          onUniversityQueryChange={handleUniversityQueryChange}
          universityOptions={universityOptions}
          selectedUniversityId={selectedUniversitySearch?.id ?? selectedUniversityId}
          onUniversitySelect={handleUniversitySelect}
          loadingUniversities={loadingUniversities}
          courseQuery={courseQuery}
          onCourseQueryChange={handleCourseQueryChange}
          courseOptions={courseOptions}
          selectedCourseId={selectedCourseSearch?.id ?? selectedCourseId}
          onCourseSelect={handleCourseSelect}
          loadingCourses={loadingCourses}
        />
      </div>

      <CommunityLiveRooms />
    </div>
  );
}
