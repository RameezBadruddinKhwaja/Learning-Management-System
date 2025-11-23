import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, Users, BarChart } from "lucide-react";
import { formatPrice, formatDuration } from "@/lib/utils";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course & {
    enrollment_count?: number;
    progress?: number;
  };
  showProgress?: boolean;
}

export function CourseCard({ course, showProgress = false }: CourseCardProps) {
  return (
    <Link href={`/course/${course.slug}`}>
      <Card className="course-card h-full">
        <div className="relative w-full h-48 bg-gray-200">
          {course.thumbnail_url ? (
            <Image
              src={course.thumbnail_url}
              alt={course.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600">
              <span className="text-white text-4xl font-bold">
                {course.title.charAt(0)}
              </span>
            </div>
          )}
        </div>

        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <Badge variant="secondary" className="capitalize">
              {course.level}
            </Badge>
            <span className="text-lg font-bold text-blue-600">
              {formatPrice(course.price)}
            </span>
          </div>
          <h3 className="text-xl font-semibold line-clamp-2">{course.title}</h3>
          {course.instructor && (
            <p className="text-sm text-gray-600">
              {course.instructor.full_name}
            </p>
          )}
        </CardHeader>

        <CardContent>
          <p className="text-gray-600 text-sm line-clamp-2">
            {course.description}
          </p>
        </CardContent>

        <CardFooter className="flex-col items-start space-y-3">
          {showProgress && typeof course.progress === 'number' && (
            <div className="w-full">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">Progress</span>
                <span className="text-xs font-semibold">{course.progress}%</span>
              </div>
              <Progress value={course.progress} />
            </div>
          )}

          <div className="flex items-center justify-between w-full text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(course.duration_minutes)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{course.enrollment_count || 0} students</span>
            </div>
            <div className="flex items-center space-x-1">
              <BarChart className="w-4 h-4" />
              <span className="capitalize">{course.level}</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
