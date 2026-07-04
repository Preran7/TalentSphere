import { useState, useEffect } from 'react';
import { ArrowRight, Brain, Check, ChevronRight, Clock, Code2, Database, Cloud, Shield, Sparkles, TrendingUp, Play, Lock, AlertCircle, ExternalLink, HelpCircle, Star, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatSalaryRange } from '../../data/careers';
import { useUserContext } from '../../contexts/UserContext';
import { allRoles } from '../../data/allRoles';
import { roleProjects } from '../../data/roleProjects';
import { certificationsData } from '../../data/certificationsData';

// Core domains list
const domains = [
  { id: 'ai-ml', name: 'AI & Machine Learning', icon: Brain, roles: 11, color: 'blue' },
  { id: 'software-dev', name: 'Software Development', icon: Code2, roles: 4, color: 'emerald' },
  { id: 'data', name: 'Data Engineering & Analytics', icon: Database, roles: 3, color: 'cyan' },
  { id: 'cloud', name: 'Cloud, DevOps & Infrastructure', icon: Cloud, roles: 3, color: 'violet' },
  { id: 'security', name: 'Cybersecurity', icon: Shield, roles: 3, color: 'red' },
  { id: 'testing', name: 'Software Testing', icon: HelpCircle, roles: 2, color: 'amber' },
  { id: 'design', name: 'Design & Product', icon: Star, roles: 3, color: 'rose' },
  { id: 'enterprise', name: 'Enterprise Platforms', icon: Rocket, roles: 2, color: 'indigo' },
  { id: 'emerging', name: 'Emerging Technologies', icon: Sparkles, roles: 2, color: 'orange' }
];

const roles = allRoles;

