# Learning Management System (LMS)

A production-ready Learning Management System built with Next.js, TypeScript, Supabase, and AI-powered features.

## Features

### 🎓 Core Features
- **Course Management**: Create, edit, and publish courses with modules and lessons
- **Video Lessons**: Stream video content with progress tracking
- **Interactive Quizzes**: MCQ, True/False, and coding challenges
- **Progress Tracking**: Real-time student progress monitoring
- **Certificates**: Auto-generated PDF certificates upon completion
- **Student Dashboard**: Track enrolled courses and learning progress
- **Instructor Dashboard**: Manage courses, view analytics and earnings

### 🤖 AI-Powered Features
- **AI Quiz Generation**: Automatically generate quiz questions from lesson content
- **AI Tutor**: 24/7 chatbot assistance for students
- **Smart Hints**: Context-aware hints for challenging problems
- **Content Summarization**: AI-generated lesson summaries

### 🔐 Security & Auth
- **Supabase Authentication**: Secure user authentication and authorization
- **Row Level Security (RLS)**: Database-level security policies
- **Role-Based Access Control**: Student, Instructor, and Admin roles
- **Protected Routes**: Middleware-based route protection

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Shadcn UI** - Beautiful, accessible components
- **React Player** - Video playback
- **Sonner** - Toast notifications

### Backend
- **Next.js API Routes** - Serverless backend
- **Supabase** - PostgreSQL database, authentication, and storage
- **Python FastAPI** - AI microservice

### AI & ML
- **OpenAI GPT-4** - Quiz generation and tutoring
- **FastAPI** - AI service endpoints

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Python 3.11+ (for AI service)
- Supabase account
- OpenAI API key (for AI features)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Learning-Management-System
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
AI_API_URL=http://localhost:8000
AI_API_KEY=your_ai_api_key
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Set up Supabase Database**

Run the schema SQL:
```bash
# In Supabase SQL Editor, run:
# lib/supabase/schema.sql
```

Run the seed data (optional):
```bash
# lib/supabase/seed.sql
```

5. **Set up Supabase Storage**

Create a storage bucket named `certificates` in your Supabase project.

6. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Running the AI Service

1. **Navigate to AI service directory**
```bash
cd ai-service
```

2. **Install Python dependencies**
```bash
pip install -r requirements.txt
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit with your OpenAI API key and other settings.

4. **Run the AI service**
```bash
python main.py
```

The AI service will be available at `http://localhost:8000`

Or use Docker:
```bash
docker build -t lms-ai-service .
docker run -p 8000:8000 --env-file .env lms-ai-service
```

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── api/                 # API routes
│   ├── auth/                # Authentication pages
│   ├── course/              # Course detail pages
│   ├── learn/               # Lesson viewer
│   ├── instructor/          # Instructor dashboard
│   ├── student/             # Student dashboard
│   └── quiz/                # Quiz engine
├── components/              # React components
│   ├── ui/                  # Shadcn UI components
│   ├── auth/                # Authentication components
│   ├── course/              # Course components
│   ├── lesson/              # Lesson components
│   ├── quiz/                # Quiz components
│   ├── dashboard/           # Dashboard components
│   └── shared/              # Shared components
├── lib/                     # Utilities and configurations
│   ├── supabase/            # Supabase client and schemas
│   ├── auth/                # Authentication utilities
│   ├── certificates/        # Certificate generation
│   └── utils.ts             # Helper functions
├── types/                   # TypeScript type definitions
├── ai-service/              # Python FastAPI AI service
│   ├── main.py             # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── Dockerfile          # Docker configuration
└── public/                  # Static assets
```

## Database Schema

### Main Tables
- **users** - User profiles with roles
- **courses** - Course information
- **modules** - Course modules
- **lessons** - Lesson content
- **quizzes** - Quiz definitions
- **questions** - Quiz questions
- **enrollments** - Student enrollments
- **lesson_progress** - Lesson completion tracking
- **quiz_attempts** - Quiz attempt history
- **certificates** - Generated certificates
- **ai_sessions** - AI chat history
- **payments** - Payment transactions

See `lib/supabase/schema.sql` for complete schema.

## API Endpoints

### Courses
- `GET /api/courses` - List all courses
- `POST /api/courses` - Create a course (instructor only)
- `GET /api/courses/[id]` - Get course details
- `PATCH /api/courses/[id]` - Update course
- `DELETE /api/courses/[id]` - Delete course

### Enrollments
- `GET /api/enrollments` - Get user enrollments
- `POST /api/enrollments` - Enroll in a course

### Progress
- `POST /api/progress` - Update lesson progress

### Quizzes
- `POST /api/quiz/attempts` - Submit quiz attempt

### Certificates
- `POST /api/certificates` - Generate certificate

### AI Service (Python FastAPI)
- `POST /generate-questions` - Generate quiz questions
- `POST /tutor-chat` - AI tutor chat
- `POST /grade-code` - Auto-grade code
- `POST /summarize-content` - Summarize content

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### AI Service (Railway/Render)

1. Create a new service
2. Connect GitHub repository
3. Set build path to `ai-service/`
4. Add environment variables
5. Deploy

### Database (Supabase)

Already hosted on Supabase cloud. For production:
1. Upgrade to Pro plan for better performance
2. Enable Point-in-Time Recovery
3. Set up database backups
4. Configure custom domain

## Features Roadmap

- [ ] Stripe payment integration
- [ ] Live classes with video conferencing
- [ ] Discussion forums
- [ ] Assignment submissions
- [ ] Peer review system
- [ ] Gamification (badges, leaderboards)
- [ ] Mobile app (React Native)
- [ ] Offline mode
- [ ] Multi-language support
- [ ] Advanced analytics

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@example.com or open an issue on GitHub.

## Acknowledgments

- Next.js team for the amazing framework
- Supabase for the backend infrastructure
- OpenAI for AI capabilities
- Shadcn for beautiful UI components
