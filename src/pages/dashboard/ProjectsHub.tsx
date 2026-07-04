import { useState } from 'react';
import { sampleProjects } from '../../data/careers';
import { Filter, Clock, Star, ExternalLink, TrendingUp, Sparkles, Code2, Zap, Target, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const types = ['All', 'Mini', 'Intermediate', 'Major', 'Industry'];
const techStacks = ['All', 'React', 'Python', 'Node.js', 'Java', 'Full Stack'];

export function ProjectsHub() {
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');

  const filteredProjects = sampleProjects.filter((p) => {
    if (selectedDifficulty !== 'All' && p.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()) return false;
    if (selectedType !== 'All' && p.type.toLowerCase() !== selectedType.toLowerCase()) return false;
    if (selectedTech !== 'All' && !p.techStack.some(t => t.toLowerCase().includes(selectedTech.toLowerCase()))) return false;
    return true;
  });

  const yourStats = [
    { label: 'Completed', value: 3, icon: Star, color: 'blue' },
    { label: 'In Progress', value: 2, icon: Code2, color: 'blue' },
    { label: 'Available', value: filteredProjects.length, icon: Target, color: 'gray' },
    { label: 'Avg. Value', value: '8.5/10', icon: TrendingUp, color: 'gray' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Projects Hub</h1>
          <p className="text-zinc-500">Build real-world projects to showcase your skills</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm">
          <Sparkles className="w-4 h-4" />
          <span className="font-medium">AI-recommended projects</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        {yourStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-5 border border-zinc-200 hover:shadow-soft transition-shadow">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                'bg-zinc-100 text-zinc-600'
              }`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-zinc-900">{stat.value}</div>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Project */}
      <div className="bg-zinc-800 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="relative flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-medium text-white/90">Recommended for you</span>
            </div>
            <h2 className="text-xl font-bold mb-2">E-commerce Platform with Payment Integration</h2>
            <p className="text-white/80 mb-4 max-w-lg">Build a full-fledged e-commerce platform with Razorpay/Paytm integration. Perfect for showcasing full-stack skills to Indian tech companies.</p>
            <div className="flex items-center gap-4">
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">~40 hours</span>
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Intermediate</span>
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">9/10 Resume Value</span>
            </div>
          </div>
          <Link to="/projects/ecommerce" className="px-6 py-3 bg-white text-zinc-900 font-semibold rounded-xl hover:bg-zinc-100 transition-colors shrink-0">
            Start Project <ChevronRight className="w-4 h-4 inline ml-1" />
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-400" />
            <span className="text-sm text-zinc-600">Filter:</span>
          </div>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm min-w-[120px]"
          >
            {difficulties.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm min-w-[120px]"
          >
            {types.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select
            value={selectedTech}
            onChange={(e) => setSelectedTech(e.target.value)}
            className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm min-w-[120px]"
          >
            {techStacks.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="flex-1" />
          <span className="text-sm text-zinc-500">{filteredProjects.length} projects</span>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-elevated transition-all cursor-pointer group"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      project.difficulty === 'beginner'
                        ? 'bg-green-100 text-green-700'
                        : project.difficulty === 'intermediate'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {project.difficulty}
                  </span>
                  <span className="text-xs bg-zinc-100 text-zinc-700 px-2 py-1 rounded-full capitalize">
                    {project.type}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
              </div>

              <h3 className="font-semibold text-zinc-900 mb-2 group-hover:text-zinc-700 transition-colors text-lg">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-600 mb-4 line-clamp-2">{project.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-xs bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded-full">
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="text-xs text-zinc-400">+{project.techStack.length - 4} more</span>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                <div className="flex items-center gap-4 text-sm text-zinc-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {project.estimatedHours}h
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium text-zinc-900">{project.resumeValue}/10</span>
                  </div>
                </div>
                <button className="text-sm text-zinc-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  View <ChevronRight className="w-4 h-4 inline" />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Skills You'll Gain */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-6">
        <h2 className="text-lg font-semibold text-zinc-900 mb-4">Skills You'll Build</h2>
        <div className="flex flex-wrap gap-2">
          {['React', 'Node.js', 'REST APIs', 'Authentication', 'Database Design', 'State Management', 'Testing', 'CI/CD', 'AWS', 'System Design', 'Payment Integration', 'TypeScript'].map((skill) => (
            <span key={skill} className="px-3 py-1.5 bg-zinc-50 text-zinc-700 rounded-lg text-sm hover:bg-zinc-100 hover:text-zinc-900 transition-colors cursor-pointer">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
