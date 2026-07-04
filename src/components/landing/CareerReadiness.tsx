import { ArrowRight, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CareerReadiness() {
  const readinessMetrics = [
    { name: 'Technical Skills', score: 85, color: 'blue' },
    { name: 'Coding', score: 78, color: 'emerald' },
    { name: 'Projects', score: 90, color: 'violet' },
    { name: 'Resume', score: 87, color: 'pink' },
    { name: 'Interviews', score: 72, color: 'orange' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <TrendingUp className="w-4 h-4" />
              Career Readiness
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Know Where You Stand
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Track your progress with a comprehensive career readiness score. See breakdowns
              across skills, coding, projects, resume, and interviews. Understand your
              placement probability.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Overall career readiness index',
                'Detailed breakdown by category',
                'Placement probability prediction',
                'Actionable improvement suggestions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                  </div>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/readiness" className="btn-primary bg-zinc-900 text-white hover:bg-zinc-800">
              View Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Right - Readiness Dashboard */}
          <div className="relative">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-elevated overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-zinc-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-zinc-900">Career Readiness Score</h3>
                  <span className="text-xs text-zinc-500">Updated today</span>
                </div>
              </div>

              {/* Main Score */}
              <div className="p-6 bg-white">
                <div className="flex items-center justify-center mb-6">
                  <div className="relative w-48 h-48">
                    {/* Circular Progress Background */}
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="#e4e4e7"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="#18181b"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${82 * 5.52} ${100 * 5.52}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-bold text-zinc-900">82</span>
                      <span className="text-sm text-zinc-500">out of 100</span>
                    </div>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <span className="inline-flex items-center px-3 py-1 bg-zinc-100 text-zinc-700 rounded-full text-sm font-medium">
                    Great Progress!
                  </span>
                </div>
              </div>

              {/* Breakdown */}
              <div className="p-6 space-y-4">
                {readinessMetrics.map((metric) => (
                  <div key={metric.name} className="flex items-center gap-4">
                    <span className="w-24 text-sm text-zinc-600">{metric.name}</span>
                    <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          metric.color === 'blue'
                            ? 'bg-blue-500'
                            : metric.color === 'emerald'
                            ? 'bg-emerald-500'
                            : metric.color === 'violet'
                            ? 'bg-violet-500'
                            : metric.color === 'pink'
                            ? 'bg-pink-500'
                            : 'bg-orange-500'
                        }`}
                        style={{ width: `${metric.score}%` }}
                      />
                    </div>
                    <span className="w-10 text-sm font-medium text-zinc-900">{metric.score}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
