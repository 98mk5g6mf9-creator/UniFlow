"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Search } from "lucide-react";
import MonthGrid from "./MonthGrid";

export default function CalendarShell() {
  return (
    <div className="grid h-[calc(100vh-64px)] grid-cols-[280px_1fr] bg-gray-50">
      {/* Sidebar */}
      <aside className="border-r bg-white p-5">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            <Input placeholder="Cerca…" className="pl-9 rounded-2xl" />
          </div>
          <Button size="icon" className="rounded-2xl" aria-label="Aggiungi">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <Separator className="my-5" />

        <div className="space-y-2">
          <div className="text-sm font-semibold">Prossimi</div>
          <ScrollArea className="h-[calc(100vh-220px)] pr-3">
            <div className="space-y-2 text-sm opacity-70">
              (qui agganciamo i tuoi eventi dopo)
            </div>
          </ScrollArea>
        </div>
      </aside>

      {/* Main */}
      <main className="p-7">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-3xl font-semibold tracking-tight">Calendario</div>

          <div className="flex items-center gap-2">
            <Button variant="outline" className="rounded-2xl">Oggi</Button>
            <Tabs defaultValue="month">
              <TabsList className="rounded-2xl">
                <TabsTrigger value="month" className="rounded-2xl">Mese</TabsTrigger>
                <TabsTrigger value="week" className="rounded-2xl">Settimana</TabsTrigger>
                <TabsTrigger value="day" className="rounded-2xl">Giorno</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <MonthGrid />
      </main>
    </div>
  );
}
