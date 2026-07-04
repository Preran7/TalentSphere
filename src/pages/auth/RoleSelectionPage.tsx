import { useNavigate } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import { GraduationCap, Briefcase, Shield, Zap } from 'lucide-react';

export function RoleSelectionPage() {
  const { resetStateToRole, showToast } = useUserContext();
  const navigate = useNavigate();

  const handleSelectRole = (role: 'student' | 'recruiter' | 'admin') => {
    // Clear user cached ledgers to prevent data bleed
    resetStateToRole(role);
    showToast(`Initializing ${role.toUpperCase()} Workspace...`, 50, 'success');
    
    if (role === 'student') navigate('/dashboard');
    else if (role === 'recruiter') navigate('/recruiter');
    else if (role === 'admin') navigate('/admin');
  };

  const portals = [
    {
      id: 'student' as const,
      title: 'Student Portal',
      desc: 'Learn, practice coding, build projects, and get hired through Socratic AI copilots.',
      icon: GraduationCap,
      color: 'text-blue-600 bg-blue-50/80 border-blue-100',
    },
    {
      id: 'recruiter' as const,
      title: 'HR Portal',
      desc: 'Find verified student profiles, grade assessments, conduct interviews, and hire talent.',
      icon: Briefcase,
      color: 'text-indigo-650 bg-indigo-50/80 border-indigo-100',
    },
    {
      id: 'admin' as const,
      title: 'Admin Portal',
      desc: 'Configure career paths, manage database resources, evaluate metrics, and track portal analytics.',
      icon: Shield,
      color: 'text-purple-650 bg-purple-50/80 border-purple-100',
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50/60 flex flex-col justify-center py-20 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden select-none">
      {/* Background radial soft light glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-zinc-100 rounded-full blur-[120px] -translate-y-1/2 opacity-60 pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-12">
        {/* Header Branding */}
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <Zap className="w-6 h-6 text-blue-600 fill-current" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-black text-zinc-900 tracking-tight">TalentSphere</h1>
            <p className="text-xs text-zinc-505 font-bold uppercase tracking-wider">Enter the institution portal gateway</p>
          </div>
        </div>

        {/* Action Title */}
        <div className="text-center">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-800 tracking-tight">Select Your Access Portal</h2>
        </div>

        {/* Portal Selection Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <button
                key={portal.id}
                onClick={() => handleSelectRole(portal.id)}
                className="bg-white border border-zinc-200 hover:border-zinc-400 p-8 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex flex-col items-center text-center group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shadow-sm ${portal.color}`}>
                  <Icon className="w-5.5 h-5.5" />
                </div>
                
                <h3 className="font-extrabold text-zinc-905 text-sm mb-2">{portal.title}</h3>
                
                <p className="text-xs text-zinc-500 leading-relaxed font-semibold max-w-[200px]">
                  {portal.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
