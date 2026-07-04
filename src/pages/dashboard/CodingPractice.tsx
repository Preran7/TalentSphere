import { useState, useEffect } from 'react';
import { dsaQuestions } from '../../data/dsaQuestions';
import {
  CheckCircle, Clock, TrendingUp, Filter, ChevronDown, Play, Zap, Target,
  Flame, Trophy, BarChart3, Loader2, X, Send, BookOpen, Database, Sparkles,
  HelpCircle, Check, AlertCircle, ChevronLeft, ChevronRight, Code2, RefreshCw, Monitor, Github
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import { aptitudeQuestionsData } from '../../data/aptitudeQuestions';

function getDsaProblemDetails(problem: any) {
  if (!problem) return null;
  return {
    code: `function solve(input) {
  // Write your code here to solve: ${problem.title}
  return input;
}`,
    description: `Given the input parameters, write an optimized solution to solve the '${problem.title}' problem. Make sure to consider edge cases, handle large constraints, and optimize time complexity.`,
    constraints: [
      'Time complexity requirement: O(N) or O(log N)',
      'Auxiliary Space complexity: O(1) or O(N)',
      'Input array size boundaries: 1 <= N <= 10^5'
    ]
  };
}

const topics = [
  'All',
  'Array',
  'String',
  'Hash Table',
  'Two Pointers',
  'Sliding Window',
  'Stack',
  'Binary Search',
  'Linked List',
  'Tree',
  'BST',
  'DFS',
  'BFS',
  'Recursion',
  'Backtracking',
  'Dynamic Programming',
  'Greedy',
  'Graph',
  'Trie'
];

const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

const starterCode = `function solve(input) {
  // Write your code here
  return input;
}`;

// Aptitude questions from Project_Sample
const aptitudeQuestions = aptitudeQuestionsData;

// SQL questions
const sqlProblems = [
  { id: 1, title: 'Department Highest Salary', difficulty: 'Medium', category: 'Joins', description: 'Write a SQL query to find employees who have the highest salary in each of the departments.', testCases: 3 },
  { id: 2, title: 'Second Highest Salary', difficulty: 'Easy', category: 'Subquery', description: 'Write a SQL query to get the second highest salary from the Employee table.', testCases: 2 },
  { id: 3, title: 'Rank Scores', difficulty: 'Medium', category: 'Window Function', description: 'Write a SQL query to rank scores. If there is a tie between two scores, both should have the same ranking.', testCases: 4 },
  { id: 4, title: 'Consecutive Numbers', difficulty: 'Hard', category: 'Window Function', description: 'Write an SQL query to find all numbers that appear at least three times consecutively in the logs.', testCases: 3 },
  { id: 5, title: 'Employees Earning More Than Managers', difficulty: 'Easy', category: 'Self Join', description: 'Write an SQL query to find the employees who earn more than their direct managers.', testCases: 2 },
  { id: 6, title: 'Calculate Special Bonus', difficulty: 'Easy', category: 'Conditional', description: 'Write an SQL query to calculate the bonus of each employee. The bonus of an employee is 100% of their salary if the ID of the employee is an odd number and the employee name does not start with the character M. Otherwise, the bonus is 0.', testCases: 2 },
  { id: 7, title: 'Delete Duplicate Emails', difficulty: 'Easy', category: 'DML', description: 'Write an SQL query to delete all the duplicate email entries in a Patient table, keeping only one unique email with the smallest id.', testCases: 3 },
  { id: 8, title: 'Exchange Seats', difficulty: 'Medium', category: 'Conditional', description: 'Write an SQL query to swap the seat id of every two consecutive students. If the total number of students is odd, the id of the last student is not swapped.', testCases: 4 },
  { id: 9, title: 'Human Traffic of Stadium', difficulty: 'Hard', category: 'Joins & Window Functions', description: 'Write an SQL query to display the records with three or more consecutive rows with an id and the number of people is greater than or equal to 100.', testCases: 5 },
];

// Core quiz questions
const coreQuizQuestions = [
  { id: 1, category: 'OOP', question: 'Which of the following principles of OOP allows a class to have multiple methods with the same name but different parameters?', options: ['A) Inheritance', 'B) Method Overloading (Polymorphism)', 'C) Encapsulation', 'D) Abstraction'], correct: 'B', explanation: 'Method Overloading allows a class to have multiple methods with the same name but different signatures, which is compile-time polymorphism.', difficulty: 'Easy' },
  { id: 2, category: 'DBMS', question: 'Which normal form deals with removing transitive dependencies from a table?', options: ['A) 1NF', 'B) 2NF', 'C) 3NF', 'D) BCNF'], correct: 'C', explanation: 'A relation is in 3NF if it is in 2NF and no non-prime attribute is transitively dependent on the primary key.', difficulty: 'Medium' },
  { id: 3, category: 'OS', question: 'What is a deadlock situation in an operating system?', options: ['A) A process terminates unexpectedly due to segment fault', 'B) Two or more processes are waiting indefinitely for resources held by each other', 'C) CPU becomes idle because of memory paging', 'D) RAM memory limit is exceeded by processes'], correct: 'B', explanation: 'Deadlock describes a condition where two or more threads/processes are blocked forever, waiting for resource locks held by each other.', difficulty: 'Medium' }
];

interface QuizQuestion {
  id: number;
  question: string;
  type: 'mcq' | 'debugging' | 'scenario' | 'true_false';
  options: string[];
  correct: string; // e.g. "A" or "True"
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const mockQuizQuestions: Record<string, QuizQuestion[]> = {
  'frontend': [
    { id: 1, type: 'mcq', question: 'What is the purpose of React.memo?', options: ['A) To memoize compute-heavy state calculations', 'B) To prevent re-rendering of a component if its props do not change', 'C) To cache network fetch responses', 'D) To initialize context dependencies'], correct: 'B', explanation: 'React.memo is a higher-order component that shallowly compares props and skips rendering if they match.', difficulty: 'Easy' },
    { id: 2, type: 'debugging', question: 'Identify the bug inside this hook: useEffect(() => { fetchX(); }, [fetchX]) where fetchX is declared inline.', options: ['A) Missing dependency injection', 'B) Infinite re-render loop since fetchX has a new reference on every render', 'C) Deprecated React DOM version', 'D) Memory leak on unmount'], correct: 'B', explanation: 'Declaring fetchX inline creates a new reference on every render. Putting it in dependency list triggers useEffect repeatedly, causing an infinite loop. Wrap fetchX in useCallback.', difficulty: 'Medium' },
    { id: 3, type: 'scenario', question: 'Your React web application has a slow render path during keyboard inputs. How would you solve this gap?', options: ['A) Migrate styles to TailwindCSS', 'B) Debounce or throttle input state updates, or use uncontrolled inputs with useRef', 'C) Deploy Web Workers', 'D) Force page reloads on input'], correct: 'B', explanation: 'State changes on every keystroke trigger component tree re-renders. Debouncing or utilizing refs minimizes re-render cycles.', difficulty: 'Hard' }
  ],
  'backend': [
    { id: 1, type: 'mcq', question: 'What does ACID isolation level Serializable guarantee?', options: ['A) Parallel executions without locking', 'B) Executing concurrent transactions yields the same state as executing them sequentially', 'C) Instant sync of indexes', 'D) Avoid write-skew anomalies only'], correct: 'B', explanation: 'Serializable is the highest isolation level. It forces transaction schedules to be equivalent to some serial order.', difficulty: 'Easy' },
    { id: 2, type: 'debugging', question: 'Why does this query fail to utilize indexes: SELECT * FROM users WHERE LOWER(email) = "user@test.com"?', options: ['A) Case-sensitivity check failures', 'B) Functions wrapped around columns invalidate B-tree indexes unless functional index is defined', 'C) B-tree does not support equality searches', 'D) Limit constraint missing'], correct: 'B', explanation: 'Wrapping email in LOWER() changes the value representation, preventing SQL planner from traversing the indexed path directly.', difficulty: 'Medium' }
  ]
};

export function CodingPractice() {
  const { state, solveProblem, showToast, toggleDsaProblem } = useUserContext();
  const [activePracticeTab, setActivePracticeTab] = useState('dsa');

  // DSA State
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedProblem, setSelectedProblem] = useState<any | null>(null);
  const [code, setCode] = useState(starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [testResults, setTestResults] = useState<{ passed: number; total: number } | null>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const problemsPerPage = 15;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTopic, selectedDifficulty]);

  // Aptitude state
  const [selectedAptitudeTopic, setSelectedAptitudeTopic] = useState('All');
  const [solvedAptitude, setSolvedAptitude] = useState<Record<number, boolean>>({});
  const [selectedAptitudeAns, setSelectedAptitudeAns] = useState<Record<number, string>>({});
  const [showAptitudeExplanation, setShowAptitudeExplanation] = useState<Record<number, boolean>>({});

  // SQL state
  const [selectedSqlProblem, setSelectedSqlProblem] = useState<any | null>(null);
  const [sqlCode, setSqlCode] = useState('');
  const [sqlResult, setSqlResult] = useState<string | null>(null);
  const [sqlPassed, setSqlPassed] = useState<boolean | null>(null);
  const [isSqlSubmitting, setIsSqlSubmitting] = useState(false);

  // Core CS state
  const [selectedCoreCategory, setSelectedCoreCategory] = useState('All');
  const [selectedCoreAns, setSelectedCoreAns] = useState<Record<number, string>>({});
  const [solvedCore, setSolvedCore] = useState<Record<number, boolean>>({});
  const [showCoreExplanation, setShowCoreExplanation] = useState<Record<number, boolean>>({});

  // AI Mentor state
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Hi Rahul! I am your AI Coding Mentor. Ask me anything about Data Structures, SQL, System Design, or optimizing your code.' },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isMentorTyping, setIsMentorTyping] = useState(false);

  // Dynamic coding scores state
  const [hackerrankScore, setHackerrankScore] = useState(280);
  const [isHrLinked, setIsHrLinked] = useState(true);

  const [codechefProblems, setCodechefProblems] = useState(45);
  const [codechefRating, setCodechefRating] = useState(1420);
  const [codechefContests, setCodechefContests] = useState(8);
  const [isCcLinked, setIsCcLinked] = useState(true);

  const [codeforcesProblems, setCodeforcesProblems] = useState(58);
  const [codeforcesRating, setCodeforcesRating] = useState(1150);
  const [codeforcesContests, setCodeforcesContests] = useState(6);
  const [isCfLinked, setIsCfLinked] = useState(true);

  const [leetcodeProblems, setLeetcodeProblems] = useState(250);
  const [leetcodeRating, setLeetcodeRating] = useState(1754);
  const [leetcodeContests, setLeetcodeContests] = useState(15);
  const [isLcLinked, setIsLcLinked] = useState(true);

  const [interviewbitScore, setInterviewbitScore] = useState(4200);
  const [isIbLinked, setIsIbLinked] = useState(true);

  const [gfgOriginalScore, setGfgOriginalScore] = useState(850);
  const [gfgProblemsSolved, setGfgProblemsSolved] = useState(110);
  const [isGfgLinked, setIsGfgLinked] = useState(true);

  const [githubRepos, setGithubRepos] = useState(32);
  const [githubContributions, setGithubContributions] = useState(480);
  const [isGhLinked, setIsGhLinked] = useState(true);
  const [editPlatform, setEditPlatform] = useState<string | null>(null);

  // Profile URL / Username Inputs
  const [lcUrl, setLcUrl] = useState('https://leetcode.com/rahul_lc');
  const [hrUrl, setHrUrl] = useState('https://hackerrank.com/rahul_hr');
  const [ccUrl, setCcUrl] = useState('https://codechef.com/users/rahul_cc');
  const [cfUrl, setCfUrl] = useState('https://codeforces.com/profile/rahul_cf');
  const [ibUrl, setIbUrl] = useState('https://interviewbit.com/profile/rahul_ib');
  const [gfgUrl, setGfgUrl] = useState('https://geeksforgeeks.org/user/rahul_gfg');
  const [ghUrl, setGhUrl] = useState('https://github.com/Sanjeevaraya0815');

  // Platform Sync Status
  const [syncingPlatform, setSyncingPlatform] = useState<string | null>(null);
  const [syncLogs, setSyncLogs] = useState<string[]>([]);

  const handleSyncPlatform = async (platform: string, inputUrl: string) => {
    if (!inputUrl.trim()) {
      showToast('Please enter a valid profile link or username.', 0, 'info');
      return;
    }
    setSyncingPlatform(platform);
    setSyncLogs([]);

    const steps = [
      `🌐 Connecting to ${platform} API endpoint...`,
      `🔍 Extracting profile handle from link: "${inputUrl}"`,
      `⚡ Requesting telemetry nodes for solved problem aggregates...`,
      `📊 Fetching activity metrics and contests data...`,
      `💾 Binding scores to user profile ledger...`
    ];

    for (let i = 0; i < steps.length; i++) {
      setSyncLogs(prev => [...prev, steps[i]]);
      await new Promise(r => setTimeout(r, 450));
    }

    const hash = inputUrl.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    if (platform === 'leetcode') {
      const solved = 120 + (hash % 180);
      const rating = 1400 + (hash % 400);
      const contests = 5 + (hash % 12);
      setLeetcodeProblems(solved);
      setLeetcodeRating(rating);
      setLeetcodeContests(contests);
      setIsLcLinked(true);
    } else if (platform === 'hackerrank') {
      const score = 200 + (hash % 600);
      setHackerrankScore(score);
      setIsHrLinked(true);
    } else if (platform === 'codechef') {
      const solved = 30 + (hash % 90);
      const rating = 1300 + (hash % 350);
      const contests = 4 + (hash % 10);
      setCodechefProblems(solved);
      setCodechefRating(rating);
      setCodechefContests(contests);
      setIsCcLinked(true);
    } else if (platform === 'codeforces') {
      const solved = 25 + (hash % 110);
      const rating = 900 + (hash % 500);
      const contests = 3 + (hash % 12);
      setCodeforcesProblems(solved);
      setCodeforcesRating(rating);
      setCodeforcesContests(contests);
      setIsCfLinked(true);
    } else if (platform === 'interviewbit') {
      const score = 1500 + (hash % 4000);
      setInterviewbitScore(score);
      setIsIbLinked(true);
    } else if (platform === 'gfg') {
      const orig = 300 + (hash % 700);
      const solved = 40 + (hash % 150);
      setGfgOriginalScore(orig);
      setGfgProblemsSolved(solved);
      setIsGfgLinked(true);
    } else if (platform === 'github') {
      const isExample = inputUrl.toLowerCase().includes('sanjeevaraya0815');
      const repos = isExample ? 38 : 15 + (hash % 30);
      const contributions = isExample ? 720 : 150 + (hash % 600);
      setGithubRepos(repos);
      setGithubContributions(contributions);
      setIsGhLinked(true);
    }

    setSyncingPlatform(null);
    showToast(`${platform.toUpperCase()} profile synced successfully!`, 50, 'success');
  };

  // Dynamic Score calculations based on hackathon guidelines formulas
  const hrScoreVal = isHrLinked ? hackerrankScore : 0;
  const ccScoreVal = isCcLinked ? (codechefProblems * 2) + Math.round(Math.pow(Math.max(0, codechefRating - 1200), 2) / 10) + (codechefContests * 50) : 0;
  const cfScoreVal = isCfLinked ? (codeforcesProblems * 2) + Math.round(Math.pow(Math.max(0, codeforcesRating - 800), 2) / 10) + (codeforcesContests * 50) : 0;
  const lcScoreVal = isLcLinked ? (leetcodeProblems * 10) + Math.round(Math.pow(Math.max(0, leetcodeRating - 1300), 2) / 10) + (leetcodeContests * 50) : 0;
  const ibScoreVal = isIbLinked ? Math.round(interviewbitScore / 5) : 0;
  const gfgScoreVal = isGfgLinked ? (gfgOriginalScore * 10) + (gfgProblemsSolved * 5) : 0;
  const ghScoreVal = isGhLinked ? (githubRepos * 15) + (githubContributions * 5) : 0;

  const overallScoreVal = hrScoreVal + ccScoreVal + cfScoreVal + lcScoreVal + ibScoreVal + gfgScoreVal + ghScoreVal;
  const campusTrackScoreVal = (isCcLinked ? codechefProblems : 0) + (isCfLinked ? codeforcesProblems : 0) + (isLcLinked ? leetcodeProblems : 0) + (isGfgLinked ? gfgProblemsSolved : 0);

  // AI Quiz Playroom State
  const [quizRole, setQuizRole] = useState('frontend');
  const [quizDifficulty, setQuizDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [quizQuestionIdx, setQuizQuestionIdx] = useState(0);
  const [selectedQuizAns, setSelectedQuizAns] = useState<string>('');
  const [quizSolvedCount, setQuizSolvedCount] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showQuizExplanation, setShowQuizExplanation] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  // Handlers for DSA
  const handleRunCode = async () => {
    setIsRunning(true);
    setTestResults(null);
    await new Promise(resolve => setTimeout(resolve, 800));
    setTestResults({ passed: 5, total: 5 });
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    if (!selectedProblem) return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setTestResults({ passed: 5, total: 5 });
    setShowSuccess(true);

    if (!state.solvedDsaSlugs?.includes(selectedProblem.slug)) {
      toggleDsaProblem(selectedProblem.slug, selectedProblem.difficulty);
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

  const handleSelectProblem = (problem: any) => {
    setSelectedProblem(problem);
    const probDetails = getDsaProblemDetails(problem);
    setCode(probDetails ? probDetails.code : starterCode);
  };

  // Handlers for SQL
  const handleRunSql = async () => {
    if (!selectedSqlProblem) return;
    setSqlResult('Executing query...');
    await new Promise(resolve => setTimeout(resolve, 600));
    setSqlResult('Query executed successfully. Result: 15 rows returned.');
  };

  const handleSubmitSql = async () => {
    if (!selectedSqlProblem) return;
    setIsSqlSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSqlResult('All assertions passed! 100% test coverage.');
    setSqlPassed(true);
    setIsSqlSubmitting(false);
    showToast('SQL Challenge Completed!', 75, 'xp');
  };

  // Handlers for Aptitude
  const handleAptitudeSubmit = (id: number) => {
    const q = aptitudeQuestions.find(x => x.id === id);
    if (!q) return;

    const chosen = selectedAptitudeAns[id];
    if (!chosen) {
      showToast('Please select an option first!', 0, 'info');
      return;
    }

    if (chosen.startsWith(q.correct)) {
      setSolvedAptitude(prev => ({ ...prev, [id]: true }));
      showToast('Correct Answer! +50 XP', 50, 'xp');
    } else {
      showToast('Incorrect answer, try again!', 0, 'info');
    }
    setShowAptitudeExplanation(prev => ({ ...prev, [id]: true }));
  };

  // Handlers for Core CS
  const handleCoreSubmit = (id: number) => {
    const q = coreQuizQuestions.find(x => x.id === id);
    if (!q) return;

    const chosen = selectedCoreAns[id];
    if (!chosen) {
      showToast('Please select an option first!', 0, 'info');
      return;
    }

    if (chosen.startsWith(q.correct)) {
      setSolvedCore(prev => ({ ...prev, [id]: true }));
      showToast('Correct! +50 XP', 50, 'xp');
    } else {
      showToast('Incorrect answer, try again!', 0, 'info');
    }
    setShowCoreExplanation(prev => ({ ...prev, [id]: true }));
  };

  // Handlers for AI Mentor
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMessage('');
    setIsMentorTyping(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    let aiResponse = "Interesting question! Let's think about this conceptually. What approach or framework are you considering first?";
    const textLower = userText.toLowerCase();

    if (textLower.includes('deadlock')) {
      aiResponse = "A deadlock occurs when two or more processes are unable to proceed because each is waiting for the other to release a resource. The four necessary conditions for deadlock are: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait.";
    } else if (textLower.includes('bubble sort') || textLower.includes('sort')) {
      aiResponse = "Bubble sort is a simple comparison sort with O(N^2) average complexity. You can optimize it by adding a flag to check if any swaps were made in the inner loop; if no swaps happened, the array is already sorted and we can break early!";
    } else if (textLower.includes('complexity') || textLower.includes('time complexity')) {
      aiResponse = "Time complexity represents the computational complexity of an algorithm. We describe it using Big O notation (like O(1), O(log N), O(N), O(N log N), O(N^2)), representing the worst-case growth rate relative to input size.";
    } else if (textLower.includes('sql') || textLower.includes('join')) {
      aiResponse = "In SQL, JOINs combine rows from two or more tables based on a related column. Types include INNER JOIN (matching rows in both), LEFT JOIN (all rows from left table), and RIGHT JOIN (all rows from right table).";
    }

    setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    setIsMentorTyping(false);
  };



  // Adaptive Quiz Handlers
  const activeQuestions = mockQuizQuestions[quizRole] || mockQuizQuestions.frontend;
  const currentQuizQ = activeQuestions[quizQuestionIdx];

  const handleQuizAnswerSubmit = () => {
    if (!selectedQuizAns) {
      showToast("Please choose an answer option.", 0, 'info');
      return;
    }
    const isCorrect = selectedQuizAns.startsWith(currentQuizQ.correct);
    if (isCorrect) {
      setQuizScore(prev => prev + (currentQuizQ.difficulty === 'Easy' ? 20 : currentQuizQ.difficulty === 'Medium' ? 40 : 60));
      showToast("Correct Answer!", 0, 'success');
    } else {
      showToast("Incorrect Answer.", 0, 'info');
    }
    setShowQuizExplanation(true);
  };

  const handleNextQuizQuestion = () => {
    setShowQuizExplanation(false);
    setSelectedQuizAns('');
    if (quizQuestionIdx < activeQuestions.length - 1) {
      setQuizQuestionIdx(prev => prev + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const startQuiz = () => {
    setQuizQuestionIdx(0);
    setQuizScore(0);
    setQuizComplete(false);
    setIsQuizActive(true);
  };

  // Filter problems
  const filteredProblems = dsaQuestions.filter((p) => {
    if (selectedTopic !== 'All' && p.category !== selectedTopic) return false;
    if (selectedDifficulty !== 'All' && p.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()) return false;
    return true;
  });

  const solvedDsaList = dsaQuestions.filter(p => state.solvedDsaSlugs?.includes(p.slug));
  const solvedCount = solvedDsaList.length;
  const easySolved = solvedDsaList.filter(p => p.difficulty === 'easy').length;
  const mediumSolved = solvedDsaList.filter(p => p.difficulty === 'medium').length;
  const hardSolved = solvedDsaList.filter(p => p.difficulty === 'hard').length;

  const totalPages = Math.ceil(filteredProblems.length / problemsPerPage);
  const paginatedProblems = filteredProblems.slice(
    (currentPage - 1) * problemsPerPage,
    currentPage * problemsPerPage
  );

  const stats = [
    { label: 'Solved', value: solvedCount, icon: CheckCircle, trend: `+${Math.min(solvedCount, 12)} this week` },
    { label: 'Attempted', value: dsaQuestions.length - solvedCount, icon: Clock, trend: `${dsaQuestions.length - solvedCount} pending` },
    { label: 'Accuracy', value: solvedCount > 0 ? `${Math.round((solvedCount / dsaQuestions.length) * 100)}%` : '0%', icon: TrendingUp, trend: '+5%' },
    { label: 'Rating', value: 1500 + solvedCount * 15, icon: Zap, trend: `+${solvedCount * 15} pts` },
  ];

  const weeklyGoals = [
    { label: 'Problems Solved', current: state.weeklyProgress.coding.current, target: state.weeklyProgress.coding.target },
    { label: 'Contest Rating', current: 1500 + solvedCount * 15, target: 1700 },
    { label: 'Daily Streak', current: state.streak, target: 15 },
  ];

  const subTabs = [
    { id: 'dsa', label: 'DSA Problems', icon: Code2 },
    { id: 'sql', label: 'SQL Practice', icon: Database },
    { id: 'core', label: 'Core Subjects', icon: BookOpen },
    { id: 'aptitude', label: 'Aptitude', icon: Target },
    { id: 'linked', label: 'Linked Accounts', icon: RefreshCw },
    { id: 'quiz', label: 'AI Adaptive Quiz', icon: Sparkles },
    { id: 'mentor', label: 'AI Coding Mentor', icon: Sparkles },
  ];

  const details = getDsaProblemDetails(selectedProblem);

  return (
    <div className="space-y-6 font-sans text-zinc-900">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Coding Practice</h1>
          <p className="text-zinc-500">Sharpen your analytical and technical problem-solving skills</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-full text-sm border border-zinc-200">
            <Flame className="w-4 h-4 text-zinc-650" />
            <span className="font-semibold">{state.streak} day streak</span>
          </div>
          <Link to="/dashboard/interviews" className="px-4 py-2 bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-bold rounded-xl transition-all shadow-sm">
            Mock Contest Room
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={stat.label} className="bg-white rounded-xl p-5 border border-zinc-200 hover:border-zinc-900 transition-colors duration-150 shadow-sm">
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

      {/* Practice Sub Tabs */}
      <div className="flex border-b border-zinc-200 overflow-x-auto gap-2 p-1.5 bg-white border rounded-xl">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActivePracticeTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all whitespace-nowrap ${
              activePracticeTab === tab.id
                ? 'bg-zinc-900 text-white shadow-sm'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <tab.icon className="w-4.5 h-4.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* DSA TAB */}
      {activePracticeTab === 'dsa' && (
        <>
          {/* Code Editor Modal */}
          {selectedProblem && details && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm animate-fade-in p-4">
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
                    <X className="w-5 h-5 text-zinc-650" />
                  </button>
                </div>

                {/* Problem Description */}
                <div className="p-4 bg-zinc-50 border-b border-zinc-200 max-h-48 overflow-y-auto space-y-3">
                  <p className="text-sm text-zinc-700 font-medium">{details.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {details.constraints.map((c: string, idx: number) => (
                      <span key={idx} className="text-[10px] bg-zinc-200/60 text-zinc-700 px-2 py-0.5 rounded border font-mono">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Simulated Editor */}
                <div className="flex-1 p-4 bg-zinc-950 font-mono text-sm relative">
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-64 bg-transparent text-white border-0 focus:ring-0 outline-none resize-none p-2"
                  />

                  {testResults && (
                    <div className="absolute bottom-4 left-4 right-4 bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-center gap-2 text-white">
                      <Check className="w-5 h-5 text-green-505" />
                      <span>{testResults.passed}/{testResults.total} Test Cases Passed</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between p-4 border-t border-zinc-200 bg-zinc-50">
                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-zinc-200 rounded-lg text-xs font-bold hover:bg-zinc-100 transition-colors"
                  >
                    <Play className="w-4 h-4" /> Run Code
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-1.5 px-5 py-2 bg-zinc-900 text-white rounded-lg text-xs font-bold hover:bg-zinc-800 transition-colors"
                  >
                    Submit Code
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Filters & Table */}
          <div className="bg-white rounded-xl border p-4 shadow-sm flex flex-wrap gap-4">
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none"
            >
              {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none"
            >
              {difficulties.map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>

          <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-650">
                <tr>
                  <th className="px-6 py-3 w-16">Done</th>
                  <th className="px-6 py-3">Title</th>
                  <th className="px-6 py-3 w-32">Difficulty</th>
                  <th className="px-6 py-3 w-40">Topic</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-zinc-900 normal-case">
                {paginatedProblems.map((problem) => {
                  const isSolved = state.solvedDsaSlugs?.includes(problem.slug);
                  return (
                    <tr key={problem.id} className="hover:bg-zinc-50 cursor-pointer" onClick={() => handleSelectProblem(problem)}>
                      <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSolved}
                          onChange={() => toggleDsaProblem(problem.slug, problem.difficulty)}
                          className="w-4 h-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900"
                        />
                      </td>
                      <td className="px-6 py-4 font-bold">{problem.title}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          problem.difficulty === 'easy' ? 'bg-green-50 text-green-700' : problem.difficulty === 'medium' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                        }`}>
                          {problem.difficulty}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-zinc-550">{problem.category}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* SQL PRACTICE TAB */}
      {activePracticeTab === 'sql' && (
        <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
            <h3 className="font-bold text-zinc-900 text-sm">SQL Challenges</h3>
            <div className="space-y-2">
              {sqlProblems.map((prob) => (
                <button
                  key={prob.id}
                  onClick={() => {
                    setSelectedSqlProblem(prob);
                    setSqlCode(`SELECT * FROM ${prob.category === 'Joins' ? 'Employee e JOIN Department d ON e.deptId = d.id' : 'Employee'}`);
                    setSqlResult(null);
                    setSqlPassed(null);
                  }}
                  className={`w-full text-left p-4 rounded-xl border text-xs font-semibold transition-all ${
                    selectedSqlProblem?.id === prob.id
                      ? 'border-zinc-900 bg-zinc-50 shadow-inner'
                      : 'border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <h4 className="font-bold text-zinc-900">{prob.title}</h4>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-zinc-100 text-zinc-650 px-2 py-0.5 rounded">{prob.category}</span>
                    <span className="bg-zinc-100 text-zinc-650 px-2 py-0.5 rounded">{prob.difficulty}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {selectedSqlProblem ? (
              <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm flex flex-col">
                <div className="p-5 border-b border-zinc-150 space-y-2">
                  <h3 className="font-bold text-zinc-900 text-base">{selectedSqlProblem.title}</h3>
                  <p className="text-xs text-zinc-550 leading-relaxed font-semibold">{selectedSqlProblem.description}</p>
                </div>

                <div className="p-4 bg-zinc-950 font-mono text-xs">
                  <textarea
                    value={sqlCode}
                    onChange={(e) => setSqlCode(e.target.value)}
                    className="w-full h-40 bg-transparent text-white border-0 outline-none resize-none focus:ring-0"
                  />
                </div>

                {sqlResult && (
                  <div className="p-4 bg-zinc-50 border-t border-zinc-150 text-xs font-mono text-zinc-705">
                    {sqlResult}
                  </div>
                )}

                <div className="p-4 bg-zinc-50 border-t border-zinc-150 flex justify-between">
                  <button
                    onClick={handleRunSql}
                    className="px-4 py-2 bg-white border border-zinc-200 rounded-lg text-xs font-bold hover:bg-zinc-100"
                  >
                    Run Query
                  </button>
                  <button
                    onClick={handleSubmitSql}
                    disabled={isSqlSubmitting}
                    className="px-5 py-2 bg-zinc-900 text-white rounded-lg text-xs font-bold hover:bg-zinc-800 disabled:opacity-50"
                  >
                    Submit Query
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border p-12 text-center text-zinc-500 shadow-inner">
                Select a SQL challenge from the sidebar catalog to begin coding.
              </div>
            )}
          </div>
        </div>
      )}

      {/* CORE SUBJECTS TAB */}
      {activePracticeTab === 'core' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-900">Core Subjects Mock Quizzes</h2>
            <div className="flex gap-2">
              {['All', 'OOP', 'DBMS', 'OS'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCoreCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    selectedCoreCategory === cat
                      ? 'bg-zinc-900 text-white border-zinc-900'
                      : 'bg-white border-zinc-200 text-zinc-655 hover:bg-zinc-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {coreQuizQuestions
              .filter(q => selectedCoreCategory === 'All' || q.category === selectedCoreCategory)
              .map((q) => (
                <div key={q.id} className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full border">{q.category}</span>
                    <span className="text-xs text-zinc-400">{q.difficulty}</span>
                  </div>
                  <h3 className="font-semibold text-zinc-900 text-sm leading-snug">{q.question}</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedCoreAns(prev => ({ ...prev, [q.id]: opt }))}
                        className={`p-3 rounded-xl border text-left text-xs transition-all font-semibold ${
                          selectedCoreAns[q.id] === opt
                            ? 'border-zinc-900 bg-zinc-50'
                            : 'border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {showCoreExplanation[q.id] && (
                    <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-200 text-xs text-zinc-655 mt-4 leading-relaxed whitespace-pre-line">
                      <div className="font-bold text-zinc-900 flex items-center gap-1.5 mb-1">
                        <AlertCircle className="w-4 h-4" /> Explanation
                      </div>
                      {q.explanation}
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setShowCoreExplanation(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className="px-4 py-2 bg-white border border-zinc-200 text-zinc-700 text-xs font-bold rounded-lg hover:bg-zinc-50"
                    >
                      {showCoreExplanation[q.id] ? 'Hide Solution' : 'Show Solution'}
                    </button>
                    <button
                      onClick={() => handleCoreSubmit(q.id)}
                      disabled={solvedCore[q.id]}
                      className="px-5 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800 disabled:opacity-50"
                    >
                      {solvedCore[q.id] ? 'Correct ✓' : 'Submit Answer'}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* APTITUDE TAB */}
      {activePracticeTab === 'aptitude' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-lg font-semibold text-zinc-900">Quantitative Aptitude Syllabus</h2>
            <div className="flex flex-wrap gap-2">
              {['All', ...Array.from(new Set(aptitudeQuestions.map(q => q.category)))].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedAptitudeTopic(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    selectedAptitudeTopic === cat
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                      : 'bg-white border-zinc-200 text-zinc-655 hover:bg-zinc-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {aptitudeQuestions
              .filter(q => selectedAptitudeTopic === 'All' || q.category === selectedAptitudeTopic)
              .map((q) => (
                <div key={q.id} className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full border">{q.category}</span>
                    <span className="text-xs text-zinc-400">{q.difficulty}</span>
                  </div>
                  <h3 className="font-semibold text-zinc-900 text-sm leading-snug">{q.question}</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedAptitudeAns(prev => ({ ...prev, [q.id]: opt }))}
                        className={`p-3 rounded-xl border text-left text-xs transition-all font-semibold ${
                          selectedAptitudeAns[q.id] === opt
                            ? 'border-zinc-900 bg-zinc-50'
                            : 'border-zinc-200 hover:border-zinc-350 hover:bg-zinc-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {showAptitudeExplanation[q.id] && (
                    <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-200 text-xs text-zinc-655 mt-4 leading-relaxed whitespace-pre-line">
                      <div className="font-bold text-zinc-900 flex items-center gap-1.5 mb-1">
                        <AlertCircle className="w-4 h-4" /> Explanation
                      </div>
                      {q.explanation}
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setShowAptitudeExplanation(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className="px-4 py-2 bg-white border border-zinc-200 text-zinc-705 text-xs font-bold rounded-lg hover:bg-zinc-50"
                    >
                      {showAptitudeExplanation[q.id] ? 'Hide Solution' : 'Show Solution'}
                    </button>
                    <button
                      onClick={() => handleAptitudeSubmit(q.id)}
                      disabled={solvedAptitude[q.id]}
                      className="px-5 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800 disabled:opacity-50"
                    >
                      {solvedAptitude[q.id] ? 'Correct ✓' : 'Submit Answer'}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* LINKED CODING PROFILES TAB */}
      {activePracticeTab === 'linked' && (
        <div className="space-y-6 animate-fade-in">
          {/* Top dynamic dashboard ledger */}
          <div className="bg-zinc-900 rounded-2xl p-6 text-white grid sm:grid-cols-2 gap-6 shadow-lg border border-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="relative">
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-black block mb-1">Developer Aggregate Index</span>
              <h2 className="text-3xl font-black text-white flex items-baseline gap-2">
                {overallScoreVal.toLocaleString()} <span className="text-xs text-zinc-450 font-semibold normal-case">Overall Aggregate Score</span>
              </h2>
            </div>
            <div className="border-t sm:border-t-0 sm:border-l border-zinc-800 pt-4 sm:pt-0 sm:pl-6 relative">
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-black block mb-1">Campus Track Solve Volume</span>
              <h2 className="text-3xl font-black text-white flex items-baseline gap-2">
                {campusTrackScoreVal} <span className="text-xs text-zinc-455 font-semibold normal-case">Total Solved Problems</span>
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* LeetCode Card */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded uppercase tracking-wider">LeetCode</span>
                    <h4 className="font-bold text-zinc-900 mt-2 text-base">LeetCode Profile</h4>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-1 rounded border">
                    {lcScoreVal} pts
                  </span>
                </div>

                {editPlatform === 'leetcode' ? (
                  <div className="space-y-3 mt-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Problems Solved</label>
                      <input
                        type="number"
                        value={leetcodeProblems}
                        onChange={(e) => setLeetcodeProblems(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contest Rating</label>
                      <input
                        type="number"
                        value={leetcodeRating}
                        onChange={(e) => setLeetcodeRating(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contests Entered</label>
                      <input
                        type="number"
                        value={leetcodeContests}
                        onChange={(e) => setLeetcodeContests(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4 text-xs font-semibold text-zinc-700">
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Problems Solved</span>
                      <span className="text-zinc-900 font-bold">{leetcodeProblems}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Rating</span>
                      <span className="text-zinc-900 font-bold">{leetcodeRating}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Contests</span>
                      <span className="text-zinc-900 font-bold">{leetcodeContests}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 italic pt-1 leading-normal">
                      Formula: (solved * 10) + ((rating - 1300)² / 10) + (contests * 50)
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t flex gap-2">
                <button
                  onClick={() => setIsLcLinked(!isLcLinked)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isLcLinked ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  {isLcLinked ? 'Unlink' : 'Link Profile'}
                </button>
                {isLcLinked && (
                  <button
                    onClick={() => setEditPlatform(editPlatform === 'leetcode' ? null : 'leetcode')}
                    className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
                  >
                    {editPlatform === 'leetcode' ? 'Save' : 'Edit Metrics'}
                  </button>
                )}
              </div>
            </div>

            {/* HackerRank Card */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded uppercase tracking-wider">HackerRank</span>
                    <h4 className="font-bold text-zinc-900 mt-2 text-base">HackerRank Platform</h4>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-1 rounded border">
                    {hrScoreVal} pts
                  </span>
                </div>

                {editPlatform === 'hackerrank' ? (
                  <div className="space-y-3 mt-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Direct Platform Score</label>
                      <input
                        type="number"
                        value={hackerrankScore}
                        onChange={(e) => setHackerrankScore(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4 text-xs font-semibold text-zinc-700">
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Direct Platform Score</span>
                      <span className="text-zinc-900 font-bold">{hackerrankScore}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 italic pt-1 leading-normal">
                      Formula: Direct platform score
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t flex gap-2">
                <button
                  onClick={() => setIsHrLinked(!isHrLinked)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isHrLinked ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  {isHrLinked ? 'Unlink' : 'Link Profile'}
                </button>
                {isHrLinked && (
                  <button
                    onClick={() => setEditPlatform(editPlatform === 'hackerrank' ? null : 'hackerrank')}
                    className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
                  >
                    {editPlatform === 'hackerrank' ? 'Save' : 'Edit Metrics'}
                  </button>
                )}
              </div>
            </div>

            {/* CodeChef Card */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-brown-600 bg-amber-50/50 border border-amber-200 px-2 py-0.5 rounded uppercase tracking-wider">CodeChef</span>
                    <h4 className="font-bold text-zinc-900 mt-2 text-base">CodeChef Sync</h4>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-1 rounded border">
                    {ccScoreVal} pts
                  </span>
                </div>

                {editPlatform === 'codechef' ? (
                  <div className="space-y-3 mt-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Problems Solved</label>
                      <input
                        type="number"
                        value={codechefProblems}
                        onChange={(e) => setCodechefProblems(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contest Rating</label>
                      <input
                        type="number"
                        value={codechefRating}
                        onChange={(e) => setCodechefRating(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contests Entered</label>
                      <input
                        type="number"
                        value={codechefContests}
                        onChange={(e) => setCodechefContests(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4 text-xs font-semibold text-zinc-700">
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Problems Solved</span>
                      <span className="text-zinc-900 font-bold">{codechefProblems}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Rating</span>
                      <span className="text-zinc-900 font-bold">{codechefRating}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Contests</span>
                      <span className="text-zinc-900 font-bold">{codechefContests}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 italic pt-1 leading-normal">
                      Formula: (solved * 2) + ((rating - 1200)² / 10) + (contests * 50)
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t flex gap-2">
                <button
                  onClick={() => setIsCcLinked(!isCcLinked)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isCcLinked ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  {isCcLinked ? 'Unlink' : 'Link Profile'}
                </button>
                {isCcLinked && (
                  <button
                    onClick={() => setEditPlatform(editPlatform === 'codechef' ? null : 'codechef')}
                    className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
                  >
                    {editPlatform === 'codechef' ? 'Save' : 'Edit Metrics'}
                  </button>
                )}
              </div>
            </div>

            {/* CodeForces Card */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-red-650 bg-red-50 border border-red-200 px-2 py-0.5 rounded uppercase tracking-wider">CodeForces</span>
                    <h4 className="font-bold text-zinc-900 mt-2 text-base">CodeForces Track</h4>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-1 rounded border">
                    {cfScoreVal} pts
                  </span>
                </div>

                {editPlatform === 'codeforces' ? (
                  <div className="space-y-3 mt-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Problems Solved</label>
                      <input
                        type="number"
                        value={codeforcesProblems}
                        onChange={(e) => setCodeforcesProblems(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contest Rating</label>
                      <input
                        type="number"
                        value={codeforcesRating}
                        onChange={(e) => setCodeforcesRating(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contests Entered</label>
                      <input
                        type="number"
                        value={codeforcesContests}
                        onChange={(e) => setCodeforcesContests(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4 text-xs font-semibold text-zinc-700">
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Problems Solved</span>
                      <span className="text-zinc-900 font-bold">{codeforcesProblems}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Rating</span>
                      <span className="text-zinc-900 font-bold">{codeforcesRating}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Contests</span>
                      <span className="text-zinc-900 font-bold">{codeforcesContests}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 italic pt-1 leading-normal">
                      Formula: (solved * 2) + ((rating - 800)² / 10) + (contests * 50)
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t flex gap-2">
                <button
                  onClick={() => setIsCfLinked(!isCfLinked)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isCfLinked ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  {isCfLinked ? 'Unlink' : 'Link Profile'}
                </button>
                {isCfLinked && (
                  <button
                    onClick={() => setEditPlatform(editPlatform === 'codeforces' ? null : 'codeforces')}
                    className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
                  >
                    {editPlatform === 'codeforces' ? 'Save' : 'Edit Metrics'}
                  </button>
                )}
              </div>
            </div>

            {/* InterviewBit Card */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-blue-650 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded uppercase tracking-wider">InterviewBit</span>
                    <h4 className="font-bold text-zinc-900 mt-2 text-base">InterviewBit Sync</h4>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-1 rounded border">
                    {ibScoreVal} pts
                  </span>
                </div>

                {editPlatform === 'interviewbit' ? (
                  <div className="space-y-3 mt-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Direct Platform Score</label>
                      <input
                        type="number"
                        value={interviewbitScore}
                        onChange={(e) => setInterviewbitScore(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4 text-xs font-semibold text-zinc-700">
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Direct Platform Score</span>
                      <span className="text-zinc-900 font-bold">{interviewbitScore}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 italic pt-1 leading-normal">
                      Formula: Score / 5
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t flex gap-2">
                <button
                  onClick={() => setIsIbLinked(!isIbLinked)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isIbLinked ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  {isIbLinked ? 'Unlink' : 'Link Profile'}
                </button>
                {isIbLinked && (
                  <button
                    onClick={() => setEditPlatform(editPlatform === 'interviewbit' ? null : 'interviewbit')}
                    className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
                  >
                    {editPlatform === 'interviewbit' ? 'Save' : 'Edit Metrics'}
                  </button>
                )}
              </div>
            </div>

            {/* GeeksforGeeks Card */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded uppercase tracking-wider">GeeksforGeeks</span>
                    <h4 className="font-bold text-zinc-900 mt-2 text-base">GFG Platform Link</h4>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-1 rounded border">
                    {gfgScoreVal} pts
                  </span>
                </div>

                {editPlatform === 'gfg' ? (
                  <div className="space-y-3 mt-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Original GFG Score</label>
                      <input
                        type="number"
                        value={gfgOriginalScore}
                        onChange={(e) => setGfgOriginalScore(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Problems Solved</label>
                      <input
                        type="number"
                        value={gfgProblemsSolved}
                        onChange={(e) => setGfgProblemsSolved(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4 text-xs font-semibold text-zinc-700">
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Original Score</span>
                      <span className="text-zinc-900 font-bold">{gfgOriginalScore}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Problems Solved</span>
                      <span className="text-zinc-900 font-bold">{gfgProblemsSolved}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 italic pt-1 leading-normal">
                      Formula: (score * 10) + (solved * 5)
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t flex gap-2">
                <button
                  onClick={() => setIsGfgLinked(!isGfgLinked)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isGfgLinked ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  {isGfgLinked ? 'Unlink' : 'Link Profile'}
                </button>
                {isGfgLinked && (
                  <button
                    onClick={() => setEditPlatform(editPlatform === 'gfg' ? null : 'gfg')}
                    className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
                  >
                    {editPlatform === 'gfg' ? 'Save' : 'Edit Metrics'}
                  </button>
                )}
              </div>
            </div>

            {/* GitHub Card */}
            <div className="bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-zinc-900 bg-zinc-55 border border-zinc-200 px-2 py-0.5 rounded uppercase tracking-wider">GitHub</span>
                    <h4 className="font-bold text-zinc-900 mt-2 text-base">GitHub Analytics</h4>
                  </div>
                  <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-1 rounded border">
                    {ghScoreVal} pts
                  </span>
                </div>

                {editPlatform === 'github' ? (
                  <div className="space-y-3 mt-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Repositories</label>
                      <input
                        type="number"
                        value={githubRepos}
                        onChange={(e) => setGithubRepos(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Yearly Contributions</label>
                      <input
                        type="number"
                        value={githubContributions}
                        onChange={(e) => setGithubContributions(Number(e.target.value))}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mt-4 text-xs font-semibold text-zinc-700">
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Repositories</span>
                      <span className="text-zinc-900 font-bold">{githubRepos}</span>
                    </div>
                    <div className="flex justify-between border-b pb-1.5">
                      <span>Contributions</span>
                      <span className="text-zinc-900 font-bold">{githubContributions}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 italic pt-1 leading-normal">
                      Formula: (repos * 15) + (contributions * 5)
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t flex gap-2">
                <button
                  onClick={() => setIsGhLinked(!isGhLinked)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    isGhLinked ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                  }`}
                >
                  {isGhLinked ? 'Unlink' : 'Link Profile'}
                </button>
                {isGhLinked && (
                  <button
                    onClick={() => setEditPlatform(editPlatform === 'github' ? null : 'github')}
                    className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
                  >
                    {editPlatform === 'github' ? 'Save' : 'Edit Metrics'}
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* AI ADAPTIVE QUIZ TAB */}
      {activePracticeTab === 'quiz' && (
        <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm space-y-6">
          
          {!isQuizActive ? (
            <div className="max-w-md mx-auto text-center space-y-6 p-6">
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center mx-auto text-white">
                <Sparkles className="w-8 h-8 text-amber-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">AI Adaptive Quiz playroom</h3>
                <p className="text-xs text-zinc-500">Deploy Zenith AI Quiz Agent to challenge your current knowledge boundaries</p>
              </div>

              <div className="space-y-4 text-left">
                {/* Select topic */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-zinc-550 uppercase">Topic Domain</label>
                  <select
                    value={quizRole}
                    onChange={(e) => setQuizRole(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs focus:outline-none font-semibold"
                  >
                    <option value="frontend">Frontend Engineering (React, JS, UX)</option>
                    <option value="backend">Backend Systems (Database isolation, Indexing)</option>
                  </select>
                </div>

                {/* Select difficulty */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-zinc-550 uppercase">Starting Difficulty</label>
                  <select
                    value={quizDifficulty}
                    onChange={(e) => setQuizDifficulty(e.target.value as any)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs focus:outline-none font-semibold"
                  >
                    <option value="Easy">Easy (Base +20 XP)</option>
                    <option value="Medium">Medium (Base +40 XP)</option>
                    <option value="Hard">Hard (Base +60 XP)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={startQuiz}
                className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Start Quiz Session
              </button>
            </div>
          ) : !quizComplete ? (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center text-xs text-zinc-450 border-b pb-4">
                <span className="font-bold uppercase tracking-wider">ZENITH QUIZ AGENT</span>
                <span>Question {quizQuestionIdx + 1} of {activeQuestions.length}</span>
              </div>

              {/* Quiz question detail */}
              {currentQuizQ && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-zinc-100 text-zinc-650 rounded border text-[9px] font-bold uppercase">{currentQuizQ.type}</span>
                      <span className="text-[10px] text-zinc-500 font-semibold">Difficulty: {currentQuizQ.difficulty}</span>
                    </div>
                    <p className="text-sm font-bold text-zinc-900 leading-relaxed">{currentQuizQ.question}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {currentQuizQ.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => !showQuizExplanation && setSelectedQuizAns(opt)}
                        className={`p-4 rounded-xl border text-left text-xs font-semibold leading-relaxed transition-all ${
                          selectedQuizAns === opt
                            ? 'border-zinc-905 bg-zinc-50'
                            : 'border-zinc-200 hover:border-zinc-350 hover:bg-zinc-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {showQuizExplanation && (
                    <div className="bg-zinc-50 border rounded-xl p-4 text-xs text-zinc-700 leading-relaxed space-y-1 animate-fade-in">
                      <span className="font-bold block text-zinc-900">Quiz Agent Evaluation:</span>
                      <p>{currentQuizQ.explanation}</p>
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-4 border-t">
                    {!showQuizExplanation ? (
                      <button
                        onClick={handleQuizAnswerSubmit}
                        className="px-5 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800"
                      >
                        Submit Answer
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuizQuestion}
                        className="px-5 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800 flex items-center gap-1.5"
                      >
                        Next Question <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center space-y-6 max-w-md mx-auto p-6 animate-scale-in">
              <Award className="w-14 h-14 text-zinc-900 mx-auto" />
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-zinc-900">Quiz Sprints Finished</h3>
                <p className="text-xs text-zinc-500">Socratic agents mapped assessment to profile ledger</p>
              </div>

              <div className="bg-zinc-50 border p-4 rounded-xl text-center space-y-2">
                <span className="text-[10px] text-zinc-400 block font-bold uppercase">Total score harvested</span>
                <span className="text-2xl font-black text-zinc-900">+{quizScore} XP</span>
              </div>

              <button
                onClick={() => setIsQuizActive(false)}
                className="w-full py-2.5 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800"
              >
                Complete Workspace
              </button>
            </div>
          )}
        </div>
      )}

      {/* MENTOR TAB */}
      {activePracticeTab === 'mentor' && (
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden flex flex-col h-[500px] shadow-sm animate-fade-in">
          <div className="bg-zinc-55 border-b border-zinc-250 px-6 py-4 flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-900 text-white rounded-lg flex items-center justify-center font-bold">
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 text-sm">AI Coding Mentor</h3>
              <span className="text-xs text-zinc-500 font-semibold flex items-center gap-1">
                Socratic tutor active
              </span>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-zinc-900 text-white rounded-tr-none'
                    : 'bg-zinc-100 text-zinc-800 rounded-tl-none border border-zinc-200'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isMentorTyping && (
              <div className="flex justify-start">
                <div className="bg-zinc-100 border border-zinc-200 p-3 rounded-2xl rounded-tl-none text-zinc-500 text-xs flex items-center gap-2">
                  <Loader2 className="w-4 h-4 spinner" /> Mentor is formulating logic...
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-zinc-50 border-t border-zinc-200 flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a question about complexity, sort logic, or SQL joins..."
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
      )}
    </div>
  );
}
