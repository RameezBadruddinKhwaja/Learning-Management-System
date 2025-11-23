"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface EnrollButtonProps {
  courseId: string;
  price: number;
}

export function EnrollButton({ courseId, price }: EnrollButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleEnroll() {
    setIsLoading(true);

    try {
      // If price is 0, enroll directly
      if (price === 0) {
        const response = await fetch("/api/enrollments", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ course_id: courseId }),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Enrollment failed");
        }

        toast.success("Enrolled successfully!");
        router.refresh();
      } else {
        // TODO: Integrate with Stripe for paid courses
        toast.info("Payment integration coming soon!");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to enroll");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      className="w-full"
      size="lg"
      onClick={handleEnroll}
      disabled={isLoading}
    >
      {isLoading
        ? "Enrolling..."
        : price === 0
        ? "Enroll for Free"
        : "Enroll Now"}
    </Button>
  );
}
