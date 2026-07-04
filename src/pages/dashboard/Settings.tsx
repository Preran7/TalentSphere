import { useState } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { User, Bell, Shield, Palette, Globe, CreditCard, ChevronRight, Check, Camera, Mail, Phone, MapPin, Briefcase, IndianRupee, Code2, Link2, Unlink, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';

export function Settings() {
  const { showToast } = useUserContext();
  const [activeTab, setActiveTab] = useState('profile');

  // Coding platform sync states
  const [leetProblems, setLeetProblems] = useState(250);
  const [leetRating, setLeetRating] = useState(1754);
  const [leetContests, setLeetContests] = useState(15);
  const [leetLinked, setLeetLinked] = useState(true);

  const [hrScore, setHrScore] = useState(280);
  const [hrLinked, setHrLinked] = useState(true);

  const [chefProblems, setChefProblems] = useState(45);
  const [chefRating, setChefRating] = useState(1420);
  const [chefContests, setChefContests] = useState(8);
  const [chefLinked, setChefLinked] = useState(true);

  const [forcesProblems, setForcesProblems] = useState(58);
  const [forcesRating, setForcesRating] = useState(1150);
  const [forcesContests, setForcesContests] = useState(6);
  const [forcesLinked, setForcesLinked] = useState(true);

  const [ibScore, setIbScore] = useState(4200);
  const [ibLinked, setIbLinked] = useState(true);

  const [gfgScore, setGfgScore] = useState(850);
  const [gfgProblems, setGfgProblems] = useState(110);
  const [gfgLinked, setGfgLinked] = useState(true);

  const [gitRepos, setGitRepos] = useState(32);
  const [gitConts, setGitConts] = useState(480);
  const [gitLinked, setGitLinked] = useState(true);

  // Dynamic point calculators matching request formulas
  const leetPoints = leetLinked ? Math.round((leetProblems * 10) + Math.pow(Math.max(0, leetRating - 1300), 2) / 10 + (leetContests * 50)) : 0;
  const hrPoints = hrLinked ? hrScore : 0;
  const chefPoints = chefLinked ? Math.round((chefProblems * 2) + Math.pow(Math.max(0, chefRating - 1200), 2) / 10 + (chefContests * 50)) : 0;
  const forcesPoints = forcesLinked ? Math.round((forcesProblems * 2) + Math.pow(Math.max(0, forcesRating - 800), 2) / 10 + (forcesContests * 50)) : 0;
  const ibPoints = ibLinked ? Math.round(ibScore / 5) : 0;
  const gfgPoints = gfgLinked ? Math.round((gfgScore * 10) + (gfgProblems * 5)) : 0;
  const gitPoints = gitLinked ? Math.round((gitRepos * 15) + (gitConts * 5)) : 0;

  const overallPoints = leetPoints + hrPoints + chefPoints + forcesPoints + ibPoints + gfgPoints + gitPoints;

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'integrations', label: 'Coding Platforms', icon: Code2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  const indianCities = [
    'Bangalore', 'Mumbai', 'Hyderabad', 'Delhi NCR', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad', 'Remote'
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Settings</h1>
        <p className="text-zinc-500">Manage your account preferences</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-4 h-fit">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-zinc-600 hover:bg-zinc-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
                {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Profile Settings</h2>

              {/* Avatar */}
              <div className="flex items-center gap-6 mb-8 p-4 bg-zinc-50 rounded-xl">
                <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center text-white text-3xl font-bold relative group cursor-pointer">
                  RS
                  <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-zinc-900">Rahul Sharma</h3>
                  <p className="text-sm text-zinc-500 mb-3">Full Stack Developer · Bangalore</p>
                  <div className="flex items-center gap-2">
                    <button className="btn-primary py-2 px-4 text-sm">Change Photo</button>
                    <button className="btn-secondary py-2 px-4 text-sm">Remove</button>
                  </div>
                  <p className="text-xs text-zinc-400 mt-2">JPG, PNG or GIF. 1MB max.</p>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <User className="w-4 h-4 text-zinc-400" />
                      First Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Rahul"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <User className="w-4 h-4 text-zinc-400" />
                      Last Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Sharma"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                    <Mail className="w-4 h-4 text-zinc-400" />
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="rahul.sharma@example.com"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                    <Phone className="w-4 h-4 text-zinc-400" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    defaultValue="+91 98765 43210"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-zinc-400" />
                      Location
                    </label>
                    <select className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900">
                      {indianCities.map((city) => (
                        <option key={city} selected={city === 'Bangalore'}>{city}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <Briefcase className="w-4 h-4 text-zinc-400" />
                      Current Role
                    </label>
                    <input
                      type="text"
                      defaultValue="Full Stack Developer"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <IndianRupee className="w-4 h-4 text-zinc-400" />
                      Expected Salary (LPA)
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-500">₹</span>
                      <input
                        type="text"
                        defaultValue="18-35"
                        className="flex-1 px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                      />
                      <span className="text-zinc-500">Lakhs</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">
                      Experience (Years)
                    </label>
                    <input
                      type="number"
                      defaultValue="3"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Bio</label>
                  <textarea
                    rows={4}
                    defaultValue="Full-stack developer with 3+ years of experience building scalable web applications. Passionate about clean code, user experience, and continuous learning. Looking for opportunities in product-based companies in Bangalore."
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-zinc-100">
                  <button className="btn-secondary px-6">Cancel</button>
                  <button className="btn-primary px-6">
                    <Check className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { label: 'Email Notifications', desc: 'Receive updates via email', checked: true },
                  { label: 'Push Notifications', desc: 'Browser push notifications', checked: true },
                  { label: 'Weekly Progress Reports', desc: 'Your learning summary every week', checked: true },
                  { label: 'Job Alerts', desc: 'New job matches for your profile', checked: true },
                  { label: 'Interview Reminders', desc: 'Upcoming interview notifications', checked: true },
                  { label: 'Community Updates', desc: 'New discussions and replies', checked: false },
                  { label: 'Promotional Emails', desc: 'Offers and feature updates', checked: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl">
                    <div>
                      <span className="font-medium text-zinc-900">{item.label}</span>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-zinc-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zinc-900"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Security Settings</h2>
              <div className="space-y-4">
                <div className="p-4 bg-zinc-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-zinc-900">Change Password</span>
                      <p className="text-xs text-zinc-500 mt-0.5">Last changed 30 days ago</p>
                    </div>
                    <button className="btn-secondary py-2 px-4 text-sm">Update</button>
                  </div>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-zinc-900">Two-Factor Authentication</span>
                      <p className="text-xs text-zinc-500 mt-0.5">Add extra security to your account</p>
                    </div>
                    <button className="btn-primary py-2 px-4 text-sm">Enable</button>
                  </div>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-zinc-900">Active Sessions</span>
                      <p className="text-xs text-zinc-500 mt-0.5">Manage your logged in devices</p>
                    </div>
                    <span className="text-sm text-zinc-600">2 devices</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="space-y-6">
              {/* Overall platform leaderboard summary index card */}
              <div className="bg-gradient-to-r from-zinc-900 via-indigo-950 to-zinc-900 text-white rounded-2xl p-6 border border-indigo-500/20 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Sparkles className="w-5 h-5 fill-current" />
                      <span className="text-[10px] font-black uppercase tracking-wider">TalentSphere Platform Score</span>
                    </div>
                    <h2 className="text-3xl font-black text-white">
                      {overallPoints.toLocaleString()} <span className="text-sm font-semibold text-zinc-400">PTS Ledger Score</span>
                    </h2>
                    <p className="text-xs text-zinc-350 max-w-xl leading-relaxed">
                      We aggregate and normalize your developer scores across all linked coding platforms (LeetCode, HackerRank, CodeChef, etc.) using competitive formulas to benchmark your verified industry readiness.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      showToast("Developer portfolio metrics successfully compiled & saved!", 25, "success");
                    }}
                    className="px-5 py-2.5 bg-white text-zinc-955 hover:bg-zinc-150 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 self-start md:self-center shrink-0 shadow-md"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Save & Re-sync Ledger
                  </button>
                </div>
              </div>

              {/* Grid of platforms */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* LEETCODE */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <h3 className="text-sm font-black text-zinc-800">LeetCode</h3>
                      </div>
                      <p className="text-[10px] text-zinc-450 mt-0.5">LeetCode Profile · {leetLinked ? `${leetPoints} pts` : 'Unlinked'}</p>
                    </div>
                    <button
                      onClick={() => setLeetLinked(!leetLinked)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                        leetLinked ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-100' : 'bg-zinc-50 border-zinc-205 text-zinc-600 hover:bg-zinc-100'
                      }`}
                    >
                      {leetLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>

                  {leetLinked && (
                    <div className="space-y-3 pt-2 border-t border-zinc-100">
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Solved</label>
                          <input
                            type="number"
                            value={leetProblems}
                            onChange={(e) => setLeetProblems(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Rating</label>
                          <input
                            type="number"
                            value={leetRating}
                            onChange={(e) => setLeetRating(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Contests</label>
                          <input
                            type="number"
                            value={leetContests}
                            onChange={(e) => setLeetContests(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                      </div>
                      <div className="text-[8px] text-zinc-400 italic font-medium leading-relaxed bg-zinc-50 p-2 rounded">
                        Formula: (problems × 10) + ((rating − 1300)² / 10) + (contests × 50)
                      </div>
                    </div>
                  )}
                </div>

                {/* HACKERRANK */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                        <h3 className="text-sm font-black text-zinc-805">HackerRank</h3>
                      </div>
                      <p className="text-[10px] text-zinc-450 mt-0.5">HackerRank Platform · {hrLinked ? `${hrPoints} pts` : 'Unlinked'}</p>
                    </div>
                    <button
                      onClick={() => setHrLinked(!hrLinked)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                        hrLinked ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-100' : 'bg-zinc-50 border-zinc-205 text-zinc-650 hover:bg-zinc-100'
                      }`}
                    >
                      {hrLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>

                  {hrLinked && (
                    <div className="space-y-3 pt-2 border-t border-zinc-100">
                      <div>
                        <label className="text-[9px] font-bold text-zinc-400 block mb-1">Direct Platform Score</label>
                        <input
                          type="number"
                          value={hrScore}
                          onChange={(e) => setHrScore(Number(e.target.value))}
                          className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                        />
                      </div>
                      <div className="text-[8px] text-zinc-400 italic font-medium leading-relaxed bg-zinc-50 p-2 rounded">
                        Formula: Direct platform score
                      </div>
                    </div>
                  )}
                </div>

                {/* CODECHEF */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-600" />
                        <h3 className="text-sm font-black text-zinc-800">CodeChef</h3>
                      </div>
                      <p className="text-[10px] text-zinc-450 mt-0.5">CodeChef Sync · {chefLinked ? `${chefPoints} pts` : 'Unlinked'}</p>
                    </div>
                    <button
                      onClick={() => setChefLinked(!chefLinked)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                        chefLinked ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-100' : 'bg-zinc-50 border-zinc-205 text-zinc-650 hover:bg-zinc-100'
                      }`}
                    >
                      {chefLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>

                  {chefLinked && (
                    <div className="space-y-3 pt-2 border-t border-zinc-100">
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Solved</label>
                          <input
                            type="number"
                            value={chefProblems}
                            onChange={(e) => setChefProblems(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Rating</label>
                          <input
                            type="number"
                            value={chefRating}
                            onChange={(e) => setChefRating(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Contests</label>
                          <input
                            type="number"
                            value={chefContests}
                            onChange={(e) => setChefContests(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                      </div>
                      <div className="text-[8px] text-zinc-400 italic font-medium leading-relaxed bg-zinc-50 p-2 rounded">
                        Formula: (solved * 2) + ((rating - 1200)² / 10) + (contests * 50)
                      </div>
                    </div>
                  )}
                </div>

                {/* CODEFORCES */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                        <h3 className="text-sm font-black text-zinc-800">CodeForces</h3>
                      </div>
                      <p className="text-[10px] text-zinc-450 mt-0.5">CodeForces Track · {forcesLinked ? `${forcesPoints} pts` : 'Unlinked'}</p>
                    </div>
                    <button
                      onClick={() => setForcesLinked(!forcesLinked)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                        forcesLinked ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-105' : 'bg-zinc-50 border-zinc-205 text-zinc-650 hover:bg-zinc-100'
                      }`}
                    >
                      {forcesLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>

                  {forcesLinked && (
                    <div className="space-y-3 pt-2 border-t border-zinc-100">
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Solved</label>
                          <input
                            type="number"
                            value={forcesProblems}
                            onChange={(e) => setForcesProblems(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Rating</label>
                          <input
                            type="number"
                            value={forcesRating}
                            onChange={(e) => setForcesRating(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Contests</label>
                          <input
                            type="number"
                            value={forcesContests}
                            onChange={(e) => setForcesContests(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                      </div>
                      <div className="text-[8px] text-zinc-400 italic font-medium leading-relaxed bg-zinc-50 p-2 rounded">
                        Formula: (solved * 2) + ((rating - 800)² / 10) + (contests * 50)
                      </div>
                    </div>
                  )}
                </div>

                {/* INTERVIEWBIT */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                        <h3 className="text-sm font-black text-zinc-800">InterviewBit</h3>
                      </div>
                      <p className="text-[10px] text-zinc-455 mt-0.5">InterviewBit Sync · {ibLinked ? `${ibPoints} pts` : 'Unlinked'}</p>
                    </div>
                    <button
                      onClick={() => setIbLinked(!ibLinked)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                        ibLinked ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-100' : 'bg-zinc-50 border-zinc-205 text-zinc-650 hover:bg-zinc-100'
                      }`}
                    >
                      {ibLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>

                  {ibLinked && (
                    <div className="space-y-3 pt-2 border-t border-zinc-100">
                      <div>
                        <label className="text-[9px] font-bold text-zinc-400 block mb-1">Direct Platform Score</label>
                        <input
                          type="number"
                          value={ibScore}
                          onChange={(e) => setIbScore(Number(e.target.value))}
                          className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                        />
                      </div>
                      <div className="text-[8px] text-zinc-400 italic font-medium leading-relaxed bg-zinc-50 p-2 rounded">
                        Formula: Score / 5
                      </div>
                    </div>
                  )}
                </div>

                {/* GEEKSFORGEEKS */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-700" />
                        <h3 className="text-sm font-black text-zinc-800">GeeksforGeeks</h3>
                      </div>
                      <p className="text-[10px] text-zinc-450 mt-0.5">GFG Platform Link · {gfgLinked ? `${gfgPoints} pts` : 'Unlinked'}</p>
                    </div>
                    <button
                      onClick={() => setGfgLinked(!gfgLinked)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                        gfgLinked ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-105' : 'bg-zinc-50 border-zinc-205 text-zinc-650 hover:bg-zinc-100'
                      }`}
                    >
                      {gfgLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>

                  {gfgLinked && (
                    <div className="space-y-3 pt-2 border-t border-zinc-100">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Original Score</label>
                          <input
                            type="number"
                            value={gfgScore}
                            onChange={(e) => setGfgScore(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Problems Solved</label>
                          <input
                            type="number"
                            value={gfgProblems}
                            onChange={(e) => setGfgProblems(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-2 py-1 text-xs font-bold text-zinc-850 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                      </div>
                      <div className="text-[8px] text-zinc-400 italic font-medium leading-relaxed bg-zinc-50 p-2 rounded">
                        Formula: (score * 10) + (solved * 5)
                      </div>
                    </div>
                  )}
                </div>

                {/* GITHUB */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between space-y-4 md:col-span-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-900" />
                        <h3 className="text-sm font-black text-zinc-800">GitHub</h3>
                      </div>
                      <p className="text-[10px] text-zinc-450 mt-0.5">GitHub Analytics · {gitLinked ? `${gitPoints} pts` : 'Unlinked'}</p>
                    </div>
                    <button
                      onClick={() => setGitLinked(!gitLinked)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                        gitLinked ? 'bg-red-50 border-red-200 text-red-650 hover:bg-red-105' : 'bg-zinc-50 border-zinc-205 text-zinc-650 hover:bg-zinc-100'
                      }`}
                    >
                      {gitLinked ? 'Unlink' : 'Link'}
                    </button>
                  </div>

                  {gitLinked && (
                    <div className="space-y-3 pt-2 border-t border-zinc-100">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Repositories</label>
                          <input
                            type="number"
                            value={gitRepos}
                            onChange={(e) => setGitRepos(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-3 py-2 text-xs font-bold text-zinc-855 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-zinc-400 block mb-1">Contributions</label>
                          <input
                            type="number"
                            value={gitConts}
                            onChange={(e) => setGitConts(Number(e.target.value))}
                            className="w-full bg-zinc-50 border rounded-lg px-3 py-2 text-xs font-bold text-zinc-855 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                          />
                        </div>
                      </div>
                      <div className="text-[8px] text-zinc-400 italic font-medium leading-relaxed bg-zinc-50 p-2 rounded">
                        Formula: (repos * 15) + (contributions * 5)
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'profile' && activeTab !== 'integrations' && activeTab !== 'notifications' && activeTab !== 'security' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-4">{tabs.find((t) => t.id === activeTab)?.label}</h2>
              <p className="text-zinc-600">This section is coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
