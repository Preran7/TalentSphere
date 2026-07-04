-- TalentSphere Database Schema
-- For future Supabase integration

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  avatar_url TEXT,
  role VARCHAR(50) DEFAULT 'student' CHECK (role IN ('student', 'recruiter', 'admin')),
  gender VARCHAR(50) CHECK (gender IN ('male', 'female', 'other')),
  education_level VARCHAR(50),
  current_skill_level VARCHAR(50) DEFAULT 'beginner',
  target_career_role VARCHAR(255),
  target_companies TEXT[],
  daily_study_hours INTEGER DEFAULT 2,
  learning_timeline_months INTEGER DEFAULT 6,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Career Domains
CREATE TABLE career_domains (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  color VARCHAR(50),
  roles_count INTEGER DEFAULT 0,
  avg_salary_min INTEGER,
  avg_salary_max INTEGER,
  hiring_demand VARCHAR(50) DEFAULT 'high',
  estimated_learning_weeks INTEGER,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Career Roles
CREATE TABLE career_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  domain_id UUID REFERENCES career_domains(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  responsibilities TEXT[],
  day_to_day_work TEXT,
  avg_salary_min INTEGER,
  avg_salary_max INTEGER,
  hiring_demand VARCHAR(50) DEFAULT 'high',
  top_companies TEXT[],
  required_skills TEXT[],
  tech_stack TEXT[],
  difficulty_level VARCHAR(50) DEFAULT 'intermediate',
  career_growth TEXT,
  learning_timeline_weeks INTEGER,
  interview_process TEXT,
  certifications TEXT[],
  icon VARCHAR(100),
  color VARCHAR(50),
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Roadmaps
CREATE TABLE roadmaps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  career_role_id UUID REFERENCES career_roles(id) ON DELETE SET NULL,
  title VARCHAR(255),
  description TEXT,
  timeline_months INTEGER DEFAULT 6,
  daily_study_hours INTEGER DEFAULT 2,
  status VARCHAR(50) DEFAULT 'active',
  progress_percentage INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Roadmap Milestones
CREATE TABLE roadmap_milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  roadmap_id UUID REFERENCES roadmaps(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  week_number INTEGER,
  order_index INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'pending',
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Roadmap Tasks
CREATE TABLE roadmap_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  milestone_id UUID REFERENCES roadmap_milestones(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  task_type VARCHAR(50) DEFAULT 'learning',
  estimated_hours INTEGER,
  order_index INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'pending',
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skills
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100),
  description TEXT,
  icon VARCHAR(100),
  parent_skill_id UUID REFERENCES skills(id) ON DELETE SET NULL,
  difficulty_level VARCHAR(50) DEFAULT 'beginner',
  industry_demand VARCHAR(50) DEFAULT 'medium',
  related_roles TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Skills (Skills Graph)
CREATE TABLE user_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  mastery_level INTEGER DEFAULT 0 CHECK (mastery_level >= 0 AND mastery_level <= 100),
  confidence_score INTEGER DEFAULT 0 CHECK (confidence_score >= 0 AND confidence_score <= 100),
  status VARCHAR(50) DEFAULT 'learning',
  last_practiced_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, skill_id)
);

-- Skill Dependencies
CREATE TABLE skill_dependencies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  depends_on_skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  dependency_type VARCHAR(50) DEFAULT 'required',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(skill_id, depends_on_skill_id)
);

