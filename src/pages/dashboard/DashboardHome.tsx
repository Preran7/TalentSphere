import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Code2, Rocket, Video, FileText,
  TrendingUp, Briefcase, Zap, Clock, Target, Trophy, Flame, Calendar, Bell, Star, Award, ChevronRight, IndianRupee, MapPin, Building
} from 'lucide-react';
import { sampleJobs } from '../../data/careers';
import { useUserContext } from '../../contexts/UserContext';

const getCompanyLogo = (companyName: string) => {
  const cleanName = companyName.toLowerCase();
  if (cleanName.includes('google')) {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
      </svg>
    );
  }
  if (cleanName.includes('microsoft')) {
    return (
      <svg className="w-5 h-5" viewBox="0 0 23 23" fill="none">
        <path d="M0 0h11v11H0z" fill="#F25022"/>
        <path d="M12 0h11v11H12z" fill="#7FBA00"/>
        <path d="M0 12h11v11H0z" fill="#00A4EF"/>
        <path d="M12 12h11v11H12z" fill="#FFB900"/>
      </svg>
    );
  }
  if (cleanName.includes('amazon')) {
    return (
      <svg className="w-6 h-6 text-[#FF9900]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.6 15.6c-1.3 1.1-3.2 1.7-5.2 1.7-3.1 0-5.8-1.5-7.1-3.8-.3-.5.1-.8.6-.5 1.5.8 3.5 1.2 5.6 1.2 2 0 4.1-.5 5.6-1.5.4-.3.7.1.4.5z"/>
        <path d="M19.9 13.5c-.2-.3-.6-.2-.8 0-.8.9-2.1 1.3-3.2 1.3-1.8 0-3.5-.9-4.3-2.4-.2-.4-.6-.2-.5.2.7 1.8 2.6 2.9 4.7 2.9 1.4 0 2.9-.6 3.9-1.7.3-.3.2-.6 0-.3z"/>
      </svg>
    );
  }
  if (cleanName.includes('flipkart')) {
    return (
      <span className="w-7 h-7 rounded-full bg-blue-600 text-white font-black text-[10px] flex items-center justify-center border border-blue-500 shadow-inner">
        Fk
      </span>
    );
  }
  if (cleanName.includes('razorpay')) {
    return (
      <span className="w-7 h-7 rounded-full bg-indigo-650 text-white font-black text-[10px] flex items-center justify-center border border-indigo-500 shadow-inner">
        Rp
      </span>
    );
  }
  return (
    <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-black text-[10px] uppercase flex items-center justify-center tracking-wider">
      {companyName.slice(0, 2)}
    </div>
  );
};

const upcomingEvents = [
  { title: 'Mock Interview with Google', date: 'Today, 4:00 PM', type: 'interview' },
  { title: 'React Quiz', date: 'Tomorrow, 10:00 AM', type: 'quiz' },
  { title: 'Project Deadline', date: 'Jul 8, 2024', type: 'deadline' },
];

