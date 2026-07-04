import { useState } from 'react';
import { Users, MessageCircle, Trophy, Plus, Search, Sparkles, TrendingUp, Award, Target, Flame, Heart, ChevronRight, Eye } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

const studyGroups = [
  { name: 'React Developers India', members: 1256, active: 124, icon: '⚛️' },
  { name: 'Python Learners', members: 2341, active: 189, icon: '🐍' },
  { name: 'System Design Masters', members: 892, active: 67, icon: '🏗️' },
  { name: 'DSA Practice Group', members: 3450, active: 256, icon: '📊' },
];

const discussions = [
  { title: 'How to handle async in React useEffect?', author: 'Priya Sharma', replies: 12, tags: ['React', 'JavaScript'], time: '2h ago', hot: true },
  { title: 'Best practices for REST API design in Node.js', author: 'Rahul Kumar', replies: 8, tags: ['Node.js', 'API'], time: '4h ago', hot: false },
  { title: 'Dynamic Programming tips for beginners', author: 'Ananya Patel', replies: 23, tags: ['DSA', 'DP'], time: '1d ago', hot: true },
  { title: 'Flipkart SDE interview experience 2024', author: 'Vikram Singh', replies: 45, tags: ['Interview', 'Experience'], time: '2d ago', hot: true },
];

interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  badge: 'gold' | 'silver' | 'bronze' | 'platinum' | null;
  streak: number;
  location: string;
  category: string;
}

const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, name: 'Priya Sharma', xp: 12450, badge: 'gold', streak: 28, location: 'Bangalore', category: 'Frontend' },
  { rank: 2, name: 'Rahul Kumar', xp: 10890, badge: 'silver', streak: 21, location: 'Hyderabad', category: 'Backend' },
  { rank: 3, name: 'Ananya Patel', xp: 9450, badge: 'bronze', streak: 15, location: 'Mumbai', category: 'AI' },
  { rank: 4, name: 'Vikram Singh', xp: 8200, badge: 'platinum', streak: 12, location: 'Delhi', category: 'DSA' },
  { rank: 5, name: 'Neha Gupta', xp: 7650, badge: null, streak: 10, location: 'Pune', category: 'Cloud' },
  { rank: 6, name: 'Kunal Sen', xp: 7200, badge: null, streak: 8, location: 'Kolkata', category: 'Cybersecurity' },
  { rank: 7, name: 'Sanya Mirza', xp: 6800, badge: null, streak: 9, location: 'Chennai', category: 'Frontend' },
  { rank: 8, name: 'Aditya Birla', xp: 6100, badge: null, streak: 7, location: 'Mumbai', category: 'AI' },
  { rank: 9, name: 'Rohan Joshi', xp: 5800, badge: null, streak: 5, location: 'Pune', category: 'Backend' },
  { rank: 10, name: 'Shreya Ghoshal', xp: 5200, badge: null, streak: 6, location: 'Delhi', category: 'DSA' },
];

