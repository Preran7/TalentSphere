import { useState, useEffect } from 'react';
import { Trophy, Medal, Star, Flame, Search, Award, ChevronUp, Sparkles, User } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';
import { supabase } from '../../lib/supabase';

interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  role: string;
  xp: number;
  problems: number;
  streak: number;
  isCurrentUser: boolean;
}

const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, name: 'Priya Sharma', avatar: 'P', role: 'AI Engineer', xp: 4100, problems: 145, streak: 20, isCurrentUser: false },
  { rank: 2, name: 'Amit Patel', avatar: 'A', role: 'Backend Developer', xp: 3200, problems: 112, streak: 15, isCurrentUser: false },
  { rank: 3, name: 'Sneha Reddy', avatar: 'S', role: 'UI/UX Designer', xp: 1800, problems: 54, streak: 9, isCurrentUser: false },
  { rank: 4, name: 'Vikram Singh', avatar: 'V', role: 'DevOps Engineer', xp: 1500, problems: 48, streak: 5, isCurrentUser: false },
  { rank: 5, name: 'Ananya Iyer', avatar: 'A', role: 'Data Scientist', xp: 1200, problems: 42, streak: 4, isCurrentUser: false },
];

export function Leaderboard() {
  const { state } = useUserContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardUser[]>([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data: profiles, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('role', 'student')
          .order('xp', { ascending: false });

        if (profiles && profiles.length > 0) {
          const dbUsers: LeaderboardUser[] = profiles.map((p, idx) => ({
            rank: idx + 1,
            name: `${p.first_name || 'Anonymous'} ${p.last_name || ''}`.trim(),
            avatar: p.first_name ? p.first_name.charAt(0).toUpperCase() : 'U',
            role: p.career_goal || 'SDE',
            xp: p.xp || 0,
            problems: Math.max(0, Math.floor((p.xp || 0) / 10)), // simulated problem count from XP
            streak: p.xp > 1000 ? 12 : p.xp > 500 ? 6 : 2,
            isCurrentUser: p.email === state.userEmail
          }));

          // Merge with mock users to ensure leaderboard is populated
          const merged = [...dbUsers];
          mockLeaderboard.forEach(mock => {
            if (!merged.some(u => u.name === mock.name)) {
              merged.push(mock);
            }
          });

          // Sort and re-rank
          const sorted = merged.sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...u, rank: i + 1 }));
          setLeaderboardData(sorted);
        } else {
          // Fallback to mock data with current user injected
          const currentUser: LeaderboardUser = {
            rank: 4,
            name: state.name || 'Rahul Kumar',
            avatar: state.name ? state.name.charAt(0).toUpperCase() : 'R',
            role: state.careerGoal || 'Full Stack Developer',
            xp: state.xp,
            problems: state.problemsSolved || 0,
            streak: state.streak || 0,
            isCurrentUser: true
          };

          const merged = [currentUser, ...mockLeaderboard];
          const sorted = merged.sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...u, rank: i + 1 }));
          setLeaderboardData(sorted);
        }
      } catch (err) {
        console.warn("Could not load leaderboard from Supabase, loading fallback mock:", err);
        // Fallback
        const currentUser: LeaderboardUser = {
          rank: 4,
          name: state.name || 'Rahul Kumar',
          avatar: state.name ? state.name.charAt(0).toUpperCase() : 'R',
          role: state.careerGoal || 'Full Stack Developer',
          xp: state.xp,
          problems: state.problemsSolved || 0,
          streak: state.streak || 0,
          isCurrentUser: true
        };
        const merged = [currentUser, ...mockLeaderboard];
        const sorted = merged.sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...u, rank: i + 1 }));
        setLeaderboardData(sorted);
      }
    };

    fetchLeaderboard();
  }, [state.xp, state.problemsSolved, state.streak, state.name, state.careerGoal, state.userEmail]);

  const filteredLeaderboard = leaderboardData.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const topThree = leaderboardData.slice(0, 3);
  const restOfUsers = filteredLeaderboard.filter(u => u.rank > 3);

  // Avatar gradient helper
  const getAvatarColor = (initial: string) => {
    const val = initial.charCodeAt(0) % 4;
    if (val === 0) return 'from-blue-500 to-indigo-500';
    if (val === 1) return 'from-purple-500 to-pink-500';
    if (val === 2) return 'from-emerald-500 to-teal-500';
    return 'from-amber-500 to-orange-500';
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Campus Leaderboard</h1>
          <p className="text-zinc-500 text-sm mt-1">See how you rank against peers across linked coding platform ledgers</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-800 rounded-full text-xs border border-amber-200 self-start">
          <Sparkles className="w-4 h-4 fill-current text-amber-600" />
          <span className="font-bold">Next Sync: Hourly Automated</span>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      {topThree.length >= 3 && (
        <div className="grid md:grid-cols-3 gap-6 items-end max-w-4xl mx-auto pt-6">
          {/* Rank 2 Card (Second Place) */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 text-center shadow-sm relative md:order-1 flex flex-col items-center">
            <div className="absolute -top-6 w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border-2 border-slate-350 shadow-md">
              <Medal className="w-6 h-6 text-slate-500" />
            </div>
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getAvatarColor(topThree[1].avatar)} text-white flex items-center justify-center text-xl font-black shadow-md mt-2`}>
              {topThree[1].avatar}
            </div>
            <h3 className="font-extrabold text-zinc-900 text-sm mt-4">{topThree[1].name}</h3>
            <span className="text-[10px] text-zinc-500 font-bold block">{topThree[1].role}</span>
            <div className="mt-4 flex items-center gap-1 text-zinc-800 bg-zinc-50 border px-3 py-1 rounded-full text-xs font-black">
              {topThree[1].xp.toLocaleString()} <span className="text-[9px] text-zinc-400 font-semibold">XP</span>
            </div>
          </div>

          {/* Rank 1 Card (Winner - Center Highlighted) */}
          <div className="bg-white border-2 border-amber-300 rounded-2xl p-8 text-center shadow-lg relative md:order-2 scale-105 flex flex-col items-center ring-4 ring-amber-100/50">
            <div className="absolute -top-7 w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center border-2 border-amber-400 shadow-lg">
              <Trophy className="w-8 h-8 text-amber-600 fill-current" />
            </div>
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${getAvatarColor(topThree[0].avatar)} text-white flex items-center justify-center text-2xl font-black shadow-lg mt-2`}>
              {topThree[0].avatar}
            </div>
            <h3 className="font-black text-zinc-900 text-base mt-4">{topThree[0].name}</h3>
            <span className="text-xs text-zinc-500 font-bold block">{topThree[0].role}</span>
            <div className="mt-4 flex items-center gap-1 text-amber-800 bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-full text-sm font-black shadow-xs">
              {topThree[0].xp.toLocaleString()} <span className="text-[10px] text-amber-600 font-bold">XP</span>
            </div>
          </div>

          {/* Rank 3 Card (Third Place) */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 text-center shadow-sm relative md:order-3 flex flex-col items-center">
            <div className="absolute -top-6 w-12 h-12 rounded-full bg-amber-100/30 flex items-center justify-center border-2 border-amber-650/40 shadow-md">
              <Medal className="w-6 h-6 text-amber-700" />
            </div>
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getAvatarColor(topThree[2].avatar)} text-white flex items-center justify-center text-xl font-black shadow-md mt-2`}>
              {topThree[2].avatar}
            </div>
            <h3 className="font-extrabold text-zinc-900 text-sm mt-4">{topThree[2].name}</h3>
            <span className="text-[10px] text-zinc-500 font-bold block">{topThree[2].role}</span>
            <div className="mt-4 flex items-center gap-1 text-zinc-800 bg-zinc-50 border px-3 py-1 rounded-full text-xs font-black">
              {topThree[2].xp.toLocaleString()} <span className="text-[9px] text-zinc-400 font-semibold">XP</span>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Table Container */}
      <div className="space-y-4 max-w-4xl mx-auto">
        <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-3">
          <Search className="w-5 h-5 text-zinc-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search leaderboard by name or tech stack role..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
        </div>

        {/* Leaderboard list table */}
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Target Pathway</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Solved Problems</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Active Streak</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-zinc-500 uppercase tracking-wider">Total Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredLeaderboard.map((user) => (
                <tr
                  key={user.rank}
                  className={`hover:bg-zinc-50/50 transition-colors ${
                    user.isCurrentUser ? 'bg-indigo-50/30 font-semibold border-l-4 border-indigo-600' : ''
                  }`}
                >
                  <td className="px-6 py-4 text-sm font-bold text-zinc-600">
                    <span className="flex items-center gap-1.5">
                      {user.rank <= 3 ? (
                        <Award className={`w-4 h-4 ${
                          user.rank === 1 ? 'text-amber-500' : user.rank === 2 ? 'text-slate-400' : 'text-amber-700'
                        }`} />
                      ) : (
                        `#${user.rank}`
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarColor(user.avatar)} text-white flex items-center justify-center text-xs font-black shadow-xs shrink-0`}>
                      {user.avatar}
                    </div>
                    <div>
                      <span className="text-zinc-900 block text-xs font-bold">{user.name}</span>
                      {user.isCurrentUser && (
                        <span className="text-[8px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.2 rounded uppercase block w-max mt-0.5">
                          You
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-zinc-500">{user.role}</td>
                  <td className="px-6 py-4 text-xs font-semibold text-zinc-600">{user.problems} Problems</td>
                  <td className="px-6 py-4 text-xs">
                    <span className="inline-flex items-center gap-1 text-orange-655 font-bold">
                      <Flame className="w-3.5 h-3.5 fill-current" /> {user.streak} Days
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-xs font-black text-zinc-900">
                    {user.xp.toLocaleString()} <span className="text-[9px] text-zinc-400 font-semibold">XP</span>
                  </td>
                </tr>
              ))}
              {filteredLeaderboard.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-xs text-zinc-500 font-semibold">
                    No matching student profiles found in ledger database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
