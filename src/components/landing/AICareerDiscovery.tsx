import { ArrowRight, Brain, Briefcase, Database, Shield, Cloud, Code2, Palette, Building2, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../ui/ScrollReveal';

const domains = [
  { icon: Brain, name: 'AI & Machine Learning', roles: '10+ roles' },
  { icon: Code2, name: 'Software Development', roles: '12+ roles' },
  { icon: Database, name: 'Data Engineering', roles: '8+ roles' },
  { icon: Cloud, name: 'Cloud & DevOps', roles: '6+ roles' },
  { icon: Shield, name: 'Cybersecurity', roles: '7+ roles' },
  { icon: Briefcase, name: 'Software Testing', roles: '4+ roles' },
  { icon: Palette, name: 'Design & Product', roles: '5+ roles' },
  { icon: Building2, name: 'Enterprise Platforms', roles: '4+ roles' },
  { icon: Rocket, name: 'Emerging Tech', roles: '4+ roles' },
];

export function AICareerDiscovery() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <Brain className="w-4 h-4" />
              AI Career Discovery
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Find Your Perfect Career Path
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Explore 9 career domains and 50+ job roles. Understand what each career entails,
              required skills, salary expectations, and growth opportunities before you commit.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Detailed role descriptions and day-to-day work',
                'Salary insights and hiring demand analysis',
                'Required skills and tech stack breakdown',
                'Career growth paths and interview process',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3 h-3 text-zinc-700" />
                  </div>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/roadmap" className="btn-primary group">
              Explore Careers
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </ScrollReveal>

          {/* Right - Domain Cards */}
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {domains.map((domain, index) => (
                <div
                  key={domain.name}
                  className="group p-4 bg-white rounded-xl border border-zinc-200 hover:border-zinc-900 hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 bg-zinc-100 text-zinc-600 group-hover:bg-zinc-900 group-hover:text-white transition-colors duration-300">
                    <domain.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-medium text-zinc-900 text-sm mb-1">{domain.name}</h3>
                  <p className="text-xs text-zinc-500">{domain.roles}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
