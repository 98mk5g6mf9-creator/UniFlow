"use client";

import { useCalendarModel } from "@/lib/calendar/store";
import CalendarTopBar from "./CalendarTopBar";
import CalendarGridStub from "./CalendarGridStub";

export default function CalendarShell() {
  const model = useCalendarModel();

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col">
      <CalendarTopBar model={model} />
      <div className="flex-1 overflow-auto p-4">
        <CalendarGridStub model={model} />
      </div>
    </div>
  );
}
