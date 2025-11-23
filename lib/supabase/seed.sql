-- Seed data for LMS

-- Insert sample instructor user
INSERT INTO public.users (id, email, full_name, role, avatar_url)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'instructor@example.com', 'Dr. Jane Smith', 'instructor', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'),
  ('22222222-2222-2222-2222-222222222222', 'student@example.com', 'John Doe', 'student', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400')
ON CONFLICT (id) DO NOTHING;

-- Insert sample courses
INSERT INTO public.courses (id, title, slug, description, thumbnail_url, instructor_id, price, level, category, duration_minutes, is_published)
VALUES
  (
    '33333333-3333-3333-3333-333333333333',
    'Complete Web Development Bootcamp',
    'complete-web-development-bootcamp',
    'Learn full-stack web development from scratch. Master HTML, CSS, JavaScript, React, Node.js, and databases.',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    '11111111-1111-1111-1111-111111111111',
    0,
    'beginner',
    'Web Development',
    1200,
    TRUE
  ),
  (
    '44444444-4444-4444-4444-444444444444',
    'Data Science with Python',
    'data-science-with-python',
    'Master data science, machine learning, and AI with Python. Includes Pandas, NumPy, Scikit-learn, and TensorFlow.',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    '11111111-1111-1111-1111-111111111111',
    49.99,
    'intermediate',
    'Data Science',
    900,
    TRUE
  ),
  (
    '55555555-5555-5555-5555-555555555555',
    'Modern React Development',
    'modern-react-development',
    'Build modern web applications with React, Next.js, TypeScript, and Tailwind CSS.',
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    '11111111-1111-1111-1111-111111111111',
    29.99,
    'intermediate',
    'Web Development',
    600,
    TRUE
  )
ON CONFLICT (id) DO NOTHING;

-- Insert modules for Web Development course
INSERT INTO public.modules (id, course_id, title, description, "order")
VALUES
  (
    '66666666-6666-6666-6666-666666666666',
    '33333333-3333-3333-3333-333333333333',
    'Introduction to Web Development',
    'Get started with the fundamentals of web development',
    1
  ),
  (
    '77777777-7777-7777-7777-777777777777',
    '33333333-3333-3333-3333-333333333333',
    'HTML & CSS Fundamentals',
    'Learn the building blocks of the web',
    2
  ),
  (
    '88888888-8888-8888-8888-888888888888',
    '33333333-3333-3333-3333-333333333333',
    'JavaScript Essentials',
    'Master JavaScript programming',
    3
  )
ON CONFLICT (id) DO NOTHING;

-- Insert lessons for Introduction module
INSERT INTO public.lessons (id, module_id, title, description, content_type, video_url, duration_minutes, "order", is_preview)
VALUES
  (
    '99999999-9999-9999-9999-999999999991',
    '66666666-6666-6666-6666-666666666666',
    'Welcome to the Course',
    'Course overview and what you will learn',
    'video',
    'https://www.youtube.com/watch?v=UB1O30fR-EE',
    10,
    1,
    TRUE
  ),
  (
    '99999999-9999-9999-9999-999999999992',
    '66666666-6666-6666-6666-666666666666',
    'Setting Up Your Environment',
    'Install necessary tools and software',
    'video',
    'https://www.youtube.com/watch?v=VShtPwEkDD0',
    15,
    2,
    TRUE
  ),
  (
    '99999999-9999-9999-9999-999999999993',
    '66666666-6666-6666-6666-666666666666',
    'How the Web Works',
    'Understanding HTTP, servers, and browsers',
    'video',
    'https://www.youtube.com/watch?v=RsQ1tFLwldY',
    20,
    3,
    FALSE
  )
ON CONFLICT (id) DO NOTHING;

-- Insert lessons for HTML & CSS module
INSERT INTO public.lessons (id, module_id, title, description, content_type, video_url, duration_minutes, "order", is_preview)
VALUES
  (
    '99999999-9999-9999-9999-999999999994',
    '77777777-7777-7777-7777-777777777777',
    'HTML Basics',
    'Learn HTML tags and structure',
    'video',
    'https://www.youtube.com/watch?v=UB1O30fR-EE',
    25,
    1,
    FALSE
  ),
  (
    '99999999-9999-9999-9999-999999999995',
    '77777777-7777-7777-7777-777777777777',
    'CSS Fundamentals',
    'Style your web pages with CSS',
    'video',
    'https://www.youtube.com/watch?v=1PnVor36_40',
    30,
    2,
    FALSE
  ),
  (
    '99999999-9999-9999-9999-999999999996',
    '77777777-7777-7777-7777-777777777777',
    'Flexbox and Grid',
    'Modern CSS layout techniques',
    'video',
    'https://www.youtube.com/watch?v=3YW65K6LcIA',
    35,
    3,
    FALSE
  )
ON CONFLICT (id) DO NOTHING;

-- Insert a sample quiz
INSERT INTO public.quizzes (id, course_id, title, description, passing_score, time_limit_minutes)
VALUES
  (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '33333333-3333-3333-3333-333333333333',
    'HTML Fundamentals Quiz',
    'Test your knowledge of HTML basics',
    70,
    15
  )
ON CONFLICT (id) DO NOTHING;

-- Insert quiz questions
INSERT INTO public.questions (id, quiz_id, question_text, question_type, options, correct_answer, explanation, points, "order")
VALUES
  (
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'What does HTML stand for?',
    'multiple_choice',
    '["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"]',
    '"Hyper Text Markup Language"',
    'HTML stands for Hyper Text Markup Language, which is the standard markup language for creating web pages.',
    1,
    1
  ),
  (
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'Which HTML tag is used for the largest heading?',
    'multiple_choice',
    '["<h1>", "<h6>", "<heading>", "<head>"]',
    '"<h1>"',
    'The <h1> tag is used for the largest heading in HTML, with <h6> being the smallest.',
    1,
    2
  ),
  (
    'dddddddd-dddd-dddd-dddd-dddddddddddd',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'HTML tags are case-sensitive?',
    'true_false',
    '["true", "false"]',
    '"false"',
    'HTML tags are not case-sensitive, but it''s best practice to use lowercase.',
    1,
    3
  )
ON CONFLICT (id) DO NOTHING;

-- Insert sample enrollment
INSERT INTO public.enrollments (id, user_id, course_id, status, progress)
VALUES
  (
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    '22222222-2222-2222-2222-222222222222',
    '33333333-3333-3333-3333-333333333333',
    'active',
    25
  )
ON CONFLICT (user_id, course_id) DO NOTHING;

-- Update course durations
UPDATE public.courses
SET duration_minutes = calculate_course_duration(id)
WHERE id IN (
  '33333333-3333-3333-3333-333333333333',
  '44444444-4444-4444-4444-444444444444',
  '55555555-5555-5555-5555-555555555555'
);
