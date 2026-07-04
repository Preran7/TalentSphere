import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import { supabase } from '../../lib/supabase';
import {
  Shield, Users, BookOpen, Settings, LogOut, CheckCircle,
  AlertTriangle, RefreshCw, PlusCircle, Trash, Search, Database,
  ArrowRight, Activity, Terminal
} from 'lucide-react';

interface UserAccount {
  id: number | string;
  name: string;
  email: string;
  role: 'student' | 'recruiter' | 'admin';
  status: 'Active' | 'Suspended';
  createdAt: string;
}

export function AdminDashboard() {
  const { logoutUser, showToast } = useUserContext();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'users' | 'content' | 'logs'>('users');
  const [searchTerm, setSearchTerm] = useState('');

  // Accounts Mock Data
  const [accounts, setAccounts] = useState<UserAccount[]>([
    { id: 3, name: 'Admin Master', email: 'admin@talentsphere.io', role: 'admin', status: 'Active', createdAt: '2026-05-10' }
  ]);

  // Load profiles dynamically from Supabase
  useEffect(() => {
    const fetchSupabaseUsers = async () => {
      try {
        const { data: profiles, error } = await supabase
          .from('profiles')
          .select('*');
          
        if (profiles) {
          const dbAccounts: UserAccount[] = profiles.map((p) => ({
            id: p.id,
            name: `${p.first_name || 'Anonymous'} ${p.last_name || ''}`.trim(),
            email: p.email,
            role: (p as any).role || 'student',
            status: 'Active',
            createdAt: new Date(p.created_at || Date.now()).toISOString().split('T')[0]
          }));
          
          setAccounts(prev => {
            const adminAcc = prev.find(acc => acc.email === 'admin@talentsphere.io') || { id: 3, name: 'Admin Master', email: 'admin@talentsphere.io', role: 'admin', status: 'Active', createdAt: '2026-05-10' };
            const otherAccs = dbAccounts.filter(acc => acc.email !== 'admin@talentsphere.io');
            return [adminAcc, ...otherAccs];
          });
        }
      } catch (err) {
        console.warn("Could not fetch user accounts from Supabase: ", err);
      }
    };
    
    fetchSupabaseUsers();
  }, []);

  // Content Creators Form states
  const [roleTitle, setRoleTitle] = useState('');
  const [roleDomain, setRoleDomain] = useState('software-dev');
  const [probTitle, setProbTitle] = useState('');
  const [probDifficulty, setProbDifficulty] = useState('easy');

  // Logs Mock Data
  const [auditLogs, setAuditLogs] = useState([
    { id: 1, event: 'User signup: rahul@talentsphere.io', timestamp: '10 min ago', level: 'info' },
    { id: 2, event: 'Suspended spammer@fake.com due to TOS violation', timestamp: '1 hour ago', level: 'warning' },
    { id: 3, event: 'Database automated backup completed', timestamp: '3 hours ago', level: 'info' },
    { id: 4, event: 'Failed login attempt from IP 192.168.1.5', timestamp: '5 hours ago', level: 'error' },
    { id: 5, event: 'New job posting: Frontend Engineer by Flipkart HR', timestamp: '1 day ago', level: 'info' }
  ]);

  const handleToggleStatus = (id: number | string) => {
    setAccounts(prev => prev.map(acc => {
      if (acc.id === id) {
        const nextStatus = acc.status === 'Active' ? 'Suspended' : 'Active';
        showToast(`User status changed to ${nextStatus}`, 0, 'info');
        return { ...acc, status: nextStatus };
      }
      return acc;
    }));
  };

  const handleAddRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleTitle.trim()) return;

    setAuditLogs(prev => [
      { id: Date.now(), event: `Admin added new career role: "${roleTitle}"`, timestamp: 'Just now', level: 'info' },
      ...prev
    ]);
    setRoleTitle('');
    showToast(`New career role "${roleTitle}" added to curriculum!`, 0, 'success');
  };

  const handleAddProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!probTitle.trim()) return;

    setAuditLogs(prev => [
      { id: Date.now(), event: `Admin added new coding challenge: "${probTitle}"`, timestamp: 'Just now', level: 'info' },
      ...prev
    ]);
    setProbTitle('');
    showToast(`Coding challenge "${probTitle}" added to DSA practice!`, 0, 'success');
  };

  const handleLogout = () => {
    logoutUser();
    showToast('Logged out from admin portal', 0, 'info');
    navigate('/');
  };

  const filteredAccounts = accounts.filter(acc =>
    acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    acc.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans pb-12">
      {/* Top Navbar */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-bold">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-zinc-900">TalentSphere</span>
              <span className="ml-2 text-xs bg-green-100 text-green-800 font-medium px-2 py-0.5 rounded-full border border-green-200">
                Admin
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-zinc-900 text-white font-bold flex items-center justify-center text-sm">
                A
              </div>
              <span className="text-sm font-medium text-zinc-700 hidden sm:inline">Admin Root</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-500 hover:text-zinc-900 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Admin Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-450 uppercase tracking-wider block">Total Registered</span>
              <h2 className="text-2xl font-black text-zinc-900 leading-none">{accounts.length} Accounts</h2>
              <span className="text-[10px] text-green-600 font-bold block mt-1">↑ 2 new this week</span>
            </div>
            <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-450 uppercase tracking-wider block">Coding sheets loaded</span>
              <h2 className="text-2xl font-black text-zinc-900 leading-none">120 challenges</h2>
              <span className="text-[10px] text-green-600 font-bold block mt-1">↑ 15 added recently</span>
            </div>
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
              <Database className="w-5 h-5" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-450 uppercase tracking-wider block">Audit events logged</span>
              <h2 className="text-2xl font-black text-zinc-900 leading-none">{auditLogs.length} Events</h2>
              <span className="text-[10px] text-green-600 font-bold block mt-1">↑ 24 parsed today</span>
            </div>
            <div className="w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-455 uppercase tracking-wider block">System Status</span>
              <h2 className="text-2xl font-black text-green-600 leading-none">Healthy</h2>
              <span className="text-[10px] text-green-600 font-bold block mt-1">100% API uptime</span>
            </div>
            <div className="w-11 h-11 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
              <RefreshCw className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border border-zinc-200 bg-white p-1.5 rounded-xl shadow-xs overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 py-2 text-xs font-black uppercase rounded-lg transition-all whitespace-nowrap border ${
              activeTab === 'users'
                ? 'bg-indigo-50 text-indigo-750 border-indigo-150 shadow-xs'
                : 'text-zinc-600 hover:bg-zinc-50 border-transparent'
            }`}
          >
            Accounts Management
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-2 text-xs font-black uppercase rounded-lg transition-all whitespace-nowrap border ${
              activeTab === 'content'
                ? 'bg-indigo-50 text-indigo-750 border-indigo-150 shadow-xs'
                : 'text-zinc-600 hover:bg-zinc-50 border-transparent'
            }`}
          >
            Curriculum & Content Manager
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`flex-1 py-2 text-xs font-black uppercase rounded-lg transition-all whitespace-nowrap border ${
              activeTab === 'logs'
                ? 'bg-indigo-50 text-indigo-750 border-indigo-150 shadow-xs'
                : 'text-zinc-600 hover:bg-zinc-50 border-transparent'
            }`}
          >
            Audit System Logs
          </button>
        </div>

        {/* Tab 1: Accounts Management */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            {/* Search filter */}
            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-3">
              <Search className="w-5 h-5 text-zinc-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search user accounts by name or email..."
                className="flex-1 bg-transparent text-sm focus:outline-none"
              />
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden shadow-sm">
              <table className="w-full">
                <thead className="bg-zinc-50 border-b border-zinc-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">User Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Member Since</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-zinc-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {filteredAccounts.map((acc) => (
                    <tr key={acc.id} className="hover:bg-zinc-50/50">
                      <td className="px-6 py-4 font-bold text-zinc-900 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center text-xs font-black shadow-xs shrink-0">
                          {acc.name ? acc.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <span>{acc.name}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-550">{acc.email}</td>
                      <td className="px-6 py-4 text-xs font-bold capitalize">
                        <span className={`px-2.5 py-0.5 rounded-full ${
                          acc.role === 'admin' ? 'bg-red-50 text-red-700' :
                          acc.role === 'recruiter' ? 'bg-amber-50 text-amber-700' :
                          'bg-blue-50 text-blue-700'
                        }`}>
                          {acc.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{acc.createdAt}</td>
                      <td className="px-6 py-4 text-xs font-semibold">
                        <span className={`px-2.5 py-1 rounded-full border ${
                          acc.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                        }`}>
                          {acc.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleToggleStatus(acc.id)}
                          className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg border transition-all ${
                            acc.status === 'Active'
                              ? 'bg-red-50/50 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-755'
                              : 'bg-zinc-50 border-zinc-200 text-zinc-650 hover:bg-zinc-100 hover:text-zinc-800'
                          }`}
                        >
                          {acc.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Curriculum & Content Manager */}
        {activeTab === 'content' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Create Career Role */}
            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-6">
              <h3 className="font-bold text-zinc-900 text-lg flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-zinc-700" /> Add Career Role
              </h3>
              <form onSubmit={handleAddRole} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1">Role Title</label>
                  <input
                    type="text"
                    required
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    placeholder="e.g. Cloud Security Specialist"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1">Career Domain</label>
                  <select
                    value={roleDomain}
                    onChange={(e) => setRoleDomain(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700"
                  >
                    <option value="software-dev">Software Development</option>
                    <option value="ai-ml">AI & Machine Learning</option>
                    <option value="cybersecurity">Cybersecurity</option>
                    <option value="cloud-devops">Cloud & DevOps</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-sm font-semibold transition-colors"
                >
                  Publish Role
                </button>
              </form>
            </div>

            {/* Create Coding Challenge */}
            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-6">
              <h3 className="font-bold text-zinc-900 text-lg flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-zinc-700" /> Add Coding Challenge
              </h3>
              <form onSubmit={handleAddProblem} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1">Problem Title</label>
                  <input
                    type="text"
                    required
                    value={probTitle}
                    onChange={(e) => setProbTitle(e.target.value)}
                    placeholder="e.g. Valid Parentheses"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1">Difficulty Level</label>
                  <select
                    value={probDifficulty}
                    onChange={(e) => setProbDifficulty(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-700"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-sm font-semibold transition-colors"
                >
                  Publish Challenge
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab 3: Audit System Logs */}
        {activeTab === 'logs' && (
          <div className="bg-zinc-950 rounded-2xl p-6 shadow-2xl border border-zinc-800 text-zinc-300 font-mono">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
              <h3 className="font-bold flex items-center gap-2 text-white">
                <Terminal className="w-5 h-5 text-zinc-400" /> System Audit Stream
              </h3>
              <span className="text-xs text-zinc-500">Live monitoring enabled</span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {auditLogs.map((log) => (
                <div key={log.id} className="text-xs flex items-start gap-2 border-b border-zinc-900/50 pb-2">
                  <span className="text-zinc-500 whitespace-nowrap">[{log.timestamp}]</span>
                  <span className={`font-bold whitespace-nowrap ${
                    log.level === 'error' ? 'text-red-500' :
                    log.level === 'warning' ? 'text-amber-500' :
                    'text-zinc-400'
                  }`}>
                    [{log.level.toUpperCase()}]
                  </span>
                  <span className="text-zinc-300">{log.event}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
