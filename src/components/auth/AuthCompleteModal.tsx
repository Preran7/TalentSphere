import { useState } from 'react';
import { useUserContext } from '../../contexts/UserContext';
import { GraduationCap, BookOpen, Calendar, User, ArrowRight, Loader2 } from 'lucide-react';

export function AuthCompleteModal() {
  const { state, updateUserProfile, showToast } = useUserContext();
  
  // Show only if authenticated student and profile is not complete
  const isStudent = state.isAuthenticated && state.role === 'student';
  const isProfileIncomplete = !state.college || !state.branch || !state.graduationYear;
  const show = isStudent && isProfileIncomplete;

  const [name, setName] = useState(state.name || '');
  const [college, setCollege] = useState('');
  const [branch, setBranch] = useState('');
  const [graduationYear, setGraduationYear] = useState('2026');
  const [isLoading, setIsLoading] = useState(false);

  if (!show) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !college.trim() || !branch.trim() || !graduationYear.trim()) {
      showToast('All fields are required!', 0, 'error');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsLoading(false);

    updateUserProfile({
      name,
      college,
      branch,
      graduationYear
    });

    showToast('Profile information successfully saved!', 0, 'success');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in font-sans">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-zinc-200 p-6 relative overflow-hidden animate-scale-in">
        {/* Background visual accents */}
        <div className="absolute top-0 left-0 w-48 h-48 bg-zinc-100 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 space-y-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-zinc-900 text-white rounded-xl flex items-center justify-center mx-auto shadow-md mb-3">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-zinc-900">Complete Your Student Profile</h3>
            <p className="text-xs text-zinc-500 mt-1">
              Please provide your college details to get access to the campus leaderboard and job portal.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rahul Kumar"
                  className="block w-full pl-10 pr-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-college" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                College / University
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <input
                  id="modal-college"
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. IIT Delhi"
                  className="block w-full pl-10 pr-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-branch" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                Branch / Specialization
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                  <BookOpen className="h-4 w-4" />
                </div>
                <input
                  id="modal-branch"
                  type="text"
                  required
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  placeholder="e.g. Computer Science"
                  className="block w-full pl-10 pr-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-year" className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                Graduation Year
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                  <Calendar className="h-4 w-4" />
                </div>
                <select
                  id="modal-year"
                  required
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  className="block w-full pl-10 pr-3.5 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 text-xs font-semibold"
                >
                  <option value="2024">2024</option>
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                  <option value="2029">2029</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center gap-1.5 py-3 px-4 border border-transparent rounded-xl shadow-md text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 disabled:opacity-50 transition-all font-sans"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Saving details...
                  </>
                ) : (
                  <>
                    Save & Complete <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
