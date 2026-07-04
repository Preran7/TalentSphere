import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import { stage1Questions, stage2Questions, AssessmentQuestion } from '../../data/assessmentQuestions';
import { careerDomains } from '../../data/careers';
import { allRoles } from '../../data/allRoles';
import {
  Sparkles, CheckCircle, FileText, ArrowRight, UploadCloud, Loader2, Play,
  Compass, ChevronRight, Award, Clock, Star, Brain, Check, BarChart3, Database, ShieldAlert, Cpu
} from 'lucide-react';

export function OnboardingWizard() {
  const { state, completeOnboarding, showToast } = useUserContext();
  const navigate = useNavigate();

  // Wizard state: 'welcome' | 'pathway_choice' | 'existing_resume' | 'fresh_choices' | 'fresh_quiz' | 'fresh_catalog' | 'timeline' | 'booting'
  const [step, setStep] = useState<'welcome' | 'existing_resume' | 'fresh_choices' | 'fresh_quiz' | 'fresh_catalog' | 'timeline' | 'booting'>('welcome');

  // Resume state
  const [resumeFile, setResumeFile] = useState<string | null>(null);
  const [parsingStage, setParsingStage] = useState<number>(0);
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [detectedRole, setDetectedRole] = useState<string>('Full Stack Developer');
  const [detectedGaps, setDetectedGaps] = useState<string[]>([]);

  // Quiz state
  const [currentQuizStage, setCurrentQuizStage] = useState<1 | 2>(1);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [roleScores, setRoleScores] = useState<Record<string, number>>({});
  const [stage2Queue, setStage2Queue] = useState<AssessmentQuestion[]>([]);
  const [isScoringStage1, setIsScoringStage1] = useState(false);
  
  // Quiz results
  const [quizComplete, setQuizComplete] = useState(false);
  const [recommendedRole, setRecommendedRole] = useState<string>('');
  const [alternativeRoles, setAlternativeRoles] = useState<string[]>([]);

  // Selection configurations
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [studyTimeline, setStudyTimeline] = useState<number>(6); // in months
  const [dailyHours, setDailyHours] = useState<number>(4); // commitment hours

  // Catalog browser state
  const [catalogCategory, setCatalogCategory] = useState<string>('ai-ml');
  const [selectedGender, setSelectedGender] = useState<'male' | 'female' | 'other'>('male');

  // Booting states
  const [bootingLogs, setBootingLogs] = useState<string[]>([]);
  const [bootingProgress, setBootingProgress] = useState(0);

  // Parse resume simulation
  const handleResumeUpload = async (file: File) => {
    setResumeFile(file.name);
    setParsingStage(1);
    await new Promise(r => setTimeout(r, 800));
    setParsingStage(2);
    await new Promise(r => setTimeout(r, 1000));
    setParsingStage(3);
    await new Promise(r => setTimeout(r, 1200));
    
    // Set mock parse results
    setAtsScore(78);
    setDetectedRole('Full Stack Developer');
    setDetectedGaps(['AWS Cloud Services', 'Docker Orchestration', 'CI/CD Pipelines', 'TypeScript Linting']);
    setParsingStage(0);
    showToast('Resume ATS parsing complete!', 0, 'success');
  };

  // Get current active quiz question
  const getActiveQuestion = (): AssessmentQuestion | null => {
    if (currentQuizStage === 1) {
      return stage1Questions[currentQuestionIdx] || null;
    }
    return stage2Queue[currentQuestionIdx] || null;
  };

  // Handle answering a question
  const handleAnswerSelect = async (weights: Record<string, number>) => {
    // Add weights to cumulative role scores
    setRoleScores(prev => {
      const next = { ...prev };
      Object.entries(weights).forEach(([roleId, score]) => {
        next[roleId] = (next[roleId] || 0) + score;
      });
      return next;
    });

    if (currentQuizStage === 1) {
      if (currentQuestionIdx < stage1Questions.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
      } else {
        // Stage 1 completed! Calculate top 2 domains
        setIsScoringStage1(true);
        await new Promise(r => setTimeout(r, 1500));
        setIsScoringStage1(false);

        // Group role scores by domain
        // Domain maps
        const domainMap: Record<string, string[]> = {
          'ai-ml': ['ai-engineer', 'machine-learning-engineer', 'generative-ai-engineer', 'llm-engineer', 'ai-agent-developer', 'prompt-engineer', 'ai-solutions-architect', 'nlp-engineer', 'computer-vision-engineer', 'robotics-ai-engineer', 'mlops-engineer'],
          'software-dev': ['fullstack-developer', 'frontend-developer', 'backend-developer', 'react-developer', 'software-engineer', 'java-developer', 'python-developer', 'dotnet-developer', 'golang-developer', 'rust-developer', 'mobile-app-developer'],
          'data': ['data-engineer', 'database-administrator', 'sql-developer', 'data-analyst', 'bi-developer', 'power-bi-developer', 'data-scientist'],
          'cloud-devops': ['cloud-engineer', 'cloud-architect', 'devops-engineer', 'platform-engineer', 'site-reliability-engineer'],
          'cybersecurity': ['cybersecurity-analyst', 'soc-analyst', 'cybersecurity-engineer', 'cloud-security-engineer', 'devsecops-engineer', 'ethical-hacker', 'penetration-tester'],
          'testing': ['qa-automation', 'software-test-engineer'],
          'design': ['ux-designer', 'product-manager', 'business-analyst'],
          'enterprise': ['salesforce-developer', 'servicenow-developer'],
          'emerging': ['blockchain-developer', 'iot-embedded-engineer']
        };

        const domainScores: Record<string, number> = {};
        Object.entries(domainMap).forEach(([domainId, roleIds]) => {
          let sum = 0;
          roleIds.forEach(roleId => {
            sum += roleScores[roleId] || 0;
          });
          domainScores[domainId] = sum;
        });

        // Get top 2 domains
        const sortedDomains = Object.entries(domainScores)
          .sort((a, b) => b[1] - a[1])
          .map(d => d[0]);

        const topDomain1 = sortedDomains[0] || 'ai-ml';
        const topDomain2 = sortedDomains[1] || 'software-dev';

        // Load 8 questions from topDomain1 and 8 questions from topDomain2 into Stage 2 queue
        const qList1 = stage2Questions[topDomain1] || [];
        const qList2 = stage2Questions[topDomain2] || [];
        
        setStage2Queue([...qList1.slice(0, 8), ...qList2.slice(0, 8)]);
        setCurrentQuizStage(2);
        setCurrentQuestionIdx(0);
        showToast(`Top domains identified: ${topDomain1.toUpperCase()} & ${topDomain2.toUpperCase()}`, 0, 'info');
      }
    } else {
      // Stage 2 question answered
      if (currentQuestionIdx < stage2Queue.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
      } else {
        // Assessment completed! Final scoring
        setQuizComplete(true);
        
        // Find top recommended roles
        const sortedRoles = Object.entries(roleScores)
          .sort((a, b) => b[1] - a[1])
          .map(r => r[0]);

        // Find the title matching the role IDs
        const findRoleTitle = (id: string) => {
          for (const domain of careerDomains) {
            const role = domain.roles.find(r => r.id === id);
            if (role) return role.title;
          }
          // fallback
          return id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        };

        const rec1 = findRoleTitle(sortedRoles[0] || 'fullstack-developer');
        const rec2 = findRoleTitle(sortedRoles[1] || 'ai-engineer');
        const rec3 = findRoleTitle(sortedRoles[2] || 'backend-developer');

        setRecommendedRole(rec1);
        setAlternativeRoles([rec2, rec3]);
        setSelectedRole(rec1);
      }
    }
  };

  // Booting script run simulation
  const startBooting = async () => {
    setStep('booting');
    const logs = [
      '⚡ [OS Booting] Initializing TalentSphere Career OS V2...',
      '🛠️ [Telemetry] Compiling workspace databases and dependencies...',
      `🎯 [Profile] Registering Target Career Goal: ${selectedRole}`,
      `📅 [Sprints] Generating studies roadmap schedules (${studyTimeline} Months)...`,
      `⏱️ [Hours] Allocating sprint tasks for daily target: ${dailyHours} Hours/Day...`,
      '📊 [Skill Graph] Binding dynamic metrics nodes & target dependencies...',
      '💡 [AI Tutor] Initializing Socratic Mentor heuristics databases...',
      '📈 [Readiness] Calibrating career readiness benchmarking indices...',
      '🚀 [Ready] Launching personalized student workspace workspace...'
    ];

    for (let i = 0; i < logs.length; i++) {
      setBootingProgress(Math.round(((i + 1) / logs.length) * 100));
      setBootingLogs(prev => [...prev, logs[i]]);
      await new Promise(r => setTimeout(r, 600));
    }

    // Call Context to finalize
    completeOnboarding(selectedRole, resumeFile ? 'existing' : 'fresh', studyTimeline, dailyHours, selectedGender);
    showToast('Welcome to your career OS!', 50, 'success');
    navigate('/dashboard');
  };

  // Direct selection mapping from catalog
  const handleSelectRoleFromCatalog = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setStep('timeline');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-zinc-900/40 rounded-full blur-[160px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-zinc-900/40 rounded-full blur-[160px] translate-y-1/2 translate-x-1/2" />

      <div className="max-w-4xl w-full mx-auto relative z-10">
        
        {/* Step 1: Welcome / Selector */}
        {step === 'welcome' && (
          <div className="space-y-10 animate-fade-in text-center">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white text-zinc-950 rounded-2xl flex items-center justify-center shadow-lg mx-auto">
                <Compass className="w-6 h-6" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Welcome to TalentSphere, {state.name}!
              </h1>
              <p className="text-sm text-zinc-400 max-w-lg mx-auto">
                Please select how you would like to initialize your workspace to map your career path.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {/* Fresh User Card */}
              <button
                onClick={() => setStep('fresh_choices')}
                className="group flex flex-col text-left p-6 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-500 rounded-2xl transition-all duration-300 shadow-2xl"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <Brain className="w-6 h-6 text-zinc-300" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Fresh User</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6 flex-1">
                  Starting your career path exploration from scratch. Search or take the psychometric scenario assessment to recommend your matching IT role.
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-white group-hover:translate-x-1 transition-transform">
                  Explore Paths <ArrowRight className="w-4 h-4" />
                </div>
              </button>

              {/* Existing User Card */}
              <button
                onClick={() => setStep('existing_resume')}
                className="group flex flex-col text-left p-6 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-500 rounded-2xl transition-all duration-300 shadow-2xl"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <FileText className="w-6 h-6 text-zinc-300" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Existing User</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6 flex-1">
                  Upload your existing resume file to analyze skill gaps and calculate your ATS profile alignment score for targeted roles.
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-white group-hover:translate-x-1 transition-transform">
                  Upload Resume <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Existing User: ATS Resume Parser */}
        {step === 'existing_resume' && (
          <div className="space-y-6 bg-zinc-900/40 border border-zinc-800 p-8 rounded-2xl shadow-2xl animate-fade-in">
            <div className="border-b border-zinc-800 pb-4 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Resume ATS Analysis</h2>
                <p className="text-xs text-zinc-500">Scan your resume to detect tech stack gaps</p>
              </div>
              <button onClick={() => setStep('welcome')} className="text-xs text-zinc-400 hover:text-white">
                Back
              </button>
            </div>

            {!resumeFile && (
              <label
                className="border-2 border-dashed border-zinc-805 hover:border-zinc-500 rounded-2xl p-12 text-center cursor-pointer transition-colors bg-zinc-950/40 flex flex-col items-center justify-center gap-4"
              >
                <input
                  type="file"
                  accept=".pdf,.docx"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleResumeUpload(e.target.files[0]);
                    }
                  }}
                />
                <UploadCloud className="w-10 h-10 text-zinc-500 animate-pulse" />
                <div>
                  <p className="text-sm font-semibold">Select or drag & drop your resume file</p>
                  <p className="text-xs text-zinc-500 mt-1">Supports PDF or DOCX up to 5MB</p>
                </div>
                <span className="px-4 py-2 bg-white text-zinc-950 text-xs font-bold rounded-lg hover:bg-zinc-200">
                  Choose File
                </span>
              </label>
            )}

            {parsingStage > 0 && (
              <div className="p-8 text-center space-y-4 bg-zinc-950/40 rounded-2xl border border-zinc-850">
                <Loader2 className="w-8 h-8 text-white spinner mx-auto" />
                <div className="text-sm font-semibold">
                  {parsingStage === 1 && 'Ingesting document tokens...'}
                  {parsingStage === 2 && 'Parsing semantic sentences...'}
                  {parsingStage === 3 && 'Calculating alignment metrics...'}
                </div>
                <p className="text-xs text-zinc-500">Zenith AI is evaluating your profile</p>
              </div>
            )}

            {atsScore !== null && parsingStage === 0 && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-zinc-950/50 border border-zinc-850 p-4 rounded-xl text-center">
                    <span className="text-2xl font-black text-white">{atsScore}%</span>
                    <span className="text-[10px] text-zinc-400 block font-semibold mt-1">ATS Match Score</span>
                  </div>
                  <div className="bg-zinc-950/50 border border-zinc-850 p-4 rounded-xl text-center col-span-2">
                    <span className="text-sm font-bold text-white block mt-1">Primary Role Match</span>
                    <span className="text-xs text-zinc-400">{detectedRole}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-zinc-550 uppercase tracking-wider block">Identified Skill Gaps</span>
                  <div className="flex flex-wrap gap-2">
                    {detectedGaps.map((gap) => (
                      <span key={gap} className="px-3 py-1 bg-red-950/30 text-red-400 border border-red-900/30 rounded-full text-xs font-semibold">
                        {gap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => {
                      setAtsScore(null);
                      setResumeFile(null);
                    }}
                    className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition-colors border border-zinc-800"
                  >
                    Re-upload Resume
                  </button>
                  <button
                    onClick={() => {
                      setSelectedRole(detectedRole);
                      setStep('timeline');
                    }}
                    className="flex-1 py-2 bg-white text-zinc-950 hover:bg-zinc-150 text-xs font-bold rounded-lg transition-colors"
                  >
                    Accept & Continue
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Fresh User Entryway Choice */}
        {step === 'fresh_choices' && (
          <div className="space-y-8 animate-fade-in text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Select Pathway</h2>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">Choose how you want to discover your recommended tech role</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto">
              <button
                onClick={() => setStep('fresh_quiz')}
                className="p-6 bg-zinc-900/50 border border-zinc-800 hover:border-zinc-500 rounded-xl text-left transition-colors"
              >
                <Brain className="w-8 h-8 text-zinc-300 mb-4" />
                <h4 className="font-bold text-white mb-1 text-sm">AI Career Quiz</h4>
                <p className="text-xs text-zinc-400">Answer scenario questions to calculate role matches.</p>
              </button>
              <button
                onClick={() => setStep('fresh_catalog')}
                className="p-6 bg-zinc-900/50 border border-zinc-800 hover:border-zinc-500 rounded-xl text-left transition-colors"
              >
                <Compass className="w-8 h-8 text-zinc-300 mb-4" />
                <h4 className="font-bold text-white mb-1 text-sm">Browse Domains</h4>
                <p className="text-xs text-zinc-400">Directly pick your role from our tech catalog.</p>
              </button>
            </div>
            <button onClick={() => setStep('welcome')} className="text-xs text-zinc-400 hover:text-white underline">
              Back to Start
            </button>
          </div>
        )}

        {/* Fresh User Pathway 1: AI Career Assessment Quiz */}
        {step === 'fresh_quiz' && (
          <div className="space-y-6 bg-zinc-900/40 border border-zinc-800 p-8 rounded-2xl shadow-2xl animate-fade-in">
            
            {isScoringStage1 ? (
              <div className="p-12 text-center space-y-4">
                <Loader2 className="w-10 h-10 text-white spinner mx-auto" />
                <h3 className="font-bold text-lg">Zenith AI Scoring Engine</h3>
                <p className="text-xs text-zinc-500">Mapping cognitive answers to domain models...</p>
              </div>
            ) : !quizComplete ? (
              <>
                <div className="flex justify-between items-center text-xs text-zinc-500 border-b border-zinc-850 pb-4">
                  <span className="font-bold uppercase tracking-wider">
                    {currentQuizStage === 1 ? 'Stage 1: Core Foundation' : 'Stage 2: Adaptive Specializations'}
                  </span>
                  <span>
                    Question {currentQuestionIdx + 1} of {currentQuizStage === 1 ? stage1Questions.length : stage2Queue.length}
                  </span>
                </div>

                <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-300"
                    style={{
                      width: `${
                        ((currentQuestionIdx + 1) /
                          (currentQuizStage === 1 ? stage1Questions.length : stage2Queue.length)) *
                        100
                      }%`
                    }}
                  />
                </div>

                {getActiveQuestion() && (
                  <div className="space-y-6">
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">
                        {getActiveQuestion()?.section || 'Specialization Profiler'}
                      </span>
                      <div className="bg-zinc-950/40 border border-zinc-850 p-4 rounded-xl">
                        <span className="text-[10px] font-bold text-zinc-550 block mb-1">SCENARIO</span>
                        <p className="text-xs text-zinc-405 leading-relaxed font-semibold">
                          {getActiveQuestion()?.scenario}
                        </p>
                      </div>
                      <p className="text-sm text-white font-bold leading-relaxed">
                        {getActiveQuestion()?.question}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {getActiveQuestion()?.options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleAnswerSelect(opt.weights)}
                          className="w-full text-left p-4 bg-zinc-950/30 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-500 rounded-xl text-xs font-semibold leading-relaxed transition-all transform hover:-translate-y-0.5"
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-8 animate-fade-in text-center">
                <div className="space-y-2">
                  <Award className="w-12 h-12 text-zinc-200 mx-auto mb-4" />
                  <h3 className="font-extrabold text-2xl">Zenith Career Blueprint</h3>
                  <p className="text-xs text-zinc-400">Based on your cognitive problem-solving metrics, we recommend:</p>
                </div>

                <div className="bg-zinc-950/50 border border-zinc-850 p-6 rounded-2xl max-w-md mx-auto space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-wider block">Recommended Path</span>
                    <span className="text-xl font-black text-white">{recommendedRole}</span>
                  </div>
                  <div className="border-t border-zinc-850 pt-3">
                    <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-wider block mb-1">Alternative Alignments</span>
                    <div className="flex justify-center gap-2">
                      {alternativeRoles.map((r) => (
                        <span key={r} className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-[10px] font-bold rounded-full">
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setStep('timeline')}
                  className="px-6 py-2.5 bg-white text-zinc-950 text-xs font-bold rounded-lg hover:bg-zinc-150 inline-flex items-center gap-1.5"
                >
                  Accept & Configure Timeline <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Fresh User Pathway 2: Direct Domain Catalog Chooser */}
        {step === 'fresh_catalog' && (
          <div className="space-y-6 bg-zinc-900/40 border border-zinc-800 p-6 sm:p-8 rounded-2xl shadow-2xl animate-fade-in">
            <div className="border-b border-zinc-800 pb-4 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">IT Career Domain Catalog</h2>
                <p className="text-xs text-zinc-500">Directly pick your target role from the 2026 directory</p>
              </div>
              <button onClick={() => setStep('fresh_choices')} className="text-xs text-zinc-400 hover:text-white">
                Back
              </button>
            </div>

            {/* Catalog domains filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
              {careerDomains.map((domain) => (
                <button
                  key={domain.id}
                  onClick={() => setCatalogCategory(domain.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap border transition-all ${
                    catalogCategory === domain.id
                      ? 'bg-white text-zinc-950 border-white'
                      : 'bg-zinc-950/40 text-zinc-400 border-zinc-850 hover:border-zinc-500'
                  }`}
                >
                  {domain.name}
                </button>
              ))}
            </div>

            {/* Display domain description */}
            <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-850">
              <p className="text-xs text-zinc-400 font-semibold">
                {careerDomains.find(d => d.id === catalogCategory)?.description}
              </p>
            </div>

            {/* Roles list */}
            <div className="grid sm:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2">
              {allRoles
                .filter(role => role.domain === catalogCategory)
                .map((role) => (
                  <div
                    key={role.id}
                    className="p-4 bg-zinc-950/20 border border-zinc-850 rounded-xl hover:border-zinc-500 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-white text-xs">{role.title}</h4>
                      <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{role.description}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-[9px] text-zinc-450 font-bold uppercase tracking-wide">
                        Lvl: {role.difficulty}
                      </span>
                      <button
                        onClick={() => handleSelectRoleFromCatalog(role.title)}
                        className="px-2.5 py-1 bg-white text-zinc-950 text-[10px] font-bold rounded hover:bg-zinc-150 transition-colors"
                      >
                        Select Role
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Milestone: Timeline Configuration */}
        {step === 'timeline' && (
          <div className="space-y-6 bg-zinc-900/40 border border-zinc-800 p-8 rounded-2xl shadow-2xl animate-fade-in max-w-md mx-auto">
            <div className="border-b border-zinc-800 pb-4 text-center">
              <h2 className="text-xl font-bold">Timeline Scheduler</h2>
              <p className="text-xs text-zinc-500">Set up your commitment sprints for {selectedRole}</p>
            </div>

            {/* Months Selector */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-zinc-405 uppercase tracking-wider block">Study Timeline Length</span>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 9, 12].map((m) => (
                  <button
                    key={m}
                    onClick={() => setStudyTimeline(m)}
                    className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                      studyTimeline === m
                        ? 'bg-white text-zinc-950 border-white'
                        : 'bg-zinc-950/40 text-zinc-400 border-zinc-850 hover:border-zinc-500'
                    }`}
                  >
                    {m} M
                  </button>
                ))}
              </div>
            </div>

            {/* Daily Hours Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-zinc-405 uppercase tracking-wider">
                <span>Daily Commitment</span>
                <span className="text-white normal-case font-semibold">{dailyHours} Hours/Day</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
              />
              <div className="flex justify-between text-[10px] text-zinc-500">
                <span>1h (Casual)</span>
                <span>8h (Intense)</span>
              </div>
            </div>

            {/* Gender Selection Form */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Gender Identity</span>
              <div className="grid grid-cols-3 gap-2">
                {(['male', 'female', 'other'] as const).map((genderOption) => (
                  <button
                    key={genderOption}
                    type="button"
                    onClick={() => setSelectedGender(genderOption)}
                    className={`py-2.5 text-xs font-bold rounded-lg border capitalize transition-all ${
                      selectedGender === genderOption
                        ? 'bg-white text-zinc-950 border-white font-extrabold shadow'
                        : 'bg-zinc-950/40 text-zinc-400 border-zinc-850 hover:border-zinc-500'
                    }`}
                  >
                    {genderOption}
                  </button>
                ))}
              </div>
            </div>

            {/* Initialize Workspace Button */}
            <button
              onClick={startBooting}
              className="w-full py-3 bg-white text-zinc-950 hover:bg-zinc-150 text-xs font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5"
            >
              <Cpu className="w-4 h-4" /> Initialize Career OS
            </button>
          </div>
        )}

        {/* Booting Terminal Console Screen */}
        {step === 'booting' && (
          <div className="space-y-6 bg-zinc-950 border border-zinc-800 p-8 rounded-2xl shadow-2xl animate-fade-in max-w-lg mx-auto font-mono">
            <div className="space-y-1 text-center">
              <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest block">OS Booting Sequence</span>
              <h3 className="font-bold text-sm text-white">System Calibration Active</h3>
            </div>

            {/* Progress bar */}
            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${bootingProgress}%` }} />
            </div>

            {/* Terminal logs list */}
            <div className="bg-zinc-900 rounded-xl p-4 text-[11px] text-zinc-400 space-y-2 max-h-48 overflow-y-auto border border-zinc-850 shadow-inner">
              {bootingLogs.map((log, idx) => (
                <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                  {log}
                </div>
              ))}
              <div className="flex items-center gap-1 text-green-500 animate-pulse">
                <span>●</span><span>●</span><span>●</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
