"use client";

import { cn } from "../../lib/utils";
import type {
  ExamDifficulty,
  ExamPlanTopic,
} from "../../lib/calendar-onboarding-store";

const difficultyOptions: ExamDifficulty[] = ["easy", "medium", "hard"];

type TopicDifficultyEditorProps = {
  topics: ExamPlanTopic[];
  onChange: (topics: ExamPlanTopic[]) => void;
};

export default function TopicDifficultyEditor({
  topics,
  onChange,
}: TopicDifficultyEditorProps) {
  const updateTopic = (
    topicId: string,
    updater: (topic: ExamPlanTopic) => ExamPlanTopic
  ) => {
    onChange(topics.map((topic) => (topic.id === topicId ? updater(topic) : topic)));
  };

  return (
    <div className="space-y-3">
      {topics.map((topic, index) => (
        <div
          key={topic.id}
          className="rounded-[26px] border border-ink/10 bg-paper/80 p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                Topic {index + 1}
              </p>
              <input
                value={topic.name}
                onChange={(event) =>
                  updateTopic(topic.id, (current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                className="mt-2 w-full rounded-[18px] border border-ink/10 bg-surface px-3 py-2.5 text-sm text-ink outline-none transition focus:border-accent"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {difficultyOptions.map((difficulty) => (
              <button
                key={difficulty}
                type="button"
                onClick={() =>
                  updateTopic(topic.id, (current) => ({
                    ...current,
                    difficulty,
                  }))
                }
                className={cn(
                  "rounded-full border px-3 py-2 text-sm transition",
                  topic.difficulty === difficulty
                    ? "border-accent/20 bg-accent/10 text-ink"
                    : "border-ink/10 bg-surface text-muted hover:text-ink"
                )}
              >
                {difficulty}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                updateTopic(topic.id, (current) => ({
                  ...current,
                  priority: !current.priority,
                }))
              }
              className={cn(
                "rounded-full border px-3 py-2 text-sm transition",
                topic.priority
                  ? "border-accent/20 bg-accent/10 text-ink"
                  : "border-ink/10 bg-surface text-muted hover:text-ink"
              )}
            >
              Priority topic
            </button>
            <button
              type="button"
              onClick={() =>
                updateTopic(topic.id, (current) => ({
                  ...current,
                  mandatory: !current.mandatory,
                }))
              }
              className={cn(
                "rounded-full border px-3 py-2 text-sm transition",
                topic.mandatory
                  ? "border-accent/20 bg-accent/10 text-ink"
                  : "border-ink/10 bg-surface text-muted hover:text-ink"
              )}
            >
              Mandatory
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
