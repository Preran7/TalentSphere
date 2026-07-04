import { Link } from 'react-router-dom';
import { ArrowRight, Network } from 'lucide-react';

export function DynamicSkillsGraph() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Skills Graph Visualization */}
          <div className="relative">
            <div className="bg-zinc-50 rounded-2xl border border-zinc-200 p-8">
              {/* Skills Graph Display */}
              <div className="relative h-80">
                {/* Center Node */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-white font-semibold shadow-lg z-10">
                  You
                </div>

                {/* Skill Nodes */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center border-2 border-emerald-400">
                  <span className="text-xs font-medium text-emerald-700">Python</span>
                </div>
                <div className="absolute top-16 right-12 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center border-2 border-blue-400">
                  <span className="text-xs font-medium text-blue-700">React</span>
                </div>
                <div className="absolute top-1/2 right-4 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center border-2 border-orange-400">
                  <span className="text-xs font-medium text-orange-700">SQL</span>
                </div>
                <div className="absolute bottom-16 right-16 w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center border-2 border-violet-400">
                  <span className="text-xs font-medium text-violet-700">AWS</span>
                </div>
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center border-2 border-pink-400">
                  <span className="text-xs font-medium text-pink-700">Git</span>
                </div>
                <div className="absolute bottom-16 left-12 w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center border-2 border-cyan-400 opacity-60">
                  <span className="text-xs font-medium text-cyan-700">Docker</span>
                </div>
                <div className="absolute top-1/2 left-4 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center border-2 border-red-400 opacity-60">
                  <span className="text-xs font-medium text-red-700">Go</span>
                </div>
                <div className="absolute top-20 left-8 w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center border-2 border-amber-400 opacity-40">
                  <span className="text-[10px] font-medium text-amber-700">TS</span>
                </div>

                {/* Connection Lines (CSS) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#d4d4d8" />
                      <stop offset="100%" stopColor="#d4d4d8" />
                    </linearGradient>
                  </defs>
                  {/* Lines from center to nodes */}
                  <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="#d4d4d8" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="#d4d4d8" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="85%" y2="50%" stroke="#d4d4d8" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="#d4d4d8" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="#d4d4d8" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="25%" y2="75%" stroke="#d4d4d8" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="15%" y2="50%" stroke="#d4d4d8" strokeWidth="2" />
                  <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="#d4d4d8" strokeWidth="2" />
                </svg>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-zinc-500">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span>Mastered</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-blue-400" />
                  <span>Learning</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full border-2 border-zinc-300 bg-white" />
                  <span>Next Up</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <Network className="w-4 h-4" />
              Dynamic Skills Graph
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              See Your Skills Come to Life
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Our dynamic skills graph visualizes your learning journey. Track mastery levels,
              identify skill dependencies, and get intelligent recommendations for what to learn next.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Visual representation of your skill network',
                'Mastery tracking with confidence scores',
                'Identify weak skills that need attention',
                'See skill dependencies at a glance',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                  </div>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/skills" className="btn-primary bg-zinc-900 text-white hover:bg-zinc-800">
              View Skills Graph
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
