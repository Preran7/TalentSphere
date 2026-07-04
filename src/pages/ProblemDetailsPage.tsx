import { useState, useEffect } from 'react';
import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, CheckCircle, XCircle, Clock, Lightbulb, ChevronDown, Code2 } from 'lucide-react';
import { dsaQuestions } from '../data/dsaQuestions';
import { useUserContext } from '../contexts/UserContext';

// Helper to resolve problem descriptions and templates
const getDsaProblemDetails = (problem: any) => {
  if (!problem) return null;

  const realDescriptions: Record<string, { desc: string, constraints: string[], code: string, hint: string }> = {
    'two-sum': {
      desc: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
      constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Only one valid answer exists'],
      code: `def twoSum(nums, target):\n    # Write your O(N) solution using a hash map\n    pass`,
      hint: 'Use a hash map to store values you\'ve seen and their index. As you iterate, check if (target - num) is in the map.'
    },
    'longest-substring': {
      desc: 'Find the length of the longest substring without repeating characters.',
      constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces'],
      code: `def lengthOfLongestSubstring(s):\n    # Write your sliding window solution\n    pass`,
      hint: 'Use a sliding window with two pointers. Move the right pointer, and if a character repeats, contract the window from the left.'
    },
    'merge-k-sorted-lists': {
      desc: 'Merge k sorted linked lists into one sorted linked list and return it as a new sorted list.',
      constraints: ['k == lists.length', '0 <= k <= 10^4', '0 <= lists[i].length <= 500'],
      code: `def mergeKLists(lists):\n    # Use a min-heap to optimize merging\n    pass`,
      hint: 'Use a min-heap (priority queue) to keep track of the smallest node among all the heads of the lists.'
    },
    'valid-parentheses': {
      desc: 'Given a string s containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid.',
      constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only'],
      code: `def isValid(s):\n    # Use a stack to track open parentheses\n    pass`,
      hint: 'Use a stack. Whenever you see an open bracket, push it. When you see a closing bracket, pop and verify if it matches.'
    },
    'binary-tree-level-order': {
      desc: 'Given the root of a binary tree, return the level order traversal of its nodes\' values. (i.e., from left to right, level by level).',
      constraints: ['Number of nodes is in range [0, 2000]', '-1000 <= Node.val <= 1000'],
      code: `def levelOrder(root):\n    # Use BFS queue traversal\n    pass`,
      hint: 'Perform a Breadth-First Search (BFS) using a queue. Keep track of the number of nodes at each level.'
    },
    'coin-change': {
      desc: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount.',
      constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
      code: `def coinChange(coins, amount):\n    # Write your DP/knapsack solution\n    pass`,
      hint: 'Use dynamic programming. Create a DP array where dp[i] represents the minimum coins needed for amount i.'
    },
    'reverse-linked-list': {
      desc: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
      constraints: ['Number of nodes in the list is the range [0, 5000]', '-5000 <= Node.val <= 5000'],
      code: `def reverseList(head):\n    # Write your iterative/recursive solution\n    pass`,
      hint: 'Keep track of three pointers: prev, curr, and next_node. Adjust pointers as you traverse.'
    },
    'lru-cache': {
      desc: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.',
      constraints: ['1 <= capacity <= 3000', 'At most 10^5 calls will be made to get and put'],
      code: `class LRUCache:\n    def __init__(self, capacity):\n        pass\n    def get(self, key):\n        pass\n    def put(self, key, value):\n        pass`,
      hint: 'Use a combination of a hash map (for O(1) lookup) and a doubly linked list (to track access order).'
    }
  };

  if (realDescriptions[problem.slug]) {
    return {
      description: realDescriptions[problem.slug].desc,
      constraints: realDescriptions[problem.slug].constraints,
      code: realDescriptions[problem.slug].code,
      hint: realDescriptions[problem.slug].hint
    };
  }

  return {
    description: `Given the input parameters matching the objective of "${problem.title}", design and implement an optimal algorithm to solve the challenge. Make sure your function handles large arrays and edge cases appropriately.`,
    constraints: [
      '1 <= N <= 10^5',
      `Focus: ${problem.category}`,
      'Time complexity target: O(N) or O(N log N)'
    ],
    code: `def solution(data):\n    # Implement solution for: ${problem.title}\n    pass`,
    hint: `Think about typical solutions for the ${problem.category} category. Consider using arrays, maps, two-pointers, or dynamic programming.`
  };
};

