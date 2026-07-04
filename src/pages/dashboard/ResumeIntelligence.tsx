import { useState } from 'react';
import { FileText, Upload, Download, CheckCircle, AlertTriangle, Star, Plus, Sparkles, Target, IndianRupee, Briefcase, MapPin, Edit3, Trash2, Loader2, Lock, ArrowLeft } from 'lucide-react';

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

  // Editable Resume details state
  const [isEditing, setIsEditing] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLogs, setScanLogs] = useState<string[]>([]);

  // File Upload flow states
  const [showUploadView, setShowUploadView] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileUploadSim = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 20) {
      setUploadProgress(i);
      await new Promise(r => setTimeout(r, 120));
    }
    
    setIsUploading(false);
    
    // Dynamically derive name from file name
    const cleanName = file.name.split('.')[0]
      .replace(/[_-]/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
    
    setResumeName(cleanName);
    
    // Start ATS scanning Console overlay
    await handleSaveAndScan();
    
    // Close upload view
    setShowUploadView(false);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUploadSim(e.target.files[0]);
    }
  };

  const [resumeName, setResumeName] = useState('Rahul Sharma');
  const [resumeTitle, setResumeTitle] = useState('Full Stack Developer');
  const [resumeEmail, setResumeEmail] = useState('rahul.sharma@email.com');
  const [resumePhone, setResumePhone] = useState('+91 98765 43210');
  const [resumeSummary, setResumeSummary] = useState('Full-stack developer with 3+ years of experience building scalable web applications. Passionate about clean code, user experience, and continuous learning. Looking for opportunities in product-based companies.');
  const [resumeSkills, setResumeSkills] = useState('React, Node.js, Python, PostgreSQL, AWS, Docker, TypeScript, MongoDB');
  const [resumeExpRole, setResumeExpRole] = useState('Software Developer');
  const [resumeExpCompany, setResumeExpCompany] = useState('Tech Startup, Bangalore');
  const [resumeExpBullets, setResumeExpBullets] = useState('- Developed RESTful APIs serving 50k+ daily users\n- Improved application performance by 40% through optimization\n- Led migration from monolith to microservices architecture');

  const handleSaveAndScan = async () => {
    setIsEditing(false);
    setIsScanning(true);
    setScanProgress(0);
    setScanLogs([]);

    const logs = [
      '🔍 [ATS Engine] Reading document tree and structure headers...',
      '📂 [ATS Engine] Verifying contact information & parsing emails...',
      '🏷️ [ATS Engine] Performing semantic entity extraction on Professional Summary...',
      '🛠️ [ATS Engine] Compiling skills density matrix...',
      '💡 [ATS Engine] Matching experience bullets with target developer schemas...',
      '📈 [ATS Engine] Calculating final compliance percentage score...'
    ];

    for (let i = 0; i < logs.length; i++) {
      setScanProgress(Math.round(((i + 1) / logs.length) * 100));
      setScanLogs(prev => [...prev, logs[i]]);
      await new Promise(r => setTimeout(r, 450));
    }

    const combinedText = (resumeSummary + ' ' + resumeSkills + ' ' + resumeExpBullets).toLowerCase();
    let computedScore = 65; // baseline
    if (combinedText.includes('react')) computedScore += 4;
    if (combinedText.includes('node')) computedScore += 4;
    if (combinedText.includes('docker')) computedScore += 4;
    if (combinedText.includes('pytorch')) computedScore += 5;
    if (combinedText.includes('postgres') || combinedText.includes('sql')) computedScore += 4;
    if (combinedText.includes('typescript')) computedScore += 4;

    const finalScore = Math.min(98, computedScore);
    selectedVersion.atsScore = finalScore;
    setIsScanning(false);
  };

  // JD Match Simulator states
  const [showJdPanel, setShowJdPanel] = useState(false);
  const [jdInput, setJdInput] = useState('');
  const [matchingJd, setMatchingJd] = useState(false);
  const [jdMatchScore, setJdMatchScore] = useState<number | null>(null);
  const [jdFeedback, setJdFeedback] = useState<string[]>([]);

  const handleMatchJd = async () => {
    if (!jdInput.trim()) return;
    setMatchingJd(true);
    setJdMatchScore(null);
    setJdFeedback([]);

    await new Promise(resolve => setTimeout(resolve, 1000));

    const score = Math.floor(Math.random() * 25) + 70; // 70 to 94
    setJdMatchScore(score);
    setJdFeedback([
      'Found 8 key matching markers in education and skills sections.',
      'Add direct keywords: "LangChain", "Vector Indexes", "Agentic Pipelines" to boost by +15%.',
      'Format project metrics to show quantitative impact (e.g. improved inference speed by 40%).'
    ]);
    setMatchingJd(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Resume Intelligence</h1>
          <p className="text-zinc-500">Build and optimize your resume for ATS systems</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowUploadView(true)} className="btn-secondary">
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
            {showUploadView ? (
              /* Drag-and-drop file upload screen */
              <div className="p-8 space-y-6 text-left font-sans">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setShowUploadView(false)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Zenith ATS uploader</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold text-zinc-900 tracking-tight flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    Resume ATS Analysis
                  </h3>
                  <p className="text-xs text-zinc-500 font-semibold">Scan your resume to detect tech stack gaps and rank higher</p>
                </div>

                {isUploading ? (
                  <div className="p-12 text-center bg-zinc-50 border border-zinc-200 rounded-2xl space-y-4">
                    <div className="w-10 h-10 rounded-full border-2 border-zinc-200 border-t-blue-600 animate-spin mx-auto" />
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Uploading file...</p>
                      <p className="text-sm font-black text-zinc-900">{uploadProgress}% COMPLETED</p>
                    </div>
                    <div className="h-1 bg-zinc-200 rounded-full max-w-xs mx-auto overflow-hidden">
                      <div className="h-full bg-blue-600 transition-all duration-150" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-zinc-200 hover:border-blue-500 bg-zinc-50/50 hover:bg-zinc-100/50 rounded-2xl p-12 flex flex-col items-center justify-center space-y-4 cursor-pointer transition-all">
                    <input
                      type="file"
                      accept=".pdf,.docx"
                      className="hidden"
                      onChange={onFileChange}
                    />
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-center space-y-1">
                      <p className="text-sm font-bold text-zinc-800">Select or drag & drop your resume file</p>
                      <p className="text-xs text-zinc-400 font-semibold">Supports PDF or DOCX up to 5MB</p>
                    </div>
                  </label>
                )}
              </div>
            ) : (
              <>
                <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-zinc-900">{selectedVersion.name}</span>
                    <span className="text-xs text-zinc-400">Last edited: {selectedVersion.lastEdit}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className={`p-2 rounded-lg transition-colors ${isEditing ? 'bg-blue-50 text-blue-600' : 'hover:bg-zinc-50'}`}
                      title={isEditing ? "Close Editor" : "Edit Resume"}
                    >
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

                {isScanning ? (
                  /* Scanning HUD Console view */
                  <div className="p-12 text-center bg-zinc-950 text-white font-mono space-y-6">
                    <div className="w-12 h-12 rounded-full border-2 border-zinc-800 border-t-white animate-spin mx-auto" />
                    <div className="space-y-1">
                      <span className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest block">AI Parsing active</span>
                      <span className="text-sm font-black text-white">{scanProgress}% COMPLETED</span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden max-w-xs mx-auto">
                      <div className="h-full bg-white transition-all duration-300" style={{ width: `${scanProgress}%` }} />
                    </div>
                    <div className="bg-zinc-900/50 p-4 border border-zinc-800 rounded-xl text-left text-[10px] space-y-2 max-w-md mx-auto max-h-40 overflow-y-auto">
                      {scanLogs.map((log, idx) => (
                        <div key={idx} className="text-zinc-400">
                          {log}
                        </div>
                      ))}
                      <div className="flex gap-1 text-green-500 animate-pulse">
                        <span>●</span><span>●</span><span>●</span>
                      </div>
                    </div>
                  </div>
                ) : isEditing ? (
                  /* Editor view */
                  <div className="p-6 bg-zinc-50 space-y-4 text-xs font-semibold text-zinc-705">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Full Name</label>
                        <input
                          type="text"
                          value={resumeName}
                          onChange={(e) => setResumeName(e.target.value)}
                          className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-400"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Target Job Title</label>
                        <input
                          type="text"
                          value={resumeTitle}
                          onChange={(e) => setResumeTitle(e.target.value)}
                          className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-400"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Email Address</label>
                        <input
                          type="email"
                          value={resumeEmail}
                          onChange={(e) => setResumeEmail(e.target.value)}
                          className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-400"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Phone Number</label>
                        <input
                          type="text"
                          value={resumePhone}
                          onChange={(e) => setResumePhone(e.target.value)}
                          className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-400"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Professional Summary</label>
                      <textarea
                        rows={3}
                        value={resumeSummary}
                        onChange={(e) => setResumeSummary(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-400 resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Core Skills (comma separated)</label>
                      <input
                        type="text"
                        value={resumeSkills}
                        onChange={(e) => setResumeSkills(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">Experience Bullets (one per line)</label>
                      <textarea
                        rows={3}
                        value={resumeExpBullets}
                        onChange={(e) => setResumeExpBullets(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-zinc-400 resize-none font-mono text-[10px]"
                      />
                    </div>

                    <button
                      onClick={handleSaveAndScan}
                      className="w-full py-2.5 bg-zinc-900 text-white font-bold rounded-xl hover:bg-zinc-800 text-center text-xs"
                    >
                      Save Changes & Scan Compliance
                    </button>
                  </div>
                ) : (
                  /* Preview view */
                  <div className="p-8 bg-zinc-50">
                    <div className="bg-white rounded-xl border border-zinc-200 p-8 max-w-2xl mx-auto shadow-sm">
                      <div className="text-center border-b border-zinc-100 pb-6 mb-6">
                        <h2 className="text-2xl font-bold text-zinc-900">{resumeName}</h2>
                        <p className="text-blue-600 font-medium mt-1">{resumeTitle}</p>
                        <p className="text-sm text-zinc-500 mt-2 flex items-center justify-center gap-4">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> Bangalore
                          </span>
                          <span>{resumeEmail}</span>
                          <span>{resumePhone}</span>
                        </p>
                      </div>

                      <div className="mb-6">
                        <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Professional Summary</h3>
                        <p className="text-sm text-zinc-650 leading-relaxed font-semibold">{resumeSummary}</p>
                      </div>

                      <div className="mb-6">
                        <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                          {resumeSkills.split(',').map((skill) => (
                            <span key={skill} className="text-xs bg-zinc-100 text-zinc-700 px-2 py-1 rounded">
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Experience</h3>
                        <div className="text-sm text-zinc-650 mb-4">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-zinc-900">{resumeExpRole}</p>
                            <div className="flex items-center text-xs text-zinc-500">
                              <IndianRupee className="w-3.5 h-3.5" />
                              <span>12L - 15L</span>
                            </div>
                          </div>
                          <p className="text-xs text-zinc-505 mb-2">{resumeExpCompany} · Jan 2022 - Present</p>
                          <ul className="list-disc list-inside space-y-1 text-zinc-600 font-semibold text-xs leading-relaxed pl-1">
                            {resumeExpBullets.split('\n').map((bullet, idx) => (
                              <li key={idx}>{bullet.replace(/^-\s*/, '')}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Education</h3>
                        <div className="text-sm text-zinc-600">
                          <p className="font-bold text-zinc-900 font-display">B.Tech in Computer Science</p>
                          <p className="text-xs text-zinc-500 font-semibold">IIT Bangalore · 2018 - 2022 · CGPA: 8.5</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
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

          {showJdPanel ? (
            /* Interactive JD Match Panel */
            <div className="bg-zinc-900 rounded-2xl p-6 text-white space-y-4 animate-scale-in">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold flex items-center gap-2 text-sm">
                  <Briefcase className="w-4 h-4 text-amber-400" />
                  JD Match Optimizer
                </h3>
                <button
                  onClick={() => {
                    setShowJdPanel(false);
                    setJdInput('');
                    setJdMatchScore(null);
                  }}
                  className="text-zinc-400 hover:text-white text-xs font-bold"
                >
                  Close
                </button>
              </div>

              {jdMatchScore === null ? (
                <div className="space-y-3">
                  <textarea
                    rows={4}
                    value={jdInput}
                    onChange={(e) => setJdInput(e.target.value)}
                    placeholder="Paste job description keywords here..."
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-zinc-600"
                  />
                  <button
                    onClick={handleMatchJd}
                    disabled={matchingJd || !jdInput.trim()}
                    className="w-full py-2 bg-white text-zinc-900 text-xs font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {matchingJd ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Analyzing...
                      </>
                    ) : (
                      'Compare Compatibility'
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-4 text-xs">
                  <div className="text-center py-2">
                    <span className="text-4xl font-black text-white">{jdMatchScore}%</span>
                    <span className="block text-[10px] text-zinc-400 uppercase tracking-widest mt-1">Match compatibility index</span>
                  </div>
                  
                  <div className="bg-zinc-850 p-3 rounded-xl border border-zinc-800 space-y-2">
                    <span className="text-[10px] text-amber-400 uppercase font-black tracking-wider block">Keyword Optimization Plan:</span>
                    <ul className="space-y-1.5 text-zinc-300 font-bold list-disc pl-3">
                      {jdFeedback.map((f, idx) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setJdInput('');
                      setJdMatchScore(null);
                    }}
                    className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-xl"
                  >
                    Analyze New JD
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Quick Actions */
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
                <button
                  onClick={() => setShowJdPanel(true)}
                  className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-left"
                >
                  <Briefcase className="w-4 h-4" />
                  <span className="text-sm">Match with Job Description</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors text-left">
                  <Download className="w-4 h-4" />
                  <span className="text-sm">Download as PDF</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
