import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Clock, Milestone } from 'lucide-react';

export function PersonalizedRoadmaps() {
  const roadmapSteps = [
    { week: 'Week 1-2', title: 'Foundations', tasks: ['Python basics', 'Data structures', 'Git workflow'], completed: true },
    { week: 'Week 3-4', title: 'Core Concepts', tasks: ['OOP principles', 'API fundamentals', 'SQL basics'], completed: true },
    { week: 'Week 5-6', title: 'Building Skills', tasks: ['React fundamentals', 'REST APIs', 'Testing'], completed: false },
    { week: 'Week 7-8', title: 'Projects', tasks: ['Build portfolio', 'Deploy apps', 'Code review'], completed: false },
  ];

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <Milestone className="w-4 h-4" />
              Personalized Roadmaps
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Your Custom Learning Journey
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Tell us your timeline, current skill level, and goals. Our AI generates a personalized
              roadmap with daily tasks, weekly milestones, and monthly objectives.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Customized based on your timeline (3-12 months)',
                'Adjusted for your daily study hours',
                'Adaptive difficulty based on progress',
                'Weekly reviews and plan adjustments',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                  </div>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/roadmap" className="btn-primary bg-zinc-900 text-white hover:bg-zinc-800">
              Generate Your Roadmap
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Right - Roadmap Visualization */}
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-soft overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-zinc-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-zinc-900">Full Stack Developer</h3>
                  <p className="text-sm text-zinc-500">6 Month Roadmap</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-700">
                  <Clock className="w-4 h-4" />
                  <span>50% Complete</span>
                </div>
              </div>
              <div className="mt-4 h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full w-1/2 bg-zinc-900 rounded-full" />
              </div>
            </div>

            {/* Milestones */}
            <div className="p-6 space-y-4">
              {roadmapSteps.map((step, index) => (
                <div
                  key={step.week}
                  className={`flex gap-4 p-4 rounded-xl ${
                    step.completed ? 'bg-zinc-100' : 'bg-zinc-50'
                  }`}
                >
                  <div className="flex-shrink-0">
                    {step.completed ? (
                      <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full border-2 border-zinc-300 flex items-center justify-center">
                        <span className="text-xs font-medium text-zinc-400">{index + 1}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-3 h-3 text-zinc-400" />
                      <span className="text-xs text-zinc-500">{step.week}</span>
                    </div>
                    <h4 className="font-medium text-zinc-900 mb-2">{step.title}</h4>
                    <ul className="space-y-1">
                      {step.tasks.map((task) => (
                        <li key={task} className="text-sm text-zinc-600 flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${step.completed ? 'bg-zinc-900' : 'bg-zinc-300'}`} />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
