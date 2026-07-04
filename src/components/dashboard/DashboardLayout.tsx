import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home, Map, Network, BookOpen, Code2, Rocket, Video, FileText,
  TrendingUp, Briefcase, Users, Bell, Settings, ChevronLeft, ChevronRight,
  Zap, Search, Menu, Calendar, Award, FileSpreadsheet, LogOut, X, Trophy
} from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';
import { ZenithChatbot } from './ZenithChatbot';

const navigation = [
  { name: 'Home', href: '/dashboard', icon: Home, category: 'CORE WORKSPACE' },
  { name: 'AI Weekly Review', href: '/dashboard/review', icon: Calendar, category: 'CORE WORKSPACE' },
  { name: 'Learning Hub', href: '/dashboard/learning', icon: BookOpen, category: 'LEARN & PRACTICE' },
  { name: 'Coding Practice', href: '/dashboard/coding', icon: Code2, category: 'LEARN & PRACTICE' },
  { name: 'Projects', href: '/dashboard/projects', icon: Rocket, category: 'LEARN & PRACTICE' },
  { name: 'Career Roadmap', href: '/dashboard/roadmap', icon: Map, category: 'CAREER PREP' },
  { name: 'Skills Graph', href: '/dashboard/skills', icon: Network, category: 'CAREER PREP' },
  { name: 'Mock Interviews', href: '/dashboard/interviews', icon: Video, category: 'CAREER PREP' },
  { name: 'Resume', href: '/dashboard/resume', icon: FileText, category: 'CAREER PREP' },
  { name: 'Career Readiness', href: '/dashboard/readiness', icon: TrendingUp, category: 'CAREER PREP' },
  { name: 'Jobs', href: '/dashboard/jobs', icon: Briefcase, category: 'CAREER PREP' },
  { name: 'Community', href: '/dashboard/community', icon: Users, category: 'COMMUNITY' },
  { name: 'Leaderboard', href: '/dashboard/leaderboard', icon: Trophy, category: 'COMMUNITY' },
  { name: 'Certificates & Badges', href: '/dashboard/certificates', icon: Award, category: 'COMMUNITY' },
  { name: 'Reports & Logs', href: '/dashboard/reports', icon: FileSpreadsheet, category: 'COMMUNITY' },
];

const categories = ['CORE WORKSPACE', 'LEARN & PRACTICE', 'CAREER PREP', 'COMMUNITY'];

