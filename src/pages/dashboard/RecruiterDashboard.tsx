import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserContext } from '../../contexts/UserContext';
import { supabase } from '../../lib/supabase';
import {
  Briefcase, Users, FileText, Video, Search, Filter, ChevronRight,
  TrendingUp, Star, Award, LogOut, CheckCircle, XCircle, Plus, Mail,
  Phone, Globe, Building2, MapPin, DollarSign, Brain, Trophy, X, FileCheck, Check, Code2
} from 'lucide-react';

interface Candidate {
  id: number;
  name: string;
  avatar: string;
  role: string;
  readinessScore: number;
  skills: string[];
  xp: number;
  level: number;
  projects: number;
  email: string;
  phone: string;
  portfolio: string;
  status?: string;
  codingProfiles?: any;
}

const mockCandidates: Candidate[] = [
  { id: 1, name: 'Rahul Kumar', avatar: 'R', role: 'Full Stack Developer', readinessScore: 82, skills: ['React', 'Node.js', 'Python', 'SQL', 'TypeScript'], xp: 2450, level: 12, projects: 5, email: 'rahul@example.com', phone: '+91 98765 43210', portfolio: 'portfolio.me/rahul', status: 'Shortlisted' },
  { id: 2, name: 'Priya Sharma', avatar: 'P', role: 'AI Engineer', readinessScore: 94, skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Docker', 'AWS'], xp: 4100, level: 20, projects: 7, email: 'priya@example.com', phone: '+91 87654 32109', portfolio: 'portfolio.me/priyasharma', status: 'Interviewing' },
  { id: 3, name: 'Amit Patel', avatar: 'A', role: 'Backend Developer', readinessScore: 88, skills: ['Java', 'Spring Boot', 'SQL', 'PostgreSQL', 'Docker', 'Kubernetes'], xp: 3200, level: 15, projects: 4, email: 'amit@example.com', phone: '+91 76543 21098', portfolio: 'portfolio.me/amitpatel', status: 'Pending' },
  { id: 4, name: 'Sneha Reddy', avatar: 'S', role: 'UI/UX Designer', readinessScore: 79, skills: ['Figma', 'UX Research', 'HTML', 'CSS', 'Framer'], xp: 1800, level: 9, projects: 6, email: 'sneha@example.com', phone: '+91 65432 10987', portfolio: 'portfolio.me/snehadesigns', status: 'Interviewing' }
];

export function RecruiterDashboard() {
  const { logoutUser, showToast } = useUserContext();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'search' | 'jobs' | 'applicants' | 'grading'>('search');
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);

  // Load profiles dynamically from Supabase
  useEffect(() => {
    const fetchSupabaseCandidates = async () => {
      try {
        const localUserJson = localStorage.getItem('talentsphere_user_state');
        const localUserState = localUserJson ? JSON.parse(localUserJson) : null;
        const localEmail = localUserState?.email || '';
        const localProfiles = localUserState?.codingProfiles || null;

        const { data: profiles, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('role', 'student');
          
        if (profiles && profiles.length > 0) {
          const dbCandidates: Candidate[] = (profiles as any[]).map((p: any) => {
            const isLocal = p.email === localEmail;
            return {
              id: p.id,
              name: `${p.first_name || 'Anonymous'} ${p.last_name || ''}`.trim(),
              avatar: p.first_name ? p.first_name.charAt(0).toUpperCase() : 'U',
              role: p.career_goal || 'Full Stack Developer',
              readinessScore: p.xp > 1000 ? 92 : p.xp > 500 ? 84 : 72,
              skills: ['React', 'Node.js', 'Python', 'SQL', 'TypeScript'],
              xp: p.xp || 0,
              level: p.current_level || 1,
              projects: 3,
              email: p.email,
              phone: '+91 99999 99999',
              portfolio: 'portfolio.me/' + (p.first_name ? p.first_name.toLowerCase() : 'user'),
              status: 'Applied',
              codingProfiles: isLocal ? localProfiles : (p.coding_profiles_data || null)
            };
          });
          
          setCandidates(prev => {
            const filteredMock = mockCandidates.map(mc => {
              if (mc.email === localEmail) {
                return { ...mc, codingProfiles: localProfiles };
              }
              return mc;
            });
            const filteredDb = dbCandidates.filter(db => db.email !== localEmail);
            const activeDbCandidate = dbCandidates.find(db => db.email === localEmail);
            
            const list = [...filteredDb, ...filteredMock];
            if (activeDbCandidate) {
              return [activeDbCandidate, ...list.filter(item => item.email !== localEmail)];
            }
            return list;
          });
        } else {
          setCandidates(prev => {
            return mockCandidates.map(mc => {
              if (mc.email === localEmail) {
                return { ...mc, codingProfiles: localProfiles };
              }
              return mc;
            });
          });
        }
      } catch (err) {
        console.warn("Could not fetch candidates from Supabase: ", err);
      }
    };
    
    fetchSupabaseCandidates();
  }, []);
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('All');
  const [selectedSkillFilter, setSelectedSkillFilter] = useState('All');
  const [minScoreFilter, setMinScoreFilter] = useState(70);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  // Live grading parameters
  const [gradeCandidateId, setGradeCandidateId] = useState(1);
  const [gradeTechnical, setGradeTechnical] = useState(85);
  const [gradeCommunication, setGradeCommunication] = useState(80);
  const [gradeProblemSolving, setGradeProblemSolving] = useState(88);
  const [gradeComments, setGradeComments] = useState('Excellent algorithmic explanation. Very clean architectural structure.');
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offeredCandidateName, setOfferedCandidateName] = useState('');

  // Job Posting State
  const [postedJobs, setPostedJobs] = useState([
    { id: 1, title: 'Full Stack Engineer', department: 'Engineering', location: 'Bengaluru (Hybrid)', applicants: 12, status: 'Active' },
    { id: 2, title: 'AI Research Scientist', department: 'AI Lab', location: 'Remote', applicants: 8, status: 'Active' },
    { id: 3, title: 'Salesforce Developer', department: 'Enterprise Platforms', location: 'Hyderabad (Office)', applicants: 3, status: 'Closed' }
  ]);
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobDept, setNewJobDept] = useState('Engineering');
  const [newJobLoc, setNewJobLoc] = useState('Bengaluru (Hybrid)');

  // Applications
  const [applicants, setApplicants] = useState([
    { id: 1, name: 'Rahul Kumar', job: 'Full Stack Engineer', atsScore: 87, readiness: 82, status: 'Interviewing' },
    { id: 2, name: 'Priya Sharma', job: 'AI Research Scientist', atsScore: 94, readiness: 94, status: 'Applied' },
    { id: 3, name: 'Amit Patel', job: 'Full Stack Engineer', atsScore: 82, readiness: 88, status: 'Reviewing' },
    { id: 4, name: 'Sneha Reddy', job: 'UI/UX Designer', atsScore: 89, readiness: 79, status: 'Interviewing' }
  ]);

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobTitle.trim()) return;

    const newJob = {
      id: Date.now(),
      title: newJobTitle,
      department: newJobDept,
      location: newJobLoc,
      applicants: 0,
      status: 'Active'
    };

    setPostedJobs([newJob, ...postedJobs]);
    setNewJobTitle('');
    showToast(`Job listing created: ${newJob.title}`, 0, 'success');
  };

  const handleUpdateStatus = (id: number, status: string) => {
    setApplicants(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    showToast(`Application updated to: ${status}`, 0, 'success');
  };

  const handleGradeSubmit = () => {
    const candidate = mockCandidates.find(c => c.id === Number(gradeCandidateId));
    if (!candidate) return;

    const overallScore = Math.round((gradeTechnical + gradeCommunication + gradeProblemSolving) / 3);

    // Save result to localStorage for student mockup integrations
    const stored = localStorage.getItem('talentsphere_interview_results');
    const pastResults = stored ? JSON.parse(stored) : [];
    
    const newResult = {
      id: Date.now().toString(),
      type: 'Recruiter Assessment',
      company: 'TalentSphere Partner Co.',
      role: candidate.role,
      score: overallScore,
      date: 'Just now',
      duration: '45 min',
      communication: gradeCommunication,
      technical: gradeTechnical,
      problemSolving: gradeProblemSolving,
      strengths: ['Strong code layout', 'Quantifiable project metrics'],
      improvements: ['Improve SQL isolation knowledge'],
      feedback: gradeComments,
      fillerWords: 4,
      speakingSpeed: 125,
      eyeContact: 95
    };

    const updated = [newResult, ...pastResults];
    localStorage.setItem('talentsphere_interview_results', JSON.stringify(updated));

    showToast(`Grading ledger sync completed for ${candidate.name}!`, 0, 'success');
  };

  const handleTriggerHire = () => {
    const candidate = mockCandidates.find(c => c.id === Number(gradeCandidateId));
    if (!candidate) return;
    setOfferedCandidateName(candidate.name);
    setShowOfferModal(true);
  };

  const confirmHireOffer = () => {
    setShowOfferModal(false);
    showToast(`Hiring Offer letter dispatched to ${offeredCandidateName}!`, 0, 'success');
  };

  // Filter candidates
  const filteredCandidates = candidates.filter((cand) => {
    const matchesRole = selectedRoleFilter === 'All' || cand.role === selectedRoleFilter;
    const matchesSkill = selectedSkillFilter === 'All' || cand.skills.includes(selectedSkillFilter);
    const matchesScore = cand.readinessScore >= minScoreFilter;
    return matchesRole && matchesSkill && matchesScore;
  });

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-zinc-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-zinc-900 text-white rounded-lg flex items-center justify-center font-bold">
              TS
            </div>
            <div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest block leading-none">Enterprise</span>
              <h1 className="text-sm font-bold text-zinc-900 mt-1">TalentSphere Recruiter Suite</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-zinc-905">Google Careers HR</p>
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Lead Recruiter</p>
            </div>
            <button
              onClick={logoutUser}
              className="p-2 hover:bg-zinc-150 rounded-lg text-zinc-600 transition-colors border"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Recruiter Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-450 uppercase tracking-wider block">Vetted Pool</span>
              <h2 className="text-2xl font-black text-zinc-900 leading-none">420</h2>
              <span className="text-[10px] text-green-600 font-bold block mt-1">↑ 8% vs last month</span>
            </div>
            <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-450 uppercase tracking-wider block">ATS Resume Downloads</span>
              <h2 className="text-2xl font-black text-zinc-900 leading-none">182</h2>
              <span className="text-[10px] text-green-600 font-bold block mt-1">↑ 12% vs last week</span>
            </div>
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-455 uppercase tracking-wider block">Interviews Scheduled</span>
              <h2 className="text-2xl font-black text-zinc-900 leading-none">14</h2>
              <span className="text-[10px] text-green-600 font-bold block mt-1">↑ 4% vs yesterday</span>
            </div>
            <div className="w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <Video className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex border border-zinc-200 bg-white p-1.5 rounded-xl shadow-xs overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab('search')}
            className={`px-4 py-2 text-xs font-black uppercase rounded-lg transition-all whitespace-nowrap border ${
              activeTab === 'search'
                ? 'bg-indigo-50 text-indigo-750 border-indigo-150 shadow-xs'
                : 'text-zinc-600 hover:bg-zinc-50 border-transparent'
            }`}
          >
            Talent Search Pool
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-4 py-2 text-xs font-black uppercase rounded-lg transition-all whitespace-nowrap border ${
              activeTab === 'jobs'
                ? 'bg-indigo-50 text-indigo-750 border-indigo-150 shadow-xs'
                : 'text-zinc-600 hover:bg-zinc-50 border-transparent'
            }`}
          >
            Manage Jobs
          </button>
          <button
            onClick={() => setActiveTab('applicants')}
            className={`px-4 py-2 text-xs font-black uppercase rounded-lg transition-all whitespace-nowrap border ${
              activeTab === 'applicants'
                ? 'bg-indigo-50 text-indigo-750 border-indigo-150 shadow-xs'
                : 'text-zinc-600 hover:bg-zinc-50 border-transparent'
            }`}
          >
            Applications ({applicants.length})
          </button>
          <button
            onClick={() => setActiveTab('grading')}
            className={`px-4 py-2 text-xs font-black uppercase rounded-lg transition-all whitespace-nowrap border ${
              activeTab === 'grading'
                ? 'bg-indigo-50 text-indigo-755 border-indigo-150 shadow-xs'
                : 'text-zinc-600 hover:bg-zinc-50 border-transparent'
            }`}
          >
            Live Candidate Grading
          </button>
        </div>

        {/* TALENT SEARCH POOL */}
        {activeTab === 'search' && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter Panel */}
            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-zinc-400">
                <Filter className="w-5 h-5" />
                <span className="text-sm text-zinc-650 font-medium">Filter Pool:</span>
              </div>
              <select
                value={selectedRoleFilter}
                onChange={(e) => setSelectedRoleFilter(e.target.value)}
                className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-zinc-700 min-w-[150px]"
              >
                <option value="All">All Roles</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="AI Engineer">AI Engineer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="UI/UX Designer">UI/UX Designer</option>
              </select>

              <select
                value={selectedSkillFilter}
                onChange={(e) => setSelectedSkillFilter(e.target.value)}
                className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-zinc-700 min-w-[130px]"
              >
                <option value="All">All Skills</option>
                <option value="React">React</option>
                <option value="Python">Python</option>
                <option value="SQL">SQL</option>
                <option value="Docker">Docker</option>
                <option value="Figma">Figma</option>
              </select>

              <div className="flex items-center gap-2.5 text-xs font-bold text-zinc-650">
                <span>Readiness Score &gt;= {minScoreFilter}%</span>
                <div className="flex items-center gap-1.5 bg-zinc-50 px-3 py-1.5 border rounded-lg">
                  <span className="text-[10px] text-zinc-400">0%</span>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    step="5"
                    value={minScoreFilter}
                    onChange={(e) => setMinScoreFilter(Number(e.target.value))}
                    className="w-28 accent-indigo-600 cursor-ew-resize h-1 bg-zinc-200 rounded-lg appearance-none"
                  />
                  <span className="text-[10px] text-zinc-400">100%</span>
                </div>
              </div>
            </div>

            {/* Candidates Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {filteredCandidates.map((cand) => (
                <div
                  key={cand.id}
                  onClick={() => setSelectedCandidate(cand)}
                  className="bg-white rounded-2xl border border-zinc-200 shadow-sm hover:border-zinc-500 p-6 flex flex-col justify-between transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-zinc-900 text-white font-bold rounded-xl flex items-center justify-center text-lg">
                        {cand.avatar}
                      </div>
                      <div>
                        <h3 className="font-bold text-zinc-900 group-hover:text-zinc-650 transition-colors text-base">
                          {cand.name}
                        </h3>
                        <span className="text-xs text-zinc-505">{cand.role}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-2.5 py-0.5 rounded-full">
                      Readiness: {cand.readinessScore}%
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {cand.skills.map((s) => (
                      <span key={s} className="text-[10px] bg-zinc-50 text-zinc-700 px-2.5 py-0.5 rounded-full border">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-zinc-100 pt-4 mt-5">
                    <span className="text-xs text-zinc-500">Lvl {cand.level} · {cand.xp} XP</span>
                    <span className="text-xs font-bold text-zinc-900 flex items-center gap-1">
                      View Profile <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MANAGE JOBS */}
        {activeTab === 'jobs' && (
          <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-6">
              <h3 className="font-bold text-zinc-900 text-lg flex items-center gap-2">
                <Plus className="w-5 h-5" /> Post New Job
              </h3>
              <form onSubmit={handlePostJob} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1">Job Title</label>
                  <input
                    type="text"
                    required
                    value={newJobTitle}
                    onChange={(e) => setNewJobTitle(e.target.value)}
                    placeholder="e.g. Frontend Developer"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1">Department</label>
                  <select
                    value={newJobDept}
                    onChange={(e) => setNewJobDept(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="AI Lab">AI Lab</option>
                    <option value="Design">Design</option>
                    <option value="Enterprise Platforms">Enterprise Platforms</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 uppercase mb-1">Work Mode</label>
                  <select
                    value={newJobLoc}
                    onChange={(e) => setNewJobLoc(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-700 font-semibold"
                  >
                    <option value="Remote">Remote</option>
                    <option value="Bengaluru (Hybrid)">Bengaluru (Hybrid)</option>
                    <option value="Hyderabad (Office)">Hyderabad (Office)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-bold transition-all shadow-md"
                >
                  Create Listing
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-bold text-zinc-900 text-lg">Posted Openings</h3>
              <div className="bg-white rounded-xl border overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                  <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-650">
                    <tr>
                      <th className="px-6 py-3">Title</th>
                      <th className="px-6 py-3">Department</th>
                      <th className="px-6 py-3">Location</th>
                      <th className="px-6 py-3">Applicants</th>
                      <th className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 text-zinc-900 normal-case">
                    {postedJobs.map((job) => (
                      <tr key={job.id} className="hover:bg-zinc-50/50">
                        <td className="px-6 py-4 font-bold">{job.title}</td>
                        <td className="px-6 py-4 text-zinc-550">{job.department}</td>
                        <td className="px-6 py-4 text-zinc-500">{job.location}</td>
                        <td className="px-6 py-4 font-bold">{job.applicants} candidates</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            job.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-zinc-100 text-zinc-400'
                          }`}>
                            {job.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CANDIDATE APPLICATIONS */}
        {activeTab === 'applicants' && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-bold text-zinc-900 text-lg">Manage Applications</h3>
            <div className="bg-white rounded-xl border overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-650">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Job Applied</th>
                    <th className="px-6 py-3">ATS Score</th>
                    <th className="px-6 py-3">Readiness</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-900 normal-case font-semibold">
                  {applicants.map((a) => (
                    <tr key={a.id} className="hover:bg-zinc-50/50">
                      <td className="px-6 py-4 font-bold">{a.name}</td>
                      <td className="px-6 py-4 text-zinc-550">{a.job}</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-50 border border-green-200 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold">
                          {a.atsScore}% ATS
                        </span>
                      </td>
                      <td className="px-6 py-4 text-zinc-900">{a.readiness}%</td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full border uppercase font-bold">
                          {a.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleUpdateStatus(a.id, 'Interviewing')}
                          className="p-1 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded"
                          title="Approve to Interview"
                        >
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(a.id, 'Rejected')}
                          className="p-1 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded"
                          title="Reject Application"
                        >
                          <XCircle className="w-5 h-5 text-red-500" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* LIVE CANDIDATE GRADING WORKSPACE */}
        {activeTab === 'grading' && (
          <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
            {/* Form card */}
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
              <div>
                <h3 className="font-bold text-zinc-900 text-sm">Grading Workspace</h3>
                <p className="text-xs text-zinc-500">Conduct interview reviews and submit results to student profile ledger</p>
              </div>

              {/* Select candidate */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-zinc-500 uppercase">Target Candidate</label>
                <select
                  value={gradeCandidateId}
                  onChange={(e) => setGradeCandidateId(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none font-semibold"
                >
                  {mockCandidates.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.role})</option>
                  ))}
                </select>
              </div>

              {/* Grade metrics sliders */}
              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-zinc-705">
                    <span>Technical Score</span>
                    <span>{gradeTechnical}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={gradeTechnical}
                    onChange={(e) => setGradeTechnical(Number(e.target.value))}
                    className="w-full accent-zinc-900"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-zinc-705">
                    <span>Communication Score</span>
                    <span>{gradeCommunication}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={gradeCommunication}
                    onChange={(e) => setGradeCommunication(Number(e.target.value))}
                    className="w-full accent-zinc-900"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-zinc-705">
                    <span>Problem Solving</span>
                    <span>{gradeProblemSolving}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={gradeProblemSolving}
                    onChange={(e) => setGradeProblemSolving(Number(e.target.value))}
                    className="w-full accent-zinc-900"
                  />
                </div>
              </div>

              {/* Comments feedback */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-zinc-500 uppercase">Socratic Review Comments</label>
                <textarea
                  value={gradeComments}
                  onChange={(e) => setGradeComments(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-xs focus:outline-none h-24 resize-none font-semibold text-zinc-800"
                />
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleGradeSubmit}
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <FileCheck className="w-3.5 h-3.5" /> Submit Marks Ledger
                </button>
                <button
                  onClick={handleTriggerHire}
                  className="w-full py-2.5 bg-green-700 hover:bg-green-800 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" /> Hire & Offer Placement
                </button>
              </div>
            </div>

            {/* Target Candidate detailed stats display */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
              <h3 className="font-bold text-zinc-900 text-sm border-b pb-2 uppercase tracking-wider">Candidate Profile Vetting</h3>
              
              {mockCandidates.find(c => c.id === Number(gradeCandidateId)) ? (
                (() => {
                  const candidate = mockCandidates.find(c => c.id === Number(gradeCandidateId))!;
                  return (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-zinc-150 border flex items-center justify-center text-xl font-bold">
                          {candidate.avatar}
                        </div>
                        <div>
                          <h4 className="font-black text-zinc-900 text-lg leading-tight">{candidate.name}</h4>
                          <span className="text-xs text-zinc-500 font-bold block mt-1 uppercase">{candidate.role}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                        <div className="bg-zinc-50 border p-3.5 rounded-xl">
                          <span className="text-xl font-black text-zinc-900">{candidate.readinessScore}%</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">Readiness</span>
                        </div>
                        <div className="bg-zinc-50 border p-3.5 rounded-xl">
                          <span className="text-xl font-black text-zinc-900">{candidate.xp}</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">XP Points</span>
                        </div>
                        <div className="bg-zinc-50 border p-3.5 rounded-xl">
                          <span className="text-xl font-black text-zinc-900">Lvl {candidate.level}</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">User Level</span>
                        </div>
                        <div className="bg-zinc-50 border p-3.5 rounded-xl">
                          <span className="text-xl font-black text-zinc-900">{candidate.projects}</span>
                          <span className="text-[9px] text-zinc-500 block uppercase font-bold mt-1">Projects</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase block mb-2">Verified Skill Stack</span>
                        <div className="flex flex-wrap gap-1.5">
                          {candidate.skills.map(s => (
                            <span key={s} className="px-2.5 py-1 bg-white border text-xs font-bold text-zinc-700 rounded-lg">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : null}
            </div>
          </div>
        )}

      </main>

      {/* Candidate Detail Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl p-6 relative animate-scale-in">
            <button
              onClick={() => setSelectedCandidate(null)}
              className="absolute top-4 right-4 p-2 text-zinc-500 hover:bg-zinc-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 border-b border-zinc-100 pb-5">
              <div className="w-16 h-16 rounded-full bg-zinc-900 text-white font-bold flex items-center justify-center text-xl shadow-lg">
                {selectedCandidate.avatar}
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900">{selectedCandidate.name}</h3>
                <p className="text-zinc-550 text-sm">{selectedCandidate.role}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-green-50 text-green-800 font-semibold px-2.5 py-0.5 rounded-full border border-green-200 flex items-center gap-1">
                    <Brain className="w-3.5 h-3.5 animate-pulse" /> Readiness Score: {selectedCandidate.readinessScore}%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-5 space-y-6">
              <div>
                <h4 className="text-sm font-bold text-zinc-900 mb-2">Technical Skills Vetted</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCandidate.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-zinc-100 text-zinc-700 text-xs rounded-full border border-zinc-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <span className="text-xs text-zinc-500 block font-medium">XP Accumulated</span>
                  <span className="text-lg font-bold text-zinc-900 flex items-center gap-1 mt-1">
                    <Trophy className="w-4.5 h-4.5 text-zinc-650" /> {selectedCandidate.xp} pts (Lvl {selectedCandidate.level})
                  </span>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <span className="text-xs text-zinc-500 block font-medium">Completed Projects</span>
                  <span className="text-lg font-bold text-zinc-900 mt-1">{selectedCandidate.projects} Projects</span>
                </div>
              </div>

              {selectedCandidate.codingProfiles && Object.keys(selectedCandidate.codingProfiles).some(k => selectedCandidate.codingProfiles[k]?.username) && (
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 mb-3 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4 text-zinc-700 animate-pulse" /> Live Coding Profiles
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {Object.keys(selectedCandidate.codingProfiles).map((platformKey) => {
                      const p = selectedCandidate.codingProfiles[platformKey];
                      if (!p || !p.username) return null;

                      let platformName = platformKey.toUpperCase();
                      let color = 'bg-zinc-500';
                      let summaryText = '';

                      if (platformKey === 'leetcode') {
                        platformName = 'LeetCode';
                        color = 'bg-amber-500';
                        summaryText = `${p.stats?.solved || 0} Solved · ${p.stats?.contestRating || 0} Rating`;
                      } else if (platformKey === 'codeforces') {
                        platformName = 'Codeforces';
                        color = 'bg-red-500';
                        summaryText = `Rating: ${p.stats?.rating || 0} · ${p.stats?.solved || 0} Solved`;
                      } else if (platformKey === 'codechef') {
                        platformName = 'CodeChef';
                        color = 'bg-yellow-600';
                        summaryText = `${p.stats?.stars || '1★'} Stars · ${p.stats?.rating || 0} Rating`;
                      } else if (platformKey === 'hackerrank') {
                        platformName = 'HackerRank';
                        color = 'bg-green-500';
                        summaryText = `Score: ${p.stats?.score || 0} · ${p.stats?.problemsSolved || 0} Solved`;
                      } else if (platformKey === 'geeksforgeeks') {
                        platformName = 'GeeksforGeeks';
                        color = 'bg-green-700';
                        summaryText = `Score: ${p.stats?.originalScore || 0} · ${p.stats?.problemsSolved || 0} Solved`;
                      } else if (platformKey === 'interviewbit') {
                        platformName = 'InterviewBit';
                        color = 'bg-blue-600';
                        summaryText = `Score: ${p.stats?.score || 0} · ${p.stats?.problemsSolved || 0} Solved`;
                      } else if (platformKey === 'github') {
                        platformName = 'GitHub';
                        color = 'bg-zinc-700';
                        summaryText = `${p.stats?.publicRepos || 0} Repos · ${p.stats?.contributions || 0} Contribs`;
                      }

                      return (
                        <div key={platformKey} className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${color}`} />
                              <span className="text-xs font-black text-zinc-800">{platformName}</span>
                            </div>
                            <span className="text-[10px] text-zinc-500 font-semibold block mt-0.5">{summaryText}</span>
                          </div>
                          <a
                            href={p.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-bold text-indigo-650 hover:text-indigo-800 underline flex items-center gap-0.5"
                          >
                            Profile <ChevronRight className="w-3 h-3" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-sm font-bold text-zinc-900 mb-2">Contact Details</h4>
                <div className="space-y-2 text-sm text-zinc-650">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-zinc-400" /> {selectedCandidate.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-zinc-400" /> {selectedCandidate.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-zinc-400" /> {selectedCandidate.portfolio}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 flex gap-2">
              <button
                onClick={() => {
                  showToast(`Interview invite triggered for ${selectedCandidate.name}!`, 0, 'success');
                  setSelectedCandidate(null);
                }}
                className="flex-1 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl text-xs transition-all shadow-md"
              >
                Invite to Interview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HIRING PLACEMENT OFFER LETTER MODAL */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl border p-6 flex flex-col justify-between animate-scale-in font-sans">
            <div className="space-y-6">
              <div className="flex justify-between items-start border-b pb-4 border-zinc-200">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-6 h-6 text-green-700 animate-bounce" />
                  <h3 className="font-extrabold text-zinc-900 text-lg uppercase tracking-wider">Placement Offer Letter</h3>
                </div>
                <button
                  onClick={() => setShowOfferModal(false)}
                  className="p-1 text-zinc-400 hover:bg-zinc-50 rounded-lg"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="p-5 bg-zinc-50 rounded-xl border text-xs leading-relaxed text-zinc-700 space-y-3 font-mono">
                <p className="font-black text-zinc-900">Date: July 5, 2026</p>
                <p>Dear **{offeredCandidateName}**,</p>
                <p>
                  We are pleased to offer you the position of **Software Development Engineer (SDE)** at **Google Careers India**.
                </p>
                <p>
                  Your validated readiness rating of **94%** and scoring parameters in the mock interview matches our baseline benchmarks.
                </p>
                <p className="font-bold text-zinc-900">Annual compensation package: ₹24L per annum base.</p>
                <p>We look forward to onboarding you in the upcoming cohort!</p>
              </div>
            </div>

            <div className="flex gap-2 pt-6 mt-6 border-t">
              <button
                onClick={() => setShowOfferModal(false)}
                className="flex-1 py-2 bg-white border rounded-xl text-xs font-bold hover:bg-zinc-50 text-zinc-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmHireOffer}
                className="flex-1 py-2 bg-green-700 hover:bg-green-800 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Send Offer Letter
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
