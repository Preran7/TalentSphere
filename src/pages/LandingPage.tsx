import { Header } from '../components/landing/Header';
import { Hero } from '../components/landing/Hero';
import { TrustedBy } from '../components/landing/TrustedBy';
import { WhyTalentSphere } from '../components/landing/WhyTalentSphere';
import { AICareerDiscovery } from '../components/landing/AICareerDiscovery';
import { DynamicSkillsGraph } from '../components/landing/DynamicSkillsGraph';
import { PersonalizedRoadmaps } from '../components/landing/PersonalizedRoadmaps';
import { AITutor } from '../components/landing/AITutor';
import { ProjectBasedLearning } from '../components/landing/ProjectBasedLearning';
import { CodingPractice } from '../components/landing/CodingPractice';
import { AIMockInterviews } from '../components/landing/AIMockInterviews';
import { ResumeIntelligence } from '../components/landing/ResumeIntelligence';
import { CareerReadiness } from '../components/landing/CareerReadiness';
import { RecruiterPortal } from '../components/landing/RecruiterPortal';
import { SuccessStories } from '../components/landing/SuccessStories';
import { PricingPreview } from '../components/landing/PricingPreview';
import { FAQs } from '../components/landing/FAQs';
import { Newsletter } from '../components/landing/Newsletter';
import { Footer } from '../components/landing/Footer';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <WhyTalentSphere />
        <AICareerDiscovery />
        <DynamicSkillsGraph />
        <PersonalizedRoadmaps />
        <AITutor />
        <ProjectBasedLearning />
        <CodingPractice />
        <AIMockInterviews />
        <ResumeIntelligence />
        <CareerReadiness />
        <RecruiterPortal />
        <SuccessStories />
        <PricingPreview />
        <FAQs />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