const bottomNav = [
  { name: 'Notifications', href: '/dashboard/notifications', icon: Bell, badge: 3 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function DashboardLayout() {
  const { state, logoutUser } = useUserContext();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const isActive = (href: string) => {
    if (href === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      {/* Desktop Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 hidden lg:block ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="h-full bg-white border-r border-zinc-200 flex flex-col justify-between">
          <div>
            {/* Logo */}
            <div className="p-4 border-b border-zinc-100">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                {sidebarOpen && (
                  <span className="text-base font-bold text-zinc-900">TalentSphere</span>
                )}
              </Link>
            </div>

            {/* Navigation */}
            <nav className="p-3 space-y-3.5 max-h-[60vh] overflow-y-auto hide-scrollbar">
              {categories.map((cat) => {
                const items = navigation.filter(item => item.category === cat);
                if (items.length === 0) return null;
                return (
                  <div key={cat} className="space-y-1">
                    {sidebarOpen && (
                      <div className="text-[9px] font-black text-zinc-400 px-3 py-1 uppercase tracking-widest text-left">
                        {cat}
                      </div>
                    )}
                    <div className="space-y-0.5">
                      {items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                            isActive(item.href)
                              ? 'bg-indigo-50 text-indigo-700 font-bold border-r-2 border-indigo-600 shadow-xs'
                              : 'text-zinc-650 hover:bg-zinc-50 hover:text-zinc-900 font-semibold'
                          }`}
                        >
                          <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${
                            isActive(item.href) ? 'text-indigo-600' : 'text-zinc-500'
                          }`} />
                          {sidebarOpen && <span className="text-xs">{item.name}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col">
            {/* Bottom Navigation */}
            <div className="p-3 border-t border-zinc-100 space-y-0.5">
              {bottomNav.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors relative ${
                    isActive(item.href)
                      ? 'bg-zinc-100 text-zinc-900 font-semibold'
                      : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-750'
                  }`}
                >
                  <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
                  {sidebarOpen && <span className="text-sm">{item.name}</span>}
                  {item.badge && !sidebarOpen && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-zinc-900 rounded-full" />
                  )}
                  {item.badge && sidebarOpen && (
                    <span className="ml-auto bg-zinc-900 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-red-650 hover:bg-red-50 text-left"
              >
                <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-semibold">Log Out</span>}
              </button>
            </div>

            {/* Collapse Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-3 border-t border-zinc-100 flex items-center justify-center hover:bg-zinc-50 transition-colors"
            >
              {sidebarOpen ? (
                <ChevronLeft className="w-4 h-4 text-zinc-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-zinc-200">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-650"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-zinc-900 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-zinc-900">TalentSphere</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <Link to="/dashboard/notifications" className="p-2 relative">
              <Bell className="w-5 h-5 text-zinc-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-zinc-900 rounded-full" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-zinc-900/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-72 bg-white overflow-y-auto flex flex-col justify-between border-r">
            <div>
              <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                  <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-base font-bold text-zinc-900">TalentSphere</span>
                </Link>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-zinc-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="p-3 space-y-3.5">
                {categories.map((cat) => {
                  const items = navigation.filter(item => item.category === cat);
                  if (items.length === 0) return null;
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="text-[9px] font-black text-zinc-400 px-3 py-1 uppercase tracking-widest text-left">
                        {cat}
                      </div>
                      <div className="space-y-0.5">
                        {items.map((item) => (
                          <Link
                            key={item.name}
                            to={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                              isActive(item.href)
                                ? 'bg-indigo-50 text-indigo-700 font-bold border-r-2 border-indigo-600 shadow-xs'
                                : 'text-zinc-650 hover:bg-zinc-50 hover:text-zinc-900 font-semibold'
                            }`}
                          >
                            <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${
                              isActive(item.href) ? 'text-indigo-600' : 'text-zinc-500'
                            }`} />
                            <span className="text-xs">{item.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </nav>
            </div>

            <div className="p-3 border-t border-zinc-100 space-y-0.5">
              {bottomNav.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'bg-zinc-100 text-zinc-900'
                      : 'text-zinc-500 hover:bg-zinc-50'
                  }`}
                >
                  <item.icon className="w-[18px] h-[18px]" />
                  <span className="text-sm font-medium">{item.name}</span>
                  {item.badge && (
                    <span className="ml-auto bg-zinc-900 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}

              {/* Mobile Logout */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-red-600 hover:bg-red-50 text-left"
              >
                <LogOut className="w-[18px] h-[18px]" />
                <span className="text-sm font-semibold">Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
        } pt-14 lg:pt-0`}
      >
        {/* Top Bar */}
        <header className="sticky top-0 lg:top-0 z-30 bg-white/90 backdrop-blur-sm border-b border-zinc-200 hidden lg:block">
          <div className="flex items-center justify-between px-6 h-14">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-9 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-zinc-450 transition-colors"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard/notifications"
                className="relative p-2 text-zinc-500 hover:bg-zinc-50 rounded-lg transition-colors"
              >
                <Bell className="w-[18px] h-[18px]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-zinc-900 rounded-full" />
              </Link>
              <div className="flex items-center gap-3 ml-2">
                <div className="w-8 h-8 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold text-sm border">
                  {state.name ? state.name.split(' ').map(n => n[0]).join('') : 'RS'}
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-zinc-900 leading-tight">{state.name || 'Rahul Sharma'}</p>
                  <p className="text-[10px] text-zinc-450 font-bold uppercase tracking-wider">{state.role}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-6 bg-zinc-50 min-h-[calc(100vh-56px)]">
          <Outlet />
          <ZenithChatbot />
        </div>
      </main>
    </div>
  );
}
