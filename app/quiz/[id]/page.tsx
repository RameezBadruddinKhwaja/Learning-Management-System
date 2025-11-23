import { requireAuth } from "@/lib/auth/actions";
import { createClient } from "@/lib/supabase/server";
import { QuizEngine } from "@/components/quiz/quiz-engine";
import { notFound } from "next/navigation";

export default async function QuizPage({ params }: { params: { id: string } }) {
  const user = await requireAuth();
  const supabase = await createClient();

  // Get quiz with questions
  const { data: quiz, error } = await supabase
    .from("quizzes")
    .select(`
      *,
      questions(*)
    `)
    .eq("id", params.id)
    .single();

  if (error || !quiz) {
    notFound();
  }

  // Verify user has access (enrolled in course)
  if (quiz.course_id) {
    const { data: enrollment } = await supabase
      .from("enrollments")
      .select("*")
      .eq("user_id", user.id)
      .eq("course_id", quiz.course_id)
      .single();

    if (!enrollment) {
      notFound();
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <QuizEngine quiz={quiz} userId={user.id} />
      </div>
    </div>
  );
}
