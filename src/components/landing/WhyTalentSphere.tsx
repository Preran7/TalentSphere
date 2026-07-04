import { Compass, GraduationCap, Target, TrendingUp, Users, Zap } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';

const features = [
  {
    icon: Compass,
    title: 'Discover Your Path',
    description: 'AI-powered career discovery helps you find the perfect career based on your interests and strengths.',
  },
  {
    icon: Target,
    title: 'Personalized Roadmaps',
    description: 'Get a custom learning path based on your timeline, skill level, and career goals.',
  },
  {
    icon: GraduationCap,
    title: 'Learn by Building',
    description: 'Build real-world projects that matter for your resume and impress recruiters.',
  },
  {
    icon: TrendingUp,
    title: 'Track Your Progress',
    description: 'Dynamic skill graphs and career readiness scores show exactly where you stand.',
  },
  {
    icon: Users,
    title: 'Connect with Recruiters',
    description: 'Get discovered by recruiters actively looking for candidates with your verified skills.',
  },
  {
    icon: Zap,
    title: 'AI-Powered Support',
    description: '24/7 AI tutor, mock interviews, and resume optimization to accelerate your journey.',
  },
];

export function WhyTalentSphere() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
              Why TalentSphere?
            </h2>
            <p className="text-lg text-zinc-600">
              Unlike platforms that just teach, we guide your entire career journey from discovery to placement.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 100}>
              <div
                className="group p-6 bg-white rounded-2xl border border-zinc-200 hover:border-zinc-900 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-zinc-100 text-zinc-600 group-hover:bg-zinc-900 group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-600 group-hover:text-zinc-700 transition-colors">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
