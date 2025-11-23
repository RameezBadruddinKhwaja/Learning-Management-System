"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ReactPlayer from "react-player";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Download, MessageSquare } from "lucide-react";
import { toast } from "sonner";

interface LessonViewerProps {
  lesson: any;
  enrollment: any;
  initialProgress: any;
}

export function LessonViewer({ lesson, enrollment, initialProgress }: LessonViewerProps) {
  const [isCompleted, setIsCompleted] = useState(initialProgress?.completed || false);
  const [watchedDuration, setWatchedDuration] = useState(initialProgress?.watched_duration || 0);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function markAsComplete() {
    setIsLoading(true);

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lesson_id: lesson.id,
          enrollment_id: enrollment.id,
          completed: true,
          watched_duration: lesson.duration_minutes,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update progress");
      }

      setIsCompleted(true);
      toast.success("Lesson marked as complete!");
      router.refresh();
    } catch (error) {
      toast.error("Failed to update progress");
    } finally {
      setIsLoading(false);
    }
  }

  function handleProgress(state: any) {
    const currentMinutes = Math.floor(state.playedSeconds / 60);
    if (currentMinutes > watchedDuration) {
      setWatchedDuration(currentMinutes);

      // Auto-save progress every minute
      fetch("/api/progress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lesson_id: lesson.id,
          enrollment_id: enrollment.id,
          completed: false,
          watched_duration: currentMinutes,
        }),
      });
    }
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Lesson Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
          {lesson.description && (
            <p className="text-gray-600">{lesson.description}</p>
          )}
        </div>

        {/* Video Player */}
        {lesson.content_type === "video" && lesson.video_url && (
          <div className="video-player-wrapper mb-6">
            <ReactPlayer
              url={lesson.video_url}
              width="100%"
              height="100%"
              controls
              onProgress={handleProgress}
              config={{
                file: {
                  attributes: {
                    controlsList: "nodownload",
                  },
                },
              }}
            />
          </div>
        )}

        {/* Text Content */}
        {lesson.content_type === "text" && lesson.text_content && (
          <Card className="mb-6">
            <CardContent className="p-8 prose max-w-none">
              <div dangerouslySetInnerHTML={{ __html: lesson.text_content }} />
            </CardContent>
          </Card>
        )}

        {/* Mark as Complete */}
        <div className="mb-6">
          {isCompleted ? (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-semibold">Lesson completed!</span>
            </div>
          ) : (
            <Button onClick={markAsComplete} disabled={isLoading}>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              {isLoading ? "Updating..." : "Mark as Complete"}
            </Button>
          )}
        </div>

        {/* Resources */}
        {lesson.resources && lesson.resources.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {lesson.resources.map((resource: any) => (
                  <a
                    key={resource.id}
                    href={resource.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100"
                  >
                    <div className="flex items-center space-x-3">
                      <Download className="w-4 h-4 text-gray-600" />
                      <span>{resource.title}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {(resource.file_size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Tutor */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageSquare className="w-5 h-5 mr-2" />
              Need Help? Ask AI Tutor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Get instant answers and explanations for this lesson content.
            </p>
            <Button variant="outline">
              Open AI Tutor
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
