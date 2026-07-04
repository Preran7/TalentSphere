import { useState } from 'react';
import { ArrowRight, Brain, Check, ChevronRight, Clock, Code2, Database, Cloud, Shield, Sparkles, TrendingUp, Play, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatSalaryRange, careerDomains } from '../../data/careers';

const domains = [
  { id: 'ai-ml', name: 'AI & Machine Learning', icon: Brain, roles: 10, color: 'blue', gradient: 'from-blue-500 to-cyan-500' },
  { id: 'software-dev', name: 'Software Development', icon: Code2, roles: 12, color: 'emerald', gradient: 'from-emerald-500 to-teal-500' },
  { id: 'data', name: 'Data Engineering', icon: Database, roles: 8, color: 'cyan', gradient: 'from-cyan-500 to-blue-500' },
  { id: 'cloud', name: 'Cloud & DevOps', icon: Cloud, roles: 6, color: 'violet', gradient: 'from-violet-500 to-purple-500' },
  { id: 'security', name: 'Cybersecurity', icon: Shield, roles: 7, color: 'red', gradient: 'from-red-500 to-orange-500' },
];

const roles = [
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    domain: 'software-dev',
    description: 'Build complete web applications from front to back',
    skills: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    salaryMin: 800000,
    salaryMax: 3500000,
    difficulty: 'Intermediate',
    weeks: 20,
    progress: 45,
    hiringTrend: '+18%',
    companies: ['Flipkart', 'Amazon', 'Razorpay', 'Swiggy'],
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    domain: 'software-dev',
    description: 'Design and build server-side applications and APIs',
    skills: ['Python', 'Java', 'PostgreSQL', 'Redis', 'Docker'],
    salaryMin: 700000,
    salaryMax: 3200000,
    difficulty: 'Intermediate',
    weeks: 16,
    progress: 0,
    hiringTrend: '+12%',
    companies: ['Paytm', 'PhonePe', 'Zomato', 'CRED'],
  },
  {
    id: 'ml-engineer',
    title: 'ML Engineer',
    domain: 'ai-ml',
    description: 'Design and deploy machine learning models at scale',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'AWS'],
    salaryMin: 1200000,
    salaryMax: 4500000,
    difficulty: 'Advanced',
    weeks: 24,
    progress: 0,
    hiringTrend: '+32%',
    companies: ['Google', 'Microsoft', 'Flipkart', 'Razorpay'],
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    domain: 'data',
    description: 'Build and maintain data pipelines and infrastructure',
    skills: ['Python', 'Spark', 'Kafka', 'Airflow', 'Snowflake'],
    salaryMin: 1000000,
    salaryMax: 3800000,
    difficulty: 'Advanced',
    weeks: 20,
    progress: 0,
    hiringTrend: '+22%',
    companies: ['Amazon', 'Swiggy', 'PhonePe', 'Zomato'],
  },
  {
    id: 'devops',
    title: 'DevOps Engineer',
    domain: 'cloud',
    description: 'Manage CI/CD pipelines and cloud infrastructure',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'Jenkins'],
    salaryMin: 900000,
    salaryMax: 4000000,
    difficulty: 'Intermediate',
    weeks: 18,
    progress: 15,
    hiringTrend: '+25%',
    companies: ['Microsoft', 'Amazon', 'Paytm', 'CRED'],
  },
  {
    id: 'security',
    title: 'Security Engineer',
    domain: 'security',
    description: 'Protect systems and applications from cyber threats',
    skills: ['Python', ' networking', 'SIEM', 'Pentesting', 'Cryptography'],
    salaryMin: 1100000,
    salaryMax: 4200000,
    difficulty: 'Advanced',
    weeks: 22,
    progress: 0,
    hiringTrend: '+28%',
    companies: ['Google', 'Microsoft', 'Razorpay', 'PhonePe'],
  },
];

const roadmapSteps = [
  { week: 'Week 1-2', title: 'Foundations', topics: ['HTML/CSS', 'JavaScript Basics', 'Git'], completed: true, hours: 40 },
  { week: 'Week 3-4', title: 'React Fundamentals', topics: ['Components', 'Hooks', 'State Management'], completed: true, hours: 50 },
  { week: 'Week 5-6', title: 'Backend Basics', topics: ['Node.js', 'Express', 'REST APIs'], completed: false, hours: 45 },
  { week: 'Week 7-8', title: 'Database Integration', topics: ['PostgreSQL', 'ORM', 'Migrations'], completed: false, hours: 40 },
  { week: 'Week 9-10', title: 'Authentication', topics: ['JWT', 'OAuth', 'Security'], completed: false, hours: 35 },
  { week: 'Week 11-12', title: 'Deployment', topics: ['Docker', 'CI/CD', 'AWS'], completed: false, hours: 45 },
];

