import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Profile {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: 'student' | 'recruiter' | 'admin';
  education_level: string | null;
  current_skill_level: string;
  target_career_role: string | null;
  target_companies: string[];
  daily_study_hours: number;
  learning_timeline_months: number;
  created_at: string;
  updated_at: string;
}

export interface CareerDomain {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  roles_count: number;
  avg_salary_min: number;
  avg_salary_max: number;
  hiring_demand: string;
  estimated_learning_weeks: number;
  display_order: number;
}

export interface CareerRole {
  id: string;
  domain_id: string;
  name: string;
  slug: string;
  description: string;
  responsibilities: string[];
  day_to_day_work: string;
  avg_salary_min: number;
  avg_salary_max: number;
  hiring_demand: string;
  top_companies: string[];
  required_skills: string[];
  tech_stack: string[];
  difficulty_level: string;
  career_growth: string;
  learning_timeline_weeks: number;
  interview_process: string;
  certifications: string[];
  icon: string;
  color: string;
}

export interface Roadmap {
  id: string;
  user_id: string;
  career_role_id: string | null;
  title: string;
  description: string;
  timeline_months: number;
  daily_study_hours: number;
  status: string;
  progress_percentage: number;
  created_at: string;
  updated_at: string;
}

export interface RoadmapMilestone {
  id: string;
  roadmap_id: string;
  title: string;
  description: string;
  week_number: number;
  order_index: number;
  status: string;
  completed_at: string | null;
}

export interface RoadmapTask {
  id: string;
  milestone_id: string;
  title: string;
  description: string;
  task_type: string;
  estimated_hours: number;
  order_index: number;
  status: string;
  completed_at: string | null;
}

export interface Skill {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  icon: string;
  parent_skill_id: string | null;
  difficulty_level: string;
  industry_demand: string;
  related_roles: string[];
}

export interface UserSkill {
  id: string;
  user_id: string;
  skill_id: string;
  skill: Skill;
  mastery_level: number;
  confidence_score: number;
  status: string;
  last_practiced_at: string | null;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  problem_statement: string;
  objectives: string[];
  features: string[];
  tech_stack: string[];
  prerequisites: string[];
  folder_structure: string;
  difficulty_level: string;
  project_type: string;
  estimated_hours: number;
  industry_use_case: string;
  resume_value: number;
  related_skills: string[];
  github_template_url: string;
  demo_url: string;
  thumbnail_url: string;
}

export interface UserProject {
  id: string;
  user_id: string;
  project_id: string;
  project: Project;
  status: string;
  progress_percentage: number;
  github_url: string;
  live_demo_url: string;
  notes: string;
  started_at: string | null;
  completed_at: string | null;
}

export interface CodingProblem {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: string;
  category: string;
  topic: string;
  companies: string[];
  constraints: string;
  input_format: string;
  output_format: string;
  sample_input: string;
  sample_output: string;
  hints: string[];
  editorial: string;
  starter_code: Record<string, string>;
  test_cases: Record<string, unknown>[];
  time_limit_seconds: number;
  memory_limit_mb: number;
}

export interface CodingSubmission {
  id: string;
  user_id: string;
  problem_id: string;
  language: string;
  code: string;
  status: string;
  test_cases_passed: number;
  test_cases_total: number;
  execution_time_ms: number;
  memory_used_kb: number;
  submitted_at: string;
}

export interface MockInterview {
  id: string;
  user_id: string;
  interview_type: string;
  company: string;
  role: string;
  difficulty: string;
  duration_minutes: number;
  status: string;
  overall_score: number;
  technical_score: number;
  communication_score: number;
  confidence_score: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
  started_at: string | null;
  completed_at: string | null;
}

export interface Resume {
  id: string;
  user_id: string;
  title: string;
  content: Record<string, unknown>;
  template: string;
  ats_score: number;
  is_primary: boolean;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  recruiter_id: string | null;
  title: string;
  company: string;
  location: string;
  work_mode: string;
  job_type: string;
  salary_min: number;
  salary_max: number;
  currency: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  skills_required: string[];
  benefits: string[];
  application_deadline: string | null;
  status: string;
  view_count: number;
  created_at: string;
}

export interface JobApplication {
  id: string;
  user_id: string;
  job_id: string;
  job: Job;
  resume_id: string | null;
  cover_letter: string;
  status: string;
  match_score: number;
  applied_at: string;
}

export interface CareerReadiness {
  id: string;
  user_id: string;
  overall_score: number;
  skills_score: number;
  coding_score: number;
  projects_score: number;
  resume_score: number;
  interview_score: number;
  communication_score: number;
  aptitude_score: number;
  portfolio_score: number;
  placement_probability: number;
  updated_at: string;
}

export interface Achievement {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  category: string;
  xp_reward: number;
  criteria: Record<string, unknown>;
  rarity: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  achievement: Achievement;
  earned_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  action_url: string;
  created_at: string;
}

export interface LearningResource {
  id: string;
  skill_id: string | null;
  title: string;
  slug: string;
  description: string;
  resource_type: string;
  url: string;
  content: string;
  duration_minutes: number;
  difficulty_level: string;
  author: string;
  tags: string[];
  is_featured: boolean;
  view_count: number;
}
