import { Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { PricingPage } from './pages/PricingPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SuccessStoriesPage } from './pages/SuccessStoriesPage';
import { ContactPage } from './pages/ContactPage';
import { CareerDomainsPage, CareerRoleListPage, CareerRoleDetailPage } from './pages/CareerDomainsPage';
import { ProjectDetailsPage, ProjectsBrowsePage } from './pages/ProjectDetailsPage';
import { ProblemDetailsPage } from './pages/ProblemDetailsPage';
import { RoadmapGeneratorPage } from './pages/RoadmapGeneratorPage';
import { PortfolioBuilderPage, CertificatesPage, ReportsPage } from './pages/PortfolioCertificatesPage';
import { InterviewResultsPage } from './pages/InterviewResultsPage';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { CareerRoadmap } from './pages/dashboard/CareerRoadmap';
import { SkillsGraph } from './pages/dashboard/SkillsGraph';
import { LearningHub } from './pages/dashboard/LearningHub';
import { CodingPractice } from './pages/dashboard/CodingPractice';
import { ProjectsHub } from './pages/dashboard/ProjectsHub';
import { MockInterview } from './pages/dashboard/MockInterview';
import { ResumeIntelligence } from './pages/dashboard/ResumeIntelligence';
import { CareerReadiness } from './pages/dashboard/CareerReadiness';
import { JobPortal } from './pages/dashboard/JobPortal';
import { Community } from './pages/dashboard/Community';
import { Notifications } from './pages/dashboard/Notifications';
import { Settings } from './pages/dashboard/Settings';
import { WeeklyReview } from './pages/dashboard/WeeklyReview';
import { Leaderboard } from './pages/dashboard/Leaderboard';
import { UserProvider } from './contexts/UserContext';
import { ToastContainer } from './components/ui/Toast';
import { useUserContext } from './contexts/UserContext';

// Auth page imports
import { LoginPage } from './pages/auth/LoginPage';
import { SignUpPage } from './pages/auth/SignUpPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { RoleSelectionPage } from './pages/auth/RoleSelectionPage';

// Dashboards imports
import { RecruiterDashboard } from './pages/dashboard/RecruiterDashboard';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';

import { OnboardingWizard } from './pages/auth/OnboardingWizard';
import { AuthCompleteModal } from './components/auth/AuthCompleteModal';

// Route Protection Wrapper
function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole: 'student' | 'recruiter' | 'admin' }) {
  const { state } = useUserContext();

  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (state.role !== allowedRole) {
    if (state.role === 'student') return <Navigate to="/dashboard" replace />;
    if (state.role === 'recruiter') return <Navigate to="/recruiter" replace />;
    if (state.role === 'admin') return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
}

function DashboardWrapper() {
  const { state, toasts, removeToast } = useUserContext();

  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (state.role !== 'student') {
    if (state.role === 'recruiter') return <Navigate to="/recruiter" replace />;
    if (state.role === 'admin') return <Navigate to="/admin" replace />;
  }

  // Onboarding guard: Force student to complete onboarding
  if (!state.isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <>
      <DashboardLayout />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  );
}

function RecruiterWrapper() {
  const { toasts, removeToast } = useUserContext();
  return (
    <ProtectedRoute allowedRole="recruiter">
      <RecruiterDashboard />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ProtectedRoute>
  );
}

function AdminWrapper() {
  const { toasts, removeToast } = useUserContext();
  return (
    <ProtectedRoute allowedRole="admin">
      <AdminDashboard />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ProtectedRoute>
  );
}

function App() {
  return (
    <UserProvider>
      <AuthCompleteModal />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/success-stories" element={<SuccessStoriesPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/role-selection" element={<RoleSelectionPage />} />
        <Route path="/onboarding" element={<ProtectedRoute allowedRole="student"><OnboardingWizard /></ProtectedRoute>} />

        {/* Recruiter and Admin Dashboards */}
        <Route path="/recruiter" element={<RecruiterWrapper />} />
        <Route path="/admin" element={<AdminWrapper />} />

        {/* Career Discovery Routes */}
        <Route path="/careers" element={<CareerDomainsPage />} />
        <Route path="/careers/:domainSlug" element={<CareerRoleListPage />} />
        <Route path="/careers/:domainSlug/:roleId" element={<CareerRoleDetailPage />} />

        {/* Roadmap Generator */}
        <Route path="/roadmap" element={<RoadmapGeneratorPage />} />

        {/* Projects Public Routes */}
        <Route path="/projects" element={<ProjectsBrowsePage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />

        {/* Coding Problem Routes */}
        <Route path="/problems/:problemId" element={<ProblemDetailsPage />} />

        {/* Portfolio Routes */}
        <Route path="/portfolio" element={<PortfolioBuilderPage />} />
        <Route path="/portfolio/:username" element={<PortfolioBuilderPage />} />

        {/* Student Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardWrapper />}>
          <Route index element={<DashboardHome />} />
          <Route path="roadmap" element={<CareerRoadmap />} />
          <Route path="skills" element={<SkillsGraph />} />
          <Route path="learning" element={<LearningHub />} />
          <Route path="coding" element={<CodingPractice />} />
          <Route path="projects" element={<ProjectsHub />} />
          <Route path="interviews" element={<MockInterview />} />
          <Route path="interviews/:interviewId/results" element={<InterviewResultsPage />} />
          <Route path="resume" element={<ResumeIntelligence />} />
          <Route path="readiness" element={<CareerReadiness />} />
          <Route path="jobs" element={<JobPortal />} />
          <Route path="community" element={<Community />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="review" element={<WeeklyReview />} />
          <Route path="certificates" element={<CertificatesPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="leaderboard" element={<Leaderboard />} />
        </Route>
      </Routes>
    </UserProvider>
  );
}

export default App;