export function DashboardHome() {
  const { state, toggleTask, showToast, applications } = useUserContext();

  const handleTaskClick = (taskId: string, taskTitle: string, taskType: string) => {
    const task = state.tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      const xpGains: Record<string, number> = {
        learning: 75,
        coding: 100,
        project: 150,
        interview: 200,
        resume: 50,
        video: 50,
      };
      showToast(`Completed: ${taskTitle}`, xpGains[taskType] || 50, 'xp');
    }
    toggleTask(taskId);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between stagger-item stagger-item-1">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Welcome back, {state.name}</h1>
          <p className="text-zinc-500 text-sm mt-1">Let's continue your journey to become a {state.careerGoal}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-zinc-100 px-3 py-1.5 rounded-lg border border-zinc-200">
            <Flame className="w-4 h-4 text-zinc-600" />
            <span className="text-sm font-medium text-zinc-700">{state.streak} Day Streak</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-indigo-500 transition-all duration-150 cursor-pointer stagger-item stagger-item-1 text-left">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100/50">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
            </div>
            <span className="text-xs text-zinc-400">+12%</span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{state.careerReadiness}%</div>
          <p className="text-sm text-zinc-500 mt-1">Career Readiness</p>
          <div className="mt-3 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full transition-all duration-500" style={{ width: `${state.careerReadiness}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-purple-500 transition-all duration-150 cursor-pointer stagger-item stagger-item-2 text-left">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-purple-50 rounded-xl flex items-center justify-center border border-purple-100/50">
              <Zap className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-xs text-zinc-400">{state.totalSkills} total</span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{state.skillsMastered}</div>
          <p className="text-sm text-zinc-500 mt-1">Skills Mastered</p>
          <div className="mt-3 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div className="h-full bg-purple-600 rounded-full transition-all duration-500" style={{ width: `${(state.skillsMastered / state.totalSkills) * 100}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-emerald-500 transition-all duration-150 cursor-pointer stagger-item stagger-item-3 text-left">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100/50">
              <Code2 className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="text-xs text-zinc-400">E:{state.problemsByDifficulty?.easy || 0} M:{state.problemsByDifficulty?.medium || 0}</span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{state.problemsSolved}</div>
          <p className="text-sm text-zinc-500 mt-1">Problems Solved</p>
          {state.problemsSolved === 0 ? (
            <Link to="/dashboard/coding" className="text-xs text-indigo-650 hover:text-indigo-800 font-bold block mt-2">
              Solve your first problem →
            </Link>
          ) : (
            <p className="text-xs text-zinc-400 mt-2">Hard: {state.problemsByDifficulty?.hard || 0}</p>
          )}
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-amber-500 transition-all duration-150 cursor-pointer stagger-item stagger-item-4 text-left">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center border border-amber-100/50">
              <Trophy className="w-4 h-4 text-amber-650" />
            </div>
            <span className="text-xs text-zinc-400">
              #{(() => {
                try {
                  const storedDb = localStorage.getItem('talentsphere_users_database');
                  const currentEmail = state.userEmail?.toLowerCase();
                  const list = storedDb ? JSON.parse(storedDb).filter((u: any) => u.role === 'student') : [];
                  if (currentEmail && !list.some((u: any) => u.email?.toLowerCase() === currentEmail)) {
                    list.push({ email: currentEmail, leaderboardScore: state.leaderboardScore });
                  }
                  mockStudentsList.forEach(mock => {
                    const mockEmail = `${mock.name.replace(/\s+/g, '').toLowerCase()}@talentsphere.io`;
                    if (!list.some((u: any) => u.email?.toLowerCase() === mockEmail)) {
                      list.push({ email: mockEmail, leaderboardScore: mock.leetcode + mock.codeforces + mock.codechef + mock.hackerrank + mock.interviewbit + mock.geeksforgeeks + mock.github });
                    }
                  });
                  const sorted = list.sort((a: any, b: any) => (b.leaderboardScore || 0) - (a.leaderboardScore || 0));
                  const idx = sorted.findIndex((u: any) => u.email?.toLowerCase() === currentEmail);
                  return idx !== -1 ? idx + 1 : 4;
                } catch {
                  return 4;
                }
              })()}
            </span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{(state.leaderboardScore || 0).toLocaleString()}</div>
          <p className="text-sm text-zinc-500 mt-1">Overall Platform Score</p>
          <div className="mt-3 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div className="h-full bg-amber-600 rounded-full transition-all duration-500" style={{ width: `${Math.min(100, ((state.leaderboardScore || 0) % 1000) / 10)}%` }} />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Action Center - Unified Tasks & Weekly metrics */}
          <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 p-[1.5px] rounded-2xl shadow-[0_8px_30px_rgba(79,70,229,0.15)] hover:shadow-[0_8px_30px_rgba(79,70,229,0.25)] transition-all duration-300 stagger-item stagger-item-5">
            <div className="bg-white rounded-[14.5px] p-6 space-y-6 text-left">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 pb-5">
                <div>
                  <h2 className="text-lg font-black text-zinc-900 tracking-tight flex items-center gap-2">
                    <Target className="w-5 h-5 text-indigo-600" />
                    Student Action Center
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">Custom daily milestones & weekly sprint metrics</p>
                </div>
                
                {/* Onboarding Empty state check / Progress summary */}
                {state.tasks.length === 0 ? (
                  <Link
                    to="/role-selection"
                    className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all duration-200"
                  >
                    Set up your first career goal to get customized tasks!
                  </Link>
                ) : (
                  <div className="flex items-center gap-3 bg-zinc-50 px-4 py-2 rounded-xl border border-zinc-150">
                    <span className="text-xs font-bold text-zinc-600">
                      Today's Tasks: {state.tasks.filter(t => t.completed).length}/{state.tasks.length}
                    </span>
                    <div className="w-20 h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                        style={{ width: `${(state.tasks.filter(t => t.completed).length / state.tasks.length) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Action content split layout */}
              <div className="grid md:grid-cols-5 gap-6 items-start">
                {/* Left part: Today's Tasks list (3/5 cols) */}
                <div className="md:col-span-3 space-y-3">
                  <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Today's Checklist</h3>
                  
                  {state.tasks.length === 0 ? (
                    /* Onboarding call-to-action */
                    <div className="bg-zinc-50 border border-dashed border-zinc-200 rounded-xl p-6 text-center space-y-4">
                      <p className="text-xs text-zinc-500 font-semibold">No active checklist. Set up a target career goal to generate practice tasks.</p>
                      <Link
                        to="/role-selection"
                        className="inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-bold"
                      >
                        Set up goal <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {state.tasks.map((task, index) => (
                        <div
                          key={task.id}
                          onClick={() => handleTaskClick(task.id, task.title, task.type)}
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                            task.completed
                              ? 'bg-zinc-50/50 border-zinc-150'
                              : 'bg-white border-zinc-200 hover:border-indigo-500 shadow-xs'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded border flex items-center justify-center transition-all duration-150 ${
                              task.completed
                                ? 'bg-indigo-600 border-indigo-600'
                                : 'border-zinc-300 hover:border-indigo-600'
                            }`}
                          >
                            {task.completed && (
                              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs font-bold truncate ${task.completed ? 'text-zinc-400 line-through' : 'text-zinc-800'}`}>
                              {task.title}
                            </p>
                            <p className="text-[10px] text-zinc-400 font-medium">{task.time}</p>
                          </div>
                          <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full capitalize">
                            {task.type}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right part: Weekly Sprint metrics (2/5 cols) */}
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest">Weekly Sprint</h3>
                    <span className="text-[9px] bg-indigo-50 text-indigo-750 font-black px-2 py-0.5 rounded-full border border-indigo-100">
                      Sprint Target
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(state.weeklyProgress).map(([key, value]) => (
                      <div key={key} className="bg-zinc-50 border border-zinc-150 rounded-xl p-3 text-center space-y-1.5 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500" />
                        <p className="text-[10px] font-black text-zinc-400 uppercase tracking-wider truncate">{value.label}</p>
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-lg font-black text-zinc-900">{value.current}</span>
                          <span className="text-[10px] text-zinc-400 font-bold">/ {value.target}</span>
                        </div>
                        {/* Little horizontal progress bar */}
                        <div className="h-1 bg-zinc-200 rounded-full overflow-hidden w-full">
                          <div
                            className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min((value.current / value.target) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Jobs */}
          <div className="bg-white rounded-xl border border-zinc-200 stagger-item stagger-item-7">
            <div className="p-5 border-b border-zinc-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-zinc-400" />
                  <h2 className="text-base font-medium text-zinc-900">Recommended Jobs</h2>
                </div>
                <Link to="/dashboard/jobs" className="text-sm text-zinc-500 hover:text-zinc-900 flex items-center gap-1 transition-colors">
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="p-4 space-y-3">
              {sampleJobs.slice(0, 3).map((job) => {
                const isApplied = applications.some(a => a.jobId === job.id);
                return (
                  <div key={job.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-50 transition-colors cursor-pointer group">
                    <div className="w-10 h-10 bg-indigo-50/50 rounded-xl flex items-center justify-center border border-indigo-100 group-hover:border-indigo-400 transition-colors duration-150 flex-shrink-0">
                      {getCompanyLogo(job.company)}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-zinc-900 truncate">{job.title}</h3>
                        <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full whitespace-nowrap">{job.match}% match</span>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-zinc-500 mt-1 font-semibold">
                        <span className="flex items-center gap-1">
                          <Building className="w-3.5 h-3.5 text-zinc-400" />
                          {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <IndianRupee className="w-3.5 h-3.5 text-zinc-400" />
                          {job.salary}
                        </span>
                      </div>
                    </div>
                    <button className={`px-4 py-2 text-xs font-black rounded-xl transition-all duration-150 shadow-xs border ${
                      isApplied
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : 'bg-indigo-600 text-white border-transparent hover:bg-indigo-700'
                    }`}>
                      {isApplied ? 'Applied' : 'Apply'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column - 1/3 */}
        <div className="space-y-6">
          {/* Career Progress */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 hover:border-zinc-400 transition-colors stagger-item stagger-item-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-zinc-900">Career Progress</h2>
              <Link to="/dashboard/readiness" className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">Details</Link>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Technical Skills', score: state.skillsMastered * 4 + 10 },
                { name: 'Coding', score: Math.round(state.problemsSolved * 0.9) },
                { name: 'Projects', score: state.weeklyProgress.projects.current * 30 + 80 },
                { name: 'Resume', score: 87 },
                { name: 'Interviews', score: state.weeklyProgress.interviews.current * 10 + 65 },
              ].map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-500">{item.name}</span>
                    <span className="font-medium text-zinc-900">{Math.min(100, Math.round(item.score))}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-zinc-800 rounded-full transition-all duration-500 progress-smooth"
                      style={{ width: `${Math.min(100, item.score)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 hover:border-zinc-400 transition-colors stagger-item stagger-item-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-zinc-900">Upcoming</h2>
              <Bell className="w-4 h-4 text-zinc-300" />
            </div>
            <div className="space-y-2">
              {upcomingEvents.map((event, i) => (
                <div key={i} className="p-3 bg-zinc-50 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      event.type === 'interview' ? 'bg-zinc-900' : event.type === 'quiz' ? 'bg-zinc-500' : 'bg-zinc-400'
                    }`} />
                    <span className="text-sm font-medium text-zinc-900">{event.title}</span>
                  </div>
                  <p className="text-xs text-zinc-400 ml-3.5">{event.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 hover:border-zinc-400 transition-colors stagger-item stagger-item-7">
            <h2 className="text-base font-medium text-zinc-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { icon: Code2, label: 'Practice', href: '/dashboard/coding' },
                { icon: Video, label: 'Interview', href: '/dashboard/interviews' },
                { icon: Rocket, label: 'Projects', href: '/dashboard/projects' },
                { icon: FileText, label: 'Resume', href: '/dashboard/resume' },
              ].map((action) => (
                <Link
                  key={action.label}
                  to={action.href}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-300 border border-zinc-200 transition-all duration-150 group"
                >
                  <action.icon className="w-5 h-5 text-zinc-600 group-hover:text-zinc-900 transition-colors" />
                  <span className="text-xs font-medium text-zinc-700">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 hover:border-zinc-400 transition-colors stagger-item stagger-item-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-zinc-900">Achievements</h2>
              <Link to="/dashboard/certificates" className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">View All</Link>
            </div>
            <div className="space-y-2">
              {state.achievements.filter(a => a.earned).slice(0, 3).map((achievement) => (
                <div key={achievement.id} className="flex items-center gap-3 p-3 bg-zinc-50 rounded-lg hover:bg-zinc-100 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center border border-zinc-200">
                    <Trophy className="w-4 h-4 text-zinc-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-zinc-900">{achievement.title}</p>
                    <p className="text-xs text-zinc-400">{achievement.desc}</p>
                  </div>
                  <span className="text-xs font-medium text-zinc-500">+{achievement.xp} XP</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
