import { ArrowRight, FileText, TrendingUp, CheckCircle, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ResumeIntelligence() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Resume Preview */}
          <div className="relative order-2 lg:order-1">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-elevated overflow-hidden">
              {/* Header */}
              <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-zinc-900" />
                  <span className="font-medium text-zinc-900">resume_v3.pdf</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-zinc-700 font-medium">ATS Score: 87%</span>
                  <div className="w-24 h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="w-[87%] h-full bg-zinc-900 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Resume Content */}
              <div className="p-6 bg-zinc-50 min-h-[400px]">
                <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4">
                  <div className="text-center border-b border-zinc-100 pb-4">
                    <h3 className="text-xl font-bold text-zinc-900">Alex Johnson</h3>
                    <p className="text-sm text-zinc-500">Full Stack Developer</p>
                    <p className="text-xs text-zinc-400 mt-1">alex.johnson@email.com | (555) 123-4567</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-zinc-900 mb-2">Summary</h4>
                    <p className="text-sm text-zinc-600 line-clamp-2">
                      Full-stack developer with 3+ years of experience in building scalable web applications...
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-zinc-900 mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'].map((skill) => (
                        <span key={skill} className="text-xs bg-zinc-100 text-zinc-700 px-2 py-1 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              <div className="p-4 border-t border-zinc-100 space-y-2">
                <div className="flex items-start gap-2 p-2 bg-zinc-100 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-zinc-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-zinc-700">Strong project descriptions found</span>
                </div>
                <div className="flex items-start gap-2 p-2 bg-zinc-100 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-zinc-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-zinc-700">Consider adding certifications section</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <FileText className="w-4 h-4" />
              Resume Intelligence
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Resumes That Get Noticed
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Build ATS-optimized resumes with AI assistance. Get instant feedback on your resume
              strength, keyword matching, and formatting. Create role-specific versions.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'ATS compatibility scoring',
                'Job description matching',
                'AI-powered optimization suggestions',
                'Multiple resume versions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                  </div>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/resume" className="btn-primary bg-zinc-900 text-white hover:bg-zinc-800">
              Build Your Resume
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