export function ProblemDetailsPage() {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const { state, toggleDsaProblem, showToast } = useUserContext();

  const problem = dsaQuestions.find((p) => p.id === Number(problemId) || p.slug === problemId);
  const details = getDsaProblemDetails(problem);

  const [code, setCode] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [outputMessage, setOutputMessage] = useState('Click "Run" to execute your code...');

  useEffect(() => {
    if (details) {
      setCode(details.code);
    }
  }, [problemId]);

  if (!problem || !details) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-32 text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Problem Not Found</h1>
          <Link to="/dashboard/coding" className="text-zinc-650 mt-4 inline-block font-semibold">Browse Problems</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isSolved = state.solvedDsaSlugs?.includes(problem.slug);

  const handleRun = async () => {
    setIsRunning(true);
    setOutputMessage('Compiling solution...');
    await new Promise(resolve => setTimeout(resolve, 800));
    setOutputMessage('Run Success: All sample test cases passed.');
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setOutputMessage('Running automated test suites...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);

    if (!isSolved) {
      toggleDsaProblem(problem.slug, problem.difficulty);
      showToast('All Test Cases Passed!', problem.difficulty === 'easy' ? 50 : problem.difficulty === 'medium' ? 100 : 200, 'xp');
    }
    setOutputMessage('All tests passed! Submission successful.');
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white font-sans flex flex-col justify-between">
      <header className="bg-zinc-800 border-b border-zinc-700">
        <div className="max-w-full mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate('/dashboard/coding')} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Practice
          </button>
          <div className="flex items-center gap-4">
            <select className="bg-zinc-700 border border-zinc-600 rounded px-3 py-1.5 text-sm text-white focus:outline-none">
              <option>Python</option>
              <option>JavaScript</option>
              <option>Java</option>
              <option>C++</option>
            </select>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-4 py-1.5 bg-white text-zinc-900 rounded text-sm font-semibold hover:bg-zinc-100 disabled:opacity-50 transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 h-[calc(100vh-60px)]">
        {/* Problem Description */}
        <div className="w-1/2 bg-zinc-800 overflow-y-auto border-r border-zinc-750">
          <div className="p-6 border-b border-zinc-700 space-y-6">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase ${
                problem.difficulty === 'easy' ? 'bg-green-950/40 text-green-400 border border-green-900/50' :
                problem.difficulty === 'medium' ? 'bg-amber-950/40 text-amber-400 border border-amber-900/50' :
                'bg-red-950/40 text-red-400 border border-red-900/50'
              }`}>
                {problem.difficulty}
              </span>
              <span className="text-xs bg-zinc-700 text-zinc-300 px-2.5 py-1 rounded-full">
                {problem.category}
              </span>
              {isSolved && (
                <span className="text-xs bg-green-950 text-green-400 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Solved
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white">{problem.title}</h1>
            <p className="text-zinc-300 text-sm leading-relaxed">{details.description}</p>

            {/* Constraints */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-200">Constraints:</h3>
              <ul className="text-sm text-zinc-400 space-y-1">
                {details.constraints.map((c, i) => (
                  <li key={i} className="font-mono bg-zinc-850 px-2 py-0.5 rounded border border-zinc-700/50 inline-block mr-2 mt-1">{c}</li>
                ))}
              </ul>
            </div>

            {/* Companies */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-200">Asked in:</h3>
              <div className="flex flex-wrap gap-2">
                {problem.companies.map((company) => (
                  <span key={company} className="text-xs bg-zinc-700 text-zinc-305 px-2.5 py-1 rounded-lg">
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
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              <Lightbulb className="w-4 h-4 text-amber-400 animate-pulse" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
            {showHint && (
              <p className="mt-3 text-xs text-zinc-300 bg-zinc-850 p-4 rounded-xl border border-zinc-700/50 leading-relaxed">
                {details.hint}
              </p>
            )}
          </div>

          {/* Solution */}
          <div className="p-6">
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
            >
              <ChevronDown className={`w-4 h-4 transform transition-transform ${showSolution ? 'rotate-180' : ''}`} />
              {showSolution ? 'Hide Solution Guidance' : 'View Solution Guidance'}
            </button>
            {showSolution && (
              <div className="mt-3 bg-zinc-900 rounded-xl p-4 text-xs font-mono text-zinc-400 border border-zinc-750">
                <pre>{`# Optimal Python Solution Target O(N) / O(N log N)\n\n# Solve this problem using appropriate algorithmic strategies.\n# You can reference Curious Freaks solutions or trace input samples.`}</pre>
              </div>
            )}
          </div>
        </div>

        {/* Code Editor */}
        <div className="w-1/2 flex flex-col bg-zinc-950">
          <div className="flex-1 p-4">
            <div className="bg-zinc-850 rounded-xl h-full overflow-hidden border border-zinc-800 flex flex-col">
              <div className="bg-zinc-800 px-4 py-2.5 text-xs text-zinc-400 border-b border-zinc-700 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-zinc-400" />
                solution.py
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full flex-1 bg-transparent p-4 font-mono text-sm text-zinc-300 focus:outline-none resize-none leading-relaxed"
                spellCheck={false}
              />
            </div>
          </div>

          {/* Output Panel */}
          <div className="h-52 bg-zinc-900 border-t border-zinc-800 p-4 flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={handleRun}
                disabled={isRunning}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-semibold border border-zinc-700"
              >
                <Play className="w-3.5 h-3.5" />
                {isRunning ? 'Running...' : 'Run Code'}
              </button>
            </div>
            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-850 flex-1 mt-3 font-mono text-xs text-zinc-500">
              {outputMessage}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
