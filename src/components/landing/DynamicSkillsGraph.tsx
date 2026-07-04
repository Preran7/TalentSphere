import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Network, Sparkles } from 'lucide-react';

interface Skill {
  name: string;
  x: string; // percentage representation
  y: string;
  color: string;
  mastery: string;
  status: 'mastered' | 'learning' | 'next';
}

const skillsList: Skill[] = [
  { name: 'Python', x: '50%', y: '15%', color: 'bg-emerald-50 border-emerald-400 text-emerald-700 dark:text-emerald-300', mastery: '92% Mastered', status: 'mastered' },
  { name: 'React', x: '78%', y: '28%', color: 'bg-blue-50 border-blue-400 text-blue-700 dark:text-blue-300', mastery: '85% Mastered', status: 'learning' },
  { name: 'SQL', x: '88%', y: '50%', color: 'bg-orange-50 border-orange-400 text-orange-700 dark:text-orange-300', mastery: '78% Mastered', status: 'learning' },
  { name: 'AWS', x: '75%', y: '75%', color: 'bg-violet-50 border-violet-400 text-violet-700 dark:text-violet-300', mastery: '65% Confident', status: 'learning' },
  { name: 'Git', x: '50%', y: '85%', color: 'bg-pink-50 border-pink-400 text-pink-700 dark:text-pink-300', mastery: '90% Mastered', status: 'mastered' },
  { name: 'Docker', x: '25%', y: '75%', color: 'bg-cyan-50 border-cyan-450 text-cyan-700 dark:text-cyan-305', mastery: '40% Learning', status: 'next' },
  { name: 'Go', x: '12%', y: '50%', color: 'bg-red-50 border-red-400 text-red-750 dark:text-red-300', mastery: '10% Recommended', status: 'next' },
  { name: 'TS', x: '22%', y: '28%', color: 'bg-amber-50 border-amber-400 text-amber-700 dark:text-amber-300', mastery: '55% Learning', status: 'next' },
];

export function DynamicSkillsGraph() {
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);

  return (
    <section className="py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Responsive Skills Graph Visualization */}
          <div className="relative flex items-center justify-center">
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 w-full max-w-[400px] aspect-square relative select-none overflow-hidden shadow-soft">
              
              {/* Connection Lines (dynamically mapped to coordinates) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                {skillsList.map((skill) => (
                  <line
                    key={skill.name}
                    x1="50%"
                    y1="50%"
                    x2={skill.x}
                    y2={skill.y}
                    stroke={hoveredSkill?.name === skill.name ? '#000' : '#e4e4e7'}
                    strokeWidth={hoveredSkill?.name === skill.name ? '3.5' : '1.5'}
                    className="transition-all duration-300"
                  />
                ))}
              </svg>

              {/* Center Core Node */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-zinc-900 text-white rounded-full flex flex-col items-center justify-center font-bold text-xs shadow-lg z-10 border border-zinc-800 animate-fade-in"
              >
                <span>Rahul</span>
                <span className="text-[9px] text-zinc-400 font-medium">Student</span>
              </div>

              {/* Skill Nodes */}
              {skillsList.map((skill) => (
                <div
                  key={skill.name}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  style={{ left: skill.x, top: skill.y }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 transition-all duration-200 ${
                    hoveredSkill?.name === skill.name ? 'scale-115 shadow-md' : 'hover:scale-110'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 text-[10px] font-bold shadow-sm transition-colors ${skill.color}`}>
                    {skill.name}
                  </div>
                </div>
              ))}

              {/* Tooltip Overlay */}
              {hoveredSkill && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] font-semibold px-3 py-1.5 rounded-lg shadow-elevated flex items-center gap-1 border border-zinc-800 animate-fade-in">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{hoveredSkill.name}: {hoveredSkill.mastery}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-semibold text-zinc-705 mb-6">
              <Network className="w-4 h-4" />
              Dynamic Skills Graph
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6 font-display">
              See Your Skills Come to Life
            </h2>
            <p className="text-lg text-zinc-650 mb-8 leading-relaxed">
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
                  <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5 border">
                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                  </div>
                  <span className="text-zinc-700 font-medium text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/skills" className="btn-primary bg-zinc-900 text-white hover:bg-zinc-800 font-bold">
              View Skills Graph
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
