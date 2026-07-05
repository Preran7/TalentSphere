import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import { Mail, Lock, Eye, EyeOff, Zap } from 'lucide-react';

export function LoginPage() {
  const { loginUser, showToast } = useUserContext();
  const navigate = useNavigate();
  
  // Set defaults for instant demo logins
  const [selectedRole, setSelectedRole] = useState<'student' | 'recruiter' | 'admin'>('student');
  const [email, setEmail] = useState('student@talentsphere.io');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleChange = (role: 'student' | 'recruiter' | 'admin') => {
    setSelectedRole(role);
    setEmail(`${role}@talentsphere.io`);
    setPassword('password123');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      loginUser(email, selectedRole, password, rememberMe);
      showToast(`Logged in successfully as ${selectedRole.toUpperCase()}!`, 0, 'success');
      if (selectedRole === 'student') navigate('/dashboard');
      else if (selectedRole === 'recruiter') navigate('/recruiter');
      else if (selectedRole === 'admin') navigate('/admin');
    } catch (err: any) {
      showToast(err.message || 'Login failed!', 0, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      loginUser('student-google@talentsphere.io', 'student', undefined, rememberMe);
      showToast('Signed in successfully with Google!', 0, 'success');
      navigate('/onboarding');
    } catch (err: any) {
      showToast(err.message || 'Google Sign In failed!', 0, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background radial glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-zinc-900/30 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-zinc-900/30 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
          <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center shadow-lg border border-zinc-800">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">TalentSphere</span>
        </Link>
        <h2 className="text-3xl font-extrabold text-white">Sign in to your account</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Or{' '}
          <Link to="/signup" className="font-semibold text-white hover:text-zinc-300 underline transition-colors">
            create a new account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* White Card Theme */}
        <div className="bg-white py-8 px-4 border border-zinc-200 shadow-2xl rounded-2xl sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Role selection tabs */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                Sign In As
              </label>
              <div className="grid grid-cols-3 gap-1 bg-zinc-100 p-1 rounded-xl border border-zinc-200">
                <button
                  type="button"
                  onClick={() => handleRoleChange('student')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    selectedRole === 'student'
                      ? 'bg-zinc-900 text-white shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleChange('recruiter')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    selectedRole === 'recruiter'
                      ? 'bg-zinc-900 text-white shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  Recruiter
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleChange('admin')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    selectedRole === 'admin'
                      ? 'bg-zinc-900 text-white shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-zinc-700">
                Email address
              </label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="block w-full pl-10 pr-3 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-zinc-700">
                Password
              </label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-650"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

             <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 bg-white border-zinc-300 rounded text-zinc-900 focus:ring-zinc-900"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-zinc-550 select-none font-medium">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <Link to="/forgot-password" className="font-semibold text-zinc-600 hover:text-zinc-900 transition-colors">
                  Forgot password?
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-zinc-900 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 disabled:opacity-50 transition-all font-sans"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="relative flex items-center justify-center my-3">
                <span className="absolute inset-x-0 h-px bg-zinc-200"></span>
                <span className="relative bg-white px-3 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Or continue with</span>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-zinc-200 rounded-xl shadow-sm text-xs font-bold text-zinc-700 bg-white hover:bg-zinc-50 focus:outline-none transition-all font-sans"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5.04c1.62 0 3.08.56 4.22 1.66l3.15-3.15C17.45 1.76 14.93 1 12 1 7.37 1 3.41 3.66 1.48 7.55l3.86 3C6.25 7.63 8.9 5.04 12 5.04z" />
                  <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.35H12v4.51h6.44c-.28 1.44-1.09 2.67-2.32 3.5l3.6 2.79c2.1-1.93 3.77-4.78 3.77-8.45z" />
                  <path fill="#FBBC05" d="M5.34 14.55c-.24-.72-.38-1.49-.38-2.3c0-.81.14-1.58.38-2.3L1.48 6.95C.54 8.87 0 11.02 0 13.25s.54 4.38 1.48 6.3l3.86-3z" />
                  <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.6-2.79c-.99.66-2.27 1.06-4.36 1.06-3.1 0-5.75-2.59-6.66-5.51L1.48 15.8C3.41 19.69 7.37 23 12 23z" />
                </svg>
                Google Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
