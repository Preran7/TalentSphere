import { Routes, Route } from 'react-router-dom';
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
import { UserProvider } from './contexts/UserContext';
import { ToastContainer } from './components/ui/Toast';
import { useUserContext } from './contexts/UserContext';

function DashboardWrapper() {
  const { toasts, removeToast } = useUserContext();
  return (
    <>
      <DashboardLayout />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  );
}

function App() {
  return (
    <UserProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/success-stories" element={<SuccessStoriesPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Career Discovery Routes */}
        <Route path="/careers" element={<CareerDomainsPage />} />
        <Route path="/careers/:domainSlug" element={<CareerRoleListPage />} />
        <Route path="/careers/:domainSlug/:roleId" element={<CareerRoleDetailPage />} />

        {/* Roadmap Generator */}
        <Route path="/roadmap-generator" element={<RoadmapGeneratorPage />} />

        {/* Projects Public Routes */}
        <Route path="/projects" element={<ProjectsBrowsePage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />

        {/* Coding Problem Routes */}
        <Route path="/problems/:problemId" element={<ProblemDetailsPage />} />

        {/* Portfolio Routes */}
        <Route path="/portfolio" element={<PortfolioBuilderPage />} />
        <Route path="/portfolio/:username" element={<PortfolioBuilderPage />} />

        {/* Dashboard Routes */}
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
          <Route path="certificates" element={<CertificatesPage />} />
          <Route path="reports" element={<ReportsPage />} />
        </Route>
      </Routes>
    </UserProvider>
  );
}

export default App;
