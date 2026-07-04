import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Brain, Code2, Database, Cloud, Shield, TestTube, Palette, Building2, Rocket, Users, DollarSign, Clock } from 'lucide-react';
import { careerDomains } from '../data/careers';

const iconMap: Record<string, React.ElementType> = {
  Brain, Code2, Database, Cloud, Shield, TestTube, Palette, Building2, Rocket,
};

const colorMap: Record<string, string> = {
  blue: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  emerald: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  cyan: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  violet: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  red: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  orange: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  pink: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  amber: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  teal: 'bg-zinc-100 text-zinc-700 border-zinc-200',
};

export function CareerDomainsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">
                Explore <span className="text-zinc-900">Career Domains</span>
              </h1>
              <p className="text-lg text-zinc-600">
                Discover 9 technology domains with 50+ career roles. Find the perfect path for your interests and skills.
              </p>
            </div>
          </div>
        </section>

        {/* Domains Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerDomains.map((domain) => {
                const Icon = iconMap[domain.icon] || Brain;
                const colorClass = colorMap[domain.color] || colorMap.blue;

                return (
                  <Link
                    key={domain.id}
                    to={`/careers/${domain.slug}`}
                    className="group bg-white rounded-2xl p-6 border border-zinc-200 hover:shadow-elevated hover:border-zinc-300 transition-all duration-300"
                  >
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 border ${colorClass}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-900 mb-2 group-hover:text-zinc-700 transition-colors">
                      {domain.name}
                    </h3>
                    <p className="text-sm text-zinc-600 mb-4">{domain.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4 text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {domain.rolesCount} roles
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {domain.estimatedWeeks} weeks
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100">
                      <span className="text-sm font-medium text-zinc-900">
                        ${Math.round(domain.avgSalaryMin / 1000)}k - ${Math.round(domain.avgSalaryMax / 1000)}k
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        domain.hiringDemand === 'very_high'
                          ? 'bg-zinc-900 text-white'
                          : domain.hiringDemand === 'high'
                          ? 'bg-zinc-700 text-white'
                          : 'bg-zinc-500 text-white'
                      }`}>
                        {domain.hiringDemand === 'very_high' ? 'Very High Demand' : domain.hiringDemand === 'high' ? 'High Demand' : 'Medium Demand'}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-zinc-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Not Sure Which Path to Choose?</h2>
            <p className="text-zinc-300 mb-8">
              Take our AI-powered career assessment to find the perfect domain based on your interests and strengths.
            </p>
            <Link to="/dashboard/roadmap" className="btn-primary">
              Take Career Assessment
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function CareerRoleListPage() {
  const { domainSlug } = useParams();
  const domain = careerDomains.find((d) => d.slug === domainSlug);

  if (!domain) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-32 text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Domain Not Found</h1>
          <Link to="/careers" className="text-zinc-700 mt-4 inline-block">Browse All Domains</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const Icon = iconMap[domain.icon] || Brain;
  const colorClass = colorMap[domain.color] || colorMap.blue;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="bg-zinc-50 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/careers" className="text-zinc-500 hover:text-zinc-700">Careers</Link>
              <span className="text-zinc-300">/</span>
              <span className="text-zinc-900 font-medium">{domain.name}</span>
            </div>
          </div>
        </div>

        {/* Domain Header */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-6">
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center border ${colorClass}`}>
                <Icon className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-zinc-900 mb-2">{domain.name}</h1>
                <p className="text-lg text-zinc-600 mb-4">{domain.description}</p>
                <div className="flex items-center gap-6 text-sm text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {domain.rolesCount} roles
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    ${Math.round(domain.avgSalaryMin / 1000)}k - ${Math.round(domain.avgSalaryMax / 1000)}k avg
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {domain.estimatedWeeks} weeks avg
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Roles List */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-semibold text-zinc-900 mb-6">Available Roles</h2>
            <div className="space-y-4">
              {domain.roles.map((role) => (
                <Link
                  key={role.id}
                  to={`/careers/${domain.slug}/${role.id}`}
                  className="block bg-white rounded-xl p-6 border border-zinc-200 hover:shadow-lg hover:border-zinc-300 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 mb-1">{role.title}</h3>
                      <p className="text-sm text-zinc-600 mb-3">{role.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {role.skills.slice(0, 5).map((skill) => (
                          <span key={skill} className="text-xs bg-zinc-100 text-zinc-600 px-2 py-1 rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-zinc-900 mb-1">
                        ${Math.round(role.salaryMin / 1000)}k - ${Math.round(role.salaryMax / 1000)}k
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        role.difficulty === 'Advanced'
                          ? 'bg-zinc-900 text-white'
                          : role.difficulty === 'Intermediate'
                          ? 'bg-zinc-600 text-white'
                          : 'bg-zinc-700 text-white'
                      }`}>
                        {role.difficulty}
                      </span>
                      <p className="text-xs text-zinc-500 mt-2">{role.interviewType}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function CareerRoleDetailPage() {
  const { domainSlug, roleId } = useParams();
  const domain = careerDomains.find((d) => d.slug === domainSlug);
  const role = domain?.roles.find((r) => r.id === roleId);

  if (!domain || !role) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-32 text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Role Not Found</h1>
          <Link to="/careers" className="text-zinc-700 mt-4 inline-block">Browse All Careers</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="bg-neutral-50 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/careers" className="text-neutral-500 hover:text-primary-600">Careers</Link>
              <span className="text-neutral-300">/</span>
              <Link to={`/careers/${domain.slug}`} className="text-neutral-500 hover:text-primary-600">{domain.name}</Link>
              <span className="text-neutral-300">/</span>
              <span className="text-neutral-900 font-medium">{role.title}</span>
            </div>
          </div>
        </div>

        {/* Role Header */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left - Main Info */}
              <div className="lg:col-span-2">
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">{role.title}</h1>
                <p className="text-lg text-zinc-600 mb-6">{role.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {role.skills.map((skill) => (
                    <span key={skill} className="bg-zinc-100 text-zinc-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
                <Link to="/dashboard/roadmap" className="btn-primary">
                  Start This Career Path
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>

              {/* Right - Stats */}
              <div className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-4">
                <div>
                  <span className="text-sm text-zinc-500">Salary Range</span>
                  <div className="text-2xl font-bold text-zinc-900">
                    ${Math.round(role.salaryMin / 1000)}k - ${Math.round(role.salaryMax / 1000)}k
                  </div>
                </div>
                <div>
                  <span className="text-sm text-zinc-500">Difficulty Level</span>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-1 ${
                    role.difficulty === 'Advanced'
                      ? 'bg-zinc-900 text-white'
                      : role.difficulty === 'Intermediate'
                      ? 'bg-zinc-600 text-white'
                      : 'bg-zinc-700 text-white'
                  }`}>
                    {role.difficulty}
                  </div>
                </div>
                <div>
                  <span className="text-sm text-zinc-500">Estimated Time</span>
                  <div className="text-lg font-semibold text-zinc-900">{role.weeks} weeks</div>
                </div>
                <div>
                  <span className="text-sm text-zinc-500">Interview Type</span>
                  <div className="text-lg font-semibold text-zinc-900">{role.interviewType}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Top Companies */}
              <div className="bg-white rounded-2xl border border-zinc-200 p-6">
                <h2 className="text-lg font-semibold text-zinc-900 mb-4">Top Companies Hiring</h2>
                <div className="flex flex-wrap gap-3">
                  {role.topCompanies.map((company) => (
                    <span key={company} className="px-4 py-2 bg-zinc-100 rounded-lg text-sm font-medium text-zinc-700">
                      {company}
                    </span>
                  ))}
                </div>
              </div>

              {/* What You'll Learn */}
              <div className="bg-white rounded-2xl border border-zinc-200 p-6">
                <h2 className="text-lg font-semibold text-zinc-900 mb-4">Key Skills to Master</h2>
                <ul className="space-y-3">
                  {role.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-zinc-100 rounded flex items-center justify-center">
                        <ArrowRight className="w-3 h-3 text-zinc-700" />
                      </div>
                      <span className="text-zinc-700">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
