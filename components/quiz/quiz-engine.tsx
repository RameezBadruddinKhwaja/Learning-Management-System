"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle, Clock, Award } from "lucide-react";
import { toast } from "sonner";

interface QuizEngineProps {
  quiz: any;
  userId: string;
}

export function QuizEngine({ quiz, userId }: QuizEngineProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [timeRemaining, setTimeRemaining] = useState(
    quiz.time_limit_minutes ? quiz.time_limit_minutes * 60 : null
  );
  const router = useRouter();

  const questions = quiz.questions || [];
  const totalQuestions = questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  function handleAnswer(questionId: string, answer: any) {
    setAnswers({
      ...answers,
      [questionId]: answer,
    });
  }

  function nextQuestion() {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function previousQuestion() {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  async function submitQuiz() {
    try {
      // Calculate score
      let totalScore = 0;
      let earnedScore = 0;

      questions.forEach((q: any) => {
        totalScore += q.points;
        const userAnswer = answers[q.id];
        const correctAnswer = q.correct_answer;

        if (q.question_type === "multiple_choice" || q.question_type === "true_false") {
          if (userAnswer === correctAnswer) {
            earnedScore += q.points;
          }
        }
      });

      const scorePercentage = Math.round((earnedScore / totalScore) * 100);
      const passed = scorePercentage >= quiz.passing_score;

      // Save quiz attempt
      const response = await fetch("/api/quiz/attempts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quiz_id: quiz.id,
          score: scorePercentage,
          passed,
          answers,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit quiz");
      }

      setResults({
        score: scorePercentage,
        passed,
        earnedScore,
        totalScore,
      });
      setIsSubmitted(true);

      if (passed) {
        toast.success("Congratulations! You passed the quiz!");
      } else {
        toast.error(`You scored ${scorePercentage}%. Keep practicing!`);
      }
    } catch (error) {
      toast.error("Failed to submit quiz");
      console.error(error);
    }
  }

  if (isSubmitted && results) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Quiz Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            {results.passed ? (
              <CheckCircle2 className="w-20 h-20 text-green-600 mx-auto mb-4" />
            ) : (
              <XCircle className="w-20 h-20 text-red-600 mx-auto mb-4" />
            )}

            <h2 className="text-4xl font-bold mb-2">{results.score}%</h2>
            <p className="text-lg text-gray-600 mb-6">
              {results.earnedScore} / {results.totalScore} points
            </p>

            {results.passed ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-green-800 font-semibold">
                  Congratulations! You passed the quiz!
                </p>
                <p className="text-sm text-green-600 mt-1">
                  Passing score: {quiz.passing_score}%
                </p>
              </div>
            ) : (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800 font-semibold">
                  You need {quiz.passing_score}% to pass
                </p>
                <p className="text-sm text-red-600 mt-1">
                  Keep practicing and try again!
                </p>
              </div>
            )}

            <div className="space-x-4">
              <Button onClick={() => window.location.reload()}>
                Retake Quiz
              </Button>
              <Button variant="outline" onClick={() => router.back()}>
                Back to Course
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{quiz.title}</CardTitle>
            {timeRemaining && (
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>
                  {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, "0")}
                </span>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="mb-2" />
          <p className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {totalQuestions}
          </p>
        </CardContent>
      </Card>

      {/* Question */}
      {question && (
        <Card className="quiz-question">
          <CardHeader>
            <CardTitle className="text-lg">
              {currentQuestion + 1}. {question.question_text}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {question.question_type === "multiple_choice" && (
              <RadioGroup
                value={answers[question.id] || ""}
                onValueChange={(value) => handleAnswer(question.id, value)}
              >
                {question.options?.map((option: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {question.question_type === "true_false" && (
              <RadioGroup
                value={answers[question.id] || ""}
                onValueChange={(value) => handleAnswer(question.id, value)}
              >
                <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                  <RadioGroupItem value="true" id="true" />
                  <Label htmlFor="true" className="flex-1 cursor-pointer">
                    True
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded hover:bg-gray-50">
                  <RadioGroupItem value="false" id="false" />
                  <Label htmlFor="false" className="flex-1 cursor-pointer">
                    False
                  </Label>
                </div>
              </RadioGroup>
            )}
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={previousQuestion}
          disabled={currentQuestion === 0}
        >
          Previous
        </Button>

        {currentQuestion === totalQuestions - 1 ? (
          <Button onClick={submitQuiz}>
            Submit Quiz
          </Button>
        ) : (
          <Button onClick={nextQuestion}>
            Next
          </Button>
        )}
      </div>
    </div>
  );
}
