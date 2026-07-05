import { useState, useEffect } from 'react';
import { Trophy, Medal, Star, Search, Award, Sparkles, Filter, ChevronLeft, ChevronRight, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';
import { supabase } from '../../lib/supabase';

interface StudentLeaderboardUser {
  uid: string;
  name: string;
  avatar: string;
  college: string;
  branch: string;
  graduationYear: string;
  overallScore: number;
  leetcode: number;
  codeforces: number;
  codechef: number;
  hackerrank: number;
  interviewbit: number;
  geeksforgeeks: number;
  github: number;
  totalProblems: number;
  lastUpdated: string;
  isCurrentUser: boolean;
}

const mockStudentsList = [
  { uid: 'stu_1', name: 'Priya Sharma', college: 'IIT Delhi', branch: 'Computer Science', graduationYear: '2026', leetcode: 2800, codeforces: 1200, codechef: 800, hackerrank: 400, interviewbit: 600, geeksforgeeks: 900, github: 450, totalProblems: 542, lastUpdated: new Date(Date.now() - 5 * 60000).toISOString() },
  { uid: 'stu_2', name: 'Amit Patel', college: 'IIT Bombay', branch: 'Computer Science', graduationYear: '2025', leetcode: 1950, codeforces: 1550, codechef: 600, hackerrank: 350, interviewbit: 450, geeksforgeeks: 800, github: 300, totalProblems: 445, lastUpdated: new Date(Date.now() - 15 * 60000).toISOString() },
  { uid: 'stu_3', name: 'Sneha Reddy', college: 'BITS Pilani', branch: 'Electrical Engineering', graduationYear: '2026', leetcode: 1200, codeforces: 800, codechef: 1100, hackerrank: 300, interviewbit: 350, geeksforgeeks: 500, github: 250, totalProblems: 312, lastUpdated: new Date(Date.now() - 40 * 60000).toISOString() },
  { uid: 'stu_4', name: 'Vikram Singh', college: 'NIT Trichy', branch: 'Information Technology', graduationYear: '2027', leetcode: 800, codeforces: 1150, codechef: 400, hackerrank: 250, interviewbit: 300, geeksforgeeks: 400, github: 180, totalProblems: 280, lastUpdated: new Date(Date.now() - 120 * 60000).toISOString() },
  { uid: 'stu_5', name: 'Ananya Iyer', college: 'IIT Bangalore', branch: 'Computer Science', graduationYear: '2026', leetcode: 1100, codeforces: 600, codechef: 900, hackerrank: 200, interviewbit: 250, geeksforgeeks: 450, github: 220, totalProblems: 265, lastUpdated: new Date(Date.now() - 180 * 60000).toISOString() },
];

export function Leaderboard() {
  const { state, showToast } = useUserContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('All');
  const [branchFilter, setBranchFilter] = useState('All');
  const [gradYearFilter, setGradYearFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'overallScore' | 'totalProblems' | 'leetcode' | 'codeforces' | 'codechef' | 'hackerrank' | 'interviewbit' | 'geeksforgeeks' | 'github'>('overallScore');
  
  const [leaderboard, setLeaderboard] = useState<StudentLeaderboardUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const allStudentsMap = new Map<string, StudentLeaderboardUser>();

      // 1. Get from Supabase profiles
      try {
        const { data: profiles } = await supabase
          .from('profiles')
          .select('*')
          .eq('role', 'student');
          
        if (profiles) {
          profiles.forEach((p) => {
            const stats = p.coding_profiles_data || {};
            
            const leetcode = stats.leetcode?.stats || {};
            const geeksforgeeks = stats.geeksforgeeks?.stats || {};
            const interviewbit = stats.interviewbit?.stats || {};
            const hackerrank = stats.hackerrank?.stats || {};
            const codeforces = stats.codeforces?.stats || {};
            const codechef = stats.codechef?.stats || {};
            const github = stats.github?.stats || {};

            const lp = Math.round((leetcode.solved || 0) * 10 + Math.pow(Math.max(0, (leetcode.contestRating || 0) - 1300), 2) / 10 + (leetcode.contests || 0) * 50);
            const cfp = Math.round((codeforces.solved || 0) * 2 + Math.pow(Math.max(0, (codeforces.rating || 0) - 800), 2) / 10 + (codeforces.contests || 0) * 50);
            const ccp = Math.round((codechef.solved || 0) * 2 + Math.pow(Math.max(0, (codechef.rating || 0) - 1200), 2) / 10 + (codechef.contests || 0) * 50);
            const hrp = Math.round(hackerrank.score || 0);
            const gfgp = Math.round((geeksforgeeks.originalScore || 0) * 10 + (geeksforgeeks.problemsSolved || 0) * 5);
            const ibp = Math.round((interviewbit.score || 0) / 5);
            const ghp = Math.round((github.publicRepos || 0) * 15 + (github.contributions || 0) * 5);

            const overallScore = lp + cfp + ccp + hrp + gfgp + ibp + ghp;
            const totalProblems = (leetcode.solved || 0) + (codeforces.solved || 0) + (codechef.solved || 0) + (hackerrank.problemsSolved || 0) + (interviewbit.problemsSolved || 0) + (geeksforgeeks.problemsSolved || 0);

            const email = p.email || '';
            const lastUpdList = [stats.leetcode?.lastUpdated, stats.codeforces?.lastUpdated, stats.codechef?.lastUpdated, stats.hackerrank?.lastUpdated, stats.geeksforgeeks?.lastUpdated, stats.interviewbit?.lastUpdated, stats.github?.lastUpdated].filter(Boolean);
            const lastUpdated = lastUpdList.length > 0 ? lastUpdList.sort().pop() : p.updated_at || new Date().toISOString();

            allStudentsMap.set(email.toLowerCase(), {
              uid: p.id || email,
              name: `${p.first_name || 'Anonymous'} ${p.last_name || ''}`.trim(),
              avatar: p.first_name ? p.first_name.charAt(0).toUpperCase() : 'U',
              college: p.education_level || 'IIT Delhi',
              branch: 'Computer Science',
              graduationYear: '2026',
              overallScore,
              leetcode: lp,
              codeforces: cfp,
              codechef: ccp,
              hackerrank: hrp,
              interviewbit: ibp,
              geeksforgeeks: gfgp,
              github: ghp,
              totalProblems,
              lastUpdated,
              isCurrentUser: email.toLowerCase() === state.userEmail?.toLowerCase()
            });
          });
        }
      } catch (err) {
        console.warn("Supabase fetch failed, relying on local storage DB:", err);
      }

      // 2. Hydrate from Local Storage Database
      try {
        const storedDb = localStorage.getItem('talentsphere_users_database');
        if (storedDb) {
          const users = JSON.parse(storedDb);
          users.forEach((u: any) => {
            if (u.role === 'student') {
              const stats = u.codingProfiles || {};
              const leetcode = stats.leetcode?.stats || {};
              const geeksforgeeks = stats.geeksforgeeks?.stats || {};
              const interviewbit = stats.interviewbit?.stats || {};
              const hackerrank = stats.hackerrank?.stats || {};
              const codeforces = stats.codeforces?.stats || {};
              const codechef = stats.codechef?.stats || {};
              const github = stats.github?.stats || {};

              const lp = Math.round((leetcode.solved || 0) * 10 + Math.pow(Math.max(0, (leetcode.contestRating || 0) - 1300), 2) / 10 + (leetcode.contests || 0) * 50);
              const cfp = Math.round((codeforces.solved || 0) * 2 + Math.pow(Math.max(0, (codeforces.rating || 0) - 800), 2) / 10 + (codeforces.contests || 0) * 50);
              const ccp = Math.round((codechef.solved || 0) * 2 + Math.pow(Math.max(0, (codechef.rating || 0) - 1200), 2) / 10 + (codechef.contests || 0) * 50);
              const hrp = Math.round(hackerrank.score || 0);
              const gfgp = Math.round((geeksforgeeks.originalScore || 0) * 10 + (geeksforgeeks.problemsSolved || 0) * 5);
              const ibp = Math.round((interviewbit.score || 0) / 5);
              const ghp = Math.round((github.publicRepos || 0) * 15 + (github.contributions || 0) * 5);

              const overallScore = lp + cfp + ccp + hrp + gfgp + ibp + ghp;
              const totalProblems = (leetcode.solved || 0) + (codeforces.solved || 0) + (codechef.solved || 0) + (hackerrank.problemsSolved || 0) + (interviewbit.problemsSolved || 0) + (geeksforgeeks.problemsSolved || 0);

              const email = u.email || '';
              const lastUpdList = [stats.leetcode?.lastUpdated, stats.codeforces?.lastUpdated, stats.codechef?.lastUpdated, stats.hackerrank?.lastUpdated, stats.geeksforgeeks?.lastUpdated, stats.interviewbit?.lastUpdated, stats.github?.lastUpdated].filter(Boolean);
              const lastUpdated = lastUpdList.length > 0 ? lastUpdList.sort().pop() : u.createdAt || new Date().toISOString();

              allStudentsMap.set(email.toLowerCase(), {
                uid: u.uid || email,
                name: u.name || 'Student User',
                avatar: u.name ? u.name.charAt(0).toUpperCase() : 'S',
                college: u.college || 'IIT Bangalore',
                branch: u.branch || 'Computer Science',
                graduationYear: u.graduationYear || '2026',
                overallScore: overallScore || u.leaderboardScore || 0,
                leetcode: lp,
                codeforces: cfp,
                codechef: ccp,
                hackerrank: hrp,
                interviewbit: ibp,
                geeksforgeeks: gfgp,
                github: ghp,
                totalProblems: totalProblems || u.problemsSolved || 0,
                lastUpdated,
                isCurrentUser: email.toLowerCase() === state.userEmail?.toLowerCase()
              });
            }
          });
        }
      } catch (e) {}

      // 3. Fallback mock entries if no users exist
      mockStudentsList.forEach(mock => {
        const mockKey = `${mock.name.replace(/\s+/g, '').toLowerCase()}@talentsphere.io`;
        if (!allStudentsMap.has(mockKey)) {
          const lp = mock.leetcode;
          const cfp = mock.codeforces;
          const ccp = mock.codechef;
          const hrp = mock.hackerrank;
          const ibp = mock.interviewbit;
          const gfgp = mock.geeksforgeeks;
          const ghp = mock.github;
          const overallScore = lp + cfp + ccp + hrp + ibp + gfgp + ghp;

          allStudentsMap.set(mockKey, {
            uid: mock.uid,
            name: mock.name,
            avatar: mock.name.charAt(0),
            college: mock.college,
            branch: mock.branch,
            graduationYear: mock.graduationYear,
            overallScore,
            leetcode: lp,
            codeforces: cfp,
            codechef: ccp,
            hackerrank: hrp,
            interviewbit: ibp,
            geeksforgeeks: gfgp,
            github: ghp,
            totalProblems: mock.totalProblems,
            lastUpdated: mock.lastUpdated,
            isCurrentUser: false
          });
        }
      });

      // 4. Inject current student if not already present
      if (state.isAuthenticated && state.role === 'student' && state.userEmail) {
        const myKey = state.userEmail.toLowerCase();
        
        // Calculate points dynamically
        const leetcode = state.codingProfiles?.leetcode?.stats || {};
        const geeksforgeeks = state.codingProfiles?.geeksforgeeks?.stats || {};
        const interviewbit = state.codingProfiles?.interviewbit?.stats || {};
        const hackerrank = state.codingProfiles?.hackerrank?.stats || {};
        const codeforces = state.codingProfiles?.codeforces?.stats || {};
        const codechef = state.codingProfiles?.codechef?.stats || {};
        const github = state.codingProfiles?.github?.stats || {};

        const lp = Math.round((leetcode.solved || 0) * 10 + Math.pow(Math.max(0, (leetcode.contestRating || 0) - 1300), 2) / 10 + (leetcode.contests || 0) * 50);
        const cfp = Math.round((codeforces.solved || 0) * 2 + Math.pow(Math.max(0, (codeforces.rating || 0) - 800), 2) / 10 + (codeforces.contests || 0) * 50);
        const ccp = Math.round((codechef.solved || 0) * 2 + Math.pow(Math.max(0, (codechef.rating || 0) - 1200), 2) / 10 + (codechef.contests || 0) * 50);
        const hrp = Math.round(hackerrank.score || 0);
        const gfgp = Math.round((geeksforgeeks.originalScore || 0) * 10 + (geeksforgeeks.problemsSolved || 0) * 5);
        const ibp = Math.round((interviewbit.score || 0) / 5);
        const ghp = Math.round((github.publicRepos || 0) * 15 + (github.contributions || 0) * 5);

        const overallScore = lp + cfp + ccp + hrp + gfgp + ibp + ghp;
        const totalProblems = (leetcode.solved || 0) + (codeforces.solved || 0) + (codechef.solved || 0) + (hackerrank.problemsSolved || 0) + (interviewbit.problemsSolved || 0) + (geeksforgeeks.problemsSolved || 0);

        allStudentsMap.set(myKey, {
          uid: state.uid || 'current_user',
          name: state.name || 'You',
          avatar: state.name ? state.name.charAt(0).toUpperCase() : 'Y',
          college: state.college || 'IIT Bangalore',
          branch: state.branch || 'Computer Science',
          graduationYear: state.graduationYear || '2026',
          overallScore: overallScore || state.leaderboardScore || 0,
          leetcode: lp,
          codeforces: cfp,
          codechef: ccp,
          hackerrank: hrp,
          interviewbit: ibp,
          geeksforgeeks: gfgp,
          github: ghp,
          totalProblems: totalProblems || state.problemsSolved || 0,
          lastUpdated: new Date().toISOString(),
          isCurrentUser: true
        });
      }

      // Convert map to array and sort
      const mergedList = Array.from(allStudentsMap.values());
      setLeaderboard(mergedList);
    } catch (e) {
      showToast('Error syncing Campus Leaderboard', 0, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [state.userEmail, state.leaderboardScore, state.problemsSolved, state.name, state.college]);

  // Extract unique filter sets from leaderboard
  const uniqueColleges = Array.from(new Set(leaderboard.map(u => u.college))).filter(Boolean);
  const uniqueBranches = Array.from(new Set(leaderboard.map(u => u.branch))).filter(Boolean);
  const uniqueYears = Array.from(new Set(leaderboard.map(u => u.graduationYear))).filter(Boolean);

  // Apply filters, search and sorting (Pre-ranked globally to preserve true positions)
  const rankedList = [...leaderboard]
    .sort((a, b) => b[sortBy] - a[sortBy])
    .map((user, idx) => ({
      ...user,
      rank: idx + 1
    }));

  const processedList = rankedList.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.college.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCollege = collegeFilter === 'All' || u.college === collegeFilter;
    const matchBranch = branchFilter === 'All' || u.branch === branchFilter;
    const matchYear = gradYearFilter === 'All' || u.graduationYear === gradYearFilter;
    return matchSearch && matchCollege && matchBranch && matchYear;
  });

  // Pagination logic
  const totalPages = Math.ceil(processedList.length / itemsPerPage) || 1;
  const paginatedList = processedList.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Avatar helper
  const getAvatarColor = (initial: string) => {
    const val = initial.charCodeAt(0) % 4;
    if (val === 0) return 'from-blue-500 to-indigo-500';
    if (val === 1) return 'from-purple-500 to-pink-500';
    if (val === 2) return 'from-emerald-500 to-teal-500';
    return 'from-amber-500 to-orange-500';
  };

  const formatLastUpdatedTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const diffMs = Date.now() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins} mins ago`;
      const diffHrs = Math.floor(diffMins / 60);
      if (diffHrs < 24) return `${diffHrs} hrs ago`;
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    } catch {
      return '1 min ago';
    }
  };

  const topThree = processedList.slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Campus Leaderboard</h1>
          <p className="text-zinc-500 text-sm mt-1">See how you rank against peers across linked coding platform ledgers</p>
        </div>
        <button
          onClick={fetchUsers}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Sync Leaderboard
        </button>
      </div>

      {/* Top 3 Podium Cards */}
      {topThree.length >= 3 && currentPage === 1 && (
        <div className="grid md:grid-cols-3 gap-6 items-end max-w-4xl mx-auto pt-6">
          {/* Rank 2 Card (Second Place) */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 text-center shadow-sm relative md:order-1 flex flex-col items-center">
            <div className="absolute -top-6 w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border-2 border-slate-300 shadow-md">
              <Medal className="w-6 h-6 text-slate-500" />
            </div>
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getAvatarColor(topThree[1].avatar)} text-white flex items-center justify-center text-xl font-black shadow-md mt-2`}>
              {topThree[1].avatar}
            </div>
            <h3 className="font-extrabold text-zinc-900 text-sm mt-4">{topThree[1].name}</h3>
            <span className="text-[10px] text-zinc-500 font-bold block">{topThree[1].college}</span>
            <div className="mt-4 flex items-center gap-1 text-zinc-800 bg-zinc-50 border px-3 py-1 rounded-full text-xs font-black">
              {topThree[1].overallScore.toLocaleString()} <span className="text-[9px] text-zinc-400 font-semibold">PTS</span>
            </div>
          </div>

          {/* Rank 1 Card (Winner) */}
          <div className="bg-white border-2 border-amber-300 rounded-2xl p-8 text-center shadow-lg relative md:order-2 scale-105 flex flex-col items-center ring-4 ring-amber-100/50">
            <div className="absolute -top-7 w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center border-2 border-amber-400 shadow-lg">
              <Trophy className="w-8 h-8 text-amber-600 fill-current" />
            </div>
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${getAvatarColor(topThree[0].avatar)} text-white flex items-center justify-center text-2xl font-black shadow-lg mt-2`}>
              {topThree[0].avatar}
            </div>
            <h3 className="font-black text-zinc-900 text-base mt-4">{topThree[0].name}</h3>
            <span className="text-xs text-zinc-500 font-bold block">{topThree[0].college}</span>
            <div className="mt-4 flex items-center gap-1 text-amber-800 bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-full text-sm font-black shadow-xs">
              {topThree[0].overallScore.toLocaleString()} <span className="text-[10px] text-amber-600 font-bold">PTS</span>
            </div>
          </div>

          {/* Rank 3 Card (Third Place) */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 text-center shadow-sm relative md:order-3 flex flex-col items-center">
            <div className="absolute -top-6 w-12 h-12 rounded-full bg-amber-100/30 flex items-center justify-center border-2 border-amber-700/40 shadow-md">
              <Medal className="w-6 h-6 text-amber-700" />
            </div>
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getAvatarColor(topThree[2].avatar)} text-white flex items-center justify-center text-xl font-black shadow-md mt-2`}>
              {topThree[2].avatar}
            </div>
            <h3 className="font-extrabold text-zinc-900 text-sm mt-4">{topThree[2].name}</h3>
            <span className="text-[10px] text-zinc-500 font-bold block">{topThree[2].college}</span>
            <div className="mt-4 flex items-center gap-1 text-zinc-800 bg-zinc-50 border px-3 py-1 rounded-full text-xs font-black">
              {topThree[2].overallScore.toLocaleString()} <span className="text-[9px] text-zinc-400 font-semibold">PTS</span>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Table Container */}
      <div className="space-y-4 max-w-7xl mx-auto">
        
        {/* Dynamic Filters panel */}
        <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="flex-1 flex items-center gap-3 px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                placeholder="Search students by name or college..."
                className="w-full bg-transparent text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none font-semibold"
              />
            </div>

            {/* Sort Filter Selector */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-zinc-400 shrink-0" />
              <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-700 focus:outline-none"
              >
                <option value="overallScore">Overall PTS Score</option>
                <option value="totalProblems">Total Solved Problems</option>
                <option value="leetcode">LeetCode Score</option>
                <option value="geeksforgeeks">GeeksforGeeks Score</option>
                <option value="interviewbit">InterviewBit Score</option>
                <option value="hackerrank">HackerRank Score</option>
                <option value="codeforces">Codeforces Score</option>
                <option value="codechef">CodeChef Score</option>
                <option value="github">GitHub Score</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t pt-4 border-zinc-100">
            {/* College dropdown */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">College</label>
              <select
                value={collegeFilter}
                onChange={(e) => { setCollegeFilter(e.target.value); setCurrentPage(1); }}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-700 focus:outline-none"
              >
                <option value="All">All Colleges</option>
                {uniqueColleges.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Branch dropdown */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">Branch</label>
              <select
                value={branchFilter}
                onChange={(e) => { setBranchFilter(e.target.value); setCurrentPage(1); }}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-700 focus:outline-none"
              >
                <option value="All">All Branches</option>
                {uniqueBranches.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Graduation Year dropdown */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">Graduation Year</label>
              <select
                value={gradYearFilter}
                onChange={(e) => { setGradYearFilter(e.target.value); setCurrentPage(1); }}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-700 focus:outline-none"
              >
                <option value="All">All Years</option>
                {uniqueYears.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1200px]">
              <thead className="bg-zinc-50 border-b border-zinc-200">
                <tr>
                  <th className="px-5 py-3.5 text-left text-[10px] font-bold text-zinc-450 uppercase tracking-wider w-16">Rank</th>
                  <th className="px-5 py-3.5 text-left text-[10px] font-bold text-zinc-450 uppercase tracking-wider">Student Name</th>
                  <th className="px-5 py-3.5 text-left text-[10px] font-bold text-zinc-450 uppercase tracking-wider">College</th>
                  <th className="px-5 py-3.5 text-center text-[10px] font-bold text-zinc-450 uppercase tracking-wider bg-zinc-100/50">Overall Score</th>
                  <th className="px-4 py-3.5 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">LeetCode</th>
                  <th className="px-4 py-3.5 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Codeforces</th>
                  <th className="px-4 py-3.5 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">CodeChef</th>
                  <th className="px-4 py-3.5 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">HackerRank</th>
                  <th className="px-4 py-3.5 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">InterviewBit</th>
                  <th className="px-4 py-3.5 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">GFG</th>
                  <th className="px-4 py-3.5 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-wider">GitHub</th>
                  <th className="px-5 py-3.5 text-center text-[10px] font-bold text-zinc-450 uppercase tracking-wider">Total Solved</th>
                  <th className="px-5 py-3.5 text-right text-[10px] font-bold text-zinc-450 uppercase tracking-wider">Last Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {paginatedList.map((user) => (
                  <tr
                    key={user.uid}
                    className={`hover:bg-zinc-50/50 transition-colors ${
                      user.isCurrentUser ? 'bg-indigo-50/20 font-semibold border-l-4 border-indigo-600' : ''
                    }`}
                  >
                    <td className="px-5 py-4 text-sm font-bold text-zinc-600">
                      <span className="flex items-center gap-1.5">
                        {user.rank <= 3 ? (
                          <Award className={`w-4.5 h-4.5 ${
                            user.rank === 1 ? 'text-amber-500' : user.rank === 2 ? 'text-slate-400' : 'text-amber-700'
                          }`} />
                        ) : (
                          `#${user.rank}`
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-4 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(user.avatar)} text-white flex items-center justify-center text-xs font-black shadow-xs shrink-0`}>
                        {user.avatar}
                      </div>
                      <div>
                        <span className="text-zinc-900 block text-xs font-bold">{user.name}</span>
                        {user.isCurrentUser && (
                          <span className="text-[7.5px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.2 rounded uppercase block w-max mt-0.5">
                            You
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-zinc-500">{user.college}</td>
                    <td className="px-5 py-4 text-center text-xs font-black text-zinc-900 bg-zinc-50/50">
                      {user.overallScore.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-center text-xs font-semibold text-zinc-650">{user.leetcode}</td>
                    <td className="px-4 py-4 text-center text-xs font-semibold text-zinc-650">{user.codeforces}</td>
                    <td className="px-4 py-4 text-center text-xs font-semibold text-zinc-650">{user.codechef}</td>
                    <td className="px-4 py-4 text-center text-xs font-semibold text-zinc-650">{user.hackerrank}</td>
                    <td className="px-4 py-4 text-center text-xs font-semibold text-zinc-650">{user.interviewbit}</td>
                    <td className="px-4 py-4 text-center text-xs font-semibold text-zinc-650">{user.geeksforgeeks}</td>
                    <td className="px-4 py-4 text-center text-xs font-semibold text-zinc-650">{user.github}</td>
                    <td className="px-5 py-4 text-center text-xs font-bold text-zinc-700">{user.totalProblems}</td>
                    <td className="px-5 py-4 text-right text-xs font-mono text-zinc-400">
                      {formatLastUpdatedTime(user.lastUpdated)}
                    </td>
                  </tr>
                ))}
                {paginatedList.length === 0 && (
                  <tr>
                    <td colSpan={13} className="px-5 py-12 text-center text-xs text-zinc-400 font-semibold">
                      No matching student profiles found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="bg-zinc-50 px-5 py-4 border-t border-zinc-200 flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-semibold">
                Showing Page <span className="font-bold text-zinc-700">{currentPage}</span> of <span className="font-bold text-zinc-700">{totalPages}</span> ({processedList.length} total students)
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-1.5 bg-white border border-zinc-200 hover:bg-zinc-50 disabled:opacity-50 rounded-lg text-zinc-600 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-1.5 bg-white border border-zinc-200 hover:bg-zinc-50 disabled:opacity-50 rounded-lg text-zinc-600 transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
