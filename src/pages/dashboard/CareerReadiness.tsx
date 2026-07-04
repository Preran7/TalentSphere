import { TrendingUp, Target, ArrowRight, Award, Calendar, CheckCircle, Sparkles, IndianRupee, Briefcase, BarChart3, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR } from '../../data/careers';
import { useUser } from '../../hooks/useUser';

const placementPredictions = [
  {
    company: 'Flipkart',
    role: 'Full Stack Developer',
    location: 'Bangalore',
    salaryMin: 1800000,
    salaryMax: 3500000,
    skills: ['React', 'Node.js', 'DSA'],
  },
  {
    company: 'Razorpay',
    role: 'Backend Developer',
    location: 'Bangalore',
    salaryMin: 1500000,
    salaryMax: 3200000,
    skills: ['Python', 'PostgreSQL', 'System Design'],
  },
  {
    company: 'PhonePe',
    role: 'Software Engineer',
    location: 'Bangalore',
    salaryMin: 2000000,
    salaryMax: 4500000,
    skills: ['Java', 'DSA', 'System Design'],
  },
  {
    company: 'Swiggy',
    role: 'Frontend Engineer',
    location: 'Bangalore',
    salaryMin: 1600000,
    salaryMax: 3000000,
    skills: ['React', 'JavaScript', 'CSS'],
  },
];

