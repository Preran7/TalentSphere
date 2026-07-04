import { useState } from 'react';
import { BookOpen, FileText, Video, HelpCircle, Lightbulb, CheckCircle, ArrowRight, Clock, Flame, Star, Play, ChevronRight, Sparkles, Send, Loader2, X, AlertCircle, Award } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

const tabs = [
  { id: 'notes', label: 'Notes', icon: FileText, count: 48 },
  { id: 'videos', label: 'Videos', icon: Video, count: 24 },
  { id: 'docs', label: 'Docs', icon: BookOpen, count: 32 },
  { id: 'practice', label: 'Practice', icon: CheckCircle, count: 56 },
  { id: 'quiz', label: 'Interactive Quizzes', icon: HelpCircle, count: 6 },
  { id: 'tutor', label: 'AI Tutor', icon: Sparkles, count: 1 },
];

const skills = [
  { name: 'Python', progress: 0, lessons: 15, completedLessons: 0, streak: 0, xp: 0, color: 'from-yellow-500 to-orange-500' },
  { name: 'React', progress: 0, lessons: 12, completedLessons: 0, streak: 0, xp: 0, color: 'from-cyan-500 to-blue-500' },
  { name: 'Node.js', progress: 0, lessons: 10, completedLessons: 0, streak: 0, xp: 0, color: 'from-green-500 to-emerald-500' },
  { name: 'SQL', progress: 0, lessons: 8, completedLessons: 0, streak: 0, xp: 0, color: 'from-blue-500 to-indigo-500' },
  { name: 'Docker', progress: 0, lessons: 6, completedLessons: 0, streak: 0, xp: 0, color: 'from-sky-500 to-cyan-500' },
];

const resources = [
  { type: 'note', title: 'React Hooks Deep Dive', skill: 'React', duration: '15 min read', author: 'TalentSphere Team', rating: 4.8 },
  { type: 'video', title: 'Understanding useEffect', skill: 'React', duration: '23 min', author: 'Rahul Kumar', rating: 4.9 },
  { type: 'doc', title: 'Node.js Best Practices', skill: 'Node.js', duration: '30 min read', author: 'TalentSphere Team', rating: 4.7 },
  { type: 'practice', title: 'API Design Challenge', skill: 'Node.js', duration: '45 min', author: 'Coding Team', rating: 4.6 },
  { type: 'video', title: 'Python Decorators Explained', skill: 'Python', duration: '18 min', author: 'Priya Sharma', rating: 4.8 },
  { type: 'doc', title: 'Docker Containerization Guide', skill: 'Docker', duration: '20 min read', author: 'DevOps Team', rating: 4.7 },
  { type: 'practice', title: 'React State Management', skill: 'React', duration: '35 min', author: 'Frontend Team', rating: 4.9 },
];

const learningPaths = [
  { title: 'AI & ML Engineering Path', courses: 6, duration: '16 weeks', progress: 20, badge: 'Trending' },
  { title: 'Full Stack Mastery', courses: 8, duration: '12 weeks', progress: 45, badge: 'Popular' },
  { title: 'DevOps Professional', courses: 5, duration: '10 weeks', progress: 0, badge: 'New' },
];

// Interactive AI & ML Quiz Questions Database
const aiMlQuizzes = {
  'Supervised vs Unsupervised Learning': [
    {
      id: 1,
      question: 'Which of the following is a classic unsupervised learning task?',
      options: ['A) Predicting house prices', 'B) Image classification', 'C) Customer Segmentation (Clustering)', 'D) Spam email detection'],
      correct: 'C',
      explanation: 'Customer segmentation groups users based on similarities without predefined labels, which is clustering (unsupervised).'
    },
    {
      id: 2,
      question: 'What is a major concern of training with highly correlated features in a linear model?',
      options: ['A) Underfitting', 'B) Multicollinearity leading to unstable coefficients', 'C) Vanishing gradients', 'D) Activation saturation'],
      correct: 'B',
      explanation: 'Multicollinearity occurs when independent variables are highly correlated, making coefficient estimates unstable.'
    }
  ],
  'Transformers & Attention Heads': [
    {
      id: 1,
      question: 'In a Transformer model, what is the purpose of Self-Attention?',
      options: ['A) To convert characters to tokens', 'B) To allow tokens to attend to other tokens in the sequence dynamically based on context', 'C) To decrease model parameter size', 'D) To initialize random weights'],
      correct: 'B',
      explanation: 'Self-attention allows tokens to compute representation weights based on all other tokens in the input sequence.'
    },
    {
      id: 2,
      question: 'Which component is responsible for keeping track of token order inside a Transformer?',
      options: ['A) Feed-Forward Network', 'B) Positional Encoding', 'C) Softmax layer', 'D) Multi-head projection'],
      correct: 'B',
      explanation: 'Since Transformers process all tokens concurrently, Positional Encoding is injected to provide order information.'
    }
  ],
  'Prompt Engineering & Few-Shot': [
    {
      id: 1,
      question: 'What characterizes Few-Shot Prompting in LLMs?',
      options: ['A) Providing no context examples', 'B) Providing a few input-output examples in the prompt to guide the model', 'C) Retraining model weights', 'D) Embedding PDF files in prompt context'],
      correct: 'B',
      explanation: 'Few-shot prompting provides the model with a few context examples of input and desired output format before asking the target query.'
    },
    {
      id: 2,
      question: 'What does Chain-of-Thought prompting encourage?',
      options: ['A) Random word generation', 'B) Explaining intermediate reasoning steps before outputs', 'C) Bypassing system instructions', 'D) Parallel token output checks'],
      correct: 'B',
      explanation: 'Chain-of-Thought prompts the LLM to write down intermediate reasoning steps, improving accuracy on logical/arithmetic problems.'
    }
  ]
};

