import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Zap } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

const navigation = [
  { name: 'Product', href: '#', hasDropdown: true, items: ['Features', 'Pricing', 'Roadmap'] },
  { name: 'Resources', href: '/resources', hasDropdown: false },
  { name: 'Success Stories', href: '/success-stories', hasDropdown: false },
  { name: 'About', href: '/about', hasDropdown: false },
  { name: 'Contact', href: '/contact', hasDropdown: false },
];

export function Header() {
  const { state } = useUserContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const dashboardUrl = state.role === 'admin' ? '/admin' : state.role === 'recruiter' ? '/recruiter' : '/dashboard';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-zinc-200 transition-colors">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-zinc-900">TalentSphere</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.href}
                  className="flex items-center gap-1 text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
                >
                  {item.name}
                  {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                </Link>
                {item.hasDropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-elevated border border-zinc-200 py-2 animate-fade-in">
                    {item.items?.map((subItem) => (
                      <Link
                        key={subItem}
                        to={`/${subItem.toLowerCase().replace(' ', '-')}`}
                        className="block px-4 py-2 text-sm text-zinc-650 hover:bg-zinc-50 hover:text-zinc-900 transition-colors"
                      >
                        {subItem}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            {state.isAuthenticated ? (
              <Link
                to={dashboardUrl}
                className="inline-flex items-center justify-center px-4 py-2 bg-zinc-900 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/role-selection"
                  className="inline-flex items-center justify-center px-4 py-2 bg-zinc-900 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors shadow-sm"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              className="p-2 text-zinc-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-200 py-4 animate-fade-in">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="px-4 py-2 text-sm font-semibold text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="border-t border-zinc-200 mt-4 pt-4 space-y-2">
                {state.isAuthenticated ? (
                  <Link
                    to={dashboardUrl}
                    className="block px-4 py-2 text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg text-center transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="block px-4 py-2 text-sm font-semibold text-zinc-600 hover:text-zinc-900 rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/signup"
                      className="block px-4 py-2 text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg text-center transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Get Started Free
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
