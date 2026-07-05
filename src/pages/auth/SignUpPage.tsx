import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import { Mail, Lock, User, Eye, EyeOff, Zap, ShieldAlert } from 'lucide-react';

export function SignUpPage() {
  const { signupUser, showToast } = useUserContext();
  const navigate = useNavigate();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMethod, setAuthMethod] = useState('Email');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      // Create user and auto-login as student, setting onboarded flag to false
      signupUser(email, firstName, lastName, authMethod, 'student', password);
      showToast('Authentication successful! Welcome to the Onboarding Wizard.', 0, 'success');
      navigate('/onboarding');
    } catch (err: any) {
      showToast(err.message || 'Registration failed!', 0, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-900/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-900/40 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-6">
          <div className="w-10 h-10 bg-white text-zinc-950 rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <span className="text-2xl font-bold tracking-tight">TalentSphere</span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold text-white">Create your account</h2>
        <p className="mt-2 text-center text-sm text-zinc-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-white hover:text-zinc-300 underline transition-colors">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-zinc-900/50 backdrop-blur-xl py-8 px-4 border border-white/10 shadow-2xl rounded-2xl sm:px-10">
          <form className="space-y-5" onSubmit={handleSubmit}>
            
            {/* Split Names */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  First name
                </label>
                <div className="mt-1.5 relative rounded-md shadow-sm">
                  <input
                    id="firstName"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Rahul"
                    className="block w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-400 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lastName" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Last name
                </label>
                <div className="mt-1.5 relative rounded-md shadow-sm">
                  <input
                    id="lastName"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Kumar"
                    className="block w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-400 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Workspace Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Workspace Email
              </label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Mail className="h-4 w-4 text-zinc-500" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@talentsphere.io"
                  className="block w-full pl-10 pr-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-400 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Auth Method Selector */}
            <div>
              <label htmlFor="authMethod" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Authentication Method
              </label>
              <div className="mt-1.5">
                <select
                  id="authMethod"
                  value={authMethod}
                  onChange={(e) => setAuthMethod(e.target.value)}
                  className="block w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:outline-none focus:ring-1 focus:ring-zinc-400 text-sm font-medium"
                >
                  <option value="Email">Email & Password</option>
                  <option value="Google">Google Single Sign-On</option>
                  <option value="GitHub">GitHub Developer SSO</option>
                  <option value="LinkedIn">LinkedIn Talent Connect</option>
                </select>
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Password
              </label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="h-4 w-4 text-zinc-500" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-400 focus:border-transparent transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-350"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center pt-2">
              <input
                id="terms"
                type="checkbox"
                required
                className="h-4 w-4 bg-zinc-950 border-zinc-800 rounded text-zinc-900 focus:ring-offset-0 focus:ring-zinc-950"
              />
              <label htmlFor="terms" className="ml-2 block text-xs text-zinc-400 select-none">
                I agree to the{' '}
                <Link to="/terms" className="text-white hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-white hover:underline">Privacy Policy</Link>
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-zinc-950 bg-white hover:bg-zinc-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-950 disabled:opacity-50 transition-all font-sans"
              >
                {isLoading ? 'Creating account...' : 'Create Account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
