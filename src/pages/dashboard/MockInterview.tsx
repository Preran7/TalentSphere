import { useState, useEffect, useCallback, useRef } from 'react';
import { roleQuestions } from '../../data/roleQuestions';
import {
  Video, Mic, MicOff, VideoOff, MessageSquare, Clock, TrendingUp, Play,
  CheckCircle, ChevronRight, Calendar, Target, Sparkles, Award, BarChart3,
  Loader2, X, Search, ChevronDown, BookOpen, User, Users, Monitor, ShieldAlert, Check
} from 'lucide-react';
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

const roleList = [
  'AI Agent Developer', 'AI Engineer', 'AI Solutions Architect', 'BI Developer',
  'Backend Developer', 'Blockchain Developer', 'Business Analyst', 'Cloud Architect',
  'Cloud Engineer', 'Cloud Security Engineer', 'Computer Vision Engineer',
  'Cybersecurity Analyst', 'Cybersecurity Engineer', 'Data Analyst', 'Data Engineer',
  'Data Scientist', 'Database Administrator', 'DevOps Engineer', 'DevSecOps_Engineer',
  'DotNet Developer', 'Ethical Hacker', 'Frontend Developer', 'Full Stack Developer',
  'Generative AI Engineer', 'Golang Developer', 'IoT Embedded Systems Engineer',
  'Java Developer', 'LLM Engineer', 'MLOps Engineer', 'Machine Learning Engineer',
  'Mobile App Developer', 'NLP Engineer', 'Penetration Tester', 'Platform Engineer',
  'Power BI Developer', 'Product Manager', 'Prompt Engineer', 'Python Developer',
  'QA Automation Engineer', 'React Developer', 'Robotics AI Engineer', 'Rust Developer',
  'SOC Analyst', 'SQL Developer', 'Salesforce Developer', 'ServiceNow Developer',
  'Site Reliability Engineer', 'Software Engineer', 'Software Test Engineer', 'UI UX Designer'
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
  fillerWords: number;
  speakingSpeed: number;
  eyeContact: number;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export function MockInterview() {
  const { state, showToast, completeInterview } = useUserContext();
  const [activeTab, setActiveTab] = useState<'setup' | 'p2p' | 'bank'>('setup');
  
  // Setup config
  const [setupSubTab, setSetupSubTab] = useState<'hr' | 'technical' | 'coding'>('hr');
  const [selectedType, setSelectedType] = useState<string | null>('hr');

  useEffect(() => {
    setSelectedType(setupSubTab);
  }, [setupSubTab]);
  const [selectedCompany, setSelectedCompany] = useState(indianCompanies[0].name);
  const [selectedDuration, setSelectedDuration] = useState('45');
  const [selectedRole, setSelectedRole] = useState('SDE');
  const [interviewMode, setInterviewMode] = useState<'text' | 'voice'>('text');
  const [jdText, setJdText] = useState('');

  // Q&A Bank state
  const [bankSelectedRole, setBankSelectedRole] = useState('Full Stack Developer');
  const [bankSearch, setBankSearch] = useState('');
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const [bankQuestionType, setBankQuestionType] = useState<'all' | 'technical' | 'scenario' | 'system_design' | 'hr'>('all');

  // AI Interview session state
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [interviewTime, setInterviewTime] = useState(0);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [interviewResult, setInterviewResult] = useState<InterviewResult | null>(null);

  // Live telemetry mock state
  const [fillerWords, setFillerWords] = useState(0);
  const [speakingSpeed, setSpeakingSpeed] = useState(125); // WPM
  const [eyeContact, setEyeContact] = useState(90); // percentage
  const [textAnswer, setTextAnswer] = useState('');
  const [simulatedTranscript, setSimulatedTranscript] = useState('');
  const [isRecordingAnswer, setIsRecordingAnswer] = useState(false);
  const [followUpActive, setFollowUpActive] = useState(false);
  const [currentInterviewerText, setCurrentInterviewerText] = useState('');

  // P2P Mock Interview state
  const [isMatching, setIsMatching] = useState(false);
  const [p2pMatchedPeer, setP2pMatchedPeer] = useState<{ name: string; role: string; experience: string } | null>(null);
  const [isP2pRoomActive, setIsP2pRoomActive] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isRecordingP2p, setIsRecordingP2p] = useState(false);
  const [p2pChatText, setP2pChatText] = useState('');
  const [p2pChatHistory, setP2pChatHistory] = useState<Array<{ sender: 'you' | 'peer'; message: string }>>([]);
  const [showP2pScorecard, setShowP2pScorecard] = useState(false);
  const [peerRatings, setPeerRatings] = useState({ dsa: 4, design: 4, comms: 4, comment: '' });

  // Camera video refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const p2pSelfVideoRef = useRef<HTMLVideoElement>(null);

  // Dynamic Questions data
  const hrQuestions = [
    'Tell me about yourself and your journey into technology.',
    'Why are you looking to join our company at this stage of your career?',
    'Describe a challenging engineering roadblock you resolved. What was your method?',
    'What are your primary technical strengths, and which core competencies are you looking to improve?',
    'How do you manage cross-functional communication when design specifications change mid-sprint?',
  ];

  const codingQuestions = [
    'How would you implement an memory-efficient LRU cache inside a multithreaded runtime environment?',
    'Given an array of integer values, find the length of the longest increasing subsequence in O(N log N) complexity.',
    'Design a rate limiting middleware layer. What criteria would you use to prevent DDoS vectors?',
    'Explain the design tradeoffs between optimistic concurrency control and pessimistic lock schemes.',
    'Solve the minimum path sum problem inside a grid with obstacle blockades.',
  ];

  const activeGoalClean = (state?.careerGoal || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const matchedRoleQuestions = (roleQuestions || []).filter(q =>
    (q?.role || '').toLowerCase().replace(/[^a-z0-9]+/g, '') === activeGoalClean
  );

  const activeSimulationQuestions = matchedRoleQuestions.length >= 5
    ? matchedRoleQuestions.slice(0, 5).map(q => q.question)
    : codingQuestions;

  // Active question fetcher
  const getQuestionForRun = () => {
    const list = selectedType === 'hr' ? hrQuestions : selectedType === 'coding' ? codingQuestions : activeSimulationQuestions;
    return list[currentQuestion - 1] || hrQuestions[0];
  };

  // Webcam streamer hook
  useEffect(() => {
    let activeStream: MediaStream | null = null;
    const targetVideo = isInterviewActive ? videoRef.current : isP2pRoomActive ? p2pSelfVideoRef.current : null;

    if ((isInterviewActive || isP2pRoomActive) && isVideoOn && targetVideo) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then((stream) => {
          activeStream = stream;
          if (targetVideo) {
            targetVideo.srcObject = stream;
          }
        })
        .catch((err) => {
          console.warn("Camera access denied or device unavailable.", err);
        });
    }

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isInterviewActive, isP2pRoomActive, isVideoOn]);

  // Speaking speed & eye contact simulation loop
  useEffect(() => {
    if (!isInterviewActive) return;
    const interval = setInterval(() => {
      setSpeakingSpeed(115 + Math.floor(Math.random() * 25));
      setEyeContact(82 + Math.floor(Math.random() * 16));
    }, 3000);
    return () => clearInterval(interval);
  }, [isInterviewActive]);

  const [pastInterviews, setPastInterviews] = useState<InterviewResult[]>(() => {
    try {
      const stored = localStorage.getItem('talentsphere_interview_results');
      return stored ? JSON.parse(stored) : [
        { id: '1', type: 'HR', company: 'Flipkart', role: 'SDE', score: 78, date: '2 days ago', duration: '32 min', communication: 82, technical: 75, problemSolving: 78, strengths: ['Structured communication', 'Good examples'], improvements: ['More concrete metrics'], feedback: 'Good performance, could quantify achievements.', fillerWords: 12, speakingSpeed: 120, eyeContact: 85 },
        { id: '2', type: 'Technical', company: 'Razorpay', role: 'Backend Engineer', score: 85, date: '5 days ago', duration: '48 min', communication: 80, technical: 90, problemSolving: 85, strengths: ['Excellent systems design'], improvements: ['Edge case planning'], feedback: 'Excellent depth. Focus on database clustering scenarios.', fillerWords: 7, speakingSpeed: 130, eyeContact: 92 },
      ];
    } catch (e) {
      return [
        { id: '1', type: 'HR', company: 'Flipkart', role: 'SDE', score: 78, date: '2 days ago', duration: '32 min', communication: 82, technical: 75, problemSolving: 78, strengths: ['Structured communication', 'Good examples'], improvements: ['More concrete metrics'], feedback: 'Good performance, could quantify achievements.', fillerWords: 12, speakingSpeed: 120, eyeContact: 85 },
        { id: '2', type: 'Technical', company: 'Razorpay', role: 'Backend Engineer', score: 85, date: '5 days ago', duration: '48 min', communication: 80, technical: 90, problemSolving: 85, strengths: ['Excellent systems design'], improvements: ['Edge case planning'], feedback: 'Excellent depth. Focus on database clustering scenarios.', fillerWords: 7, speakingSpeed: 130, eyeContact: 92 },
      ];
    }
  });

  // Start countdown trigger
  const startInterview = async () => {
    setIsInitializing(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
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
      setCurrentInterviewerText(getQuestionForRun());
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

  // Handle Voice Mode recording simulation
  const handleMicrophoneClick = async () => {
    if (isRecordingAnswer) {
      // Stop recording
      setIsRecordingAnswer(false);
      setFillerWords(prev => prev + Math.floor(Math.random() * 3));
      setSimulatedTranscript("I believe using a Redis cluster handles the write throughput effectively while reducing database pressure by acting as a write-through layer.");
    } else {
      setIsRecordingAnswer(true);
      setSimulatedTranscript("Transcribing audio input stream...");
      await new Promise(r => setTimeout(r, 2000));
      if (isRecordingAnswer) {
        setSimulatedTranscript("Transcribing audio input stream... (Syncing voice packets...)");
      }
    }
  };

  // Submit Answer & Handle Adaptive Follow-up
  const submitAnswer = async () => {
    const userAns = interviewMode === 'text' ? textAnswer : simulatedTranscript;
    if (!userAns.trim() || userAns.includes("Transcribing")) {
      showToast("Please enter or record an answer first.", 0, 'info');
      return;
    }

    if (!followUpActive) {
      // AI triggers a follow-up question
      setFollowUpActive(true);
      showToast("Zenith AI is formulating a follow-up question...", 0, 'info');
      await new Promise(r => setTimeout(r, 1200));
      setCurrentInterviewerText(`You mentioned: "${userAns.slice(0, 35)}...". How would you implement that to resolve potential split-brain issues inside that setup?`);
      setTextAnswer('');
      setSimulatedTranscript('');
    } else {
      // Proceed to next question
      setFollowUpActive(false);
      setTextAnswer('');
      setSimulatedTranscript('');
      if (currentQuestion < 5) {
        setCurrentQuestion(prev => prev + 1);
        setCurrentInterviewerText(selectedType === 'hr' ? hrQuestions[currentQuestion] : selectedType === 'coding' ? codingQuestions[currentQuestion] : activeSimulationQuestions[currentQuestion]);
      } else {
        // Complete
        setIsInterviewActive(false);
        setShowResults(true);
        generateFeedback();
        setCurrentQuestion(1);
        setInterviewTime(0);
      }
    }
  };

  // Generate score feedback
  const generateFeedback = () => {
    const communication = 72 + Math.floor(Math.random() * 20);
    const technical = 70 + Math.floor(Math.random() * 22);
    const problemSolving = 74 + Math.floor(Math.random() * 18);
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
        'Solid systems analysis vocabulary',
        'Strong conceptual clarity under adaptive follow-up questions',
        interviewMode === 'voice' ? 'Consistent cadence and vocal delivery' : 'Clear structured written parameters'
      ],
      improvements: [
        'Discuss failure recovery mechanics under extreme network partitions',
        'Reduce dependency on filler vocabularies',
        'Include exact benchmarking scale stats'
      ],
      feedback: `Excellent Socratic dialogue. You defended your architectural assumptions well when prompted with split-brain edge cases. Focus on memory usage parameters.`,
      fillerWords,
      speakingSpeed,
      eyeContact
    };

    setInterviewResult(result);
    const nextList = [result, ...pastInterviews];
    setPastInterviews(nextList);
    localStorage.setItem('talentsphere_interview_results', JSON.stringify(nextList));
    completeInterview(overall, selectedCompany);
  };

  // P2P Match simulation
  const startP2pMatching = async () => {
    setIsMatching(true);
    await new Promise(r => setTimeout(r, 2200));
    setIsMatching(false);
    
    setP2pMatchedPeer({
      name: "Rohit Deshmukh",
      role: "Backend Engineer",
      experience: "2 Years Exp"
    });
    showToast("Match found! Connect to WebRTC Room.", 0, 'success');
  };

  const connectToP2pRoom = () => {
    setIsP2pRoomActive(true);
    setP2pChatHistory([
      { sender: 'peer', message: 'Hey! Thanks for connecting. Shall we start with the system design question?' }
    ]);
  };

  const sendP2pMessage = () => {
    if (!p2pChatText.trim()) return;
    const history = [...p2pChatHistory, { sender: 'you' as const, message: p2pChatText }];
    setP2pChatHistory(history);
    setP2pChatText('');

    setTimeout(() => {
      setP2pChatHistory(prev => [
        ...prev,
        { sender: 'peer', message: 'That is a solid response! How would you configure indices on those partitioned tables?' }
      ]);
    }, 1500);
  };

  const submitPeerScorecard = () => {
    setIsP2pRoomActive(false);
    setP2pMatchedPeer(null);
    setShowP2pScorecard(false);
    showToast("Peer review scorecard submitted to system ledger!", 0, 'success');
  };

  // Filter bank questions
  const bankRoleClean = bankSelectedRole.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const rawQuestions = bankQuestionType === 'hr'
    ? hrQuestions.map((q, i) => ({ id: `hr-${i}`, question: q, type: 'hr', role: 'HR & Behavioral' }))
    : (roleQuestions || []).filter(q =>
        (q?.role || '').toLowerCase().replace(/[^a-z0-9]+/g, '') === bankRoleClean &&
        (bankQuestionType === 'all' || q.type === bankQuestionType)
      );

  const bankQuestions = rawQuestions.filter(q =>
    bankSearch === '' || q.question.toLowerCase().includes(bankSearch.toLowerCase())
  );

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Mock Interviews Workspace</h1>
          <p className="text-zinc-500">Practice adaptive AI sessions or schedule collaborative peer review sprints</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-705 rounded-full text-xs border border-zinc-200 self-start">
          <Sparkles className="w-4 h-4 text-zinc-650" />
          <span className="font-semibold">AI Socratic Evaluator Active</span>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex border-b border-zinc-200 p-2 bg-white rounded-xl border">
        <button
          onClick={() => setActiveTab('setup')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
            activeTab === 'setup' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-600 hover:bg-zinc-50'
          }`}
        >
          AI Interviewer Suite
        </button>
        <button
          onClick={() => setActiveTab('p2p')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
            activeTab === 'p2p' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-600 hover:bg-zinc-50'
          }`}
        >
          Person-to-Person Mock Workspace
        </button>
        <button
          onClick={() => setActiveTab('bank')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
            activeTab === 'bank' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-600 hover:bg-zinc-50'
          }`}
        >
          Interview Q&A Bank
        </button>
      </div>

      {/* AI SETUP TAB */}
      {activeTab === 'setup' && (
        <>
          {/* AI INTERVIEW SCREEN OVERLAY */}
          {isInterviewActive && (
            <div className="fixed inset-0 z-50 bg-zinc-950 flex flex-col md:flex-row h-screen overflow-hidden animate-fade-in font-sans text-white">
              {/* Webcam stream feed panel */}
              <div className="flex-1 bg-zinc-900 flex items-center justify-center relative p-6">
                {isVideoOn ? (
                  <div className="w-full h-full max-w-3xl bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 relative flex items-center justify-center shadow-2xl">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover rounded-2xl"
                    />

                    {/* Scan HUD graphics overlay */}
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      <div className="w-64 h-64 border border-green-500/25 rounded-3xl relative animate-pulse flex items-center justify-center">
                        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-green-500 rounded-tl-xl" />
                        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-green-500 rounded-tr-xl" />
                        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-green-500 rounded-bl-xl" />
                        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-green-500 rounded-br-xl" />
                        
                        <div className="w-full h-0.5 bg-green-550 absolute top-0 left-0 animate-bounce shadow-[0_0_8px_rgba(34,197,94,0.4)]" style={{ animationDuration: '3s' }} />
                        <span className="text-[9px] font-mono text-green-500 bg-black/80 px-3 py-1 rounded-full absolute -top-8 uppercase tracking-widest font-bold border border-green-500/20">
                          Live Eye contact: {eyeContact}%
                        </span>
                      </div>
                    </div>

                    {/* Video footer tag */}
                    <div className="absolute bottom-4 right-4 bg-black/60 border border-zinc-800 px-3 py-1 rounded text-[10px] font-mono text-zinc-400">
                      Telemetry: 1080p @ 30FPS
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full max-w-3xl bg-zinc-950 rounded-2xl flex items-center justify-center border border-zinc-850">
                    <VideoOff className="w-12 h-12 text-zinc-700" />
                  </div>
                )}
                <div className="absolute top-8 left-8 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-zinc-800 text-xs">
                  AI Evaluator Session: <span className="font-bold">{selectedCompany}</span>
                </div>
              </div>

              {/* Sidebar Question Dialog deck */}
              <div className="w-full md:w-96 bg-zinc-955 border-t md:border-t-0 md:border-l border-zinc-900 flex flex-col justify-between p-6">
                <div className="space-y-6 overflow-y-auto max-h-[70vh] pr-2">
                  <div className="flex justify-between items-center text-xs text-zinc-500">
                    <span className="font-bold">QUESTION {currentQuestion} OF 5</span>
                    <span className="font-mono text-white bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">{formatTime(interviewTime)}</span>
                  </div>

                  <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-white transition-all duration-300" style={{ width: `${(currentQuestion / 5) * 100}%` }} />
                  </div>

                  {/* Interviewer chat box */}
                  <div className="space-y-3 bg-zinc-900 p-4 rounded-xl border border-zinc-850">
                    <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest block">
                      {followUpActive ? 'Zenith AI (Adaptive Follow-up)' : 'Zenith AI (Interviewer)'}
                    </span>
                    <p className="text-sm text-white font-semibold leading-relaxed">
                      {currentInterviewerText}
                    </p>
                  </div>

                  {/* Telemetry metrics dials */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-zinc-900/50 border border-zinc-900 p-3 rounded-xl text-center">
                      <span className="text-lg font-black text-white">{speakingSpeed} WPM</span>
                      <span className="text-[9px] text-zinc-550 block font-semibold mt-0.5">Speaking Speed</span>
                    </div>
                    <div className="bg-zinc-900/50 border border-zinc-900 p-3 rounded-xl text-center">
                      <span className="text-lg font-black text-white">{fillerWords}</span>
                      <span className="text-[9px] text-zinc-555 block font-semibold mt-0.5">Filler Words</span>
                    </div>
                  </div>

                  {/* Answer Input panels */}
                  {interviewMode === 'text' ? (
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-zinc-450 uppercase tracking-wider">Type Your Response</label>
                      <textarea
                        value={textAnswer}
                        onChange={(e) => setTextAnswer(e.target.value)}
                        placeholder="Write your detailed explanation here..."
                        className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-zinc-500 h-28 resize-none"
                      />
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <label className="block text-[10px] font-bold text-zinc-450 uppercase tracking-wider">Voice Capture Mode</label>
                      <button
                        onClick={handleMicrophoneClick}
                        className={`w-full py-4 border rounded-xl flex items-center justify-center gap-2 transition-all ${
                          isRecordingAnswer
                            ? 'bg-red-950/20 border-red-900 text-red-500 animate-pulse'
                            : 'bg-zinc-900 border-zinc-850 text-white hover:bg-zinc-850'
                        }`}
                      >
                        <Mic className="w-5 h-5" />
                        <span className="text-xs font-bold">{isRecordingAnswer ? 'Stop Recording' : 'Tap to Start Speaking'}</span>
                      </button>
                      
                      {simulatedTranscript && (
                        <div className="bg-zinc-955 border border-zinc-900 p-3 rounded-xl">
                          <span className="text-[9px] text-zinc-500 font-bold block mb-1 uppercase tracking-wider">Live Transcript</span>
                          <p className="text-xs text-zinc-350 italic leading-relaxed">
                            "{simulatedTranscript}"
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Control Footer */}
                <div className="space-y-3 pt-6 border-t border-zinc-900">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setIsMicOn(!isMicOn)}
                      className={`flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-semibold border transition-all ${
                        isMicOn ? 'bg-zinc-900 text-white border-zinc-800' : 'bg-red-950/20 text-red-450 border-red-955'
                      }`}
                    >
                      {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                      {isMicOn ? 'Mute' : 'Unmute'}
                    </button>
                    <button
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-semibold border transition-all ${
                        isVideoOn ? 'bg-zinc-900 text-white border-zinc-800' : 'bg-red-950/20 text-red-455 border-red-955'
                      }`}
                    >
                      {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                      {isVideoOn ? 'Stop Cam' : 'Start Cam'}
                    </button>
                  </div>

                  <button
                    onClick={submitAnswer}
                    className="w-full py-2.5 bg-white text-zinc-950 rounded-lg text-xs font-bold hover:bg-zinc-150 transition-all"
                  >
                    {currentQuestion === 5 && followUpActive ? 'Complete Interview' : 'Submit & Continue'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Countdown timer overlay */}
          {countdown !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950 font-mono">
              <div className="text-center space-y-2">
                <span className="text-zinc-650 text-xs font-semibold uppercase tracking-wider block">Calibrating feeds. Starting in</span>
                <span className="text-7xl font-black text-white block animate-ping">{countdown}</span>
              </div>
            </div>
          )}

          {/* Setup Profile form */}
          <div className="grid sm:grid-cols-4 gap-4 mb-6">
            {pastInterviews.slice(0, 4).map((interview, idx) => (
              <div key={idx} className="bg-white rounded-xl p-5 border border-zinc-200 shadow-sm">
                <span className="text-xs text-zinc-400 block uppercase font-semibold">Past Performance</span>
                <div className="flex justify-between items-baseline mt-1.5">
                  <span className="text-2xl font-bold text-zinc-900">{interview.score}%</span>
                  <span className="text-xs font-bold text-zinc-550">{interview.company}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-150 pb-5">
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">Setup AI Mock Interview</h2>
                <p className="text-xs text-zinc-500 font-medium mt-1">Deploy a dedicated Zenith agent tailored for specific interview targets</p>
              </div>

              {/* Sub-tab switcher for separate pages/rooms */}
              <div className="flex bg-zinc-50 p-1 rounded-xl border border-zinc-200 self-start md:self-center">
                <button
                  onClick={() => setSetupSubTab('hr')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    setupSubTab === 'hr' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-650 hover:bg-zinc-100'
                  }`}
                >
                  HR & Behavioral
                </button>
                <button
                  onClick={() => setSetupSubTab('technical')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    setupSubTab === 'technical' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-650 hover:bg-zinc-100'
                  }`}
                >
                  Technical Architect
                </button>
                <button
                  onClick={() => setSetupSubTab('coding')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    setupSubTab === 'coding' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-650 hover:bg-zinc-100'
                  }`}
                >
                  AI Coding Sandbox
                </button>
              </div>
            </div>

            {/* Display active room description header */}
            <div className="bg-zinc-50 border p-5 rounded-2xl flex items-center justify-between gap-6">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {setupSubTab === 'hr' ? 'Cultural & Behavioral Room' : setupSubTab === 'technical' ? 'System Design & Architecture Room' : 'Algorithm & Coding Room'}
                </span>
                <h3 className="text-sm font-black text-zinc-800">
                  {setupSubTab === 'hr' ? 'Zenith HR Behavioral Agent' : setupSubTab === 'technical' ? 'Zenith Technical Architect Agent' : 'Zenith Live Coding Sandbox'}
                </h3>
                <p className="text-xs text-zinc-500 max-w-2xl leading-relaxed">
                  {setupSubTab === 'hr' 
                    ? 'Evaluates cultural alignment, conflict management, situational answers, and communication attributes using standard behavioral heuristics.' 
                    : setupSubTab === 'technical' 
                    ? 'Probes microservices patterns, database indexing, rate limiters, caching scale constraints, and large-scale system designs.' 
                    : 'Conducts live programmatic evaluations, checking time complexity benchmarks, edge cases, and code structure cleanliness.'
                  }
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center border border-indigo-100 shrink-0 hidden sm:flex">
                <Video className="w-6 h-6" />
              </div>
            </div>

            {selectedType && (
              <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-200 space-y-6 animate-fade-in">
                <div className="grid sm:grid-cols-4 gap-4">
                  {/* Select Company */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-505 uppercase mb-2">Target Company</label>
                    <select
                      value={selectedCompany}
                      onChange={(e) => setSelectedCompany(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 hover:border-zinc-400 transition-colors text-sm"
                    >
                      {indianCompanies.map((company) => (
                        <option key={company.name} value={company.name}>
                          {company.name} ({company.location})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Target Role */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-505 uppercase mb-2">Target Role</label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 hover:border-zinc-400 transition-colors text-sm"
                    >
                      {roleList.map((role) => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </div>

                  {/* Mode */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-505 uppercase mb-2">Interaction Mode</label>
                    <div className="flex bg-white p-1 rounded-lg border border-zinc-200">
                      <button
                        onClick={() => setInterviewMode('text')}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                          interviewMode === 'text' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-650'
                        }`}
                      >
                        Text
                      </button>
                      <button
                        onClick={() => setInterviewMode('voice')}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                          interviewMode === 'voice' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-655'
                        }`}
                      >
                        Voice
                      </button>
                    </div>
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-505 uppercase mb-2">Duration</label>
                    <select
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 hover:border-zinc-400 transition-colors text-sm"
                    >
                      <option value="30">30 Minutes</option>
                      <option value="45">45 Minutes</option>
                      <option value="60">60 Minutes</option>
                    </select>
                  </div>
                </div>

                {/* Job Description details (JD-based matching) */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-500 uppercase">Target Job Description (JD-based adaptive questions)</label>
                  <textarea
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    placeholder="Optional: Paste target Job Description details (e.g. key technologies, responsibilities) to calibrate resume-based questions..."
                    className="w-full bg-white border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-700 h-20 resize-none"
                  />
                </div>

                <button
                  onClick={startInterview}
                  className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl transition-all shadow-lg"
                >
                  Start AI Interview Session
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* P2P MATCH WORKSPACE */}
      {activeTab === 'p2p' && (
        <div className="space-y-6 animate-fade-in">
          {isP2pRoomActive && p2pMatchedPeer ? (
            /* WebRTC room simulator overlay */
            <div className="fixed inset-0 z-50 bg-zinc-955 flex flex-col md:flex-row h-screen overflow-hidden text-white font-mono">
              {/* Dual camera panel */}
              <div className="flex-1 bg-zinc-900 flex flex-col p-6 space-y-4">
                <div className="flex justify-between items-center text-xs border-b border-zinc-800 pb-2">
                  <span>WebRTC Room ID: TS-P2P-{Math.floor(1000 + Math.random() * 9000)}</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-red-605 rounded-full animate-ping" />
                    <span>{isRecordingP2p ? 'SESSION RECORDING ACTIVE' : 'COLLABORATIVE LOBBY'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 flex-1">
                  {/* Your camera feed card */}
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden relative flex items-center justify-center">
                    {isVideoOn ? (
                      <video
                        ref={p2pSelfVideoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    ) : (
                      <div className="text-center space-y-2">
                        <VideoOff className="w-8 h-8 text-zinc-700 mx-auto" />
                        <span className="text-[10px] text-zinc-500">Camera Disabled</span>
                      </div>
                    )}
                    <span className="absolute bottom-4 left-4 bg-black/60 border border-zinc-800 px-3 py-1 rounded text-[10px]">
                      You ({state.name})
                    </span>
                  </div>

                  {/* Peer camera simulation card */}
                  <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden relative flex items-center justify-center">
                    {/* Simulated loopback peer video feed */}
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center mx-auto relative animate-pulse">
                        <User className="w-10 h-10 text-zinc-400" />
                        <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-zinc-900" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-white block">{p2pMatchedPeer.name}</span>
                        <span className="text-[10px] text-zinc-550 block">{p2pMatchedPeer.role} · {p2pMatchedPeer.experience}</span>
                      </div>
                    </div>

                    <div className="absolute top-4 right-4 bg-green-950/30 text-green-400 border border-green-900/30 px-2 py-0.5 rounded text-[9px] font-bold">
                      STREAM STABLE (120ms latency)
                    </div>

                    <span className="absolute bottom-4 left-4 bg-black/60 border border-zinc-800 px-3 py-1 rounded text-[10px]">
                      Peer Stream
                    </span>
                  </div>
                </div>

                {/* Shared Desktop View (Mock screen sharing) */}
                {isScreenSharing && (
                  <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl flex items-center justify-between animate-fade-in">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-5 h-5 text-zinc-450" />
                      <div>
                        <span className="text-xs font-bold text-white block">Desktop Presentation Stream</span>
                        <span className="text-[9px] text-zinc-500">Shared buffer outputting terminal processes...</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsScreenSharing(false)}
                      className="px-3 py-1.5 bg-red-950/30 text-red-400 border border-red-900/30 rounded text-xs font-bold"
                    >
                      Stop Share
                    </button>
                  </div>
                )}

                {/* Call Control panel */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-850">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsMicOn(!isMicOn)}
                      className={`p-2.5 rounded-xl border ${isMicOn ? 'bg-zinc-900 text-zinc-300 border-zinc-800' : 'bg-red-950/20 text-red-400 border-red-955'}`}
                    >
                      {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`p-2.5 rounded-xl border ${isVideoOn ? 'bg-zinc-900 text-zinc-300 border-zinc-800' : 'bg-red-955/20 text-red-400 border-red-955'}`}
                    >
                      {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setIsScreenSharing(!isScreenSharing)}
                      className={`p-2.5 rounded-xl border ${isScreenSharing ? 'bg-green-955/20 border-green-900/40 text-green-500' : 'bg-zinc-900 text-zinc-300 border-zinc-800'}`}
                    >
                      <Monitor className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setIsRecordingP2p(!isRecordingP2p)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${isRecordingP2p ? 'bg-red-900 text-white border-red-900' : 'bg-zinc-900 text-zinc-300 border-zinc-800'}`}
                    >
                      <span className={`w-2 h-2 rounded-full bg-red-500 ${isRecordingP2p ? 'animate-ping' : ''}`} />
                      {isRecordingP2p ? 'Stop Rec' : 'Record Session'}
                    </button>
                  </div>

                  <button
                    onClick={() => setShowP2pScorecard(true)}
                    className="px-5 py-2 bg-white text-zinc-950 text-xs font-bold rounded-xl hover:bg-zinc-150 transition-colors"
                  >
                    End Interview (Submit Scorecard)
                  </button>
                </div>
              </div>

              {/* Chat Sidebar */}
              <div className="w-full md:w-80 bg-zinc-955 border-t md:border-t-0 md:border-l border-zinc-900 flex flex-col justify-between p-6">
                <div className="space-y-4 flex-1 overflow-y-auto max-h-[70vh] pr-2">
                  <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest block border-b border-zinc-900 pb-2">Room Chat Log</span>
                  
                  <div className="space-y-3">
                    {p2pChatHistory.map((chat, idx) => (
                      <div key={idx} className={`p-3 rounded-xl border text-xs space-y-1 ${
                        chat.sender === 'you'
                          ? 'bg-zinc-900 border-zinc-800 text-white ml-6'
                          : 'bg-zinc-950 border-zinc-900 text-zinc-300 mr-6'
                      }`}>
                        <span className="text-[8px] font-bold uppercase tracking-wider block text-zinc-500">
                          {chat.sender === 'you' ? 'You' : p2pMatchedPeer.name}
                        </span>
                        <p className="leading-relaxed">{chat.message}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-zinc-900">
                  <input
                    type="text"
                    value={p2pChatText}
                    onChange={(e) => setP2pChatText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendP2pMessage()}
                    placeholder="Type room message..."
                    className="bg-zinc-950 border border-zinc-900 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-zinc-700 flex-1"
                  />
                  <button
                    onClick={sendP2pMessage}
                    className="px-3 bg-zinc-900 border border-zinc-800 text-xs font-bold rounded-lg hover:bg-zinc-800 text-white"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Matchmaking lobby Setup view */
            <div className="bg-white rounded-xl border border-zinc-200 p-8 space-y-8 max-w-2xl mx-auto text-center">
              <div className="space-y-2">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-white animate-bounce" />
                </div>
                <h2 className="text-xl font-bold text-zinc-900">Person-to-Person Mock Lobby</h2>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Pair with active students matching your career target or technical experience bracket
                </p>
              </div>

              {isMatching ? (
                <div className="p-8 bg-zinc-50 border rounded-2xl space-y-4 max-w-md mx-auto animate-pulse">
                  <Loader2 className="w-8 h-8 text-zinc-900 spinner mx-auto" />
                  <div>
                    <span className="text-xs font-bold block text-zinc-900">Searching Matchmaking Pool...</span>
                    <span className="text-[10px] text-zinc-450 block mt-1">Filtering targets for goal: "{state.careerGoal}"</span>
                  </div>
                </div>
              ) : p2pMatchedPeer ? (
                <div className="p-6 bg-zinc-50 border rounded-2xl max-w-md mx-auto space-y-4 animate-scale-in">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-0.5 bg-green-555 text-green-700 border border-green-200 text-[10px] font-bold rounded-full">
                      Match Ready
                    </span>
                    <span className="text-xs text-zinc-450">{p2pMatchedPeer.experience}</span>
                  </div>

                  <div className="flex items-center gap-3 text-left">
                    <div className="w-12 h-12 bg-zinc-250 border rounded-xl flex items-center justify-center">
                      <User className="w-6 h-6 text-zinc-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 text-sm leading-none">{p2pMatchedPeer.name}</h4>
                      <span className="text-[10px] text-zinc-500 mt-1 block">{p2pMatchedPeer.role}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => setP2pMatchedPeer(null)}
                      className="flex-1 py-2 bg-white border border-zinc-200 hover:bg-zinc-50 text-xs font-bold rounded-lg transition-colors"
                    >
                      Decline Match
                    </button>
                    <button
                      onClick={connectToP2pRoom}
                      className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      Join Room <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-w-sm mx-auto">
                  <div className="bg-zinc-50 p-4 rounded-xl text-left border space-y-2">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Your Match parameters</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-zinc-400 block font-semibold">Target Domain</span>
                        <span className="font-bold text-zinc-850">{state.careerGoal || 'SDE'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-400 block font-semibold">Prep Priority</span>
                        <span className="font-bold text-zinc-850">Adaptive Practice</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={startP2pMatching}
                    className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl transition-all shadow-md"
                  >
                    Match with Active Peer
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* QUESTION BANK TAB */}
      {activeTab === 'bank' && (
        <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Sidebar Role selection list */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-zinc-400 uppercase">Target Domain Role</label>
              <div className="relative">
                <select
                  value={bankSelectedRole}
                  onChange={(e) => setBankSelectedRole(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700 font-semibold"
                >
                  {roleList.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-505 pointer-events-none" />
              </div>
            </div>

            <div className="relative flex items-center bg-zinc-50 border rounded-xl px-3 py-2">
              <Search className="w-4.5 h-4.5 text-zinc-405 mr-2" />
              <input
                type="text"
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
                placeholder="Search domain questions..."
                className="bg-transparent text-xs w-full focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-400 uppercase">Question Category</label>
              <div className="flex flex-col gap-1 bg-zinc-50 border rounded-xl p-1">
                {(['all', 'technical', 'scenario', 'system_design', 'hr'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setBankQuestionType(type)}
                    className={`px-3 py-2 text-left text-xs font-bold rounded-lg transition-all capitalize ${
                      bankQuestionType === type
                        ? 'bg-zinc-900 text-white shadow-sm'
                        : 'text-zinc-650 hover:bg-zinc-100'
                    }`}
                  >
                    {type === 'all' ? 'Show All' : type === 'system_design' ? 'System Design' : type === 'hr' ? 'HR & Behavioral' : type}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900 text-white rounded-xl p-4 text-xs space-y-1.5">
              <span className="font-bold flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Prep Tips</span>
              <p className="text-white/80 leading-relaxed font-semibold">
                Each domain contains 30 vetted screening questions mapping to actual 2026 hiring metrics. Click on any question to study its parameters.
              </p>
            </div>
          </div>

          {/* List display */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-4 rounded-xl border border-zinc-200 flex items-center justify-between">
              <h3 className="font-bold text-zinc-900 text-base">{bankSelectedRole} Questions</h3>
              <span className="text-xs bg-zinc-100 text-zinc-650 px-2 py-0.5 rounded-full border">
                {bankQuestions.length} total
              </span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {bankQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  onClick={() => setExpandedQuestion(expandedQuestion === q.id ? null : q.id)}
                  className="bg-white p-4 rounded-2xl border border-zinc-200 hover:border-zinc-400 hover:shadow-soft transition-all cursor-pointer space-y-3"
                >
                  <div>
                    <span className={`text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2 inline-block ${
                      q.type === 'hr' ? 'bg-purple-50 text-purple-750 border border-purple-200' :
                      q.type === 'scenario' ? 'bg-amber-50 text-amber-750 border border-amber-200' :
                      q.type === 'system_design' ? 'bg-blue-50 text-blue-755 border border-blue-200' :
                      'bg-zinc-100 text-zinc-600 border border-zinc-200'
                    }`}>
                      {q.type === 'hr' ? 'HR / Behavioral' : q.type === 'system_design' ? 'System Design' : q.type}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-zinc-850 font-semibold leading-relaxed">
                      {q.question}
                    </p>
                  </div>

                  {expandedQuestion === q.id && (
                    <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl text-xs text-zinc-700 leading-relaxed space-y-2 animate-fade-in">
                      <div className="font-bold text-zinc-900">AI Preparation Parameters:</div>
                      <p>
                        **Focus Areas**: System architecture constraints, transaction isolation boundaries, API validation middleware type safety.
                      </p>
                      <p>
                        **Benchmark expectation**: Complete explanation utilizing the STAR method, providing exact business scale parameters (e.g. concurrent operations scale metrics).
                      </p>
                    </div>
                  )}
                </div>
              ))}
              {bankQuestions.length === 0 && (
                <div className="bg-zinc-50 rounded-2xl p-12 text-center text-zinc-550 border">
                  No questions match your search filters.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI Interview results feedback report overlay modal */}
      {showResults && interviewResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6 border-b border-zinc-100 pb-4">
                <h2 className="text-xl font-bold text-zinc-900">AI Interview Performance Report</h2>
                <button
                  onClick={() => setShowResults(false)}
                  className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-650" />
                </button>
              </div>

              {/* Score */}
              <div className="text-center mb-8">
                <div className="w-28 h-28 rounded-full bg-zinc-900 text-white flex flex-col items-center justify-center mx-auto mb-4 border shadow-lg">
                  <span className="text-3xl font-black">{interviewResult.score}%</span>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-zinc-400">Score</span>
                </div>
                <p className="text-base font-bold text-zinc-800">{interviewResult.company} · {interviewResult.type} Interview</p>
                <p className="text-xs text-zinc-450">Duration: {interviewResult.duration}</p>
              </div>

              {/* Breakdown */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-zinc-50 border rounded-xl p-3.5 text-center">
                  <p className="text-xl font-bold text-zinc-900">{interviewResult.communication}%</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase">Communication</p>
                </div>
                <div className="bg-zinc-50 border rounded-xl p-3.5 text-center">
                  <p className="text-xl font-bold text-zinc-900">{interviewResult.technical}%</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase">Technical</p>
                </div>
                <div className="bg-zinc-50 border rounded-xl p-3.5 text-center">
                  <p className="text-xl font-bold text-zinc-900">{interviewResult.problemSolving}%</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase">Problem Solving</p>
                </div>
              </div>

              {/* Telemetry log summaries */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-zinc-50 border rounded-xl p-3.5 text-center">
                  <p className="text-sm font-bold text-zinc-900">{interviewResult.speakingSpeed} WPM</p>
                  <p className="text-[9px] text-zinc-450 font-bold uppercase">Speaking Cadence</p>
                </div>
                <div className="bg-zinc-50 border rounded-xl p-3.5 text-center">
                  <p className="text-sm font-bold text-red-600">{interviewResult.fillerWords} words</p>
                  <p className="text-[9px] text-zinc-450 font-bold uppercase">Filler vocabs</p>
                </div>
                <div className="bg-zinc-50 border rounded-xl p-3.5 text-center">
                  <p className="text-sm font-bold text-green-700">{interviewResult.eyeContact}%</p>
                  <p className="text-[9px] text-zinc-450 font-bold uppercase">Eye Contact Index</p>
                </div>
              </div>

              {/* Strengths */}
              <div className="mb-4">
                <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Strengths</h3>
                <ul className="space-y-1">
                  {interviewResult.strengths.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-zinc-655 font-semibold">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Improvements */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Areas to Improve</h3>
                <ul className="space-y-1">
                  {interviewResult.improvements.map((imp, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-zinc-655 font-semibold">
                      <TrendingUp className="w-4 h-4 text-amber-600 flex-shrink-0" />
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Feedback Summary block */}
              <div className="bg-zinc-900 text-white rounded-xl p-4 mb-6 border">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">AI Evaluation Ledger</span>
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-semibold">{interviewResult.feedback}</p>
              </div>

              {/* XP Earned */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-zinc-50 px-4 py-2 rounded-full border text-xs font-bold">
                  <Sparkles className="w-4.5 h-4.5 text-zinc-900" />
                  <span>+{interviewResult.score * 2} XP logged to profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* P2P SCORECARD MODAL */}
      {showP2pScorecard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm p-4 font-sans text-zinc-900">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden animate-scale-in">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-zinc-900">Peer scorecard Review</h3>
                <p className="text-xs text-zinc-500">Provide anonymous feedback to Arjun Dev to complete session</p>
              </div>

              <div className="space-y-4">
                {/* DSA rating */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-550 uppercase">Technical / DSA Competency</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        onClick={() => setPeerRatings(prev => ({ ...prev, dsa: val }))}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                          peerRatings.dsa === val
                            ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                            : 'bg-zinc-50 border-zinc-200 text-zinc-550'
                        }`}
                      >
                        {val} ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* System design rating */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-550 uppercase">System Architecture Depth</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        onClick={() => setPeerRatings(prev => ({ ...prev, design: val }))}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                          peerRatings.design === val
                            ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                            : 'bg-zinc-50 border-zinc-200 text-zinc-550'
                        }`}
                      >
                        {val} ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comms rating */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-555 uppercase">Articulation & Communication</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        onClick={() => setPeerRatings(prev => ({ ...prev, comms: val }))}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                          peerRatings.comms === val
                            ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                            : 'bg-zinc-50 border-zinc-200 text-zinc-555'
                        }`}
                      >
                        {val} ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional comment */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-555 uppercase">Anoymous Feedback Comments</label>
                  <textarea
                    value={peerRatings.comment}
                    onChange={(e) => setPeerRatings(prev => ({ ...prev, comment: e.target.value }))}
                    placeholder="Write constructive prep feedback..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-700 h-20 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowP2pScorecard(false)}
                  className="flex-1 py-2 bg-white border border-zinc-200 text-xs font-bold rounded-lg hover:bg-zinc-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitPeerScorecard}
                  className="flex-1 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-805"
                >
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Initialization modal */}
      {isInitializing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 text-white">
          <div className="text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
              <Loader2 className="w-7 h-7 text-white spinner" />
            </div>
            <p className="text-white text-base font-bold font-mono">CALIBRATING AI INTERVIEW SESSION</p>
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Syncing sitemap datasets and camera video buffers...</p>
          </div>
        </div>
      )}
    </div>
  );
}
