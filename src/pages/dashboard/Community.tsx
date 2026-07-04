import { Users, MessageCircle, Trophy, Plus, Search, Sparkles, TrendingUp, Award, Target, Flame } from 'lucide-react';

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

const leaderboard = [
  { rank: 1, name: 'Priya Sharma', xp: 12450, badge: 'gold', streak: 28, location: 'Bangalore' },
  { rank: 2, name: 'Rahul Kumar', xp: 10890, badge: 'silver', streak: 21, location: 'Hyderabad' },
  { rank: 3, name: 'Ananya Patel', xp: 9450, badge: 'bronze', streak: 15, location: 'Mumbai' },
  { rank: 4, name: 'Vikram Singh', xp: 8200, badge: null, streak: 12, location: 'Delhi' },
  { rank: 5, name: 'Neha Gupta', xp: 7650, badge: null, streak: 10, location: 'Pune' },
];

export function Community() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Community</h1>
          <p className="text-zinc-500">Connect, learn, and grow together</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search groups, discussions..."
              className="pl-10 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-zinc-900 w-64"
            />
          </div>
          <button className="btn-primary">
            <Plus className="w-4 h-4 mr-2" />
            Create Group
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="bg-zinc-900 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-5 h-5 opacity-80" />
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">+156 today</span>
          </div>
          <div className="text-2xl font-bold">12.5K</div>
          <p className="text-sm text-white/80">Total Members</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200">
          <div className="flex items-center justify-between mb-2">
            <MessageCircle className="w-5 h-5 text-zinc-600" />
            <span className="text-xs text-zinc-600 font-medium">+23 hr</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">458</div>
          <p className="text-sm text-zinc-500">Discussions</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-zinc-600" />
            <span className="text-xs text-zinc-600 font-medium">Live</span>
          </div>
          <div className="text-2xl font-bold text-zinc-900">342</div>
          <p className="text-sm text-zinc-500">Online Now</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-zinc-200">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-5 h-5 text-zinc-600" />
            <Flame className="w-4 h-4 text-zinc-600" />
          </div>
          <div className="text-2xl font-bold text-zinc-900">1.2M</div>
          <p className="text-sm text-zinc-500">XP Earned</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Study Groups */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-zinc-900">Popular Study Groups</h2>
              <button className="text-sm text-zinc-600 font-medium hover:text-zinc-900">View All</button>
            </div>
            <div className="space-y-3">
              {studyGroups.map((group) => (
                <div
                  key={group.name}
                  className="flex items-center gap-4 p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer group"
                >
                  <div className="w-12 h-12 bg-zinc-200 rounded-xl flex items-center justify-center text-xl">
                    {group.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-zinc-900 group-hover:text-zinc-600 transition-colors">{group.name}</h3>
                    <p className="text-sm text-zinc-500">{group.members.toLocaleString()} members</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-sm text-zinc-600 font-medium">
                      <span className="w-2 h-2 bg-zinc-600 rounded-full animate-pulse" />
                      {group.active} online
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discussions */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-zinc-900">Trending Discussions</h2>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-zinc-600" />
                <span className="text-sm text-zinc-500">AI-curated</span>
              </div>
            </div>
            <div className="space-y-3">
              {discussions.map((discussion) => (
                <div
                  key={discussion.title}
                  className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {discussion.hot && (
                          <span className="text-xs bg-zinc-200 text-zinc-600 px-1.5 py-0.5 rounded font-medium flex items-center gap-1">
                            <Flame className="w-3 h-3" /> Hot
                          </span>
                        )}
                        <h3 className="font-medium text-zinc-900 group-hover:text-zinc-600 transition-colors">
                          {discussion.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-zinc-500">
                        <span>by {discussion.author}</span>
                        <span>{discussion.time}</span>
                        <span>{discussion.replies} replies</span>
                      </div>
                      <div className="flex gap-2 mt-2">
                        {discussion.tags.map((tag) => (
                          <span key={tag} className="text-xs bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full">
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

        {/* Leaderboard */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-zinc-900">Leaderboard</h2>
              <Trophy className="w-5 h-5 text-zinc-600" />
            </div>
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div
                  key={user.rank}
                  className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50"
                >
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-zinc-200 text-zinc-700">
                    {user.rank}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-zinc-900">{user.name}</p>
                    <p className="text-xs text-zinc-500">{user.location} · {user.xp.toLocaleString()} XP</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded-full">
                    <Flame className="w-3 h-3" />
                    {user.streak}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Your Impact */}
          <div className="bg-zinc-900 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5" />
              <h3 className="font-semibold">Your Impact</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white/80">Posts</span>
                <span className="font-bold text-lg">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Helped Others</span>
                <span className="font-bold text-lg">12 times</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Study Groups</span>
                <span className="font-bold text-lg">3 joined</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/80">Your Rank</span>
                <span className="font-bold text-lg">#156</span>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
              View Your Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
