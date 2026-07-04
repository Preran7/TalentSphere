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
              to="/dashboard"
              className="inline-flex items-center justify-center px-8 py-4 bg-zinc-900 text-white font-semibold rounded-xl hover:bg-zinc-800 transition-all duration-200 shadow-lg hover:shadow-xl group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </span>
            </Link>
            <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-zinc-900 font-semibold rounded-xl border border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300 transition-all duration-200 group">
              <Play className="w-5 h-5 mr-2 text-zinc-600 group-hover:text-zinc-900 transition-colors" />
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '400ms' }}>
            <div className="text-center hover-lift cursor-default">
              <div className="flex items-center justify-center gap-1 text-2xl sm:text-3xl font-bold text-zinc-900">
                <Users className="w-6 h-6 text-zinc-600" />
                50K+
              </div>
              <p className="text-sm text-zinc-500 mt-1">Students</p>
            </div>
            <div className="text-center hover-lift cursor-default">
              <div className="flex items-center justify-center gap-1 text-2xl sm:text-3xl font-bold text-zinc-900">
                <TrendingUp className="w-6 h-6 text-zinc-600" />
                1,000+
              </div>
              <p className="text-sm text-zinc-500 mt-1">Placements</p>
            </div>
            <div className="text-center hover-lift cursor-default">
              <div className="flex items-center justify-center gap-1 text-2xl sm:text-3xl font-bold text-zinc-900">
                <Zap className="w-6 h-6 text-zinc-600" />
                200+
              </div>
              <p className="text-sm text-zinc-500 mt-1">Companies</p>
            </div>
          </div>
        </div>

        {/* Hero Image/Dashboard Preview */}
        <div className="mt-20 relative animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="relative mx-auto max-w-5xl">
            {/* Browser Frame */}
            <div className="bg-white rounded-2xl shadow-elevated border border-zinc-200 overflow-hidden transition-all duration-300 hover:shadow-2xl">
              {/* Browser Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-zinc-50 border-b border-zinc-100">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 bg-white rounded-md text-xs text-zinc-500 border border-zinc-200">
                    app.talentsphere.io/dashboard
                  </div>
                </div>
              </div>

              {/* Dashboard Preview */}
              <div className="p-6 bg-zinc-50">
                <div className="grid grid-cols-12 gap-4">
                  {/* Sidebar Preview */}
                  <div className="col-span-2 space-y-3">
                    <div className="h-8 bg-zinc-900 rounded-lg" />
                    <div className="h-6 bg-zinc-200 rounded animate-pulse" />
                    <div className="h-6 bg-zinc-300 rounded animate-pulse" style={{ animationDelay: '0.1s' }} />
                    <div className="h-6 bg-zinc-200 rounded animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="h-6 bg-zinc-300 rounded animate-pulse" style={{ animationDelay: '0.3s' }} />
                  </div>

                  {/* Main Content Preview */}
                  <div className="col-span-10 space-y-4">
                    {/* Top Stats */}
                    <div className="grid grid-cols-4 gap-4">
                      <div className="h-24 bg-white rounded-xl border border-zinc-200 shadow-sm hover:border-zinc-400 transition-colors duration-200" />
                      <div className="h-24 bg-white rounded-xl border border-zinc-200 shadow-sm hover:border-zinc-400 transition-colors duration-200" style={{ animationDelay: '0.05s' }} />
                      <div className="h-24 bg-white rounded-xl border border-zinc-200 shadow-sm hover:border-zinc-400 transition-colors duration-200" style={{ animationDelay: '0.1s' }} />
                      <div className="h-24 bg-white rounded-xl border border-zinc-200 shadow-sm hover:border-zinc-400 transition-colors duration-200" style={{ animationDelay: '0.15s' }} />
                    </div>

                    {/* Chart Area */}
                    <div className="h-64 bg-white rounded-xl border border-zinc-200 shadow-sm flex items-center justify-center transition-all duration-200 hover:border-zinc-300">
                      <div className="text-center text-zinc-400">
                        <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-30" />
                        <p className="text-sm">Career Readiness Dashboard</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -left-4 top-1/3 bg-white rounded-xl shadow-elevated border border-zinc-200 p-4 hover:border-zinc-400 transition-all duration-200 hover:shadow-2xl hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Career Readiness</p>
                  <p className="text-lg font-bold text-zinc-900">87%</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 top-1/4 bg-white rounded-xl shadow-elevated border border-zinc-200 p-4 hover:border-zinc-400 transition-all duration-200 hover:shadow-2xl hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Skills Mastered</p>
                  <p className="text-lg font-bold text-zinc-900">24</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