export function Community() {
  const { state, showToast } = useUserContext();
  const [activeTab, setActiveTab] = useState<'social' | 'leaderboard'>('social');
  const [selectedLeaderboardCat, setSelectedLeaderboardCat] = useState('All');

  const leaderboardCategories = ['All', 'DSA', 'AI', 'Frontend', 'Backend', 'Cloud', 'Cybersecurity'];

  // Filter leaderboard
  const filteredLeaderboard = mockLeaderboard.filter(user => {
    return selectedLeaderboardCat === 'All' || user.category === selectedLeaderboardCat;
  });

  return (
    <div className="space-y-6 animate-fade-in font-sans text-zinc-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Community & Ranks</h1>
          <p className="text-zinc-500">Connect with peers, share interview logs, and climb the leaderboard</p>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-white p-1 rounded-xl border border-zinc-200 shadow-sm self-start">
          <button
            onClick={() => setActiveTab('social')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'social' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-650 hover:bg-zinc-50'
            }`}
          >
            Study Lobby
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'leaderboard' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-655 hover:bg-zinc-50'
            }`}
          >
            Leaderboard Explorer
          </button>
        </div>
      </div>

      {/* Quick Stats Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-zinc-900 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-5 h-5 opacity-80" />
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">+156 today</span>
          </div>
          <div className="text-2xl font-bold">12.5K</div>
          <p className="text-xs text-white/80">Total active members</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <MessageCircle className="w-5 h-5 text-zinc-600" />
            <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">Active</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">458</div>
          <p className="text-xs text-zinc-500">Curated threads</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-zinc-600" />
            <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-full">Live</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">342</div>
          <p className="text-xs text-zinc-500">Peer rooms online</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-5 h-5 text-zinc-600" />
            <Flame className="w-4 h-4 text-zinc-650" />
          </div>
          <div className="text-2xl font-bold text-zinc-900">2,450</div>
          <p className="text-xs text-zinc-500">Your Current XP</p>
        </div>
      </div>

      {/* SOCIAL TAB VIEW */}
      {activeTab === 'social' && (
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Groups & Discussions */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Study Groups */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-zinc-900">Popular Study Groups</h2>
                <button className="text-xs text-zinc-550 font-bold hover:text-zinc-900">View All</button>
              </div>
              <div className="space-y-3">
                {studyGroups.map((group) => (
                  <div
                    key={group.name}
                    className="flex items-center gap-4 p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer group border border-zinc-100"
                  >
                    <div className="w-12 h-12 bg-zinc-200 rounded-xl flex items-center justify-center text-xl">
                      {group.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-zinc-900 group-hover:text-zinc-650 transition-colors text-sm">{group.name}</h3>
                      <p className="text-xs text-zinc-500 mt-0.5">{group.members.toLocaleString()} members</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-600 font-bold bg-white border px-2.5 py-1 rounded-lg">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        {group.active} online
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Discussions */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-zinc-900">Trending Discussions</h2>
                <div className="flex items-center gap-1 text-xs text-zinc-500">
                  <Sparkles className="w-4 h-4 text-zinc-650 animate-pulse" />
                  <span>AI Recommendations</span>
                </div>
              </div>
              <div className="space-y-3">
                {discussions.map((discussion) => (
                  <div
                    key={discussion.title}
                    className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer group border border-zinc-100"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          {discussion.hot && (
                            <span className="text-[10px] bg-red-50 text-red-750 px-2 py-0.5 rounded font-bold flex items-center gap-1 border border-red-200">
                              <Flame className="w-3.5 h-3.5" /> HOT
                            </span>
                          )}
                          <h3 className="font-bold text-zinc-900 group-hover:text-zinc-650 transition-colors text-sm">
                            {discussion.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-zinc-500">
                          <span>by {discussion.author}</span>
                          <span>{discussion.time}</span>
                          <span>{discussion.replies} replies</span>
                        </div>
                        <div className="flex gap-1.5 mt-3">
                          {discussion.tags.map((tag) => (
                            <span key={tag} className="text-[10px] bg-zinc-200 text-zinc-700 px-2.5 py-0.5 rounded-full font-bold">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Rank Column */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-zinc-900 text-base">Contest Leaderboard</h3>
              
              <div className="space-y-3">
                {mockLeaderboard.slice(0, 5).map((user) => (
                  <div
                    key={user.rank}
                    className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100"
                  >
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-xs bg-zinc-200 text-zinc-700">
                      {user.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-zinc-900 text-xs truncate">{user.name}</p>
                      <p className="text-[10px] text-zinc-450 mt-0.5">{user.location} · {user.xp.toLocaleString()} XP</p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-zinc-600 bg-white border px-2 py-0.5 rounded-full font-bold shrink-0">
                      <Flame className="w-3.5 h-3.5 text-zinc-600" />
                      {user.streak}d
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LEADERBOARD EXPLORER TAB VIEW */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-6">
          {/* Transparency Formula Box */}
          <div className="bg-zinc-900 text-white rounded-2xl p-6 border border-zinc-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400 animate-bounce" /> Ranking Score Algorithm
              </h3>
              <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
                Ranks are calculated transparently and synchronized in real-time. Your final XP aggregates performance across study paths.
              </p>
            </div>
            
            <div className="bg-white/10 p-4 rounded-xl border border-white/10 font-mono text-[10px] text-zinc-300 w-full md:w-auto">
              Score = Coding + Quiz + Mock Interview + Projects + Hackathons + Daily streak + Community Help
            </div>
          </div>

          {/* Filters & Leaderboard Grid */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-6">
            
            {/* Category selection */}
            <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
              {leaderboardCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedLeaderboardCat(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap ${
                    selectedLeaderboardCat === cat
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                      : 'bg-zinc-50 text-zinc-500 border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Leaderboard Table list */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <thead className="bg-zinc-50 border-b border-zinc-100 text-zinc-650">
                  <tr>
                    <th className="px-6 py-3 w-16">Rank</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3 w-32">Experience XP</th>
                    <th className="px-6 py-3 w-28">Daily Streak</th>
                    <th className="px-6 py-3 w-32">Rank Badges</th>
                    <th className="px-6 py-3 w-24">Portfolio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-900 normal-case">
                  {filteredLeaderboard.map((user) => (
                    <tr
                      key={user.rank}
                      className="hover:bg-zinc-50 transition-colors"
                    >
                      <td className="px-6 py-4 font-black text-sm">
                        {user.rank === 1 && '🥇'}
                        {user.rank === 2 && '🥈'}
                        {user.rank === 3 && '🥉'}
                        {user.rank > 3 && user.rank}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <span className="font-bold text-sm block">{user.name}</span>
                          <span className="text-[10px] text-zinc-450 font-bold block uppercase">{user.category} · {user.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-black text-sm text-zinc-900">
                        {user.xp.toLocaleString()} XP
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-xs font-bold text-zinc-650 bg-zinc-50 border px-2 py-0.5 rounded-full w-max">
                          <Flame className="w-4 h-4 text-zinc-600" /> {user.streak} days
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {user.badge ? (
                          <span className={`px-2.5 py-1 text-[9px] font-bold rounded-lg border uppercase ${
                            user.badge === 'gold' ? 'bg-amber-50 text-amber-700 border-amber-200' : user.badge === 'silver' ? 'bg-zinc-100 text-zinc-700 border-zinc-300' : 'bg-orange-50 text-orange-700 border-orange-200'
                          }`}>
                            {user.badge} Badge
                          </span>
                        ) : (
                          <span className="text-zinc-400 text-xs">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          to={`/portfolio/`}
                          className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-900 transition-colors inline-block"
                        >
                          <Eye className="w-4.5 h-4.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}

                  {/* Active user row highlight card */}
                  <tr className="bg-zinc-50/80 border-t-2 border-zinc-200 font-semibold">
                    <td className="px-6 py-4 font-black text-sm">14</td>
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-bold text-sm block">{state.name} (You)</span>
                        <span className="text-[10px] text-zinc-450 font-bold block uppercase">Student · {state.userEmail}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-black text-sm text-zinc-900">
                      2,450 XP
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-xs font-bold text-zinc-650 bg-white border px-2 py-0.5 rounded-full w-max">
                        <Flame className="w-4 h-4 text-zinc-600 animate-pulse" /> {state.streak} days
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 text-[9px] font-bold rounded-lg border uppercase bg-blue-50 text-blue-700 border-blue-200">
                        Level 12 Explorer
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to="/portfolio"
                        className="p-1.5 bg-white border hover:bg-zinc-50 rounded-lg text-zinc-900 transition-colors inline-block"
                      >
                        <Eye className="w-4.5 h-4.5" />
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
