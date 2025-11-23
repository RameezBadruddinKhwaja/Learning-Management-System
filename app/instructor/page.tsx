import { requireRole } from "@/lib/auth/actions";
import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/shared/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Users, BookOpen, TrendingUp, Plus } from "lucide-react";
import Link from "next/link";

export default async function InstructorDashboard() {
  const profile = await requireRole("instructor");
  const supabase = await createClient();

  // Get instructor's courses
  const { data: courses } = await supabase
    .from("courses")
    .select(`
      *,
      enrollments(count)
    `)
    .eq("instructor_id", profile.id)
    .order("created_at", { ascending: false });

  // Calculate total students
  const totalStudents = courses?.reduce((sum, course: any) => {
    return sum + (course.enrollments?.[0]?.count || 0);
  }, 0) || 0;

  // Calculate total revenue (simplified)
  const totalRevenue = courses?.reduce((sum, course: any) => {
    const enrollmentCount = course.enrollments?.[0]?.count || 0;
    return sum + (course.price * enrollmentCount);
  }, 0) || 0;

  const publishedCourses = courses?.filter((c) => c.is_published).length || 0;
  const draftCourses = courses?.filter((c) => !c.is_published).length || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={profile} />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Instructor Dashboard</h1>
            <p className="text-gray-600">Manage your courses and track your performance</p>
          </div>
          <Button asChild>
            <Link href="/instructor/courses/new">
              <Plus className="w-4 h-4 mr-2" />
              Create Course
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${totalRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                From {totalStudents} enrollments
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStudents}</div>
              <p className="text-xs text-muted-foreground">
                Across all courses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Published Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{publishedCourses}</div>
              <p className="text-xs text-muted-foreground">
                {draftCourses} in draft
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Students/Course</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {courses?.length ? Math.round(totalStudents / courses.length) : 0}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Courses List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {courses && courses.length > 0 ? (
              <div className="space-y-4">
                {courses.map((course: any) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-semibold">{course.title}</h3>
                        {course.is_published ? (
                          <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                            Published
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded">
                            Draft
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {course.enrollments?.[0]?.count || 0} students • ${course.price}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/instructor/courses/${course.id}/edit`}>
                          Edit
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/course/${course.slug}`}>
                          View
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-semibold mb-2">No courses yet</h3>
                <p className="text-gray-600 mb-4">
                  Create your first course to start teaching
                </p>
                <Button asChild>
                  <Link href="/instructor/courses/new">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Course
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
