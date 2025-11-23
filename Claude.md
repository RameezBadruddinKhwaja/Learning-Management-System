# Learning Management System (LMS)

## Overview

Production-ready LMS with course creation, lesson viewer, quizzes, certificates, instructor & student dashboards, and AI tutor/chat assistance.

## Stack

* Next.js (App Router) + TypeScript
* Shadcn UI + Tailwind CSS
* Express.js backend (Vercel-compatible)
* Supabase (Auth, Postgres, Storage)
* Python FastAPI for AI tutor, question generation, and grading assistance

## Theme & UI

* Clean, educational UI with focus on progress bars and content readability
* Course cards, curriculum sidebar, immersive lesson viewer (video + notes)

## Core Features

* Course builder (modules, lessons)
* Lesson viewer with video + resources
* Quiz engine (MCQ, coding challenges)
* Certificates generation (PDF)
* Instructor dashboard (earnings, students)
* Student progress tracking and analytics
* AI: auto-generate quiz questions, hints, and provide tutoring chat

## Pages / Routes

* `/` — Course catalog
* `/course/[slug]` — Course detail
* `/learn/[course]/[lesson]` — Lesson viewer
* `/instructor` — Instructor dashboard
* `/student` — Student dashboard
* `/quiz/[id]` — Quiz engine

## Database Schema (Supabase)

* `courses`
* `modules`
* `lessons`
* `quizzes`
* `questions`
* `enrollments`
* `certificates`
* `users`
* `ai_sessions`

## Backend Structure (Vercel Compatible)

```
/api
  index.ts
  courses.ts
  lessons.ts
  quizzes.ts
  ai.ts
```

### Express Example

```
import express from 'express'
import serverless from 'serverless-http'

const app = express()
app.use(express.json())

app.get('/courses', async (req, res) => {})

export const handler = serverless(app)
```

## AI Integration

### Python FastAPI

* `/generate-questions` → auto create MCQs from lesson text
* `/tutor-chat` → interactive chat for students
* `/grade-code` → auto grade simple code submissions

### AI Features

* Content summarization, quiz generation, hints
* Tutor chatbot that can reference course materials via embeddings

## Deployment

* Frontend: Vercel
* Backend: Vercel Serverless
* AI microservice: Render/Railway
* Supabase for DB & auth

## Environment Variables

* SUPABASE_URL
* SUPABASE_SERVICE_ROLE
* SUPABASE_ANON_KEY
* AI_API_URL
* AI_API_KEY

## Claude Tasks

* Generate course seed data and sample lessons
* Scaffold course builder UI and lesson viewer
* Create quiz generation prompts and sample outputs

## Production Checklist

* Video hosting (Vimeo/Cloudflare), CDN
* Secure graded submissions
* Certificate PDF generator
* Accessibility checks

---

LMS file ready. Agla Real-Estate Marketplace banao?
