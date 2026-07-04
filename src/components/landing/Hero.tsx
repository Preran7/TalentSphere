import { Link } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 border border-zinc-200 rounded-full text-sm font-medium text-zinc-700 mb-8 animate-slide-up" style={{ animationDelay: '0ms' }}>
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Career Operating System</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-display-lg font-bold text-zinc-900 tracking-tight mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
            Discover Your Career.
            <br />
            <span className="text-zinc-900">
              Prove Your Skills. Get Hired.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-zinc-600 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '200ms' }}>
            TalentSphere guides you from career discovery to job placement with personalized roadmaps,
            adaptive learning, AI mock interviews, and direct recruiter connections.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '300ms' }}>
            <Link
              to="/role-selection"
              className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '400ms' }}>
            <div className="text-center hover-lift cursor-default">
              <div className="flex items-center justify-center gap-1 text-2xl sm:text-3xl font-bold text-zinc-900 font-display">
                <Users className="w-6 h-6 text-indigo-600" />
                50K+
              </div>
              <p className="text-xs text-zinc-500 font-bold uppercase mt-1">Active Students</p>
            </div>
            <div className="text-center hover-lift cursor-default">
              <div className="flex items-center justify-center gap-1 text-2xl sm:text-3xl font-bold text-zinc-900 font-display">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
                1,000+
              </div>
              <p className="text-xs text-zinc-500 font-bold uppercase mt-1">Verified Placements</p>
            </div>
            <div className="text-center hover-lift cursor-default">
              <div className="flex items-center justify-center gap-1 text-2xl sm:text-3xl font-bold text-zinc-900 font-display">
                <Zap className="w-6 h-6 text-indigo-600" />
                200+
              </div>
              <p className="text-xs text-zinc-500 font-bold uppercase mt-1">Partner Companies</p>
            </div>
          </div>
        </div>

        {/* Hero Image/Dashboard Preview */}
        <div className="mt-20 relative animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="relative mx-auto max-w-5xl">
            {/* Browser Frame */}
            <div className="bg-white rounded-2xl shadow-elevated border border-zinc-200 overflow-hidden transition-all duration-350 hover:shadow-2xl">
              {/* Browser Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-zinc-50 border-b border-zinc-150">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 bg-white rounded-md text-[10px] text-zinc-400 border border-zinc-200 font-mono">
                    app.talentsphere.io/dashboard
                  </div>
                </div>
              </div>

              {/* Dashboard Preview */}
              <div className="p-6 bg-zinc-50">
                <div className="grid grid-cols-12 gap-4">
                  {/* Sidebar Preview */}
                  <div className="col-span-3 bg-white border border-zinc-200 rounded-xl p-4 space-y-4">
                    <div className="h-6 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-[10px] font-bold uppercase">
                      TalentSphere OS
                    </div>
                    <div className="space-y-2 text-[10px] font-bold text-zinc-500">
                      <div className="h-7 bg-zinc-50 border border-zinc-150 rounded-lg flex items-center px-3 gap-2 text-zinc-900">
                        <TrendingUp className="w-3.5 h-3.5 text-indigo-600" /> Study Sprints
                      </div>
                      <div className="h-7 hover:bg-zinc-50 rounded-lg flex items-center px-3 gap-2 transition-colors">
                        <Zap className="w-3.5 h-3.5 text-zinc-400" /> Skills Graph
                      </div>
                      <div className="h-7 hover:bg-zinc-50 rounded-lg flex items-center px-3 gap-2 transition-colors">
                        <Users className="w-3.5 h-3.5 text-zinc-400" /> Mock Interview
                      </div>
                    </div>
                  </div>

                  {/* Main Content Preview */}
                  <div className="col-span-9 space-y-4">
                    {/* Top Stats */}
                    <div className="grid grid-cols-3 gap-4 text-left">
                      <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                        <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block">Aggregate score</span>
                        <span className="text-lg font-black text-zinc-900 block mt-1 font-display">2,450 XP</span>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                        <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block">Career readiness</span>
                        <span className="text-lg font-black text-indigo-600 block mt-1 font-display">87%</span>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                        <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider block">Streak days</span>
                        <span className="text-lg font-black text-zinc-900 block mt-1 font-display">12 Streaks</span>
                      </div>
                    </div>

                    {/* Chart Area */}
                    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex flex-col justify-between h-56 text-left">
                      <div className="flex justify-between items-center border-b pb-2 border-zinc-100">
                        <span className="text-[10px] font-bold text-zinc-800 uppercase tracking-wider">Readiness Trajectory</span>
                        <span className="text-[9px] px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 font-bold rounded">Live Tracker</span>
                      </div>
                      <div className="flex-1 flex items-end justify-between relative mt-4">
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                          <path
                            d="M0,90 Q15,80 30,55 T60,35 T90,15 T100,5"
                            fill="none"
                            stroke="#4F46E5"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <circle cx="90" cy="15" r="3" fill="#4F46E5" className="animate-ping" />
                          <circle cx="90" cy="15" r="2.5" fill="#4F46E5" />
                        </svg>
                        <span className="text-[9px] text-zinc-400">Week 1</span>
                        <span className="text-[9px] text-zinc-400">Week 2</span>
                        <span className="text-[9px] text-zinc-400">Week 3</span>
                        <span className="text-[9px] text-zinc-400">Week 4</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-6 top-1/3 bg-white rounded-xl shadow-elevated border border-zinc-200 p-4 hover:border-zinc-400 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] font-bold text-zinc-400 uppercase">Skills radar</p>
                  <p className="text-xs font-bold text-zinc-900">React & Node.js</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-6 top-1/4 bg-white rounded-xl shadow-elevated border border-zinc-200 p-4 hover:border-zinc-400 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 text-green-700 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] font-bold text-zinc-400 uppercase">Mock feedback</p>
                  <p className="text-xs font-bold text-green-700">85% technical score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
