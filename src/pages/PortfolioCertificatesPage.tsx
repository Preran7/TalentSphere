import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Linkedin, Mail, Globe, Award, Rocket, FileText, Code2, GraduationCap } from 'lucide-react';
import { certificates, badges } from '../data/careers';

export function PortfolioBuilderPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Preview Header */}
        <section className="bg-zinc-50 py-4 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500">Preview Mode</span>
              <span className="px-2 py-1 bg-zinc-900 text-white text-xs font-medium rounded-full">
                Public Link
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button className="btn-secondary text-sm">Edit Portfolio</button>
              <Link to="/portfolio/johndoe" className="btn-primary text-sm">
                <Globe className="w-4 h-4 mr-2" />
                Publish
              </Link>
            </div>
          </div>
        </section>

        {/* Portfolio Preview */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Hero */}
            <div className="text-center mb-16">
              <div className="w-32 h-32 bg-zinc-900 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-6">
                JD
              </div>
              <h1 className="text-4xl font-bold text-zinc-900 mb-2">John Doe</h1>
              <p className="text-xl text-zinc-700 font-medium mb-4">Full Stack Developer</p>
              <p className="text-lg text-zinc-600 max-w-2xl mx-auto mb-6">
                Passionate about building scalable web applications and creating exceptional user experiences.
              </p>
              <div className="flex items-center justify-center gap-4">
                <a href="#" className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900">
                  <Github className="w-5 h-5" />
                  <span className="text-sm">GitHub</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900">
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">LinkedIn</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900">
                  <Mail className="w-5 h-5" />
                  <span className="text-sm">Email</span>
                </a>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-zinc-900 mb-6 text-center">Skills & Technologies</h2>
              <div className="flex flex-wrap justify-center gap-3">
                {['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Next.js', 'TailwindCSS'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-sm font-medium text-zinc-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-zinc-900 mb-6 text-center">Featured Projects</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: 'E-Commerce Platform', tech: ['React', 'Node.js', 'PostgreSQL'], desc: 'Full-stack marketplace with payment integration' },
                  { title: 'AI Chatbot', tech: ['Python', 'LangChain', 'OpenAI'], desc: 'RAG-powered assistant for document Q&A' },
                  { title: 'Real-time Dashboard', tech: ['Next.js', 'Socket.io', 'Redis'], desc: 'Live metrics tracking for SaaS applications' },
                ].map((project) => (
                  <div key={project.title} className="bg-white rounded-2xl p-6 border border-zinc-200 hover:shadow-elevated transition-shadow">
                    <h3 className="text-lg font-semibold text-zinc-900 mb-2">{project.title}</h3>
                    <p className="text-sm text-zinc-600 mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="text-xs bg-zinc-100 text-zinc-700 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificates */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-zinc-900 mb-6 text-center">Certifications</h2>
              <div className="flex justify-center gap-6">
                {certificates.map((cert) => (
                  <div key={cert.id} className="text-center">
                    <div className="w-24 h-24 bg-zinc-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                      <Award className="w-10 h-10 text-zinc-700" />
                    </div>
                    <p className="text-sm font-medium text-zinc-900">{cert.title}</p>
                    <p className="text-xs text-zinc-500">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-zinc-900 mb-4">Let's Connect</h2>
              <p className="text-zinc-600 mb-6">I'm always open to discussing new opportunities.</p>
              <a href="mailto:john.doe@example.com" className="btn-primary">
                <Mail className="w-4 h-4 mr-2" />
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function CertificatesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-900">Certificates & Badges</h1>
          <p className="text-zinc-500">Your achievements and verified credentials</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-zinc-200">
            <div className="text-3xl font-bold text-zinc-900 mb-1">3</div>
            <p className="text-sm text-zinc-500">Certificates</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-zinc-200">
            <div className="text-3xl font-bold text-zinc-900 mb-1">5</div>
            <p className="text-sm text-zinc-500">Badges Earned</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-zinc-200">
            <div className="text-3xl font-bold text-zinc-900 mb-1">2,450</div>
            <p className="text-sm text-zinc-500">Total XP</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-zinc-200">
            <div className="text-3xl font-bold text-zinc-900 mb-1">Level 12</div>
            <p className="text-sm text-zinc-500">Current Rank</p>
          </div>
        </div>

        {/* Certificates */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Earned Certificates</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <div key={cert.id} className="bg-zinc-50 rounded-xl p-6 border border-zinc-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-zinc-200 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-zinc-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">{cert.title}</h3>
                    <p className="text-xs text-zinc-500">{cert.issuer}</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-600 mb-2">Earned: {new Date(cert.dateEarned).toLocaleDateString()}</p>
                <p className="text-xs text-zinc-500 mb-3">ID: {cert.credentialId}</p>
                <div className="flex flex-wrap gap-1">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="text-xs bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Achievement Badges</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-xl text-center ${
                  badge.earned ? 'bg-zinc-100 border border-zinc-300' : 'bg-zinc-50 border border-zinc-200 opacity-50'
                }`}
              >
                <div className={`w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center ${
                  badge.earned ? 'bg-zinc-300 text-zinc-900' : 'bg-zinc-200 text-zinc-400'
                }`}>
                  {badge.icon === 'Trophy' && <Award className="w-6 h-6" />}
                  {badge.icon === 'Flame' && <Rocket className="w-6 h-6" />}
                  {badge.icon === 'Video' && <Code2 className="w-6 h-6" />}
                  {badge.icon === 'Star' && <FileText className="w-6 h-6" />}
                </div>
                <h3 className="text-sm font-medium text-zinc-900">{badge.name}</h3>
                <p className="text-xs text-zinc-600">{badge.description}</p>
                {!badge.earned && <span className="text-xs text-zinc-500 mt-1 block">Not earned yet</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReportsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-900">Reports</h1>
          <p className="text-zinc-500">Download and view your progress reports</p>
        </div>

        {/* Report Types */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Career Readiness Report', icon: GraduationCap, desc: 'Comprehensive assessment of your job readiness', updated: '2 days ago' },
            { title: 'Skills Progress Report', icon: Code2, desc: 'Detailed breakdown of skill mastery levels', updated: '1 week ago' },
            { title: 'Coding Analytics', icon: Rocket, desc: 'Your coding performance and problem-solving stats', updated: '3 days ago' },
            { title: 'Interview Performance', icon: FileText, desc: 'Mock interview history and improvement areas', updated: '5 days ago' },
            { title: 'Weekly Summary', icon: Award, desc: 'Last week\'s learning progress summary', updated: '1 day ago' },
            { title: 'Monthly Report', icon: Code2, desc: 'Complete monthly progress overview', updated: '1 week ago' },
          ].map((report) => (
            <div key={report.title} className="bg-white rounded-2xl border border-zinc-200 p-6 hover:shadow-elevated transition-shadow">
              <report.icon className="w-8 h-8 text-zinc-900 mb-4" />
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">{report.title}</h3>
              <p className="text-sm text-zinc-600 mb-4">{report.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">Updated {report.updated}</span>
                <button className="btn-secondary text-sm py-1.5">Download PDF</button>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Downloads */}
        <div className="mt-8 bg-white rounded-2xl border border-zinc-200 p-6">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Recent Downloads</h2>
          <div className="space-y-3">
            {[
              { name: 'Career Readiness Report - July 2024', date: 'Jul 1, 2024' },
              { name: 'Weekly Summary - Week 26', date: 'Jun 30, 2024' },
              { name: 'Skills Progress Report - June 2024', date: 'Jun 28, 2024' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl">
                <div>
                  <p className="font-medium text-zinc-900">{item.name}</p>
                  <p className="text-sm text-zinc-500">{item.date}</p>
                </div>
                <button className="text-zinc-900 text-sm font-medium hover:text-zinc-700">
                  Download Again
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
