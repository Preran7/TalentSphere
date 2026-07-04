import { useState } from 'react';
import { roleProjects } from '../../data/roleProjects';
import { Filter, Clock, Star, ExternalLink, TrendingUp, Sparkles, Code2, Zap, Target, ChevronRight, X, Copy, Check } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export function ProjectsHub() {
  const { state, showToast } = useUserContext();
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  
  // Modal State
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  // Clean career goal matching
  const activeGoalClean = (state.careerGoal || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const domainProjects = roleProjects.filter(p =>
    (p.role || '').toLowerCase().replace(/[^a-z0-9]+/g, '') === activeGoalClean
  );

  // Fallback to all projects if no domain projects are found
  const projectsToDisplay = domainProjects.length > 0 ? domainProjects : roleProjects;

  const filteredProjects = projectsToDisplay.filter((p) => {
    if (selectedDifficulty !== 'All' && p.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()) return false;
    return true;
  });

  const yourStats = [
    { label: 'Completed', value: 3, icon: Star, color: 'blue' },
    { label: 'In Progress', value: 2, icon: Code2, color: 'blue' },
    { label: 'Available', value: filteredProjects.length, icon: Target, color: 'gray' },
    { label: 'Avg. Value', value: '8.5/10', icon: TrendingUp, color: 'gray' },
  ];

  const handleCopyReadme = (readmeText: string) => {
    navigator.clipboard.writeText(readmeText);
    setIsCopied(true);
    showToast('README template copied to clipboard!', 0, 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Projects Hub</h1>
          <p className="text-zinc-500">
            {domainProjects.length > 0
              ? `Real-world portfolio projects for your target role: "${state.careerGoal}"`
              : 'Build real-world projects to showcase your skills'}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-full text-sm border border-zinc-200">
          <Sparkles className="w-4 h-4 text-zinc-650" />
          <span className="font-semibold">AI domain-vetted projects</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        {yourStats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-5 border border-zinc-200 hover:shadow-soft transition-shadow">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                stat.color === 'blue' ? 'bg-zinc-105 text-zinc-800 border' :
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
      {filteredProjects.length > 0 && (
        <div className="bg-zinc-900 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl border border-zinc-800">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span className="text-sm font-medium text-white/90">Recommended Level-2 Project</span>
              </div>
              <h2 className="text-xl font-bold mb-2">{filteredProjects[Math.min(1, filteredProjects.length - 1)].title}</h2>
              <p className="text-white/80 mb-4 max-w-lg text-sm line-clamp-2">
                {filteredProjects[Math.min(1, filteredProjects.length - 1)].description}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs bg-white/10 px-3 py-1 rounded-full">Intermediate</span>
                <span className="text-xs bg-white/10 px-3 py-1 rounded-full">
                  Value: {filteredProjects[Math.min(1, filteredProjects.length - 1)].resumeValue}/10
                </span>
                <span className="text-xs bg-white/10 px-3 py-1 rounded-full">
                  {filteredProjects[Math.min(1, filteredProjects.length - 1)].estimatedHours} hours
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedProject(filteredProjects[Math.min(1, filteredProjects.length - 1)])}
              className="px-6 py-3 bg-white text-zinc-900 font-semibold rounded-xl hover:bg-zinc-150 transition-colors shrink-0 text-sm"
            >
              Start Project <ChevronRight className="w-4 h-4 inline ml-1" />
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-400" />
            <span className="text-sm text-zinc-650 font-medium">Difficulty:</span>
          </div>
          <div className="flex gap-2">
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  selectedDifficulty === diff
                    ? 'bg-zinc-900 border-zinc-900 text-white'
                    : 'bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
          <div className="flex-1" />
          <span className="text-sm text-zinc-550 font-medium">{filteredProjects.length} matching projects</span>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-elevated hover:border-zinc-400 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    project.difficulty === 'Beginner' ? 'bg-green-50 text-green-700' :
                    project.difficulty === 'Intermediate' ? 'bg-amber-50 text-amber-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    {project.difficulty}
                  </span>
                  <span className="text-xs text-zinc-400 font-semibold truncate max-w-[120px]" title={project.role}>
                    {project.role}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
              </div>

              <h3 className="font-bold text-zinc-900 group-hover:text-zinc-700 transition-colors text-base line-clamp-1">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-500 line-clamp-3 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.techStack.slice(0, 4).map((tech: string) => (
                  <span key={tech} className="text-[10px] bg-zinc-100 text-zinc-700 font-semibold px-2 py-0.5 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-6 pt-4 border-t border-zinc-100 bg-zinc-50/50">
              <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {project.estimatedHours}h
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-500" />
                  <span>{project.resumeValue}/10 Resume Value</span>
                </div>
              </div>
              <button className="text-xs text-zinc-800 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Start <ChevronRight className="w-4 h-4 inline" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-200">
              <div>
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                  {selectedProject.role} · {selectedProject.difficulty}
                </span>
                <h2 className="text-xl font-bold text-zinc-900">{selectedProject.title}</h2>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-zinc-650" />
              </button>
            </div>

            {/* Content body */}
            <div className="p-6 space-y-6 flex-1 overflow-y-auto">
              <div className="space-y-2">
                <h3 className="font-bold text-zinc-900 text-sm uppercase tracking-wider text-zinc-400">Description</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{selectedProject.description}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-50 border rounded-xl">
                  <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Tech Stack & Tools</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedProject.techStack.map((tech: string) => (
                      <span key={tech} className="text-xs bg-white border px-2 py-0.5 rounded-full font-medium text-zinc-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-4 bg-zinc-50 border rounded-xl">
                  <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Resume / Portfolio Value</span>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Star className="w-5 h-5 text-amber-500" />
                    <span className="text-lg font-bold text-zinc-900">{selectedProject.resumeValue}/10</span>
                    <span className="text-xs text-zinc-400 font-medium">({selectedProject.estimatedHours}h est. workload)</span>
                  </div>
                </div>
              </div>

              {selectedProject.features && selectedProject.features.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-bold text-zinc-900 text-sm uppercase tracking-wider text-zinc-400">Key Features to Build</h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature: string, idx: number) => (
                      <li key={idx} className="text-sm text-zinc-600 flex items-start gap-2.5">
                        <span className="w-5 h-5 bg-zinc-100 text-zinc-700 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.outcomes && (
                <div className="space-y-2">
                  <h3 className="font-bold text-zinc-900 text-sm uppercase tracking-wider text-zinc-400">Learning Outcomes</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed bg-zinc-50 border p-4 rounded-xl">
                    {selectedProject.outcomes}
                  </p>
                </div>
              )}

              {/* GitHub README Template section */}
              <div className="space-y-3 pt-4 border-t border-zinc-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-zinc-950 text-sm flex items-center gap-1.5">
                    <Code2 className="w-4.5 h-4.5 text-zinc-700" /> Portfolio README Template
                  </h3>
                  <button
                    onClick={() => handleCopyReadme(
                      `# ${selectedProject.title}\n\n## 📌 Project Overview\n${selectedProject.description}\n\n## 🛠️ Tech Stack & Tools\n${selectedProject.techStack.map((t: string) => `* ${t}`).join('\n')}\n\n## 🚀 Key Features\n${selectedProject.features.map((f: string) => `* ${f}`).join('\n')}`
                    )}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 text-zinc-700 hover:bg-zinc-200 rounded-lg text-xs font-semibold transition-colors"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {isCopied ? 'Copied' : 'Copy Template'}
                  </button>
                </div>
                <div className="bg-zinc-950 text-zinc-300 rounded-xl p-4 font-mono text-xs overflow-x-auto max-h-48 whitespace-pre">
                  {`# ${selectedProject.title}\n\n## 📌 Project Overview\n${selectedProject.description}\n\n## 🛠️ Tech Stack & Tools\n${selectedProject.techStack.map((t: string) => `* ${t}`).join('\n')}\n\n## 🚀 Key Features\n${selectedProject.features.map((f: string) => `* ${f}`).join('\n')}`}
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex justify-end gap-3 rounded-b-2xl">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 border border-zinc-200 hover:bg-zinc-100 rounded-lg text-sm font-semibold transition-colors text-zinc-650"
              >
                Close Details
              </button>
              <button
                onClick={() => {
                  showToast(`Started: ${selectedProject.title}`, 20, 'success');
                  setSelectedProject(null);
                }}
                className="px-5 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-sm font-semibold transition-colors shadow-sm"
              >
                Accept and Start Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