export function CareerReadiness() {
  const { state } = useUser();

  const metrics = [
    { name: 'Technical Skills', score: Math.min(100, state.skillsMastered * 4 + 10), icon: Zap, change: '+5%' },
    { name: 'Coding', score: Math.min(100, Math.round(state.problemsSolved * 0.9)), icon: BarChart3, change: '+8%' },
    { name: 'Projects', score: Math.min(100, state.weeklyProgress.projects.current * 30 + 60), icon: Briefcase, change: '+2%' },
    { name: 'Resume', score: 87, icon: Award, change: '+3%' },
    { name: 'Interview Readiness', score: Math.min(100, state.weeklyProgress.interviews.current * 10 + 62), icon: Target, change: '+10%' },
    { name: 'Communication', score: 80, icon: TrendingUp, change: '+4%' },
  ];

  const goals = [
    { title: 'Complete Python Advanced course', progress: state.weeklyProgress.learning.current * 8 + 15, deadline: '3 days', priority: 'high' },
    { title: 'Solve 100 DSA problems', progress: Math.min(100, state.problemsSolved), deadline: '5 days', priority: 'medium' },
    { title: 'Build portfolio project', progress: state.weeklyProgress.projects.current * 30 + 30, deadline: '1 week', priority: 'medium' },
    { title: 'Practice 5 mock interviews', progress: state.weeklyProgress.interviews.current * 20, deadline: '2 weeks', priority: 'high' },
  ];

  const achievements = [
    { title: 'DSA Champion', desc: 'Solve 100 problems', icon: Award, earned: state.problemsSolved >= 100 },
    { title: 'Interview Pro', desc: '5 successful mocks', icon: Target, earned: state.weeklyProgress.interviews.current >= 5 },
    { title: 'Project Builder', desc: '3 projects completed', icon: Briefcase, earned: state.weeklyProgress.projects.current >= 3 },
    { title: 'Full Stack Ready', desc: 'Complete the path', icon: Zap, earned: state.careerReadiness >= 90 },
  ];

  const overallScore = state.careerReadiness;
  const xpChange = Math.round((state.xp % 200) / 200 * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Career Readiness</h1>
          <p className="text-zinc-500">Your comprehensive career preparation score</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-600 rounded-full text-sm border border-zinc-200">
          <Sparkles className="w-4 h-4" />
          <span className="font-medium">Top 15% of learners</span>
        </div>
      </div>

      {/* Main Score */}
      <div className="bg-zinc-900 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />
        <div className="relative">
          <div className="flex items-center justify-between gap-8 flex-wrap">
            <div className="flex-1 min-w-[280px]">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-6 h-6" />
                <span className="text-sm font-medium text-white/80">Overall Readiness Score</span>
              </div>
              <div className="text-7xl font-bold mb-3">{overallScore}%</div>
              <p className="text-white/80 text-lg">You're on track for your target roles!</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-48 h-3 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${overallScore}%` }} />
                  </div>
                  <span className="text-sm font-medium">{overallScore}/100</span>
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-4xl font-bold mb-1">+{xpChange}%</div>
              <p className="text-white/70">vs last week</p>
              <div className="mt-4 p-4 bg-white/10 rounded-xl backdrop-blur">
                <p className="text-sm text-white/80 mb-1">Expected Salary Range</p>
                <p className="text-2xl font-bold">{formatINR(1200000 + overallScore * 15000)} - {formatINR(2500000 + overallScore * 20000)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <div key={metric.name} className="bg-white rounded-xl border border-zinc-200 p-5 hover:border-zinc-400 transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-zinc-100 text-zinc-600 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                  <metric.icon className="w-4 h-4" />
                </div>
                <h3 className="font-medium text-zinc-900">{metric.name}</h3>
              </div>
              <span className="text-xs bg-zinc-100 text-zinc-600 px-2 py-1 rounded-full font-medium">{metric.change}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="h-2.5 bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-zinc-900 transition-all duration-500"
                    style={{ width: `${metric.score}%` }}
                  />
                </div>
              </div>
              <span className="text-xl font-bold text-zinc-900">{metric.score}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Goals & Predictions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Goals */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-zinc-900">Weekly Goals</h2>
            <Calendar className="w-5 h-5 text-zinc-400" />
          </div>
          <div className="space-y-3">
            {goals.map((goal, i) => (
              <div key={i} className={`p-4 rounded-xl transition-colors ${
                goal.progress >= 70 ? 'bg-green-50 border border-green-200' : 'bg-zinc-50'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {goal.progress >= 70 ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-zinc-300" />
                    )}
                    <h3 className={`font-medium ${
                      goal.progress >= 70 ? 'text-green-700' : 'text-zinc-900'
                    }`}>{goal.title}</h3>
                  </div>
                  <span className="text-xs text-zinc-500 bg-white px-2 py-0.5 rounded-full">{goal.deadline}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        goal.progress >= 70 ? 'bg-green-600' : 'bg-zinc-900'
                      }`}
                      style={{ width: `${Math.min(100, goal.progress)}%` }}
                    />
                  </div>
                  <span className={`text-sm font-medium ${
                    goal.progress >= 70 ? 'text-green-600' : 'text-zinc-600'
                  }`}>{Math.min(100, goal.progress)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Predictions */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-zinc-900">Placement Predictions</h2>
              <Sparkles className="w-4 h-4 text-zinc-600" />
            </div>
            <IndianRupee className="w-5 h-5 text-zinc-400" />
          </div>
          <div className="space-y-3">
            {placementPredictions.map((pred) => {
              const probability = Math.min(95, overallScore + Math.floor(Math.random() * 10));
              return (
                <div
                  key={pred.company}
                  className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-zinc-400 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-zinc-900">{pred.role}</span>
                        <span className="text-xs bg-white text-zinc-600 px-2 py-0.5 rounded-full border border-zinc-200">
                          {pred.company}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 mt-0.5">{pred.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-zinc-900">{probability}%</div>
                      <p className="text-xs text-zinc-500">match</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-1">
                      {pred.skills.slice(0, 3).map((skill) => (
                        <span key={skill} className="text-xs bg-white text-zinc-600 px-1.5 py-0.5 rounded border border-zinc-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-zinc-700">
                      {formatINR(pred.salaryMin)} - {formatINR(pred.salaryMax)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <Link
            to="/dashboard/jobs"
            className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 text-zinc-600 font-medium hover:bg-zinc-100 rounded-xl transition-colors border border-zinc-200 hover:border-zinc-400"
          >
            View All Job Matches
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-zinc-900">Achievements</h2>
          <Link to="/dashboard/certificates" className="text-sm text-zinc-600 font-medium hover:text-zinc-900 transition-colors flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.title}
              className={`p-4 rounded-xl border transition-all ${
                ach.earned
                  ? 'bg-white border-zinc-200 hover:border-zinc-400'
                  : 'bg-zinc-50 border-zinc-100 opacity-60'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                ach.earned ? 'bg-zinc-900 text-white' : 'bg-zinc-200 text-zinc-400'
              }`}>
                <ach.icon className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-zinc-900">{ach.title}</h3>
              <p className="text-xs text-zinc-500 mt-1">{ach.desc}</p>
              {ach.earned ? (
                <span className="inline-flex items-center gap-1 mt-2 text-xs text-zinc-600 font-medium">
                  <CheckCircle className="w-3 h-3" /> Earned
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 mt-2 text-xs text-zinc-400">
                  In progress
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* XP & Level Progress */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">Experience Points</h2>
            <p className="text-sm text-zinc-500">Level {state.level} - {200 - (state.xp % 200)} XP to next level</p>
          </div>
          <div className="text-3xl font-bold text-zinc-900">{state.xp.toLocaleString()} XP</div>
        </div>
        <div className="h-3 bg-zinc-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-zinc-900 rounded-full transition-all duration-500"
            style={{ width: `${(state.xp % 200) / 200 * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-zinc-500">
          <span>Level {state.level}</span>
          <span>Level {state.level + 1}</span>
        </div>
      </div>
    </div>
  );
}
