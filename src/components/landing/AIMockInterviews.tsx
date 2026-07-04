import { ArrowRight, Mic, Video, MessageSquare, Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AIMockInterviews() {
  const interviewTypes = [
    { icon: MessageSquare, title: 'HR Interview', description: 'Behavioral and cultural fit questions' },
    { icon: Video, title: 'Technical Interview', description: 'System design and architecture' },
    { icon: Mic, title: 'Coding Interview', description: 'Live coding with AI feedback' },
  ];

  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <Video className="w-4 h-4" />
              AI Mock Interviews
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Practice Makes Perfect
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Practice interviews in a realistic environment. Get instant AI feedback on your
              communication, technical knowledge, and presentation. Prepare for specific companies.
            </p>
            <div className="space-y-4 mb-8">
              {interviewTypes.map((type) => (
                <div
                  key={type.title}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-zinc-200"
                >
                  <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <type.icon className="w-5 h-5 text-zinc-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-zinc-900">{type.title}</h3>
                    <p className="text-sm text-zinc-500">{type.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/dashboard/interviews" className="btn-primary bg-zinc-900 hover:bg-zinc-800">
              Start Interview
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Right - Interview Interface */}
          <div className="relative">
            <div className="bg-zinc-900 rounded-2xl overflow-hidden shadow-elevated">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-700 rounded-full flex items-center justify-center">
                    <Mic className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white">Technical Interview</h3>
                    <p className="text-xs text-zinc-400">Google - Software Engineer</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <Clock className="w-4 h-4" />
                  <span>23:45</span>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-6">
                {/* Question */}
                <div className="bg-zinc-800 rounded-xl p-4 mb-6">
                  <div className="text-xs text-zinc-400 mb-2">Question 3 of 5</div>
                  <p className="text-white">
                    "Describe a time when you had to make a critical decision with incomplete information. How did you approach it?"
                  </p>
                </div>

                {/* Response Area */}
                <div className="bg-zinc-800 rounded-xl p-4 mb-6 min-h-[120px]">
                  <div className="flex items-center justify-center h-full text-zinc-400">
                    <Mic className="w-8 h-8 animate-pulse" />
                    <span className="ml-3">Recording your response...</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-4">
                  <button className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:bg-zinc-700 transition-colors">
                    <Mic className="w-6 h-6" />
                  </button>
                  <button className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-white hover:bg-zinc-800 transition-colors shadow-lg border border-zinc-700">
                    <Video className="w-7 h-7" />
                  </button>
                  <button className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:bg-zinc-700 transition-colors">
                    <MessageSquare className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-zinc-800">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-zinc-500" />
                    <span className="text-zinc-400">Confidence Score: 78%</span>
                  </div>
                  <span className="text-zinc-400">Press Space to pause</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
