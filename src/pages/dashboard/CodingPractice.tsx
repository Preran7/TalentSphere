import { useState } from 'react';
import { sampleProblems } from '../../data/careers';
import { CheckCircle, Clock, TrendingUp, Filter, ChevronDown, Play, Zap, Target, Flame, Trophy, BarChart3, Loader2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';

const topics = ['All', 'Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs', 'DP'];
const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

const starterCode = `def solution(nums, target):
    # Write your solution here
    pass`;

export function CodingPractice() {
  const { state, solveProblem, showToast } = useUserContext();
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [problems, setProblems] = useState(sampleProblems.map(p => ({ ...p, solved: p.solved || false })));
  const [selectedProblem, setSelectedProblem] = useState<typeof sampleProblems[0] | null>(null);
  const [code, setCode] = useState(starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [testResults, setTestResults] = useState<{ passed: number; total: number } | null>(null);

  const handleRunCode = async () => {
    setIsRunning(true);
    setTestResults(null);

    // Simulate code execution
    await new Promise(resolve => setTimeout(resolve, 800));

    const partialPass = Math.floor(Math.random() * 3) + 2;
    setTestResults({ passed: partialPass, total: 5 });
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    if (!selectedProblem) return;

    setIsSubmitting(true);

    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1200));

    // All test cases pass
    setTestResults({ passed: 5, total: 5 });
    setShowSuccess(true);

    // Mark problem as solved
    if (!problems.find(p => p.id === selectedProblem.id)?.solved) {
      setProblems(prev => prev.map(p =>
        p.id === selectedProblem.id ? { ...p, solved: true } : p
      ));
      solveProblem(selectedProblem.difficulty as 'easy' | 'medium' | 'hard');
      showToast('All Test Cases Passed!', selectedProblem.difficulty === 'easy' ? 50 : selectedProblem.difficulty === 'medium' ? 100 : 200, 'xp');
    }

    setIsSubmitting(false);

    setTimeout(() => {
      setShowSuccess(false);
      setSelectedProblem(null);
      setCode(starterCode);
      setTestResults(null);
    }, 1500);
  };

  const handleSelectProblem = (problem: typeof sampleProblems[0]) => {
    setSelectedProblem(problem);
    setCode(starterCode);
    setTestResults(null);
    setShowSuccess(false);
  };

  const filteredProblems = problems.filter((p) => {
    if (selectedTopic !== 'All' && p.category !== selectedTopic) return false;
    if (selectedDifficulty !== 'All' && p.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()) return false;
    return true;
  });

  const solvedCount = problems.filter(p => p.solved).length;
  const easySolved = problems.filter(p => p.solved && p.difficulty === 'easy').length;
  const mediumSolved = problems.filter(p => p.solved && p.difficulty === 'medium').length;
  const hardSolved = problems.filter(p => p.solved && p.difficulty === 'hard').length;

  const stats = [
    { label: 'Solved', value: solvedCount, icon: CheckCircle, trend: `+${Math.min(solvedCount, 12)} this week` },
    { label: 'Attempted', value: problems.length - solvedCount, icon: Clock, trend: `${problems.length - solvedCount} pending` },
    { label: 'Accuracy', value: solvedCount > 0 ? `${Math.round((solvedCount / problems.length) * 100)}%` : '0%', icon: TrendingUp, trend: '+5%' },
    { label: 'Rating', value: 1500 + solvedCount * 15, icon: Zap, trend: `+${solvedCount * 15} pts` },
  ];

  const weeklyGoals = [
    { label: 'Problems Solved', current: state.weeklyProgress.coding.current, target: state.weeklyProgress.coding.target },
    { label: 'Contest Rating', current: 1500 + solvedCount * 15, target: 1700 },
    { label: 'Daily Streak', current: state.streak, target: 15 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between stagger-item stagger-item-1">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Coding Practice</h1>
          <p className="text-zinc-500">Sharpen your problem-solving skills</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-full text-sm border border-zinc-200">
            <Flame className="w-4 h-4 text-zinc-600" />
            <span className="font-medium">{state.streak} day streak</span>
          </div>
          <Link to="/dashboard/interviews" className="btn-secondary">
            <Trophy className="w-4 h-4 mr-2" />
            Weekly Contest
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`bg-white rounded-xl p-5 border border-zinc-200 hover:border-zinc-900 transition-colors duration-150 stagger-item stagger-item-${i + 1}`}>
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-zinc-100 text-zinc-600">
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-xs text-zinc-500">{stat.trend}</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-zinc-900">{stat.value}</div>
              <div className="text-sm text-zinc-500">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Code Editor Modal */}
      {selectedProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-scale-in">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-200">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  selectedProblem.difficulty === 'easy'
                    ? 'bg-green-100 text-green-700'
                    : selectedProblem.difficulty === 'medium'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {selectedProblem.difficulty.charAt(0).toUpperCase() + selectedProblem.difficulty.slice(1)}
                </span>
                <h3 className="font-semibold text-zinc-900">{selectedProblem.title}</h3>
              </div>
              <button
                onClick={() => {
                  setSelectedProblem(null);
                  setTestResults(null);
                }}
                className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-zinc-600" />
              </button>
            </div>

            {/* Problem Description */}
            <div className="p-4 bg-zinc-50 border-b border-zinc-200 max-h-40 overflow-y-auto">
              <p className="text-sm text-zinc-600">{selectedProblem.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedProblem.companies.map(company => (
                  <span key={company} className="text-xs bg-white px-2 py-0.5 rounded border border-zinc-200 text-zinc-600">
                    {company}
                  </span>
                ))}
              </div>
            </div>

            {/* Code Editor */}
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="bg-zinc-900 rounded-xl p-4 font-mono text-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-xs text-zinc-500">solution.py</span>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-48 bg-transparent text-zinc-100 resize-none focus:outline-none"
                  placeholder="# Write your solution here"
                />
              </div>

              {/* Test Results */}
              {testResults && (
                <div className={`mt-4 p-4 rounded-xl border ${
                  testResults.passed === testResults.total
                    ? 'bg-green-50 border-green-200'
                    : 'bg-amber-50 border-amber-200'
                }`}>
                  <div className="flex items-center gap-2">
                    {testResults.passed === testResults.total ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-amber-600" />
                    )}
                    <span className="font-medium text-zinc-900">
                      {testResults.passed}/{testResults.total} Test Cases Passed
                    </span>
                  </div>
                </div>
              )}

              {/* Success Message */}
              {showSuccess && (
                <div className="mt-4 p-6 bg-green-50 border border-green-200 rounded-xl text-center animate-scale-in">
                  <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3 success-tick" />
                  <h3 className="text-lg font-bold text-green-700">All Test Cases Passed!</h3>
                  <p className="text-sm text-green-600 mt-1">
                    +{selectedProblem.difficulty === 'easy' ? 50 : selectedProblem.difficulty === 'medium' ? 100 : 200} XP earned
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between p-4 border-t border-zinc-200 bg-zinc-50">
              <button
                onClick={handleRunCode}
                disabled={isRunning || isSubmitting}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-lg text-sm font-medium hover:bg-zinc-100 transition-all disabled:opacity-50 btn-press"
              >
                {isRunning ? (
                  <Loader2 className="w-4 h-4 spinner" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                Run Code
              </button>
              <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-500">
                  {selectedProblem.acceptance}% Acceptance
                </span>
                <button
                  onClick={handleSubmit}
                  disabled={isRunning || isSubmitting || problems.find(p => p.id === selectedProblem.id)?.solved}
                  className="flex items-center gap-2 px-6 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-all disabled:opacity-50 btn-press"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 spinner" />
                  ) : (
                    <CheckCircle className="w-4 h-4" />
                  )}
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Weekly Goals Progress */}
      <div className="bg-zinc-900 rounded-2xl p-6 text-white stagger-item stagger-item-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            <h2 className="font-semibold">Weekly Goals</h2>
          </div>
          <span className="text-sm text-white/80">Resets in 3 days</span>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {weeklyGoals.map((goal) => (
            <div key={goal.label} className="bg-white/15 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/90">{goal.label}</span>
                <span className="text-sm font-medium">{goal.current}/{goal.target}</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500 progress-smooth"
                  style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-zinc-200 p-4 stagger-item stagger-item-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-400" />
            <span className="text-sm text-zinc-600">Filter:</span>
          </div>

          <div className="relative">
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="appearance-none bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700 min-w-[140px] hover:border-zinc-400 transition-colors"
            >
              {topics.map((topic) => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="appearance-none bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700 min-w-[120px] hover:border-zinc-400 transition-colors"
            >
              {difficulties.map((diff) => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
          </div>

          <div className="flex-1" />

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-green-600">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Easy: {easySolved}
            </span>
            <span className="flex items-center gap-1 text-amber-600">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Med: {mediumSolved}
            </span>
            <span className="flex items-center gap-1 text-red-600">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              Hard: {hardSolved}
            </span>
          </div>
        </div>
      </div>

      {/* Problems Table */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden stagger-item stagger-item-7">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Difficulty</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Topic</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Companies</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Accuracy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredProblems.map((problem) => (
                <tr
                  key={problem.id}
                  onClick={() => handleSelectProblem(problem)}
                  className="hover:bg-zinc-50 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    {problem.solved ? (
                      <div className="w-6 h-6 bg-green-50 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-zinc-200 group-hover:border-zinc-900 transition-colors flex items-center justify-center">
                        <Play className="w-3 h-3 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium transition-colors ${
                        problem.solved ? 'text-zinc-400' : 'text-zinc-900 group-hover:text-zinc-700'
                      }`}>
                        {problem.title}
                      </span>
                      {!problem.solved && (
                        <span className="text-xs text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to solve
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        problem.difficulty === 'easy'
                          ? 'bg-green-100 text-green-700'
                          : problem.difficulty === 'medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-600">{problem.topic}</td>
                  <td className="px-6 py-4">
                    <div className="flex -space-x-2">
                      {problem.companies.slice(0, 4).map((company) => (
                        <div
                          key={company}
                          className="w-7 h-7 bg-zinc-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-xs font-bold text-zinc-600 hover:z-10 hover:scale-110 hover:bg-zinc-200 transition-all"
                          title={company}
                        >
                          {company[0]}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            (problem.acceptance || 65) > 70 ? 'bg-green-600' : (problem.acceptance || 65) > 50 ? 'bg-zinc-700' : 'bg-zinc-400'
                          }`}
                          style={{ width: `${problem.acceptance || 65}%` }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500">{problem.acceptance || 65}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Topic Progress */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6 stagger-item stagger-item-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-zinc-900">Topic Progress</h2>
          <BarChart3 className="w-5 h-5 text-zinc-400" />
        </div>
        <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {topics.slice(1).map((topic) => {
            const topicProblems = problems.filter(p => p.category === topic);
            const solved = topicProblems.filter(p => p.solved).length;
            const total = topicProblems.length || Math.floor(Math.random() * 15) + 5;
            const progress = total > 0 ? Math.round((solved / total) * 100) : 0;

            return (
              <div key={topic} className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-zinc-900 text-sm">{topic}</span>
                  <span className="text-xs text-zinc-500">{solved}/{total}</span>
                </div>
                <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 progress-smooth ${
                      progress >= 80 ? 'bg-green-600' : progress >= 50 ? 'bg-zinc-700' : 'bg-zinc-400'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
