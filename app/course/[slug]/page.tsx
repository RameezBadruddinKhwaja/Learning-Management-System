import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getUser, getUserProfile } from "@/lib/auth/actions";
import { Clock, Users, BarChart, BookOpen, Award, Play } from "lucide-react";
import { formatPrice, formatDuration } from "@/lib/utils";
import { EnrollButton } from "@/components/course/enroll-button";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function CoursePage({ params }: { params: { slug: string } }) {
  const supabase = await createClient();
  const user = await getUser();
  const profile = await getUserProfile();

  // Get course with all related data
  const { data: course, error } = await supabase
    .from("courses")
    .select(`
      *,
      instructor:users!instructor_id(id, full_name, avatar_url),
      modules(
        *,
        lessons(*)
      )
    `)
    .eq("slug", params.slug)
    .single();

  if (error || !course) {
    notFound();
  }

  // Check if user is enrolled
  let enrollment = null;
  if (user) {
    const { data } = await supabase
      .from("enrollments")
      .select("*")
      .eq("user_id", user.id)
      .eq("course_id", course.id)
      .single();

    enrollment = data;
  }

  // Get enrollment count
  const { count: enrollmentCount } = await supabase
    .from("enrollments")
    .select("*", { count: "exact", head: true })
    .eq("course_id", course.id);

  // Calculate total lessons
  const totalLessons = course.modules?.reduce(
    (sum: number, module: any) => sum + (module.lessons?.length || 0),
    0
  ) || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={profile} />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 capitalize">
                {course.category}
              </Badge>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl mb-6 text-blue-100">{course.description}</p>

              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{formatDuration(course.duration_minutes)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>{enrollmentCount || 0} students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BarChart className="w-5 h-5" />
                  <span className="capitalize">{course.level}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                {course.instructor.avatar_url && (
                  <Image
                    src={course.instructor.avatar_url}
                    alt={course.instructor.full_name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                )}
                <div>
                  <p className="text-sm text-blue-100">Instructor</p>
                  <p className="font-semibold">{course.instructor.full_name}</p>
                </div>
              </div>
            </div>

            <div className="bg-white text-gray-900 p-8 rounded-lg shadow-xl">
              <div className="mb-6">
                {course.thumbnail_url && (
                  <div className="relative w-full h-48 mb-4">
                    <Image
                      src={course.thumbnail_url}
                      alt={course.title}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                )}
                <div className="text-3xl font-bold mb-2">
                  {formatPrice(course.price)}
                </div>
              </div>

              {enrollment ? (
                <Button className="w-full" size="lg" asChild>
                  <a href={`/learn/${course.slug}/${course.modules?.[0]?.lessons?.[0]?.id || ""}`}>
                    <Play className="w-5 h-5 mr-2" />
                    {enrollment.progress > 0 ? "Continue Learning" : "Start Learning"}
                  </a>
                </Button>
              ) : (
                <EnrollButton courseId={course.id} price={course.price} />
              )}

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{totalLessons} lessons</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4" />
                  <span>Certificate of completion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold mb-6">Course Content</h2>

          <div className="space-y-4">
            {course.modules?.map((module: any, index: number) => (
              <Card key={module.id}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Module {index + 1}: {module.title}
                  </h3>
                  {module.description && (
                    <p className="text-gray-600 mb-4">{module.description}</p>
                  )}

                  <div className="space-y-2">
                    {module.lessons?.map((lesson: any) => (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded"
                      >
                        <div className="flex items-center space-x-3">
                          <Play className="w-4 h-4 text-gray-400" />
                          <span>{lesson.title}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{formatDuration(lesson.duration_minutes)}</span>
                          {lesson.is_preview && (
                            <Badge variant="outline">Preview</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
