import { ArrowRight, Code2, FileCode, Github, Layers, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'E-Commerce Platform',
    difficulty: 'Intermediate',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    duration: '80 hours',
    value: 9,
  },
  {
    title: 'AI Chatbot with RAG',
    difficulty: 'Advanced',
    tech: ['Python', 'LangChain', 'Pinecone'],
    duration: '60 hours',
    value: 10,
  },
  {
    title: 'Real-time Collaborative Whiteboard',
    difficulty: 'Advanced',
    tech: ['Next.js', 'Socket.io', 'Canvas'],
    duration: '100 hours',
    value: 9,
  },
];

export function ProjectBasedLearning() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <Rocket className="w-4 h-4" />
              Project-Based Learning
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Build Your Portfolio
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Work on real-world projects that matter. Each project is carefully designed
              to build relevant skills and create a portfolio that impresses recruiters.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Project difficulty matches your skill level',
                'Complete documentation and guidance',
                'AI assistance when stuck',
                'Code review and feedback',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                  </div>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/projects" className="btn-primary bg-zinc-900 text-white hover:bg-zinc-800">
              Explore Projects
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Right - Project Cards */}
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white rounded-xl border border-zinc-200 p-6 hover:shadow-elevated transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
                      <FileCode className="w-5 h-5 text-zinc-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900">{project.title}</h3>
                      <span className="text-xs text-zinc-500">{project.duration}</span>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      project.difficulty === 'Advanced'
                        ? 'bg-zinc-100 text-zinc-700'
                        : 'bg-zinc-100 text-zinc-700'
                    }`}
                  >
                    {project.difficulty}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs bg-zinc-100 text-zinc-600 px-2 py-1 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-500">Resume Value</span>
                    <div className="flex gap-0.5">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < project.value ? 'bg-zinc-400' : 'bg-zinc-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
