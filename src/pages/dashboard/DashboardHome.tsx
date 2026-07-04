import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Code2, Rocket, Video, FileText,
  TrendingUp, Briefcase, Zap, Clock, Target, Trophy, Flame, Calendar, Bell, Star, Award, ChevronRight, IndianRupee, MapPin, Building
} from 'lucide-react';
import { sampleJobs } from '../../data/careers';
import { useUserContext } from '../../contexts/UserContext';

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
        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-zinc-900 transition-all duration-150 cursor-pointer stagger-item stagger-item-1">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-zinc-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-zinc-400">+12%</span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{state.careerReadiness}%</div>
          <p className="text-sm text-zinc-500 mt-1">Career Readiness</p>
          <div className="mt-3 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div className="h-full w-4/5 bg-zinc-900 rounded-full transition-all duration-500" style={{ width: `${state.careerReadiness}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-zinc-900 transition-all duration-150 cursor-pointer stagger-item stagger-item-2">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-zinc-800 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-zinc-400">{state.totalSkills} total</span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{state.skillsMastered}</div>
          <p className="text-sm text-zinc-500 mt-1">Skills Mastered</p>
          <div className="mt-3 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div className="h-full bg-zinc-800 rounded-full transition-all duration-500" style={{ width: `${(state.skillsMastered / state.totalSkills) * 100}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-zinc-900 transition-all duration-150 cursor-pointer stagger-item stagger-item-3">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-zinc-700 rounded-lg flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-zinc-400">E:{state.problemsByDifficulty.easy} M:{state.problemsByDifficulty.medium}</span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{state.problemsSolved}</div>
          <p className="text-sm text-zinc-500 mt-1">Problems Solved</p>
          <p className="text-xs text-zinc-400 mt-2">Hard: {state.problemsByDifficulty.hard}</p>
        </div>

        <div className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-zinc-900 transition-all duration-150 cursor-pointer stagger-item stagger-item-4">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 bg-zinc-600 rounded-lg flex items-center justify-center">
              <Trophy className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-zinc-400">#{Math.max(1, 200 - Math.floor(state.xp / 100))}</span>
          </div>
          <div className="text-2xl font-semibold text-zinc-900">{state.xp.toLocaleString()}</div>
          <p className="text-sm text-zinc-500 mt-1">XP Points</p>
          <p className="text-xs text-zinc-400 mt-2">Level {state.level}</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Tasks */}
          <div className="bg-white rounded-xl border border-zinc-200 stagger-item stagger-item-5">
            <div className="p-5 border-b border-zinc-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-zinc-400" />
                  <h2 className="text-base font-medium text-zinc-900">Today's Tasks</h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-zinc-500">{state.tasks.filter(t => t.completed).length}/{state.tasks.length}</span>
                  <div className="w-16 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-900 rounded-full transition-all duration-500 progress-smooth" style={{ width: `${(state.tasks.filter(t => t.completed).length / state.tasks.length) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 space-y-2">
              {state.tasks.map((task, index) => (
                <div
                  key={task.id}
                  onClick={() => handleTaskClick(task.id, task.title, task.type)}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all cursor-pointer ${
                    task.completed ? 'bg-zinc-50' : 'hover:bg-zinc-50'
                  } stagger-item stagger-item-${Math.min(index + 1, 8)}`}
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center transition-all duration-150 ${
                      task.completed
                        ? 'bg-zinc-900 border-zinc-900'
                        : 'border-zinc-300 hover:border-zinc-900'
                    }`}
                  >
                    {task.completed && (
                      <svg className="w-3 h-3 text-white success-tick" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm transition-all duration-150 ${task.completed ? 'text-zinc-400 line-through' : 'text-zinc-900'}`}>
                      {task.title}
                    </p>
                    <p className="text-xs text-zinc-400">{task.time}</p>
                  </div>
                  <span className="text-xs text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded capitalize">
                    {task.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Progress */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 stagger-item stagger-item-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-medium text-zinc-900">Weekly Progress</h2>
              <span className="text-sm text-zinc-400">4 days remaining</span>
            </div>
            <div className="grid sm:grid-cols-4 gap-4">
              {Object.entries(state.weeklyProgress).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-2">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="#e4e4e7" strokeWidth="6" fill="none" />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="#18181b"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray={`${Math.min((value.current / value.target) * 176, 176)} 176`}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-base font-medium text-zinc-900">{value.current}</span>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-zinc-700 capitalize">{value.label}</p>
                  <p className="text-xs text-zinc-400">of {value.target}</p>
                </div>
              ))}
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
                    <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center text-sm font-medium text-zinc-600 border border-zinc-200 group-hover:border-zinc-900 transition-colors duration-150">
                      {job.company[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-zinc-900 truncate">{job.title}</h3>
                        <span className="text-xs text-zinc-500 bg-zinc-100 px-1.5 py-0.5 rounded whitespace-nowrap">{job.match}%</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-zinc-500 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <IndianRupee className="w-3 h-3" />
                          {job.salary}
                        </span>
                      </div>
                    </div>
                    <button className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-150 btn-press ${
                      isApplied
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-zinc-900 text-white hover:bg-zinc-800'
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
