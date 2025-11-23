export interface User {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  role: 'student' | 'instructor' | 'admin'
  created_at: string
  updated_at: string
}

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  thumbnail_url?: string
  instructor_id: string
  instructor?: User
  price: number
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
  duration_minutes: number
  is_published: boolean
  created_at: string
  updated_at: string
  enrollment_count?: number
  rating?: number
  modules?: Module[]
}

export interface Module {
  id: string
  course_id: string
  title: string
  description?: string
  order: number
  created_at: string
  updated_at: string
  lessons?: Lesson[]
}

export interface Lesson {
  id: string
  module_id: string
  title: string
  description?: string
  content_type: 'video' | 'text' | 'quiz'
  video_url?: string
  text_content?: string
  duration_minutes: number
  order: number
  is_preview: boolean
  resources?: Resource[]
  created_at: string
  updated_at: string
}

export interface Resource {
  id: string
  lesson_id: string
  title: string
  file_url: string
  file_type: string
  file_size: number
  created_at: string
}

export interface Quiz {
  id: string
  lesson_id?: string
  course_id?: string
  title: string
  description?: string
  passing_score: number
  time_limit_minutes?: number
  created_at: string
  updated_at: string
  questions?: Question[]
}

export interface Question {
  id: string
  quiz_id: string
  question_text: string
  question_type: 'multiple_choice' | 'true_false' | 'coding'
  options?: string[]
  correct_answer: string | string[]
  explanation?: string
  points: number
  order: number
  created_at: string
}

export interface QuizAttempt {
  id: string
  quiz_id: string
  user_id: string
  score: number
  passed: boolean
  answers: Record<string, any>
  started_at: string
  completed_at?: string
}

export interface Enrollment {
  id: string
  user_id: string
  course_id: string
  status: 'active' | 'completed' | 'expired'
  progress: number
  enrolled_at: string
  completed_at?: string
  last_accessed_at?: string
  course?: Course
}

export interface LessonProgress {
  id: string
  user_id: string
  lesson_id: string
  enrollment_id: string
  completed: boolean
  watched_duration: number
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface Certificate {
  id: string
  user_id: string
  course_id: string
  certificate_url: string
  issued_at: string
  verification_code: string
}

export interface AISession {
  id: string
  user_id: string
  course_id?: string
  lesson_id?: string
  session_type: 'tutor' | 'quiz_generation' | 'grading'
  messages: AIMessage[]
  created_at: string
  updated_at: string
}

export interface AIMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
}

export interface Payment {
  id: string
  user_id: string
  course_id: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  payment_method: string
  transaction_id?: string
  created_at: string
}

export interface InstructorEarnings {
  instructor_id: string
  total_earnings: number
  pending_earnings: number
  total_students: number
  total_courses: number
  monthly_earnings: Record<string, number>
}

export interface CourseAnalytics {
  course_id: string
  total_enrollments: number
  active_students: number
  completion_rate: number
  average_rating: number
  total_revenue: number
  enrollment_trend: Record<string, number>
}

export interface StudentAnalytics {
  user_id: string
  total_courses: number
  completed_courses: number
  in_progress_courses: number
  total_certificates: number
  total_hours_learned: number
  learning_streak: number
}
