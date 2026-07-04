import { useState } from 'react';
import { BookOpen, FileText, Video, HelpCircle, Lightbulb, CheckCircle, ArrowRight, Clock, Flame, Star, Play, ChevronRight, Sparkles } from 'lucide-react';

const tabs = [
  { id: 'notes', label: 'Notes', icon: FileText, count: 48 },
  { id: 'videos', label: 'Videos', icon: Video, count: 24 },
  { id: 'docs', label: 'Docs', icon: BookOpen, count: 32 },
  { id: 'practice', label: 'Practice', icon: CheckCircle, count: 56 },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle, count: 18 },
];

const skills = [
  { name: 'React', progress: 75, lessons: 12, completedLessons: 9, streak: 7, xp: 2400, color: 'from-cyan-500 to-blue-500' },
  { name: 'Node.js', progress: 60, lessons: 10, completedLessons: 6, streak: 5, xp: 1800, color: 'from-green-500 to-emerald-500' },
  { name: 'Python', progress: 85, lessons: 15, completedLessons: 13, streak: 12, xp: 3200, color: 'from-yellow-500 to-orange-500' },
  { name: 'SQL', progress: 80, lessons: 8, completedLessons: 6, streak: 8, xp: 2100, color: 'from-blue-500 to-indigo-500' },
  { name: 'Docker', progress: 30, lessons: 6, completedLessons: 2, streak: 3, xp: 600, color: 'from-sky-500 to-cyan-500' },
];

const resources = [
  { type: 'note', title: 'React Hooks Deep Dive', skill: 'React', duration: '15 min read', author: 'TalentSphere Team', rating: 4.8 },
  { type: 'video', title: 'Understanding useEffect', skill: 'React', duration: '23 min', author: 'Rahul Kumar', rating: 4.9 },
  { type: 'doc', title: 'Node.js Best Practices', skill: 'Node.js', duration: '30 min read', author: 'TalentSphere Team', rating: 4.7 },
  { type: 'practice', title: 'API Design Challenge', skill: 'Node.js', duration: '45 min', author: 'Coding Team', rating: 4.6 },
  { type: 'video', title: 'Python Decorators Explained', skill: 'Python', duration: '18 min', author: 'Priya Sharma', rating: 4.8 },
  { type: 'quiz', title: 'SQL Joins Assessment', skill: 'SQL', duration: '10 min', author: 'TalentSphere Team', rating: 4.5 },
  { type: 'note', title: 'Docker Containerization Guide', skill: 'Docker', duration: '20 min read', author: 'DevOps Team', rating: 4.7 },
  { type: 'practice', title: 'React State Management', skill: 'React', duration: '35 min', author: 'Frontend Team', rating: 4.9 },
];

const learningPaths = [
  { title: 'Full Stack Mastery', courses: 8, duration: '12 weeks', progress: 45, badge: 'Popular' },
  { title: 'ML Engineering Path', courses: 6, duration: '16 weeks', progress: 20, badge: 'Trending' },
  { title: 'DevOps Professional', courses: 5, duration: '10 weeks', progress: 0, badge: 'New' },
];

export function LearningHub() {
  const [activeTab, setActiveTab] = useState('notes');

  const filteredResources = resources.filter((r) => activeTab === 'notes' && r.type === 'note' ||
    activeTab === 'videos' && r.type === 'video' ||
    activeTab === 'docs' && r.type === 'doc' ||
    activeTab === 'practice' && r.type === 'practice' ||
    activeTab === 'quiz' && r.type === 'quiz');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Learning Hub</h1>
          <p className="text-zinc-500">Access all your learning resources in one place</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full">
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
            <span className="text-sm font-medium text-white/90">Continue where you left off</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">React: Custom Hooks Masterclass</h2>
          <p className="text-white/80 mb-6 max-w-lg">Learn how to create reusable custom hooks in React for cleaner and more maintainable code.</p>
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
            <button className="px-6 py-2.5 bg-white text-zinc-900 font-semibold rounded-xl hover:bg-zinc-50 transition-colors flex items-center gap-2 shadow-lg">
              <Play className="w-4 h-4" />
              Continue
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-zinc-600" />
            </div>
            <div>
              <div className="text-xl font-bold text-zinc-900">48</div>
              <p className="text-xs text-zinc-500">Resources Completed</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xl font-bold text-zinc-900">10.1K</div>
              <p className="text-xs text-zinc-500">XP Earned</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
              <Flame className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <div className="text-xl font-bold text-zinc-900">12</div>
              <p className="text-xs text-zinc-500">Day Streak</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-zinc-600" />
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
            <h2 className="text-lg font-semibold text-zinc-900">Your Skills</h2>
            <button className="text-sm text-zinc-700 font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 flex items-center justify-center text-white font-bold text-sm">
                  {skill.name[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-zinc-900">{skill.name}</span>
                    <span className="text-sm text-zinc-500">{skill.completedLessons}/{skill.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-700 rounded-full"
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-zinc-700 w-10">{skill.progress}%</span>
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
            <h2 className="text-lg font-semibold text-zinc-900">Learning Paths</h2>
            <Sparkles className="w-5 h-5 text-zinc-600" />
          </div>
          <div className="space-y-4">
            {learningPaths.map((path) => (
              <div key={path.title} className="p-4 bg-zinc-50 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-zinc-900">{path.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    path.badge === 'Popular' ? 'bg-green-100 text-green-700' :
                    path.badge === 'Trending' ? 'bg-amber-100 text-amber-700' :
                    'bg-zinc-200 text-zinc-700'
                  }`}>
                    {path.badge}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mb-3">{path.courses} courses · {path.duration}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-700 rounded-full" style={{ width: `${path.progress}%` }} />
                  </div>
                  <span className="text-xs text-zinc-500">{path.progress}%</span>
                </div>
              </div>
            ))}
            <button className="w-full py-2 text-sm text-zinc-700 font-medium hover:bg-zinc-50 rounded-lg transition-colors">
              Browse All Paths <ChevronRight className="w-4 h-4 inline" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs & Content */}
      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        {/* Tabs */}
        <div className="px-6 pt-4 border-b border-zinc-200">
          <div className="flex gap-1 -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-zinc-700 text-zinc-900 bg-zinc-50/50'
                    : 'border-transparent text-zinc-500 hover:text-zinc-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.id ? 'bg-zinc-200 text-zinc-900' : 'bg-zinc-100 text-zinc-500'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResources.map((resource, i) => (
              <div
                key={i}
                className="p-4 bg-zinc-50 rounded-xl border border-zinc-200 hover:border-zinc-300 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      resource.type === 'note'
                        ? 'bg-zinc-200 text-zinc-700'
                        : resource.type === 'video'
                        ? 'bg-zinc-200 text-zinc-700'
                        : resource.type === 'doc'
                        ? 'bg-zinc-200 text-zinc-700'
                        : resource.type === 'practice'
                        ? 'bg-zinc-200 text-zinc-700'
                        : 'bg-zinc-200 text-zinc-700'
                    }`}
                  >
                    {resource.type}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs text-zinc-600">{resource.rating}</span>
                  </div>
                </div>
                <h3 className="font-medium text-zinc-900 mb-2 group-hover:text-zinc-700 transition-colors">{resource.title}</h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500">{resource.skill}</span>
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {resource.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