export function CareerRoadmap() {
  const [selectedDomain, setSelectedDomain] = useState('software-dev');
  const [selectedRole, setSelectedRole] = useState(roles[0]);

  const filteredRoles = roles.filter((role) => role.domain === selectedDomain);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Career Roadmap</h1>
          <p className="text-zinc-500">Discover your career path and track your progress</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-zinc-500 flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-green-600" /> +15% growth in tech hiring
          </span>
        </div>
      </div>

      {/* Domain Selection */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-6">
        <h2 className="text-lg font-semibold text-zinc-900 mb-4">Select Your Career Domain</h2>
        <div className="grid sm:grid-cols-5 gap-4">
          {domains.map((domain) => (
            <button
              key={domain.id}
              onClick={() => {
                setSelectedDomain(domain.id);
                const domainRoles = roles.filter((r) => r.domain === domain.id);
                if (domainRoles.length > 0) setSelectedRole(domainRoles[0]);
              }}
              className={`p-4 rounded-xl border text-center transition-all ${
                selectedDomain === domain.id
                  ? 'border-zinc-400 bg-zinc-50'
                  : 'border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'
              }`}
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-zinc-900 flex items-center justify-center">
                <domain.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm font-medium text-zinc-900">{domain.name}</p>
              <p className="text-xs text-zinc-500 mt-1">{domain.roles} roles</p>
            </button>
          ))}
        </div>
      </div>

      {/* Role Selection & Roadmap */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Roles List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-zinc-900">Available Roles</h2>
          {filteredRoles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                selectedRole.id === role.id
                  ? 'border-zinc-400 bg-zinc-50'
                  : 'border-zinc-200 hover:border-zinc-300 bg-white'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-medium text-zinc-900">{role.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1">{role.description}</p>
                </div>
                <ChevronRight className={`w-5 h-5 ${selectedRole.id === role.id ? 'text-zinc-700' : 'text-zinc-400'}`} />
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs text-red-700 font-medium bg-red-50 px-2 py-0.5 rounded-full">
                  {role.hiringTrend}
                </span>
                <span className="text-xs text-zinc-500">{role.weeks} weeks</span>
              </div>
              {role.progress > 0 && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
                    <span>Progress</span>
                    <span>{role.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-700 rounded-full" style={{ width: `${role.progress}%` }} />
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Role Details & Roadmap */}
        <div className="lg:col-span-2 space-y-6">
          {/* Role Info */}
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-xl font-bold text-zinc-900">{selectedRole.title}</h2>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      selectedRole.difficulty === 'Advanced'
                        ? 'bg-red-100 text-red-700'
                        : selectedRole.difficulty === 'Intermediate'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {selectedRole.difficulty}
                    </span>
                  </div>
                  <p className="text-zinc-500">{selectedRole.description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <p className="text-xs text-zinc-600 mb-1 font-medium">Estimated Time</p>
                  <p className="text-lg font-bold text-zinc-900 flex items-center gap-1">
                    <Clock className="w-4 h-4 text-zinc-700" />
                    {selectedRole.weeks} weeks
                  </p>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <p className="text-xs text-zinc-600 mb-1 font-medium">Salary Range</p>
                  <p className="text-lg font-bold text-zinc-900">{formatSalaryRange(selectedRole.salaryMin, selectedRole.salaryMax)}</p>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <p className="text-xs text-zinc-600 mb-1 font-medium">Hiring Trend</p>
                  <p className="text-lg font-bold text-zinc-900 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    {selectedRole.hiringTrend}
                  </p>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <p className="text-xs text-zinc-600 mb-1 font-medium">Progress</p>
                  <p className="text-lg font-bold text-zinc-900">{selectedRole.progress}%</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs text-zinc-500 mb-2">Top Hiring Companies</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRole.companies.map((company) => (
                    <span key={company} className="px-3 py-1.5 bg-zinc-100 text-zinc-700 text-sm rounded-lg flex items-center gap-1">
                      <div className="w-5 h-5 bg-white rounded flex items-center justify-center text-xs font-bold text-zinc-600 border border-zinc-200">
                        {company[0]}
                      </div>
                      {company}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedRole.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-zinc-100 text-zinc-700 text-sm rounded-full border border-zinc-200">
                    {skill}
                  </span>
                ))}
              </div>

              <button className="btn-primary w-full">
                {selectedRole.progress > 0 ? (
                  <>
                    Continue Roadmap <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" /> Start This Roadmap
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Roadmap Timeline */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-zinc-900">Your Roadmap</h3>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1 text-green-600">
                  <div className="w-3 h-3 rounded-full bg-green-600" /> Completed
                </span>
                <span className="flex items-center gap-1 text-zinc-500">
                  <div className="w-3 h-3 rounded-full bg-zinc-200" /> Upcoming
                </span>
              </div>
            </div>
            <div className="space-y-4">
              {roadmapSteps.map((step, index) => (
                <div
                  key={step.week}
                  className={`flex gap-4 p-4 rounded-xl transition-all ${
                    step.completed ? 'bg-green-50 border border-green-200' : 'bg-zinc-50 border border-zinc-100'
                  }`}
                >
                  <div className="flex-shrink-0">
                    {step.completed ? (
                      <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center shadow-md">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-white border-2 border-zinc-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-zinc-400">{index + 1}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-zinc-500 bg-white px-2 py-0.5 rounded-full border border-zinc-200">{step.week}</span>
                      <span className="text-xs text-zinc-400">{step.hours}h</span>
                      {step.completed && (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Check className="w-3 h-3" /> Completed
                        </span>
                      )}
                    </div>
                    <h4 className="font-medium text-zinc-900">{step.title}</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {step.topics.map((topic) => (
                        <span key={topic} className="text-xs bg-white text-zinc-600 px-2 py-1 rounded border border-zinc-200">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  {!step.completed && (
                    <div className="flex items-center">
                      <Lock className="w-4 h-4 text-zinc-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Overall Progress */}
            <div className="mt-6 p-4 bg-zinc-50 rounded-xl border border-zinc-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-zinc-700">Overall Roadmap Progress</span>
                <span className="text-sm font-bold text-zinc-900">2 / 6 milestones</span>
              </div>
              <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                <div className="h-full w-[33%] bg-zinc-700 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