type QuizTopicKey = keyof typeof aiMlQuizzes;

export function LearningHub() {
  const { state, showToast } = useUserContext();
  const [activeTab, setActiveTab] = useState('notes');

  // AI Tutor State
  const [tutorMessages, setTutorMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: `Hello ${state.firstName || 'Rahul'}! I am your AI Tutor. Ask me any conceptual questions from your roadmap. I will explain them with real-world examples and guide you step-by-step.` }
  ]);
  const [tutorInput, setTutorInput] = useState('');
  const [isTutorTyping, setIsTutorTyping] = useState(false);

  // Interactive Quiz State
  const [activeQuizTopic, setActiveQuizTopic] = useState<QuizTopicKey | null>(null);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [scoreCount, setScoreCount] = useState(0);
  const [hasCheckedAnswer, setHasCheckedAnswer] = useState(false);

  const handleSendTutorMessage = async () => {
    if (!tutorInput.trim()) return;

    const userText = tutorInput;
    setTutorMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setTutorInput('');
    setIsTutorTyping(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    let aiResponse = "That is a great conceptual question! Let's break it down. What part of this concept do you find most challenging?";
    const textLower = userText.toLowerCase();

    if (textLower.includes('hook') || textLower.includes('react hooks')) {
      aiResponse = "React Hooks let you use state and other React features without writing a class. For example, useState lets you declare state variables, and useEffect lets you perform side effects in functional components.";
    } else if (textLower.includes('socratic') || textLower.includes('example')) {
      aiResponse = "Consider this: If you were building a library catalog system, would you prefer a relational SQL database or a NoSQL document database? Think about the relationships between books and authors. What do you think?";
    } else if (textLower.includes('study') || textLower.includes('timeline')) {
      aiResponse = "To make the most of your 6-month roadmap, try to dedicate 2-3 hours daily. Focus 70% of your time on hands-on project-based coding and 30% on conceptual study. Consistency is the key!";
    }

    setTutorMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    setIsTutorTyping(false);
  };

  const handleCheckQuizAnswer = () => {
    if (!activeQuizTopic || !selectedOption) return;
    const questions = aiMlQuizzes[activeQuizTopic];
    const currentQ = questions[activeQuestionIdx];
    
    setHasCheckedAnswer(true);
    setShowExplanation(true);

    const optionLetter = selectedOption.charAt(0); // e.g. "A"
    if (optionLetter === currentQ.correct) {
      setScoreCount(prev => prev + 1);
      showToast('Correct answer! +20 XP', 20, 'xp');
    } else {
      showToast('Incorrect option. Study explanation.', 0, 'info');
    }
  };

  const handleNextQuizQuestion = () => {
    if (!activeQuizTopic) return;
    const questions = aiMlQuizzes[activeQuizTopic];
    
    if (activeQuestionIdx < questions.length - 1) {
      setActiveQuestionIdx(prev => prev + 1);
      setSelectedOption('');
      setShowExplanation(false);
      setHasCheckedAnswer(false);
    } else {
      setIsQuizComplete(true);
    }
  };

  const handleStartQuiz = (topic: QuizTopicKey) => {
    setActiveQuizTopic(topic);
    setActiveQuestionIdx(0);
    setSelectedOption('');
    setShowExplanation(false);
    setIsQuizComplete(false);
    setScoreCount(0);
    setHasCheckedAnswer(false);
  };

  const filteredResources = resources.filter((r) => 
    (activeTab === 'notes' && r.type === 'note') ||
    (activeTab === 'videos' && r.type === 'video') ||
    (activeTab === 'docs' && r.type === 'doc') ||
    (activeTab === 'practice' && r.type === 'practice')
  );

  return (
    <div className="space-y-6 animate-fade-in font-sans text-zinc-905">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Learning Hub</h1>
          <p className="text-zinc-500">Access all your learning resources in one place</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full border border-amber-100">
            <Flame className="w-4 h-4" />
            <span className="font-medium">12 day streak</span>
          </div>
        </div>
      </div>

      {/* Continue Learning */}
      <div className="bg-zinc-900 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-bold text-white/90 uppercase tracking-wider">Continue where you left off</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">React: Custom Hooks Masterclass</h2>
          <p className="text-white/80 mb-6 max-w-lg text-sm">Learn how to create reusable custom hooks in React for cleaner and more maintainable code.</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-40 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-white rounded-full" />
                </div>
                <span className="text-sm font-medium">75%</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-white/80">
                <Clock className="w-4 h-4" />
                23 min left
              </div>
            </div>
            <button className="px-6 py-2.5 bg-white text-zinc-900 text-xs font-bold rounded-xl hover:bg-zinc-50 transition-colors flex items-center gap-2 shadow-lg">
              <Play className="w-4 h-4" />
              Continue
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center text-zinc-650">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold text-zinc-900">48</div>
              <p className="text-xs text-zinc-500">Completed</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-700">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold text-zinc-900">10.1K</div>
              <p className="text-xs text-zinc-500">XP Earned</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-700">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold text-zinc-900">12</div>
              <p className="text-xs text-zinc-500">Day Streak</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center text-zinc-700">
              <Star className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="text-xl font-bold text-zinc-900">4.8</div>
              <p className="text-xs text-zinc-500">Avg. Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Progress & Learning Paths */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Skills Progress */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-extrabold text-zinc-905 uppercase tracking-wider">Your Skills</h2>
            <button className="text-xs text-zinc-700 font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 text-white font-bold flex items-center justify-center text-sm">
                  {skill.name.slice(0, 2)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-zinc-900 text-xs">{skill.name}</span>
                    <span className="text-xs text-zinc-500">{skill.completedLessons}/{skill.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden border">
                      <div
                        className="h-full bg-zinc-900 rounded-full"
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-zinc-700 w-10 text-right">{skill.progress}%</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-700 rounded-full">
                    <Flame className="w-3 h-3" />
                    {skill.streak}
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-zinc-100 text-zinc-700 rounded-full">
                    <Star className="w-3 h-3" />
                    {skill.xp}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Paths */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-extrabold text-zinc-900 uppercase tracking-wider">Learning Paths</h2>
            <Sparkles className="w-4 h-4 text-zinc-650" />
          </div>
          <div className="space-y-4">
            {learningPaths.map((path) => (
              <div key={path.title} className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer border border-transparent hover:border-zinc-200">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-zinc-900 text-xs">{path.title}</h3>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    path.badge === 'Popular' ? 'bg-green-50 text-green-700 border border-green-200' :
                    path.badge === 'Trending' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                    'bg-zinc-200 text-zinc-700'
                  }`}>
                    {path.badge}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-500 mb-3">{path.courses} courses · {path.duration}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-900 rounded-full" style={{ width: `${path.progress}%` }} />
                  </div>
                  <span className="text-[10px] text-zinc-500 font-bold">{path.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs & Content */}
      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
        {/* Tabs switcher header */}
        <div className="px-6 pt-4 bg-zinc-50/50 border-b border-zinc-200">
          <div className="flex gap-1 -mb-px overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-zinc-900 text-zinc-900 bg-white shadow-sm border-t border-x rounded-t-xl'
                    : 'border-transparent text-zinc-500 hover:text-zinc-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'quiz' ? (
            /* INTERACTIVE AI & ML TOPIC QUIZ PLAYROOM */
            <div className="space-y-6 animate-fade-in font-sans">
              {!activeQuizTopic ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-extrabold text-zinc-900 text-sm">Interactive Topic Quiz playroom</h3>
                    <p className="text-xs text-zinc-500">Pick a specialized AI & ML topic below to test your technical competencies</p>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {(Object.keys(aiMlQuizzes) as QuizTopicKey[]).map((topic) => (
                      <div
                        key={topic}
                        className="bg-zinc-50 border p-5 rounded-2xl hover:border-zinc-500 hover:shadow-soft transition-all flex flex-col justify-between"
                      >
                        <div>
                          <h4 className="font-bold text-zinc-900 text-xs leading-snug mb-1">{topic}</h4>
                          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">Heuristics Vetted</span>
                        </div>
                        <button
                          onClick={() => handleStartQuiz(topic)}
                          className="w-full mt-5 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-wider rounded-xl shadow-sm"
                        >
                          Start Topic Quiz
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="max-w-xl mx-auto bg-zinc-50 border rounded-2xl p-6 space-y-6 relative shadow-inner">
                  {/* Exit button */}
                  <button
                    onClick={() => setActiveQuizTopic(null)}
                    className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:bg-white rounded-lg border border-transparent hover:border-zinc-200"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>

                  <div className="flex justify-between items-center text-xs font-bold text-zinc-400 uppercase tracking-widest border-b pb-3 border-zinc-200">
                    <span>Topic: {activeQuizTopic}</span>
                    <span>Q: {activeQuestionIdx + 1} of {aiMlQuizzes[activeQuizTopic].length}</span>
                  </div>

                  {!isQuizComplete ? (
                    (() => {
                      const questions = aiMlQuizzes[activeQuizTopic];
                      const q = questions[activeQuestionIdx];
                      return (
                        <div className="space-y-4">
                          <h3 className="font-extrabold text-zinc-900 text-sm leading-relaxed">{q.question}</h3>
                          
                          <div className="grid sm:grid-cols-2 gap-3 mt-4">
                            {q.options.map(opt => (
                              <button
                                key={opt}
                                disabled={hasCheckedAnswer}
                                onClick={() => setSelectedOption(opt)}
                                className={`p-3 text-left text-xs font-bold rounded-xl border transition-all ${
                                  selectedOption === opt
                                    ? 'bg-zinc-900 text-white border-zinc-900'
                                    : 'bg-white border-zinc-205 text-zinc-700 hover:border-zinc-400'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>

                          {showExplanation && (
                            <div className="bg-white border p-4 rounded-xl text-xs text-zinc-650 leading-relaxed animate-fade-in">
                              <div className="font-extrabold text-zinc-900 flex items-center gap-1.5 mb-1.5">
                                <AlertCircle className="w-4 h-4 text-amber-500" /> Topic Explanation Guide:
                              </div>
                              <p className="font-medium">{q.explanation}</p>
                            </div>
                          )}

                          <div className="pt-4 border-t flex gap-2 justify-end">
                            {!hasCheckedAnswer ? (
                              <button
                                onClick={handleCheckQuizAnswer}
                                disabled={!selectedOption}
                                className="px-5 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl disabled:opacity-50"
                              >
                                Check Answer
                              </button>
                            ) : (
                              <button
                                onClick={handleNextQuizQuestion}
                                className="px-5 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl"
                              >
                                {activeQuestionIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="text-center space-y-6 py-6 animate-scale-in">
                      <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 text-green-700 flex items-center justify-center mx-auto shadow-lg">
                        <Award className="w-8 h-8 animate-bounce" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-lg font-black text-zinc-900">Topic Quiz Completed!</h3>
                        <p className="text-xs text-zinc-500 font-bold">You scored {scoreCount} out of {aiMlQuizzes[activeQuizTopic].length} correctly.</p>
                        <p className="text-[10px] text-zinc-400">Awarded +100 XP to your profile ledger.</p>
                      </div>
                      <button
                        onClick={() => setActiveQuizTopic(null)}
                        className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl shadow"
                      >
                        Return to Playroom
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : activeTab === 'tutor' ? (
            /* AI TUTOR WIDGET */
            <div className="border border-zinc-200 rounded-2xl flex flex-col h-[400px] bg-white overflow-hidden animate-fade-in">
              <div className="bg-zinc-50 border-b border-zinc-200 px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900">AI Tutor</h3>
                  <span className="text-xs text-zinc-500">Learn React, Python, Node, SQL conceptually</span>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {tutorMessages.map((m, i) => (
                  <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] p-4 rounded-2xl text-sm ${
                      m.sender === 'user'
                        ? 'bg-zinc-900 text-white rounded-tr-none'
                        : 'bg-zinc-100 text-zinc-800 rounded-tl-none border border-zinc-200'
                    }`}>
                      <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                    </div>
                  </div>
                ))}
                {isTutorTyping && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-100 border border-zinc-200 p-4 rounded-2xl rounded-tl-none text-zinc-500 text-sm flex items-center gap-2">
                      <Loader2 className="w-4 h-4 spinner" /> AI Tutor is explaining...
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex gap-2">
                <input
                  type="text"
                  value={tutorInput}
                  onChange={(e) => setTutorInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendTutorMessage()}
                  placeholder="Ask a concept (e.g. explain React Hooks, Socratic examples, study tips...)"
                  className="flex-1 bg-white border border-zinc-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700"
                />
                <button
                  onClick={handleSendTutorMessage}
                  className="p-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* OTHER RESOURCE TABS */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredResources.map((resource, i) => (
                <div
                  key={i}
                  className="p-4 bg-zinc-50 rounded-xl border border-zinc-200 hover:border-zinc-300 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className="text-xs font-medium px-2 py-1 rounded-full bg-zinc-200 text-zinc-700 capitalize"
                    >
                      {resource.type}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs text-zinc-650 font-bold">{resource.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-zinc-900 mb-2 text-xs group-hover:text-zinc-700 transition-colors leading-snug">{resource.title}</h3>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-zinc-500">{resource.skill}</span>
                    <span className="text-zinc-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {resource.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
