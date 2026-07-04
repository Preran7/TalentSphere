import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Target, AlertTriangle, CheckCircle, Zap, Star, Award, ChevronRight } from 'lucide-react';
import { skillsData, skillDependencies } from '../../data/careers';

export function SkillsGraph() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Skills Graph</h1>
          <p className="text-zinc-500">Visualize your skill network and mastery levels</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary">
            <Target className="w-4 h-4 mr-2" />
            Set Goals
          </button>
          <button className="btn-primary">
            <Zap className="w-4 h-4 mr-2" />
            Get Recommendations
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-6 border border-zinc-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-zinc-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-900">15</div>
              <p className="text-sm text-zinc-500">Total Skills</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-zinc-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">8</div>
              <p className="text-sm text-zinc-500">Mastered (70%+)</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-zinc-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-600">4</div>
              <p className="text-sm text-zinc-500">Learning</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-zinc-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-zinc-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-zinc-400">3</div>
              <p className="text-sm text-zinc-500">Next Up</p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Visualization */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Graph Area */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-zinc-900">Skill Network</h2>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-green-600" /> Mastered
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-amber-600" /> Learning
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full border-2 border-zinc-300 bg-white" /> To Learn
              </span>
            </div>
          </div>
          <div className="relative h-96 bg-zinc-50 rounded-xl overflow-hidden">
            {/* Skills Graph Visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Center */}
                <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10 relative">
                  <div className="text-center">
                    <div className="text-lg">You</div>
                    <div className="text-xs opacity-80">65%</div>
                  </div>
                </div>

                {/* Orbiting Skills */}
                {skillsData.slice(0, 12).map((skill, i) => {
                  const angle = (i * 360) / 12;
                  const radius = skill.mastery > 70 ? 100 : skill.mastery > 50 ? 140 : 180;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;
                  const size = skill.mastery > 70 ? 'large' : skill.mastery > 50 ? 'medium' : 'small';

                  return (
                    <div
                      key={skill.id}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        zIndex: size === 'large' ? 5 : 1,
                      }}
                    >
                      <div
                        className={`rounded-full flex items-center justify-center font-medium transition-all hover:scale-110 ${
                          size === 'large'
                            ? 'w-20 h-20 text-sm bg-green-600 text-white shadow-lg'
                            : size === 'medium'
                            ? 'w-16 h-16 text-xs bg-amber-600 text-white shadow'
                            : 'w-14 h-14 text-xs bg-zinc-100 text-zinc-600 border-2 border-zinc-300'
                        }`}
                      >
                        <div className="text-center">
                          <div className="truncate max-w-[60px]">{skill.name}</div>
                          <div className="text-[10px] opacity-70">{skill.mastery}%</div>
                        </div>
                      </div>
                      {/* Tooltip */}
                      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-xs px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {skill.name}: {skill.mastery}% mastery
                      </div>
                    </div>
                  );
                })}

                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                  {skillsData.slice(0, 12).map((skill, i) => {
                    const angle = (i * 360) / 12;
                    const radius = 40;
                    const endRadius = skill.mastery > 70 ? 100 : skill.mastery > 50 ? 140 : 180;
                    const x1 = Math.cos((angle * Math.PI) / 180) * radius;
                    const y1 = Math.sin((angle * Math.PI) / 180) * radius;
                    const x2 = Math.cos((angle * Math.PI) / 180) * endRadius;
                    const y2 = Math.sin((angle * Math.PI) / 180) * endRadius;

                    return (
                      <line
                        key={i}
                        x1={`calc(50% + ${x1}px)`}
                        y1={`calc(50% + ${y1}px)`}
                        x2={`calc(50% + ${x2}px)`}
                        y2={`calc(50% + ${y2}px)`}
                        stroke={skill.mastery > 70 ? '#16a34a' : skill.mastery > 50 ? '#b45309' : '#d4d4d8'}
                        strokeWidth="2"
                        strokeOpacity="0.5"
                      />
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Strong Skills */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <Star className="w-4 h-4 text-green-600" />
              </div>
              <h3 className="font-semibold text-zinc-900">Strong Skills</h3>
            </div>
            <div className="space-y-3">
              {skillsData
                .filter((s) => s.mastery >= 70)
                .slice(0, 5)
                .map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-zinc-900">{skill.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-green-200 rounded-full overflow-hidden">
                        <div className="h-full bg-green-600 rounded-full" style={{ width: `${skill.mastery}%` }} />
                      </div>
                      <span className="text-xs font-medium text-green-600">{skill.mastery}%</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Skills to Improve */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-amber-600" />
              </div>
              <h3 className="font-semibold text-zinc-900">Focus Areas</h3>
            </div>
            <div className="space-y-3">
              {skillsData
                .filter((s) => s.mastery < 50)
                .slice(0, 5)
                .map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between p-2 bg-amber-50 rounded-lg">
                    <span className="text-sm font-medium text-zinc-900">{skill.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-amber-200 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-600 rounded-full" style={{ width: `${skill.mastery}%` }} />
                      </div>
                      <span className="text-xs font-medium text-amber-600">{skill.mastery}%</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Skill Dependencies */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <h3 className="font-semibold text-zinc-900">Skill Dependencies</h3>
            </div>
            <p className="text-sm text-zinc-600 mb-4">
              Master these foundation skills to unlock new capabilities.
            </p>
            <div className="space-y-2">
              {skillDependencies.slice(0, 4).map((dep) => (
                <div key={`${dep.skill}-${dep.dependsOn}`} className="flex items-center gap-2 text-sm">
                  <span className="text-zinc-700 font-medium">{dep.dependsOn}</span>
                  <ArrowRight className="w-3 h-3 text-zinc-400" />
                  <span className="text-zinc-700">{dep.skill}</span>
                </div>
              ))}
            </div>
            <Link to="/dashboard/learning" className="mt-4 flex items-center gap-1 text-zinc-700 font-medium text-sm hover:text-zinc-900">
              Start Learning <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Skills List View */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-6">
        <h2 className="text-lg font-semibold text-zinc-900 mb-6">All Skills</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillsData.map((skill) => (
            <div key={skill.id} className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-zinc-900">{skill.name}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  skill.demand === 'very_high'
                    ? 'bg-red-100 text-red-700'
                    : skill.demand === 'high'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-zinc-100 text-zinc-600'
                }`}>
                  {skill.demand === 'very_high' ? 'High Demand' : skill.demand === 'high' ? 'In Demand' : 'Moderate'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      skill.mastery >= 70
                        ? 'bg-green-600'
                        : skill.mastery >= 50
                        ? 'bg-amber-600'
                        : 'bg-zinc-400'
                    }`}
                    style={{ width: `${skill.mastery}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-zinc-700">{skill.mastery}%</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-zinc-500">{skill.category}</span>
                <Link to="/dashboard/learning" className="text-xs text-zinc-700 hover:text-zinc-900">
                  Improve
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