export function CareerRoadmap() {
  const { state, updateCareerGoal, showToast } = useUserContext();
  const [selectedDomain, setSelectedDomain] = useState('ai-ml');

  const hasActiveEnrolledPath = !!state?.careerGoal && (state?.careerReadiness || 0) < 100;

  // Find active goal role or default to first AI Engineer
  const goalClean = (state?.careerGoal || 'AI Engineer').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const activeRoleFromState = roles.find(r => r.title.toLowerCase().replace(/[^a-z0-9]+/g, '') === goalClean);
  
  const [selectedRole, setSelectedRole] = useState(activeRoleFromState || roles[0]);
  const [activeTab, setActiveTab] = useState<'about' | 'skills' | 'growth' | 'projects' | 'roadmap'>('about');

  useEffect(() => {
    if (hasActiveEnrolledPath && activeRoleFromState) {
      setSelectedRole(activeRoleFromState);
    }
  }, [state?.careerGoal, hasActiveEnrolledPath, activeRoleFromState]);

  const filteredRoles = roles.filter((role) => role.domain === selectedDomain);

  return (
    <div className="space-y-6 animate-fade-in font-sans text-zinc-900">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Career Roadmap Explorer</h1>
          <p className="text-zinc-500">Analyze professional profiles, tech stack verify guides, and timelines</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-full text-xs border border-zinc-200 self-start">
          <TrendingUp className="w-4 h-4 text-green-600 animate-pulse" />
          <span className="font-bold">Hiring Demand Peak: AI & ML (+35%)</span>
        </div>
      </div>

      {/* NON-NEGOTIABLE CORE FOUNDATIONS DISPLAY BANNER */}
      <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-2xl p-6 text-white border border-zinc-850 shadow-md">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="w-5 h-5 text-amber-400" />
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">Non-Negotiable Core Foundations</h3>
        </div>
        <p className="text-xs text-zinc-350 max-w-2xl mb-4 font-medium">
          Regardless of which specialized career path you choose, these three subjects are essential for all tech screening processes.
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          <Link
            to="/dashboard/practice"
            className="flex items-center justify-between p-3.5 bg-white/5 border border-white/10 rounded-xl hover:border-white/30 transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-zinc-300" />
              <div>
                <span className="text-xs font-bold block">DSA Foundations</span>
                <span className="text-[10px] text-zinc-450 block mt-0.5">Arrays, Trees, Graphs, DP</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/dashboard/practice"
            className="flex items-center justify-between p-3.5 bg-white/5 border border-white/10 rounded-xl hover:border-white/30 transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <Database className="w-4 h-4 text-zinc-300" />
              <div>
                <span className="text-xs font-bold block">SQL Databases</span>
                <span className="text-[10px] text-zinc-450 block mt-0.5">Joins, Indexes, Subqueries</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/dashboard/practice"
            className="flex items-center justify-between p-3.5 bg-white/5 border border-white/10 rounded-xl hover:border-white/30 transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4 text-zinc-300" />
              <div>
                <span className="text-xs font-bold block">Aptitude Core</span>
                <span className="text-[10px] text-zinc-450 block mt-0.5">Quantitative, Logical, Verbal</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Active Goal Highlight Banner */}
      {state.careerGoal && (
        <div className="bg-white border p-4 rounded-xl flex items-center justify-between shadow-sm border-zinc-200">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-zinc-900" />
            <div>
              <span className="text-[10px] font-bold text-zinc-450 uppercase block">Active Study Objective</span>
              <span className="text-sm font-extrabold text-zinc-900">{state.careerGoal} Workspace</span>
            </div>
          </div>
          <button
            onClick={() => {
              const matching = roles.find(r => r.title.toLowerCase().replace(/[^a-z0-9]+/g, '') === goalClean);
              if (matching) setSelectedRole(matching);
              showToast(`Navigated to active goal: ${state.careerGoal}`, 0, 'info');
            }}
            className="px-3 py-1 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800"
          >
            Inspect Path
          </button>
        </div>
      )}

      {/* Domain Selection */}
      {!hasActiveEnrolledPath && (
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
          <h2 className="text-sm font-extrabold text-zinc-900 mb-4 uppercase tracking-wider">Select Career Domain Catalog</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {domains.map((domain) => (
              <button
                key={domain.id}
                onClick={() => {
                  setSelectedDomain(domain.id);
                  const domainRoles = roles.filter((r) => r.domain === domain.id);
                  if (domainRoles.length > 0) {
                    setSelectedRole(domainRoles[0]);
                  }
                }}
                className={`p-4 rounded-xl border text-center transition-all ${
                  selectedDomain === domain.id
                    ? 'border-zinc-900 bg-zinc-50 shadow-inner'
                    : 'border-zinc-200 hover:border-zinc-350 hover:bg-zinc-50'
                }`}
              >
                <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-zinc-900 flex items-center justify-center text-white">
                  <domain.icon className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-zinc-900 truncate" title={domain.name}>{domain.name}</p>
                <p className="text-[10px] text-zinc-450 font-bold uppercase tracking-wider mt-1">{domain.roles} roles</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Role Selection & Roadmap */}
      <div className={hasActiveEnrolledPath ? "block" : "grid lg:grid-cols-3 gap-6"}>
        
        {/* Roles List */}
        {!hasActiveEnrolledPath && (
          <div className="space-y-4 lg:col-span-1">
            <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wider">Available Specialized Roles</h2>
            <div className="space-y-3">
              {filteredRoles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role)}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    selectedRole.id === role.id
                      ? 'border-zinc-900 bg-zinc-50/50 shadow-inner'
                      : 'border-zinc-200 hover:border-zinc-350 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-zinc-905 text-sm">{role.title}</h3>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed line-clamp-2">{role.description}</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 mt-0.5 ${selectedRole.id === role.id ? 'text-zinc-900' : 'text-zinc-400'}`} />
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-[10px] text-green-700 font-bold bg-green-50 border border-green-200 px-2 py-0.5 rounded uppercase">
                      {role.hiringTrend} Demand
                    </span>
                    <span className="text-[10px] font-bold text-zinc-455 uppercase">{role.weeks} weeks</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Role details accordion workspace */}
        <div className={hasActiveEnrolledPath ? "w-full space-y-6" : "lg:col-span-2 space-y-6"}>
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-zinc-900 flex items-center gap-2">
                  {selectedRole.title}
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    selectedRole.difficulty === 'Advanced' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {selectedRole.difficulty}
                  </span>
                </h2>
                <p className="text-xs text-zinc-500 mt-1">{selectedRole.description}</p>
              </div>

              {state.careerGoal === selectedRole.title ? (
                <span className="px-3 py-1 bg-green-50 text-green-700 border border-green-200 text-xs font-bold rounded-lg flex items-center gap-1 self-start sm:self-center">
                  <Check className="w-4.5 h-4.5" /> Active Target
                </span>
              ) : (
                <button
                  onClick={() => {
                    updateCareerGoal(selectedRole.title);
                    showToast(`Career objective configured: ${selectedRole.title}!`, 50, 'success');
                  }}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg transition-colors self-start"
                >
                  Configure Workspace Goal
                </button>
              )}
            </div>

            {state.careerGoal && state.careerGoal.toLowerCase().replace(/[^a-z0-9]+/g, '') !== selectedRole.title.toLowerCase().replace(/[^a-z0-9]+/g, '') ? (
              /* Enrolled lock screen */
              <div className="p-8 text-center space-y-6">
                <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto border border-amber-200 animate-pulse">
                  <Lock className="w-8 h-8" />
                </div>
                <div className="space-y-2 max-w-sm mx-auto">
                  <h3 className="text-base font-bold text-zinc-900">Career Path Enrolled: {state.careerGoal}</h3>
                  <p className="text-xs text-zinc-550 leading-relaxed font-semibold">
                    You are currently actively pursuing your target roadmap for <strong>{state.careerGoal}</strong>.
                    To maintain absolute focus, the detailed study roadmap and tech stack progress bars for <strong>{selectedRole.title}</strong> are locked until you complete your active objectives.
                  </p>
                </div>
                
                <div className="p-4 bg-zinc-50 border rounded-xl max-w-sm mx-auto space-y-2">
                  <div className="flex justify-between items-center text-[9px] font-bold text-zinc-500 uppercase">
                    <span>Target Progress</span>
                    <span>20% Complete</span>
                  </div>
                  <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-900 rounded-full" style={{ width: '20%' }} />
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => {
                      const matching = roles.find(r => r.title.toLowerCase().replace(/[^a-z0-9]+/g, '') === goalClean);
                      if (matching) setSelectedRole(matching);
                    }}
                    className="px-4 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800"
                  >
                    Return to Enrolled Path
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Accordion detail tabs selector */}
                <div className="flex border-b border-zinc-100 bg-zinc-50/50 p-1.5 overflow-x-auto gap-1">
                  {(['about', 'skills', 'growth', 'projects', 'roadmap'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 text-[10px] font-bold uppercase rounded-lg transition-all whitespace-nowrap ${
                        activeTab === tab
                          ? 'bg-white text-zinc-900 shadow-sm border'
                          : 'text-zinc-650 hover:bg-zinc-100'
                      }`}
                    >
                      {tab === 'about' && 'Overview'}
                      {tab === 'skills' && 'Vetted Tech Stack'}
                      {tab === 'growth' && 'Career Growth'}
                      {tab === 'projects' && 'Vetted Projects'}
                      {tab === 'roadmap' && 'Study Roadmap'}
                    </button>
                  ))}
                </div>

                {/* Tab content view */}
                <div className="p-6">
                  
                  {/* TAB 1: OVERVIEW */}
                  {activeTab === 'about' && (
                    <div className="space-y-6 animate-fade-in text-xs font-semibold text-zinc-700">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="p-4 bg-zinc-50 border rounded-xl">
                          <span className="text-[10px] text-zinc-455 uppercase block mb-1">About the Role</span>
                          <p className="text-zinc-805 leading-relaxed">{selectedRole.about}</p>
                        </div>
                        <div className="p-4 bg-zinc-50 border rounded-xl">
                          <span className="text-[10px] text-zinc-455 uppercase block mb-1">Day-to-Day Sprints</span>
                          <p className="text-zinc-805 leading-relaxed">{selectedRole.dayToDay}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                        <div className="p-3 bg-zinc-50 border rounded-xl">
                          <span className="text-base font-black text-zinc-900 block">₹{selectedRole.salaryMin / 100000}L - ₹{selectedRole.salaryMax / 100000}L</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">Average Package</span>
                        </div>
                        <div className="p-3 bg-zinc-50 border rounded-xl">
                          <span className="text-base font-black text-zinc-900 block">{selectedRole.hiringTrend}</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">Hiring Demand</span>
                        </div>
                        <div className="p-3 bg-zinc-50 border rounded-xl">
                          <span className="text-base font-black text-zinc-900 block">{selectedRole.weeks} wks</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">Est. Duration</span>
                        </div>
                        <div className="p-3 bg-zinc-50 border rounded-xl">
                          <span className="text-base font-black text-zinc-900 block">{selectedRole.difficulty}</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">Difficulty level</span>
                        </div>
                      </div>

                      <div className="p-4 bg-zinc-50 border rounded-xl">
                        <span className="text-[10px] text-zinc-455 uppercase block mb-1">Who Should Choose This?</span>
                        <p className="text-zinc-805 leading-relaxed">{selectedRole.whoShouldChoose}</p>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: VETTED TECH STACK */}
                  {activeTab === 'skills' && (
                    <div className="space-y-4 animate-fade-in text-xs font-semibold">
                      {selectedRole.techStack.map(stack => (
                        <div key={stack.name} className="p-4 bg-zinc-50 border rounded-xl flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-zinc-900 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                              {stack.logo}
                            </div>
                            <div>
                              <a
                                href={stack.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-zinc-905 hover:underline flex items-center gap-1"
                              >
                                {stack.name} <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                              <span className="text-[10px] text-zinc-450 block mt-0.5">Click to verify GeeksforGeeks reference</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 w-40">
                            <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
                              <div className="h-full bg-zinc-900 rounded-full" style={{ width: `${stack.progress}%` }} />
                            </div>
                            <span className="text-[10px] font-bold text-zinc-900">{stack.progress}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* TAB 3: CAREER GROWTH */}
                  {activeTab === 'growth' && (
                    <div className="space-y-4 animate-fade-in text-xs font-semibold">
                      <div className="p-4 bg-zinc-50 border rounded-xl">
                        <span className="text-[10px] text-zinc-455 uppercase block mb-1">Career Ladder Milestones</span>
                        <p className="text-zinc-805 leading-relaxed">{selectedRole.growthText}</p>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: VETTED PROJECTS */}
                  {activeTab === 'projects' && (
                    <div className="space-y-6 animate-fade-in text-xs font-semibold">
                      {/* Vetted Projects */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 border-b pb-2">
                          <Rocket className="w-5 h-5 text-indigo-600" />
                          <h3 className="text-sm font-bold text-zinc-900">Vetted Portfolio Projects</h3>
                        </div>
                        
                        <div className="grid gap-4">
                          {(roleProjects || []).filter(p => p.role.toLowerCase().replace(/[^a-z0-9]+/g, '') === selectedRole.title.toLowerCase().replace(/[^a-z0-9]+/g, '')).map((proj, idx) => (
                            <div key={idx} className="p-5 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3 text-left">
                              <div className="flex justify-between items-center flex-wrap gap-2">
                                <h4 className="font-extrabold text-zinc-900 text-sm">{proj.title}</h4>
                                <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase ${
                                  proj.difficulty === 'Beginner' ? 'bg-green-50 text-green-700 border border-green-200' :
                                  proj.difficulty === 'Intermediate' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                                  'bg-red-50 text-red-700 border border-red-200'
                                }`}>
                                  {proj.difficulty}
                                </span>
                              </div>
                              <p className="text-zinc-650 leading-relaxed font-semibold">{proj.description}</p>
                              
                              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                                <div>
                                  <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-1">Key Features</span>
                                  <ul className="list-disc list-inside space-y-1 text-zinc-600">
                                    {(proj.features || []).map((feat, i) => (
                                      <li key={i}>{feat}</li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase">
                                    <span>Time Commitment</span>
                                    <span>{proj.estimatedHours} Hours</span>
                                  </div>
                                  <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase">
                                    <span>Resume Value</span>
                                    <span>{proj.resumeValue}/10</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Certifications */}
                      <div className="space-y-4 pt-4">
                        <div className="flex items-center gap-2 border-b pb-2">
                          <Award className="w-5 h-5 text-indigo-600" />
                          <h3 className="text-sm font-bold text-zinc-900">Vetted Certifications Benchmarks</h3>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          {(certificationsData || []).filter(c => 
                            selectedRole.certifications.some(rc => rc.toLowerCase().includes(c.title.toLowerCase()) || c.title.toLowerCase().includes(rc.toLowerCase()))
                          ).map((cert, idx) => (
                            <div key={idx} className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3 text-left">
                              <div className="flex justify-between items-start gap-2">
                                <div className="space-y-0.5">
                                  <h4 className="font-extrabold text-zinc-900 text-xs leading-tight">{cert.title}</h4>
                                  <span className="text-[10px] text-zinc-450 font-bold block">{cert.provider}</span>
                                </div>
                                <span className="px-2 py-0.5 text-[8px] font-bold rounded bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase whitespace-nowrap">
                                  {cert.type}
                                </span>
                              </div>
                              
                              <div className="flex flex-wrap gap-1.5">
                                {cert.skills.map(skill => (
                                  <span key={skill} className="px-1.5 py-0.5 bg-white border text-[9px] text-zinc-600 rounded">
                                    {skill}
                                  </span>
                                ))}
                              </div>

                              <div className="flex justify-between items-center text-[10px] text-zinc-500 font-bold uppercase border-t pt-2">
                                <span>Cost: {cert.cost}</span>
                                <span>ROI: {cert.roi}/10</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 5: STUDY ROADMAP */}
                  {activeTab === 'roadmap' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between text-xs font-bold text-zinc-455 uppercase tracking-wider mb-2">
                        <span>Sprint Milestones</span>
                        <span>Estimated Study Hours</span>
                      </div>

                      <div className="space-y-3">
                        {selectedRole.roadmapSteps.map((step, idx) => (
                          <div
                            key={idx}
                            className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                              step.completed ? 'bg-zinc-50/50 border-zinc-200' : 'bg-white border-zinc-200'
                            }`}
                          >
                            <div className="space-y-1.5 flex-1 min-w-0 pr-4">
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] font-bold text-zinc-500 bg-white px-2 py-0.5 rounded-full border">{step.week}</span>
                                {step.completed && (
                                  <span className="text-[8px] font-bold text-green-750 bg-green-105 px-2 py-0.5 rounded uppercase tracking-wider">Completed</span>
                                )}
                              </div>
                              <h4 className="font-extrabold text-zinc-900 text-sm truncate">{step.title}</h4>
                              <div className="flex flex-wrap gap-1.5">
                                {step.topics.map(t => (
                                  <span key={t} className="px-2 py-0.5 bg-white border text-[9px] text-zinc-600 rounded">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="text-right">
                              <span className="text-xs font-bold text-zinc-850 block">{step.hours} hrs</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
