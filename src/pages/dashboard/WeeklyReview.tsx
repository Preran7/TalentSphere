import { useState, useEffect } from 'react';
import {
  Calendar, Clock, Code2, Video, Brain, TrendingUp, AlertTriangle, CheckCircle,
  HelpCircle, Send, Loader2, Award, Sparkles, Flame, Target, ChevronRight, Check, BookOpen, Plus
} from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

interface PlannerTask {
  id: string;
  category: 'coding' | 'project' | 'video' | 'reading' | 'revision' | 'quiz' | 'mock';
  title: string;
  completed: boolean;
  xpReward: number;
}

interface WeeklyPlan {
  Monday: PlannerTask[];
  Tuesday: PlannerTask[];
  Wednesday: PlannerTask[];
  Thursday: PlannerTask[];
  Friday: PlannerTask[];
  Saturday: PlannerTask[];
  Sunday: PlannerTask[];
}

export function WeeklyReview() {
  const { state, showToast } = useUserContext();
  const [activeTab, setActiveTab] = useState<'review' | 'planner'>('review');

  // Review Chat States
  const [messages, setMessages] = useState([
    { sender: 'ai', text: `Hi ${state.name}! Based on your activity this week, your career readiness is up by 3%. However, I noticed a minor gap in your SQL window functions. How can I help you optimize your study path?` }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Weekly Planner configurations
  const [currentSkills, setCurrentSkills] = useState('React, JavaScript, HTML, CSS');
  const [targetRole, setTargetRole] = useState(state.careerGoal || 'Full Stack Developer');
  const [weeklyHours, setWeeklyHours] = useState(15);
  const [plannerDeadline, setPlannerDeadline] = useState('3 Months');
  const [weaknesses, setWeaknesses] = useState('SQL window functions, Dynamic programming');
  const [isGeneratingPlanner, setIsGeneratingPlanner] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<WeeklyPlan | null>(null);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    let aiResponse = "That's a valid point. I recommend focusing on 2 SQL challenges under Coding Practice and reviewing the 'Window Functions' card in your Learning Hub.";
    const textLower = userText.toLowerCase();

    if (textLower.includes('streak') || textLower.includes('decay')) {
      aiResponse = "To prevent streak decay, make sure to solve at least one easy DSA problem on our coding sheets every day. That will keep your 7-day streak alive and reward you with daily XP multipliers!";
    } else if (textLower.includes('interview') || textLower.includes('readiness')) {
      aiResponse = "Your mock interview score is currently at 85%. Flipkart's baseline benchmark is 80%, so you are well prepared! Try one more technical round to secure your readiness rating.";
    }

    setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    setIsTyping(false);
  };

  // Generate Weekly Plan simulation
  const handleGeneratePlanner = async () => {
    setIsGeneratingPlanner(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsGeneratingPlanner(false);

    // Create a customized 7-day learning schedule based on weaknesses and goals
    const newPlan: WeeklyPlan = {
      Monday: [
        { id: 'mon-1', category: 'coding', title: 'Solve 2 LeetCode questions on Binary Search (Easy)', completed: false, xpReward: 50 },
        { id: 'mon-2', category: 'video', title: 'Watch System Design video on Distributed Caching', completed: false, xpReward: 30 },
      ],
      Tuesday: [
        { id: 'tue-1', category: 'project', title: 'Implement Redis write-through middleware in Portfolio App', completed: false, xpReward: 100 },
        { id: 'tue-2', category: 'reading', title: 'Read Chapter 3 on Indexes in DDIA Book', completed: false, xpReward: 40 },
      ],
      Wednesday: [
        { id: 'wed-1', category: 'coding', title: 'Solve 1 Medium dynamic programming challenge', completed: false, xpReward: 80 },
        { id: 'wed-2', category: 'revision', title: 'Flashcards study: SQL Window functions joins parameters', completed: false, xpReward: 20 },
      ],
      Thursday: [
        { id: 'thu-1', category: 'project', title: 'Write integration test suites for backend cache schemas', completed: false, xpReward: 90 },
        { id: 'thu-2', category: 'video', title: 'Watch tutorial: Advanced React concurrent rendering features', completed: false, xpReward: 30 },
      ],
      Friday: [
        { id: 'fri-1', category: 'coding', title: 'Complete 3 SQL window queries on Coding Practice', completed: false, xpReward: 70 },
        { id: 'fri-2', category: 'quiz', title: 'Take 10m adaptive DSA topic assessment', completed: false, xpReward: 40 },
      ],
      Saturday: [
        { id: 'sat-1', category: 'mock', title: 'Attempt 1 AI Mock Interview Socratic tech round', completed: false, xpReward: 120 },
        { id: 'sat-2', category: 'revision', title: 'Weekly summary review card checkoff', completed: false, xpReward: 20 },
      ],
      Sunday: [
        { id: 'sun-1', category: 'reading', title: 'Read blog post: High-scale caching configurations Razorpay', completed: false, xpReward: 30 },
        { id: 'sun-2', category: 'revision', title: 'Map skill graph gaps progress dashboard update', completed: false, xpReward: 20 },
      ],
    };

    setGeneratedPlan(newPlan);
    showToast("AI Weekly Planner successfully created!", 0, 'success');
  };

  const toggleTaskCompleted = (day: keyof WeeklyPlan, taskId: string) => {
    if (!generatedPlan) return;
    const dayTasks = generatedPlan[day];
    const taskIndex = dayTasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const updatedTasks = [...dayTasks];
    const isNowCompleted = !updatedTasks[taskIndex].completed;
    updatedTasks[taskIndex] = { ...updatedTasks[taskIndex], completed: isNowCompleted };

    setGeneratedPlan({
      ...generatedPlan,
      [day]: updatedTasks
    });

    if (isNowCompleted) {
      showToast(`Task complete! +${updatedTasks[taskIndex].xpReward} XP earned.`, 0, 'success');
    }
  };

  const getCompletionPercentage = () => {
    if (!generatedPlan) return 0;
    const allTasks = Object.values(generatedPlan).flat();
    const completedTasks = allTasks.filter(t => t.completed);
    return Math.round((completedTasks.length / allTasks.length) * 100);
  };

  const activities = [
    { label: 'Study Time', value: '14.5 hours', icon: Clock, trend: '120% of goal', color: 'text-blue-600 bg-blue-50' },
    { label: 'Coding Solved', value: '5 problems', icon: Code2, trend: '+350 XP gained', color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Lessons Watched', value: '3 videos', icon: Video, trend: '+150 XP gained', color: 'text-purple-600 bg-purple-50' },
    { label: 'Interviews Taken', value: '1 round', icon: Brain, trend: 'Scored 85%', color: 'text-amber-600 bg-amber-50' },
  ];

  const getCategoryIcon = (category: string) => {
    if (category === 'coding') return <Code2 className="w-4 h-4 text-blue-650" />;
    if (category === 'project') return <Target className="w-4 h-4 text-emerald-650" />;
    if (category === 'video') return <Video className="w-4 h-4 text-purple-650" />;
    if (category === 'reading') return <BookOpen className="w-4 h-4 text-amber-655" />;
    return <Sparkles className="w-4 h-4 text-pink-600" />;
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-zinc-800 animate-pulse" /> AI Learning Sprints
          </h1>
          <p className="text-zinc-500">Align week schedules to your career gaps and study commitment metrics</p>
        </div>
        <div className="flex items-center gap-1.5 bg-zinc-100 px-3 py-1.5 rounded-lg border border-zinc-200 text-sm self-start">
          <Flame className="w-4 h-4 text-zinc-650" />
          <span className="font-semibold text-zinc-700">{state.streak} Day Streak</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 p-2 bg-white rounded-xl border">
        <button
          onClick={() => setActiveTab('review')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
            activeTab === 'review' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-600 hover:bg-zinc-50'
          }`}
        >
          AI Weekly Review
        </button>
        <button
          onClick={() => setActiveTab('planner')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
            activeTab === 'planner' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-600 hover:bg-zinc-50'
          }`}
        >
          AI Weekly Planner
        </button>
      </div>

      {/* REVIEW TAB VIEW */}
      {activeTab === 'review' && (
        <>
          {/* Activities Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {activities.map((act) => (
              <div key={act.label} className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-sm text-zinc-500 font-medium">{act.label}</span>
                  <h2 className="text-xl font-bold text-zinc-900 mt-1">{act.value}</h2>
                  <span className="text-xs text-zinc-400 block mt-1">{act.trend}</span>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${act.color}`}>
                  <act.icon className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* AI Evaluation */}
              <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-5">
                <h3 className="font-bold text-zinc-900 text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-zinc-800" /> AI Coach Assessment
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-green-50 text-green-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 text-sm">Strong Performance areas</h4>
                      <p className="text-sm text-zinc-500 mt-1">
                        Your React functional components and state hooks mastery are outstanding. You completed all assignments with 95%+ scores.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-amber-50 text-amber-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 text-sm">Key Improvement Areas</h4>
                      <p className="text-sm text-zinc-500 mt-1">
                        SQL window functions and HCF/LCM aptitude questions need focus. We recommend allocating 45 minutes to solve related challenges.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-red-50 text-red-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 text-sm">Risk Alerts</h4>
                      <p className="text-sm text-zinc-500 mt-1">
                        Your coding streak is at risk of decay! Solve today's challenge to maintain your daily streak multiplier.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Readiness Score */}
              <div className="bg-zinc-900 text-white p-6 rounded-2xl border border-zinc-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="font-bold text-lg flex items-center justify-center sm:justify-start gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" /> Vetted Placement Probability
                  </h3>
                  <p className="text-sm text-zinc-450 max-w-sm">
                    Your Career Readiness Score of {state.careerReadiness}% matches the placement criteria for top tech companies.
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center bg-white/10 px-5 py-4 rounded-xl border border-white/10">
                    <span className="text-2xl font-black text-white">86%</span>
                    <span className="text-[10px] text-zinc-400 block mt-1 font-semibold uppercase">Placement odds</span>
                  </div>
                  <div className="text-center bg-white/10 px-5 py-4 rounded-xl border border-white/10">
                    <span className="text-2xl font-black text-green-450">Low Risk</span>
                    <span className="text-[10px] text-zinc-400 block mt-1 font-semibold uppercase">Decay risk</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Room */}
            <div className="lg:col-span-1 bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col h-[400px] shadow-sm">
              <div className="bg-zinc-50 border-b border-zinc-200 px-6 py-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-zinc-900 text-white rounded-lg flex items-center justify-center font-bold">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 text-sm">AI Career Coach</h3>
                  <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Active Session
                  </span>
                </div>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-zinc-900 text-white rounded-tr-none'
                        : 'bg-zinc-100 text-zinc-800 rounded-tl-none border border-zinc-200'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-100 border border-zinc-200 p-3 rounded-2xl rounded-tl-none text-zinc-550 text-xs flex items-center gap-2">
                      <Loader2 className="w-4 h-4 spinner" /> Coach is analyzing...
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3 bg-zinc-50 border-t border-zinc-200 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Discuss evaluation / review..."
                  className="flex-1 bg-white border border-zinc-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-zinc-700"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* PLANNER TAB VIEW */}
      {activeTab === 'planner' && (
        <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Configuration Form */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4 self-start">
            <div>
              <h3 className="font-bold text-zinc-900 text-sm">AI Weekly Plan Builder</h3>
              <p className="text-xs text-zinc-500 mt-0.5">Generate daily sprints aligned with your skill deficiencies</p>
            </div>

            {/* Current Skills */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Current Skills</label>
              <input
                type="text"
                value={currentSkills}
                onChange={(e) => setCurrentSkills(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
              />
            </div>

            {/* Target Role */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Target Career Role</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
              />
            </div>

            {/* Weekly hours & Deadline */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Weekly Hours</label>
                <input
                  type="number"
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Job Target</label>
                <select
                  value={plannerDeadline}
                  onChange={(e) => setPlannerDeadline(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
                >
                  <option value="1 Month">1 Month</option>
                  <option value="3 Months">3 Months</option>
                  <option value="6 Months">6 Months</option>
                </select>
              </div>
            </div>

            {/* Weaknesses */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Focus Deficiencies</label>
              <input
                type="text"
                value={weaknesses}
                onChange={(e) => setWeaknesses(e.target.value)}
                placeholder="e.g. SQL joins, DP, Graph algorithms..."
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
              />
            </div>

            <button
              onClick={handleGeneratePlanner}
              disabled={isGeneratingPlanner}
              className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              {isGeneratingPlanner ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 spinner" />
                  Analyzing curriculum parameters...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Generate Weekly Sprints
                </>
              )}
            </button>
          </div>

          {/* Generated Plan column */}
          <div className="lg:col-span-2 space-y-6">
            {generatedPlan ? (
              <div className="space-y-6">
                
                {/* Progress bar */}
                <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-base font-bold text-zinc-900">Sprint Completion Progress</span>
                    <p className="text-xs text-zinc-500">Finish assignments to harvest profile experience points (XP)</p>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="h-2 bg-zinc-100 rounded-full w-40 overflow-hidden border">
                      <div className="h-full bg-zinc-900 transition-all duration-300" style={{ width: `${getCompletionPercentage()}%` }} />
                    </div>
                    <span className="text-base font-black text-zinc-900">{getCompletionPercentage()}%</span>
                  </div>
                </div>

                {/* Sprints listing */}
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {(Object.keys(generatedPlan) as Array<keyof WeeklyPlan>).map((day) => (
                    <div key={day} className="bg-white rounded-2xl border border-zinc-200 p-5 shadow-sm space-y-3">
                      <h4 className="text-xs font-black text-zinc-400 uppercase tracking-widest border-b pb-1.5">{day} Sprints</h4>
                      
                      <div className="space-y-2.5">
                        {generatedPlan[day].map((task) => (
                          <div
                            key={task.id}
                            onClick={() => toggleTaskCompleted(day, task.id)}
                            className={`flex items-start justify-between p-3 border rounded-xl hover:border-zinc-400 transition-all cursor-pointer ${
                              task.completed
                                ? 'bg-zinc-50/50 border-zinc-200 opacity-60'
                                : 'bg-zinc-50/10 border-zinc-150'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`p-1.5 rounded-lg border ${
                                task.completed ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-zinc-200'
                              }`}>
                                {task.completed ? <Check className="w-4.5 h-4.5" /> : getCategoryIcon(task.category)}
                              </div>
                              <div>
                                <span className={`text-xs font-semibold block leading-tight ${
                                  task.completed ? 'text-zinc-500 line-through' : 'text-zinc-900'
                                }`}>
                                  {task.title}
                                </span>
                                <span className="text-[9px] font-bold text-zinc-450 uppercase tracking-wider mt-1 block">
                                  Category: {task.category}
                                </span>
                              </div>
                            </div>

                            <span className="text-[10px] font-black text-zinc-900 shrink-0 bg-white border border-zinc-200 px-2 py-0.5 rounded-lg">
                              +{task.xpReward} XP
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border p-12 text-center text-zinc-500 shadow-inner flex flex-col items-center justify-center gap-4">
                <Calendar className="w-12 h-12 text-zinc-300" />
                <div>
                  <h4 className="font-bold text-zinc-900 text-sm">No Sprints active</h4>
                  <p className="text-xs text-zinc-450 mt-1 max-w-xs mx-auto">
                    Fill in your skills parameters and deficiencies in the plan builder deck to deploy your custom Monday-Sunday timeline.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
