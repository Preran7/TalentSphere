import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Star, ExternalLink, CheckCircle, Play, BookOpen, Map } from 'lucide-react';
import { sampleProjects } from '../data/careers';

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const project = sampleProjects.find((p) => p.id === Number(projectId) || p.slug === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-32 text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Project Not Found</h1>
          <Link to="/dashboard/projects" className="text-zinc-600 mt-4 inline-block">Browse Projects</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const difficultyColor = {
    beginner: 'bg-zinc-100 text-zinc-700',
    intermediate: 'bg-zinc-100 text-zinc-700',
    advanced: 'bg-zinc-100 text-zinc-700',
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="bg-zinc-50 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/dashboard/projects" className="flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900">
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>
        </div>

        {/* Project Header */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left - Main Info */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${difficultyColor[project.difficulty as keyof typeof difficultyColor]}`}>
                    {project.difficulty}
                  </span>
                  <span className="text-xs bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full capitalize">
                    {project.type}
                  </span>
                </div>
                <h1 className="text-4xl font-bold text-zinc-900 mb-4">{project.title}</h1>
                <p className="text-lg text-zinc-600 mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="bg-zinc-100 text-zinc-700 px-3 py-1.5 rounded-lg text-sm font-medium border border-zinc-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Link to="/dashboard/projects" className="px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800">
                    <Play className="w-4 h-4 mr-2 inline" />
                    Start Project
                  </Link>
                  <button className="px-4 py-2 border border-zinc-200 text-zinc-900 rounded-lg text-sm font-medium hover:bg-zinc-50">
                    <BookOpen className="w-4 h-4 mr-2 inline" />
                    View Guide
                  </button>
                </div>
              </div>

              {/* Right - Stats */}
              <div className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-500">Resume Value</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-zinc-400" />
                    <span className="font-bold text-zinc-900">{project.resumeValue}/10</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-500">Duration</span>
                  <span className="font-medium text-zinc-900 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {project.estimatedHours} hours
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-500">Category</span>
                  <span className="font-medium text-zinc-900">{project.category}</span>
                </div>
                <div className="border-t border-zinc-100 pt-4 mt-4">
                  <span className="text-sm text-zinc-500">Prerequisites</span>
                  <ul className="mt-2 space-y-1">
                    {project.prerequisites.map((prereq) => (
                      <li key={prereq} className="text-sm text-zinc-700 flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-zinc-400 mt-0.5 flex-shrink-0" />
                        {prereq}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Details */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Objectives */}
              <div className="bg-white rounded-2xl border border-zinc-200 p-6">
                <h2 className="text-lg font-semibold text-zinc-900 mb-4">Learning Objectives</h2>
                <ul className="space-y-3">
                  {project.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-zinc-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-zinc-700">{i + 1}</span>
                      </div>
                      <span className="text-zinc-700">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features */}
              <div className="bg-white rounded-2xl border border-zinc-200 p-6">
                <h2 className="text-lg font-semibold text-zinc-900 mb-4">Key Features to Build</h2>
                <ul className="space-y-3">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-zinc-600 flex-shrink-0 mt-0.5" />
                      <span className="text-zinc-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function ProjectsBrowsePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h1 className="text-4xl font-bold text-zinc-900 mb-4">Project Library</h1>
              <p className="text-lg text-zinc-600">
                Build real-world projects to showcase your skills. Each project is designed to maximize your learning and resume impact.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sampleProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/projects/${project.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-zinc-200 hover:shadow-elevated hover:border-zinc-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      project.difficulty === 'advanced'
                        ? 'bg-zinc-100 text-zinc-700'
                        : project.difficulty === 'intermediate'
                        ? 'bg-zinc-100 text-zinc-700'
                        : 'bg-zinc-100 text-zinc-700'
                    }`}>
                      {project.difficulty}
                    </span>
                    <span className="text-xs text-zinc-500">{project.estimatedHours}h</span>
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-2 group-hover:text-zinc-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-600 mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-xs bg-zinc-50 text-zinc-700 px-2 py-0.5 rounded border border-zinc-100">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-zinc-400" />
                      <span className="font-medium text-zinc-900">{project.resumeValue}/10</span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
