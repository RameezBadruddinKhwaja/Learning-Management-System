import { requireAuth } from "@/lib/auth/actions";
import { createClient } from "@/lib/supabase/server";
import { LessonViewer } from "@/components/lesson/lesson-viewer";
import { LessonSidebar } from "@/components/lesson/lesson-sidebar";
import { notFound, redirect } from "next/navigation";

export default async function LessonPage({
  params,
}: {
  params: { course: string; lesson: string };
}) {
  const user = await requireAuth();
  const supabase = await createClient();

  // Get course by slug
  const { data: course } = await supabase
    .from("courses")
    .select("id, title, slug")
    .eq("slug", params.course)
    .single();

  if (!course) {
    notFound();
  }

  // Check enrollment
  const { data: enrollment } = await supabase
    .from("enrollments")
    .select("*")
    .eq("user_id", user.id)
    .eq("course_id", course.id)
    .single();

  if (!enrollment) {
    redirect(`/course/${params.course}`);
  }

  // Get current lesson
  const { data: lesson } = await supabase
    .from("lessons")
    .select(`
      *,
      module:modules(
        *,
        course:courses(*)
      ),
      resources(*)
    `)
    .eq("id", params.lesson)
    .single();

  if (!lesson) {
    notFound();
  }

  // Get all modules and lessons for sidebar
  const { data: modules } = await supabase
    .from("modules")
    .select(`
      *,
      lessons(*)
    `)
    .eq("course_id", course.id)
    .order("order", { ascending: true });

  // Get lesson progress
  const { data: progress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", user.id)
    .eq("lesson_id", lesson.id)
    .single();

  return (
    <div className="h-screen flex overflow-hidden">
      <LessonSidebar
        modules={modules || []}
        currentLessonId={lesson.id}
        courseSlug={course.slug}
        userId={user.id}
      />
      <LessonViewer
        lesson={lesson}
        enrollment={enrollment}
        initialProgress={progress}
      />
    </div>
  );
}
