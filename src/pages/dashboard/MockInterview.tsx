import { useState, useEffect, useCallback } from 'react';
import { Video, Mic, MicOff, VideoOff, MessageSquare, Clock, TrendingUp, Play, CheckCircle, ChevronRight, Calendar, Target, Sparkles, Award, BarChart3, Loader2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';

const interviewTypes = [
  { id: 'hr', name: 'HR Interview', icon: MessageSquare, desc: 'Behavioral and cultural fit questions', duration: '30-45 min' },
  { id: 'technical', name: 'Technical Interview', icon: Video, desc: 'System design and architecture', duration: '45-60 min' },
  { id: 'coding', name: 'Coding Interview', icon: Mic, desc: 'Live coding with AI feedback', duration: '30-45 min' },
];

const indianCompanies = [
  { name: 'Google', location: 'Bangalore', roles: ['SDE', 'ML Engineer'] },
  { name: 'Microsoft', location: 'Hyderabad', roles: ['SDE', 'PM'] },
  { name: 'Amazon', location: 'Bangalore', roles: ['SDE', 'Data Engineer'] },
  { name: 'Flipkart', location: 'Bangalore', roles: ['SDE', 'Data Scientist'] },
  { name: 'Razorpay', location: 'Bangalore', roles: ['Backend Engineer', 'Frontend Engineer'] },
  { name: 'Swiggy', location: 'Bangalore', roles: ['SDE', 'ML Engineer'] },
  { name: 'PhonePe', location: 'Bangalore', roles: ['Backend Engineer', 'Data Engineer'] },
  { name: 'Paytm', location: 'Delhi NCR', roles: ['SDE', 'PM'] },
  { name: 'Zomato', location: 'Gurgaon', roles: ['SDE', 'Data Analyst'] },
  { name: 'CRED', location: 'Bangalore', roles: ['SDE', 'Backend Engineer'] },
];

interface InterviewResult {
  id: string;
  type: string;
  company: string;
  role: string;
  score: number;
  date: string;
  duration: string;
  communication: number;
  technical: number;
  problemSolving: number;
  strengths: string[];
  improvements: string[];
  feedback: string;
}

export function MockInterview() {
  const { state, showToast, completeInterview, interviews } = useUserContext();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState(indianCompanies[0].name);
  const [selectedDuration, setSelectedDuration] = useState('45');
  const [selectedRole, setSelectedRole] = useState('SDE');

  // Interview session state
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [interviewTime, setInterviewTime] = useState(0);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [totalQuestions] = useState(5);
  const [showResults, setShowResults] = useState(false);
  const [interviewResult, setInterviewResult] = useState<InterviewResult | null>(null);

  // Get past interviews from localStorage
  const getPastInterviews = (): InterviewResult[] => {
    const stored = localStorage.getItem('talentsphere_interview_results');
    return stored ? JSON.parse(stored) : [
      { id: '1', type: 'HR', company: 'Flipkart', role: 'SDE', score: 78, date: '2 days ago', duration: '32 min', communication: 82, technical: 75, problemSolving: 78, strengths: ['Clear communication', 'Good examples'], improvements: ['More specific metrics', 'STAR method'], feedback: 'Solid interview performance with room for more concrete examples.' },
      { id: '2', type: 'Technical', company: 'Razorpay', role: 'Backend Engineer', score: 85, date: '5 days ago', duration: '48 min', communication: 80, technical: 90, problemSolving: 85, strengths: ['Strong system design', 'Clear explanations'], improvements: ['Edge cases discussion'], feedback: 'Excellent technical depth. Consider discussing more edge cases.' },
      { id: '3', type: 'Coding', company: 'PhonePe', role: 'Backend Engineer', score: 72, date: '1 week ago', duration: '28 min', communication: 70, technical: 75, problemSolving: 72, strengths: ['Good approach', 'Working solution'], improvements: ['Optimize for time complexity', 'More test cases'], feedback: 'Good problem-solving. Focus on optimization techniques.' },
    ];
  };

  const [pastInterviews, setPastInterviews] = useState<InterviewResult[]>(getPastInterviews);

  // Interview questions simulation
  const questions = {
    hr: [
      'Tell me about yourself and your journey into software development.',
      'Why do you want to work at this company?',
      'Describe a challenging project and how you handled it.',
      'What are your greatest strengths and areas for improvement?',
      'Where do you see yourself in 5 years?',
    ],
    technical: [
      'Explain how you would design a URL shortening service.',
      'How would you handle caching at scale?',
      'Describe the architecture of a payment processing system.',
      'How would you design a real-time notification system?',
      'Explain database indexing and when to use it.',
    ],
    coding: [
      'Given an array of integers, find the longest increasing subsequence.',
      'Implement a rate limiter for an API.',
      'Design a data structure for LRU cache.',
      'Solve the minimum path sum problem in a grid.',
      'Implement a function to detect cycles in a linked list.',
    ],
  };

  // Start interview countdown
  const startInterview = async () => {
    setIsInitializing(true);

    // Simulate camera/mic initialization
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsInitializing(false);
    setCountdown(5);
  };

  // Countdown effect
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsInterviewActive(true);
      setCountdown(null);
    }
  }, [countdown]);

  // Interview timer
  useEffect(() => {
    if (!isInterviewActive) return;

    const timer = setInterval(() => {
      setInterviewTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isInterviewActive]);

  // Generate feedback
  const generateFeedback = useCallback(() => {
    const communication = 70 + Math.floor(Math.random() * 20);
    const technical = 70 + Math.floor(Math.random() * 20);
    const problemSolving = 70 + Math.floor(Math.random() * 20);
    const overall = Math.round((communication + technical + problemSolving) / 3);

    const result: InterviewResult = {
      id: Date.now().toString(),
      type: selectedType === 'hr' ? 'HR' : selectedType === 'technical' ? 'Technical' : 'Coding',
      company: selectedCompany,
      role: selectedRole,
      score: overall,
      date: 'Just now',
      duration: `${Math.floor(interviewTime / 60)} min`,
      communication,
      technical,
      problemSolving,
      strengths: [
        'Clear articulation of thoughts',
        'Good structural approach',
        'Engaged with follow-up questions',
      ].slice(0, 2),
      improvements: [
        'Add more specific metrics in examples',
        'Practice the STAR method',
        'Deepen technical explanations',
      ].slice(0, 2),
      feedback: `Good performance for ${selectedCompany}. Strong ${overall > 80 ? 'technical fundamentals' : 'communication skills'}. Recommended focus areas: ${overall > 80 ? 'system design depth' : 'problem-solving speed'}.`,
    };

    return result;
  }, [selectedType, selectedCompany, selectedRole, interviewTime]);

  // End interview
  const endInterview = useCallback(() => {
    setIsInterviewActive(false);
    setInterviewTime(0);
    setCurrentQuestion(1);

    const result = generateFeedback();
    setInterviewResult(result);
    setShowResults(true);

    // Save to past interviews
    const updatedPast = [result, ...pastInterviews.slice(0, 9)];
    setPastInterviews(updatedPast);
    localStorage.setItem('talentsphere_interview_results', JSON.stringify(updatedPast));

    // Update user stats
    completeInterview(result.score, selectedCompany);
    showToast(`Interview completed! Score: ${result.score}%`, result.score, 'xp');
  }, [generateFeedback, pastInterviews, completeInterview, showToast, selectedCompany]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const interviewStats = [
    { label: 'Interviews Taken', value: pastInterviews.length, icon: Calendar },
    { label: 'Avg. Score', value: pastInterviews.length > 0 ? `${Math.round(pastInterviews.reduce((a, b) => a + b.score, 0) / pastInterviews.length)}%` : '0%', icon: Target },
    { label: 'Improvement', value: '+15%', icon: TrendingUp },
    { label: 'Best Score', value: pastInterviews.length > 0 ? Math.max(...pastInterviews.map(i => i.score)) : 0, icon: Award },
  ];

  return (
    <div className="space-y-6">
      {/* Countdown Modal */}
      {countdown !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/90">
          <div className="text-center">
            <div className="text-8xl font-bold text-white mb-4 countdown-pulse">
              {countdown}
            </div>
            <p className="text-xl text-white/80">Get ready to start...</p>
          </div>
        </div>
      )}

      {/* Interview Session Modal */}
      {isInterviewActive && (
        <div className="fixed inset-0 z-50 bg-zinc-900 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-zinc-800 border-b border-zinc-700">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isMicOn ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-sm text-white/80">{isMicOn ? 'Mic On' : 'Mic Off'}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isVideoOn ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-sm text-white/80">{isVideoOn ? 'Camera On' : 'Camera Off'}</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm text-white/60">{selectedCompany} - {selectedType?.charAt(0).toUpperCase()}{selectedType?.slice(1)} Interview</p>
              <p className="text-2xl font-mono text-white">{formatTime(interviewTime)}</p>
            </div>
            <button
              onClick={endInterview}
              className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors btn-press"
            >
              End Interview
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex">
            {/* Video/Question Panel */}
            <div className="flex-1 p-6 flex flex-col">
              {/* Self View */}
              <div className="aspect-video bg-zinc-800 rounded-xl flex items-center justify-center mb-6 relative overflow-hidden">
                {isVideoOn ? (
                  <div className="text-center">
                    <div className="w-24 h-24 bg-zinc-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-zinc-500">RS</span>
                    </div>
                    <p className="text-white/60 text-sm">Camera Preview</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <VideoOff className="w-12 h-12 text-zinc-600 mx-auto mb-2" />
                    <p className="text-zinc-600">Camera Off</p>
                  </div>
                )}
                {isMicOn && (
                  <div className="absolute bottom-4 left-4">
                    <Mic className="w-6 h-6 text-white" />
                  </div>
                )}
              </div>

              {/* Current Question */}
              <div className="bg-zinc-800 rounded-xl p-6 flex-1">
                <p className="text-xs text-white/60 mb-2">Question {currentQuestion} of {totalQuestions}</p>
                <p className="text-lg text-white">
                  {selectedType && questions[selectedType as keyof typeof questions]?.[currentQuestion - 1]}
                </p>
                <div className="flex gap-2 mt-6">
                  <button
                    onClick={() => setCurrentQuestion(Math.max(1, currentQuestion - 1))}
                    className="px-4 py-2 bg-zinc-700 text-white rounded-lg hover:bg-zinc-600 transition-colors"
                    disabled={currentQuestion === 1}
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentQuestion(Math.min(totalQuestions, currentQuestion + 1))}
                    className="px-4 py-2 bg-zinc-700 text-white rounded-lg hover:bg-zinc-600 transition-colors"
                    disabled={currentQuestion === totalQuestions}
                  >
                    Next Question
                  </button>
                </div>
              </div>
            </div>

            {/* Controls Panel */}
            <div className="w-64 bg-zinc-800 border-l border-zinc-700 p-4 flex flex-col gap-4">
              <h3 className="text-white font-medium">Controls</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setIsMicOn(!isMicOn)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    isMicOn ? 'bg-zinc-700 text-white' : 'bg-red-900/50 text-red-400'
                  }`}
                >
                  {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  <span className="text-sm">{isMicOn ? 'Mute' : 'Unmute'}</span>
                </button>
                <button
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    isVideoOn ? 'bg-zinc-700 text-white' : 'bg-red-900/50 text-red-400'
                  }`}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                  <span className="text-sm">{isVideoOn ? 'Stop Video' : 'Start Video'}</span>
                </button>
              </div>
              <div className="flex-1" />
              <div className="text-xs text-white/60 text-center">
                AI is analyzing your responses...
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results Modal */}
      {showResults && interviewResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-zinc-900">Interview Complete!</h2>
                <button
                  onClick={() => setShowResults(false)}
                  className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-600" />
                </button>
              </div>

              {/* Score */}
              <div className="text-center mb-8">
                <div className="w-32 h-32 rounded-full bg-zinc-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl font-bold text-zinc-900">{interviewResult.score}%</span>
                </div>
                <p className="text-lg text-zinc-700">{interviewResult.company} - {interviewResult.type} Interview</p>
                <p className="text-sm text-zinc-500">Duration: {interviewResult.duration}</p>
              </div>

              {/* Breakdown */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-zinc-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-zinc-900">{interviewResult.communication}%</p>
                  <p className="text-xs text-zinc-500">Communication</p>
                </div>
                <div className="bg-zinc-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-zinc-900">{interviewResult.technical}%</p>
                  <p className="text-xs text-zinc-500">Technical</p>
                </div>
                <div className="bg-zinc-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-zinc-900">{interviewResult.problemSolving}%</p>
                  <p className="text-xs text-zinc-500">Problem Solving</p>
                </div>
              </div>

              {/* Strengths */}
              <div className="mb-4">
                <h3 className="text-sm font-medium text-zinc-900 mb-2">Strengths</h3>
                <ul className="space-y-1">
                  {interviewResult.strengths.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-zinc-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Improvements */}
              <div className="mb-4">
                <h3 className="text-sm font-medium text-zinc-900 mb-2">Areas to Improve</h3>
                <ul className="space-y-1">
                  {interviewResult.improvements.map((imp, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-zinc-600">
                      <TrendingUp className="w-4 h-4 text-amber-600" />
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Feedback */}
              <div className="bg-zinc-900 text-white rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">AI Feedback</span>
                </div>
                <p className="text-sm text-white/80">{interviewResult.feedback}</p>
              </div>

              {/* XP Earned */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-zinc-100 px-4 py-2 rounded-full">
                  <Sparkles className="w-5 h-5 text-zinc-600" />
                  <span className="font-bold text-zinc-900">+{interviewResult.score} XP earned</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Initialization Modal */}
      {isInitializing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/90">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mx-auto mb-4">
              <Loader2 className="w-8 h-8 text-white spinner" />
            </div>
            <p className="text-white text-lg mb-2">Initializing Interview</p>
            <p className="text-white/60 text-sm">Setting up camera and microphone...</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between stagger-item stagger-item-1">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Mock Interviews</h1>
          <p className="text-zinc-500">Practice interviews to improve your confidence</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-600 rounded-full text-sm border border-zinc-200">
          <Sparkles className="w-4 h-4" />
          <span className="font-medium">AI-powered feedback</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        {interviewStats.map((stat, i) => (
          <div key={stat.label} className={`bg-white rounded-xl p-5 border border-zinc-200 hover:border-zinc-900 transition-all duration-150 stagger-item stagger-item-${i + 1}`}>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-zinc-100 text-zinc-600">
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-zinc-900">{stat.value}</div>
                <p className="text-xs text-zinc-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Overview */}
      <div className="bg-zinc-900 rounded-2xl p-6 text-white stagger-item stagger-item-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            <h2 className="font-semibold">Performance Overview</h2>
          </div>
          <span className="text-sm text-white/80">Based on last 5 interviews</span>
        </div>
        <div className="grid sm:grid-cols-4 gap-4">
          {[
            { category: 'Communication', score: 80 + state.weeklyProgress.interviews.current * 2 },
            { category: 'Problem Solving', score: 75 + Math.round(state.problemsSolved * 0.1) },
            { category: 'Technical Knowledge', score: 70 + state.skillsMastered },
            { category: 'Behavioral', score: 78 + state.streak },
          ].map((cat) => (
            <div key={cat.category} className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/90">{cat.category}</span>
                <span className="text-xs font-medium text-white/70">+{(cat.score % 10)}%</span>
              </div>
              <div className="text-2xl font-bold">{Math.min(100, cat.score)}%</div>
              <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full transition-all duration-500 progress-smooth" style={{ width: `${Math.min(100, cat.score)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interview Types */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6 stagger-item stagger-item-6">
        <h2 className="text-lg font-semibold text-zinc-900 mb-4">Choose Interview Type</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {interviewTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`p-6 rounded-xl border text-left transition-all duration-150 ${
                selectedType === type.id
                  ? 'border-zinc-900 bg-zinc-50'
                  : 'border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center mb-4">
                <type.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-medium text-zinc-900 mb-1">{type.name}</h3>
              <p className="text-sm text-zinc-500 mb-2">{type.desc}</p>
              <p className="text-xs text-zinc-400">{type.duration}</p>
            </button>
          ))}
        </div>

        {selectedType && (
          <div className="mt-6 p-6 bg-zinc-50 rounded-xl border border-zinc-200 animate-fade-in">
            <h3 className="font-medium text-zinc-900 mb-4">Configure Interview Session</h3>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm text-zinc-600 mb-2">Target Company</label>
                <select
                  value={selectedCompany}
                  onChange={(e) => {
                    setSelectedCompany(e.target.value);
                    const company = indianCompanies.find(c => c.name === e.target.value);
                    if (company) setSelectedRole(company.roles[0]);
                  }}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 hover:border-zinc-400 transition-colors"
                >
                  {indianCompanies.map((company) => (
                    <option key={company.name} value={company.name}>
                      {company.name} ({company.location})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-zinc-600 mb-2">Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 hover:border-zinc-400 transition-colors"
                >
                  {indianCompanies.find(c => c.name === selectedCompany)?.roles.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-zinc-600 mb-2">Duration</label>
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 hover:border-zinc-400 transition-colors"
                >
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-zinc-200 mb-6">
              <div>
                <p className="font-medium text-zinc-900">{selectedCompany}</p>
                <p className="text-sm text-zinc-500">
                  {indianCompanies.find(c => c.name === selectedCompany)?.location} · {selectedDuration} min session · {selectedRole}
                </p>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full border border-green-200">
                Ready to start
              </span>
            </div>

            <div className="flex gap-3">
              <button className="btn-secondary flex-1 btn-press">
                <Clock className="w-4 h-4 mr-2" />
                Schedule Later
              </button>
              <button
                onClick={startInterview}
                className="btn-primary flex-1 btn-press"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Interview Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Past Interviews */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6 stagger-item stagger-item-7">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-zinc-900">Recent Interviews</h2>
          <span className="text-sm text-zinc-500">{pastInterviews.length} total</span>
        </div>
        <div className="space-y-3">
          {pastInterviews.map((interview) => (
            <div
              key={interview.id}
              className="flex items-center gap-4 p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer group border border-zinc-200 hover:border-zinc-400"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                interview.score >= 80 ? 'bg-green-100' : interview.score >= 70 ? 'bg-amber-100' : 'bg-red-100'
              }`}>
                {interview.type === 'HR' ? (
                  <MessageSquare className={`w-5 h-5 ${interview.score >= 80 ? 'text-green-600' : interview.score >= 70 ? 'text-amber-600' : 'text-red-600'}`} />
                ) : interview.type === 'Technical' ? (
                  <Video className={`w-5 h-5 ${interview.score >= 80 ? 'text-green-600' : interview.score >= 70 ? 'text-amber-600' : 'text-red-600'}`} />
                ) : (
                  <Mic className={`w-5 h-5 ${interview.score >= 80 ? 'text-green-600' : interview.score >= 70 ? 'text-amber-600' : 'text-red-600'}`} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-zinc-900">{interview.type}</h3>
                  <span className="text-xs bg-zinc-200 text-zinc-600 px-2 py-0.5 rounded-full">
                    {interview.company}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                  <span>{interview.date}</span>
                  <span>{interview.duration}</span>
                  <span>{interview.role}</span>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-lg font-bold ${
                  interview.score >= 80 ? 'text-green-700' : interview.score >= 70 ? 'text-amber-700' : 'text-red-700'
                }`}>
                  {interview.score}%
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
