import { requireAuth } from "@/lib/auth/actions";
import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/shared/navbar";
import { CourseCard } from "@/components/course/course-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Award, Clock, TrendingUp } from "lucide-react";

export default async function StudentDashboard() {
  const user = await requireAuth();
  const supabase = await createClient();

  // Get user profile
  const { data: profile } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  // Get enrollments with course details
  const { data: enrollments } = await supabase
    .from("enrollments")
    .select(`
      *,
      course:courses(
        *,
        instructor:users!instructor_id(id, full_name, avatar_url)
      )
    `)
    .eq("user_id", user.id)
    .order("enrolled_at", { ascending: false });

  // Get certificates
  const { data: certificates } = await supabase
    .from("certificates")
    .select("*")
    .eq("user_id", user.id);

  // Calculate total learning hours
  const { data: lessonProgress } = await supabase
    .from("lesson_progress")
    .select("watched_duration")
    .eq("user_id", user.id)
    .eq("completed", true);

  const totalMinutes = lessonProgress?.reduce(
    (sum, lp) => sum + (lp.watched_duration || 0),
    0
  ) || 0;
  const totalHours = Math.floor(totalMinutes / 60);

  const inProgressCourses = enrollments?.filter((e) => e.status === "active" && e.progress < 100) || [];
  const completedCourses = enrollments?.filter((e) => e.status === "completed" || e.progress === 100) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={profile} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Learning Dashboard</h1>
          <p className="text-gray-600">Track your progress and continue learning</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{enrollments?.length || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedCourses.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Learning Hours</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalHours}h</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Certificates</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{certificates?.length || 0}</div>
            </CardContent>
          </Card>
        </div>

        {/* In Progress Courses */}
        {inProgressCourses.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Continue Learning</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inProgressCourses.map((enrollment) => (
                <CourseCard
                  key={enrollment.id}
                  course={{
                    ...enrollment.course,
                    progress: enrollment.progress,
                  }}
                  showProgress
                />
              ))}
            </div>
          </div>
        )}

        {/* Completed Courses */}
        {completedCourses.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Completed Courses</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedCourses.map((enrollment) => (
                <CourseCard
                  key={enrollment.id}
                  course={{
                    ...enrollment.course,
                    progress: enrollment.progress,
                  }}
                  showProgress
                />
              ))}
            </div>
          </div>
        )}

        {enrollments?.length === 0 && (
          <Card className="p-12 text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold mb-2">No courses yet</h3>
            <p className="text-gray-600 mb-4">
              Start your learning journey by enrolling in a course
            </p>
            <a
              href="/"
              className="inline-block px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Browse Courses
            </a>
          </Card>
        )}
      </div>
    </div>
  );
}
