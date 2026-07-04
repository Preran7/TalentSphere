import { useState } from 'react';
import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Play, CheckCircle, XCircle, Clock, Lightbulb, ChevronDown, Code2 } from 'lucide-react';
import { sampleProblems } from '../data/careers';

export function ProblemDetailsPage() {
  const { problemId } = useParams();
  const problem = sampleProblems.find((p) => p.id === Number(problemId) || p.slug === problemId);
  const [code, setCode] = useState(`// Write your solution here
function solution(nums, target) {
    // Your code here

}`);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  if (!problem) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-32 text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Problem Not Found</h1>
          <Link to="/dashboard/coding" className="text-zinc-600 mt-4 inline-block">Browse Problems</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const difficultyColor = {
    easy: 'bg-zinc-100 text-zinc-700',
    medium: 'bg-zinc-100 text-zinc-700',
    hard: 'bg-zinc-100 text-zinc-700',
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <header className="bg-zinc-800 border-b border-zinc-700">
        <div className="max-w-full mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/dashboard/coding" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
            Back to Problems
          </Link>
          <div className="flex items-center gap-4">
            <select className="bg-zinc-700 border border-zinc-600 rounded px-3 py-1.5 text-sm">
              <option>JavaScript</option>
              <option>Python</option>
              <option>Java</option>
              <option>C++</option>
            </select>
            <button className="px-4 py-1.5 bg-zinc-900 text-white rounded text-sm font-medium hover:bg-zinc-800 border border-zinc-700">
              Submit
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-60px)]">
        {/* Problem Description */}
        <div className="w-1/2 bg-zinc-800 overflow-y-auto">
          <div className="p-6 border-b border-zinc-700">
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColor[problem.difficulty as keyof typeof difficultyColor]}`}>
                {problem.difficulty}
              </span>
              <span className="text-xs bg-zinc-700 text-zinc-300 px-2 py-1 rounded-full">
                {problem.topic}
              </span>
              {problem.solved && (
                <span className="text-xs bg-zinc-700 text-zinc-300 px-2 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Solved
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold mb-4">{problem.title}</h1>
            <p className="text-zinc-300 mb-6">{problem.description}</p>

            {/* Constraints */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-zinc-200 mb-2">Constraints:</h3>
              <ul className="text-sm text-zinc-400 space-y-1">
                {problem.constraints?.map((c, i) => (
                  <li key={i} className="font-mono">{c}</li>
                ))}
              </ul>
            </div>

            {/* Companies */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-zinc-200 mb-2">Asked in:</h3>
              <div className="flex gap-2">
                {problem.companies.map((company) => (
                  <span key={company} className="text-xs bg-zinc-700 text-zinc-300 px-2 py-1 rounded">
                    {company}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Hints */}
          <div className="p-6 border-b border-zinc-700">
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
            {showHint && (
              <p className="mt-3 text-sm text-zinc-300 bg-zinc-700 p-4 rounded">
                Try using a hash map to store values you've seen.
              </p>
            )}
          </div>

          {/* Solution */}
          <div className="p-6">
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
            >
              <ChevronDown className={`w-4 h-4 transform ${showSolution ? 'rotate-180' : ''}`} />
              {showSolution ? 'Hide Solution' : 'View Solution'}
            </button>
            {showSolution && (
              <div className="mt-3 bg-zinc-900 rounded p-4 text-sm font-mono text-zinc-300">
                <pre>{`// Optimal solution O(n)
function ${problem.slug?.replace(/-/g, '') || 'solution'}(nums, target) {
    const map = {};
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map[complement] !== undefined) {
            return [map[complement], i];
        }
        map[nums[i]] = i;
    }
    return [];
}`}</pre>
              </div>
            )}
          </div>
        </div>

        {/* Code Editor */}
        <div className="w-1/2 flex flex-col bg-zinc-900">
          <div className="flex-1 p-4">
            <div className="bg-zinc-800 rounded-lg h-full overflow-hidden">
              <div className="bg-zinc-700 px-4 py-2 text-sm text-zinc-400 border-b border-zinc-600">
                <Code2 className="w-4 h-4 inline-block mr-2" />
                solution.js
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-[calc(100%-40px)] bg-transparent p-4 font-mono text-sm text-zinc-300 focus:outline-none resize-none"
                spellCheck={false}
              />
            </div>
          </div>

          {/* Output Panel */}
          <div className="h-48 bg-zinc-800 border-t border-zinc-700 p-4">
            <div className="flex items-center gap-4 mb-4">
              <button className="flex items-center gap-2 px-4 py-1.5 bg-zinc-900 text-white rounded text-sm hover:bg-zinc-800 border border-zinc-700">
                <Play className="w-4 h-4" />
                Run
              </button>
              <button className="px-4 py-1.5 bg-zinc-700 text-zinc-300 rounded text-sm hover:bg-zinc-600">
                Test
              </button>
            </div>
            <div className="text-sm text-zinc-400">
              <p>Click "Run" to execute your code...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
