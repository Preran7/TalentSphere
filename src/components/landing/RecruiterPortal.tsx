import { ArrowRight, Briefcase, Building2, Search, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export function RecruiterPortal() {
  return (
    <section className="py-24 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-6">
              <Building2 className="w-4 h-4" />
              For Recruiters
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Find Pre-Vetted Talent
            </h2>
            <p className="text-lg text-zinc-300 mb-8">
              Access a pool of candidates with verified skills, completed projects, mock interview
              scores, and career readiness ratings. Skip the guessing game in hiring.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-6 h-6 text-blue-400" />
                  <span className="text-2xl font-bold text-white">50K+</span>
                </div>
                <p className="text-sm text-zinc-400">Verified Students</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <Briefcase className="w-6 h-6 text-emerald-400" />
                  <span className="text-2xl font-bold text-white">200+</span>
                </div>
                <p className="text-sm text-zinc-400">Partner Companies</p>
              </div>
            </div>
            <Link to="/contact" className="btn-primary bg-white text-zinc-900 hover:bg-zinc-100">
              Partner With Us
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Right - Recruiter Interface */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-elevated overflow-hidden">
              {/* Header */}
              <div className="p-4 border-b border-zinc-200 flex items-center gap-3">
                <Search className="w-5 h-5 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search candidates by skills, role..."
                  className="flex-1 outline-none text-sm text-zinc-900 placeholder:text-zinc-400"
                />
              </div>

              {/* Candidate Cards */}
              <div className="p-4 space-y-3">
                {[1, 2, 3].map((_, i) => (
                  <div
                    key={i}
                    className="p-4 bg-white rounded-xl border border-zinc-200 hover:border-zinc-300 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-white font-semibold">
                        JD
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-zinc-900">John Doe</h4>
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                            {92 - i * 3}% match
                          </span>
                        </div>
                        <p className="text-sm text-zinc-500 mb-2">Full Stack Developer</p>
                        <div className="flex flex-wrap gap-1">
                          {['React', 'Python', 'AWS'].map((skill) => (
                            <span key={skill} className="text-xs bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded border border-zinc-200">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-zinc-200 text-center">
                <button className="text-sm text-zinc-900 font-medium hover:text-zinc-700">
                  View All Candidates
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
