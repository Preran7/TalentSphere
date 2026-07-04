import { useState } from 'react';
import { FileText, Upload, Download, CheckCircle, AlertTriangle, Star, Plus, Sparkles, Target, IndianRupee, Briefcase, MapPin, Edit3, Trash2 } from 'lucide-react';

const resumeVersions = [
  { id: 1, name: 'Full Stack Developer', company: 'Flipkart', lastEdit: '2 hours ago', atsScore: 87, primary: true },
  { id: 2, name: 'Backend Developer', company: 'Razorpay', lastEdit: '1 week ago', atsScore: 82, primary: false },
  { id: 3, name: 'General SDE', company: 'Multiple', lastEdit: '2 weeks ago', atsScore: 78, primary: false },
];

const suggestions = [
  { type: 'success', text: 'Strong technical skills section with quantifiable achievements', priority: 'high' },
  { type: 'warning', text: 'Add a certifications section to highlight your credentials', priority: 'medium' },
  { type: 'success', text: 'Good use of action verbs in experience bullets', priority: 'high' },
  { type: 'warning', text: 'Add metrics to your project descriptions (e.g., improved performance by 40%)', priority: 'high' },
  { type: 'success', text: 'Keywords match well with Full Stack Developer roles in India', priority: 'high' },
  { type: 'warning', text: 'Consider adding links to your GitHub/LinkedIn profiles', priority: 'medium' },
];

const atsBreakdown = [
  { category: 'Keywords', score: 92, color: 'blue' },
  { category: 'Format', score: 85, color: 'blue' },
  { category: 'Content Quality', score: 88, color: 'blue' },
  { category: 'Structure', score: 90, color: 'blue' },
];

export function ResumeIntelligence() {
  const [selectedVersion, setSelectedVersion] = useState(resumeVersions[0]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Resume Intelligence</h1>
          <p className="text-zinc-500">Build and optimize your resume for ATS systems</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary">
            <Upload className="w-4 h-4 mr-2" />
            Upload Resume
          </button>
          <button className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            New Resume
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-zinc-200">
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-zinc-500">Total Resumes</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">3</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-zinc-500">Best ATS Score</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">87%</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-zinc-500">Job Matches</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">24</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200">
          <div className="flex items-center gap-2 mb-1">
            <Download className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-zinc-500">Downloads</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">12</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Resume Preview */}
        <div className="lg:col-span-2 space-y-4">
          {/* Versions */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-4">
            <div className="flex items-center gap-3 overflow-x-auto">
              {resumeVersions.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVersion(v)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${
                    selectedVersion.id === v.id
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-100 border border-transparent'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <div className="text-left">
                    <div className="text-sm font-medium">{v.name}</div>
                    <div className="text-xs text-zinc-400">{v.company}</div>
                  </div>
                  {v.primary && (
                    <span className="text-xs bg-zinc-900 text-white px-1.5 py-0.5 rounded">Primary</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Resume */}
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
            <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-zinc-900">{selectedVersion.name}</span>
                <span className="text-xs text-zinc-400">Last edited: {selectedVersion.lastEdit}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-zinc-50 rounded-lg transition-colors" title="Edit">
                  <Edit3 className="w-4 h-4 text-zinc-500" />
                </button>
                <button className="p-2 hover:bg-zinc-50 rounded-lg transition-colors" title="Download">
                  <Download className="w-4 h-4 text-zinc-500" />
                </button>
                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                  <Trash2 className="w-4 h-4 text-zinc-500" />
                </button>
              </div>
            </div>

            <div className="p-8 bg-zinc-50">
              <div className="bg-white rounded-xl border border-zinc-200 p-8 max-w-2xl mx-auto shadow-sm">
                <div className="text-center border-b border-zinc-100 pb-6 mb-6">
                  <h2 className="text-2xl font-bold text-zinc-900">Rahul Sharma</h2>
                  <p className="text-blue-600 font-medium mt-1">Full Stack Developer</p>
                  <p className="text-sm text-zinc-500 mt-2 flex items-center justify-center gap-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Bangalore
                    </span>
                    <span>rahul.sharma@email.com</span>
                    <span>+91 98765 43210</span>
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Professional Summary</h3>
                  <p className="text-sm text-zinc-600">
                    Full-stack developer with 3+ years of experience building scalable web applications. Passionate about clean code, user experience, and continuous learning. Looking for opportunities in product-based companies.
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'TypeScript', 'MongoDB'].map((skill) => (
                      <span key={skill} className="text-xs bg-zinc-100 text-zinc-700 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Experience</h3>
                  <div className="text-sm text-zinc-600 mb-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-zinc-900">Software Developer</p>
                      <IndianRupee className="w-4 h-4 text-zinc-400 inline mr-1" />
                      <span className="text-xs text-zinc-500">₹12L - ₹15L</span>
                    </div>
                    <p className="text-xs text-zinc-500 mb-2">Tech Startup, Bangalore · Jan 2022 - Present</p>
                    <ul className="list-disc list-inside space-y-1 text-zinc-600">
                      <li>Developed RESTful APIs serving 50k+ daily users</li>
                      <li>Improved application performance by 40% through optimization</li>
                      <li>Led migration from monolith to microservices architecture</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Education</h3>
                  <div className="text-sm text-zinc-600">
                    <p className="font-medium text-zinc-900">B.Tech in Computer Science</p>
                    <p className="text-xs text-zinc-500">IIT Bangalore · 2018 - 2022 · CGPA: 8.5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Panel */}
        <div className="space-y-4">
          {/* ATS Score */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-zinc-900">ATS Score</h3>
              <div className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-zinc-500">AI-powered</span>
              </div>
            </div>
            <div className="text-center mb-4">
              <div className="relative inline-block">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" fill="none" stroke="#e5e5e5" strokeWidth="8" />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke={selectedVersion.atsScore >= 80 ? '#10b981' : '#f59e0b'}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${selectedVersion.atsScore * 3.5} 352`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <div className="text-4xl font-bold text-zinc-900">{selectedVersion.atsScore}</div>
                  <div className="text-xs text-zinc-500">out of 100</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-blue-600 bg-blue-50 p-3 rounded-xl">
              <CheckCircle className="w-4 h-4" />
              <span>Excellent! Above 80% recommended</span>
            </div>
          </div>

          {/* ATS Breakdown */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <h3 className="font-semibold text-zinc-900 mb-4">Score Breakdown</h3>
            <div className="space-y-3">
              {atsBreakdown.map((cat) => (
                <div key={cat.category}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-zinc-600">{cat.category}</span>
                    <span className="font-medium text-zinc-900">{cat.score}%</span>
                  </div>
                  <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: `${cat.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-zinc-900">AI Suggestions</h3>
              <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">{suggestions.length} items</span>
            </div>
            <div className="space-y-3">
              {suggestions.map((s, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 p-3 rounded-xl ${
                    s.type === 'success' ? 'bg-blue-50 border border-blue-100' : 'bg-yellow-50 border border-yellow-100'
                  }`}
                >
                  {s.type === 'success' ? (
                    <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5 shrink-0" />
                  )}
                  <span className={`text-sm ${s.type === 'success' ? 'text-blue-700' : 'text-yellow-700'}`}>
                    {s.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-zinc-900 rounded-2xl p-6 text-white">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-left">
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload Existing Resume</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-left">
                <Briefcase className="w-4 h-4" />
                <span className="text-sm">Match with Job Description</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-left">
                <Download className="w-4 h-4" />
                <span className="text-sm">Download as PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
