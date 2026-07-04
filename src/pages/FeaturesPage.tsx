import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import {
  Brain, Code2, Database, Cloud, Shield, Palette, Building2, Rocket,
  BarChart3, FileText, MessageSquare, Users, TrendingUp, Zap, Compass
} from 'lucide-react';

const features = [
  {
    icon: Compass,
    title: 'AI Career Discovery',
    description: 'Explore 9 career domains and 50+ roles with detailed insights',
    color: 'blue',
  },
  {
    icon: BarChart3,
    title: 'Dynamic Skills Graph',
    description: 'Visualize your skill network and mastery levels',
    color: 'violet',
  },
  {
    icon: TrendingUp,
    title: 'Personalized Roadmaps',
    description: 'AI-generated learning paths based on your goals',
    color: 'emerald',
  },
  {
    icon: MessageSquare,
    title: 'AI Tutor',
    description: '24/7 intelligent learning assistant',
    color: 'blue',
  },
  {
    icon: Code2,
    title: 'Coding Practice',
    description: 'DSA, SQL, programming problems with solutions',
    color: 'cyan',
  },
  {
    icon: Brain,
    title: 'AI Mock Interviews',
    description: 'Practice with realistic AI interviewers',
    color: 'red',
  },
  {
    icon: Rocket,
    title: 'Project-Based Learning',
    description: 'Build real-world projects for your portfolio',
    color: 'orange',
  },
  {
    icon: FileText,
    title: 'Resume Intelligence',
    description: 'ATS scoring and optimization suggestions',
    color: 'pink',
  },
  {
    icon: Users,
    title: 'Career Readiness',
    description: 'Comprehensive scoring and placement prediction',
    color: 'emerald',
  },
  {
    icon: Database,
    title: 'Job Matching',
    description: 'AI-powered job recommendations and applications',
    color: 'blue',
  },
  {
    icon: Cloud,
    title: 'Portfolio Builder',
    description: 'Create a stunning portfolio showcasing your skills',
    color: 'violet',
  },
  {
    icon: Shield,
    title: 'Certificates',
    description: 'Earn verified certificates and micro-credentials',
    color: 'amber',
  },
];

export function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">
                Everything You Need for
                <span className="text-zinc-700"> Career Success</span>
              </h1>
              <p className="text-lg text-zinc-600">
                From discovering your ideal career to landing your dream job,
                TalentSphere provides all the tools and guidance you need.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group bg-white rounded-2xl p-6 border border-zinc-200 hover:shadow-lg hover:border-zinc-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mb-4 text-zinc-600">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-2">{feature.title}</h3>
                  <p className="text-zinc-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Career Domains */}
        <section className="py-20 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
                Explore Career Domains
              </h2>
              <p className="text-lg text-zinc-600">
                Discover opportunities across 9 major technology domains
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Brain, name: 'AI & Machine Learning', roles: '10+ roles' },
                { icon: Code2, name: 'Software Development', roles: '12+ roles' },
                { icon: Database, name: 'Data Engineering', roles: '8+ roles' },
                { icon: Cloud, name: 'Cloud & DevOps', roles: '6+ roles' },
                { icon: Shield, name: 'Cybersecurity', roles: '7+ roles' },
              ].map((domain) => (
                <div
                  key={domain.name}
                  className="bg-white rounded-xl p-6 border border-zinc-200 flex items-center gap-4 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-zinc-100 rounded-lg flex items-center justify-center text-zinc-600">
                    <domain.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-zinc-900">{domain.name}</h3>
                    <p className="text-sm text-zinc-500">{domain.roles}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Ready to Start?
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Join thousands of students who are building their careers with TalentSphere.
            </p>
            <Link to="/dashboard" className="btn-primary">
              Get Started Free
              <Zap className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