-- Learning Resources
CREATE TABLE learning_resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill_id UUID REFERENCES skills(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  resource_type VARCHAR(50) DEFAULT 'documentation',
  url TEXT,
  content TEXT,
  duration_minutes INTEGER,
  difficulty_level VARCHAR(50) DEFAULT 'beginner',
  author VARCHAR(255),
  tags TEXT[],
  is_featured BOOLEAN DEFAULT false,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  problem_statement TEXT,
  objectives TEXT[],
  features TEXT[],
  tech_stack TEXT[],
  prerequisites TEXT[],
  folder_structure TEXT,
  difficulty_level VARCHAR(50) DEFAULT 'intermediate',
  project_type VARCHAR(50) DEFAULT 'intermediate',
  estimated_hours INTEGER,
  industry_use_case TEXT,
  resume_value INTEGER DEFAULT 5,
  related_skills TEXT[],
  github_template_url TEXT,
  demo_url TEXT,
  thumbnail_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Projects
CREATE TABLE user_projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  status VARCHAR(50) DEFAULT 'not_started',
  progress_percentage INTEGER DEFAULT 0,
  github_url TEXT,
  live_demo_url TEXT,
  notes TEXT,
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Coding Problems
CREATE TABLE coding_problems (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  difficulty VARCHAR(50) DEFAULT 'medium',
  category VARCHAR(100),
  topic VARCHAR(100),
  companies TEXT[],
  constraints TEXT,
  input_format TEXT,
  output_format TEXT,
  sample_input TEXT,
  sample_output TEXT,
  hints TEXT[],
  editorial TEXT,
  starter_code JSONB,
  test_cases JSONB,
  time_limit_seconds INTEGER DEFAULT 2,
  memory_limit_mb INTEGER DEFAULT 256,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Coding Submissions
CREATE TABLE coding_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  problem_id UUID REFERENCES coding_problems(id) ON DELETE SET NULL,
  language VARCHAR(50),
  code TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  test_cases_passed INTEGER DEFAULT 0,
  test_cases_total INTEGER DEFAULT 0,
  execution_time_ms INTEGER,
  memory_used_kb INTEGER,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Interview Questions
CREATE TABLE interview_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question TEXT NOT NULL,
  question_type VARCHAR(50) DEFAULT 'technical',
  category VARCHAR(100),
  difficulty VARCHAR(50) DEFAULT 'medium',
  expected_answer TEXT,
  follow_up_questions TEXT[],
  companies TEXT[],
  role_ids UUID[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Mock Interviews
CREATE TABLE mock_interviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  interview_type VARCHAR(50) DEFAULT 'technical',
  company VARCHAR(255),
  role VARCHAR(255),
  difficulty VARCHAR(50) DEFAULT 'medium',
  duration_minutes INTEGER DEFAULT 30,
  status VARCHAR(50) DEFAULT 'pending',
  overall_score INTEGER,
  technical_score INTEGER,
  communication_score INTEGER,
  confidence_score INTEGER,
  feedback TEXT,
  strengths TEXT[],
  weaknesses TEXT[],
  recorded_url TEXT,
  transcript TEXT,
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Interview Responses
CREATE TABLE interview_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  interview_id UUID REFERENCES mock_interviews(id) ON DELETE CASCADE,
  question_id UUID REFERENCES interview_questions(id) ON DELETE SET NULL,
  question_text TEXT,
  response_text TEXT,
  response_audio_url TEXT,
  score INTEGER,
  ai_feedback TEXT,
  responded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Resumes
CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title VARCHAR(255),
  content JSONB,
  template VARCHAR(50) DEFAULT 'modern',
  ats_score INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT false,
  version INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Jobs
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recruiter_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  work_mode VARCHAR(50) DEFAULT 'hybrid',
  job_type VARCHAR(50) DEFAULT 'full_time',
  salary_min INTEGER,
  salary_max INTEGER,
  currency VARCHAR(10) DEFAULT 'USD',
  description TEXT,
  requirements TEXT[],
  responsibilities TEXT[],
  skills_required TEXT[],
  benefits TEXT[],
  application_deadline TIMESTAMP WITH TIME ZONE,
  status VARCHAR(50) DEFAULT 'active',
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Job Applications
CREATE TABLE job_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
  cover_letter TEXT,
  status VARCHAR(50) DEFAULT 'applied',
  match_score INTEGER,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Career Readiness Scores
CREATE TABLE career_readiness (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  overall_score INTEGER DEFAULT 0,
  skills_score INTEGER DEFAULT 0,
  coding_score INTEGER DEFAULT 0,
  projects_score INTEGER DEFAULT 0,
  resume_score INTEGER DEFAULT 0,
  interview_score INTEGER DEFAULT 0,
  communication_score INTEGER DEFAULT 0,
  aptitude_score INTEGER DEFAULT 0,
  portfolio_score INTEGER DEFAULT 0,
  placement_probability INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Achievements
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  category VARCHAR(50),
  xp_reward INTEGER DEFAULT 0,
  criteria JSONB,
  rarity VARCHAR(50) DEFAULT 'common',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Achievements
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  message TEXT,
  type VARCHAR(50),
  is_read BOOLEAN DEFAULT false,
  action_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmap_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmap_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_dependencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE coding_problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE coding_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE interview_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE mock_interviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE interview_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_readiness ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- RLS Policies for public read tables
CREATE POLICY "career_domains_read" ON career_domains FOR SELECT
  TO anon, authenticated USING (true);

CREATE POLICY "career_roles_read" ON career_roles FOR SELECT
  TO anon, authenticated USING (true);

CREATE POLICY "skills_read" ON skills FOR SELECT
  TO anon, authenticated USING (true);

CREATE POLICY "projects_read" ON projects FOR SELECT
  TO anon, authenticated USING (true);

CREATE POLICY "learning_resources_read" ON learning_resources FOR SELECT
  TO anon, authenticated USING (true);

CREATE POLICY "coding_problems_read" ON coding_problems FOR SELECT
  TO anon, authenticated USING (true);

CREATE POLICY "jobs_read" ON jobs FOR SELECT
  TO anon, authenticated USING (status = 'active');

-- RLS Policies for user-owned data
CREATE POLICY "roadmaps_select_own" ON roadmaps FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "roadmaps_insert_own" ON roadmaps FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "roadmaps_update_own" ON roadmaps FOR UPDATE
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "user_skills_select_own" ON user_skills FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "user_skills_insert_own" ON user_skills FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "user_skills_update_own" ON user_skills FOR UPDATE
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "coding_submissions_select_own" ON coding_submissions FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "coding_submissions_insert_own" ON coding_submissions FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "mock_interviews_select_own" ON mock_interviews FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "mock_interviews_insert_own" ON mock_interviews FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "mock_interviews_update_own" ON mock_interviews FOR UPDATE
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "resumes_select_own" ON resumes FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "resumes_insert_own" ON resumes FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "resumes_update_own" ON resumes FOR UPDATE
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "resumes_delete_own" ON resumes FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "job_applications_select_own" ON job_applications FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "job_applications_insert_own" ON job_applications FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "career_readiness_select_own" ON career_readiness FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "career_readiness_insert_own" ON career_readiness FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "career_readiness_update_own" ON career_readiness FOR UPDATE
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "user_achievements_select_own" ON user_achievements FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "notifications_select_own" ON notifications FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "notifications_update_own" ON notifications FOR UPDATE
  TO authenticated USING (auth.uid() = user_id);
