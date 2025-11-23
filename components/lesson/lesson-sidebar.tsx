"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2, Circle, Lock, ChevronDown, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

interface LessonSidebarProps {
  modules: any[];
  currentLessonId: string;
  courseSlug: string;
  userId: string;
}

export function LessonSidebar({
  modules,
  currentLessonId,
  courseSlug,
  userId,
}: LessonSidebarProps) {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const supabase = createClient();

  useEffect(() => {
    // Expand the module containing the current lesson
    const currentModule = modules.find((m) =>
      m.lessons?.some((l: any) => l.id === currentLessonId)
    );
    if (currentModule) {
      setExpandedModules(new Set([currentModule.id]));
    }

    // Fetch completed lessons
    async function fetchProgress() {
      const { data } = await supabase
        .from("lesson_progress")
        .select("lesson_id")
        .eq("user_id", userId)
        .eq("completed", true);

      if (data) {
        setCompletedLessons(new Set(data.map((p) => p.lesson_id)));
      }
    }

    fetchProgress();
  }, [currentLessonId, modules, userId, supabase]);

  function toggleModule(moduleId: string) {
    const newExpanded = new Set(expandedModules);
    if (newExpanded.has(moduleId)) {
      newExpanded.delete(moduleId);
    } else {
      newExpanded.add(moduleId);
    }
    setExpandedModules(newExpanded);
  }

  return (
    <div className="lesson-sidebar w-80 bg-white border-r">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-lg">Course Content</h2>
      </div>

      <div className="overflow-y-auto">
        {modules.map((module, moduleIndex) => {
          const isExpanded = expandedModules.has(module.id);
          const completedCount = module.lessons?.filter((l: any) =>
            completedLessons.has(l.id)
          ).length || 0;

          return (
            <div key={module.id} className="border-b">
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 text-left"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-sm">
                    Module {moduleIndex + 1}: {module.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1">
                    {completedCount} / {module.lessons?.length || 0} completed
                  </p>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                )}
              </button>

              {isExpanded && (
                <div className="bg-gray-50">
                  {module.lessons?.map((lesson: any, lessonIndex: number) => {
                    const isCompleted = completedLessons.has(lesson.id);
                    const isCurrent = lesson.id === currentLessonId;

                    return (
                      <Link
                        key={lesson.id}
                        href={`/learn/${courseSlug}/${lesson.id}`}
                        className={`block px-4 py-3 pl-8 hover:bg-gray-100 ${
                          isCurrent ? "bg-blue-50 border-l-4 border-blue-600" : ""
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          ) : lesson.is_preview ? (
                            <Circle className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          ) : (
                            <Lock className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          )}
                          <div className="flex-1">
                            <p className={`text-sm ${isCurrent ? "font-semibold text-blue-600" : ""}`}>
                              {lesson.title}
                            </p>
                            <p className="text-xs text-gray-600 mt-0.5">
                              {lesson.duration_minutes} min
                            </p>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
