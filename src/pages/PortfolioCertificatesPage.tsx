import { useState } from 'react';
import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Linkedin, Mail, Globe, Award, Rocket, FileText, Code2, GraduationCap, Search, Flame, Star, Sparkles, X, Loader2 } from 'lucide-react';
import { certificates, badges } from '../data/careers';
import { certificationsData } from '../data/certificationsData';
import { useUserContext } from '../contexts/UserContext';

export function PortfolioBuilderPage() {
  const [selectedTheme, setSelectedTheme] = useState<'minimal' | 'obsidian' | 'console'>('minimal');
  const [isEditing, setIsEditing] = useState(false);

  // Editable Profile States
  const [name, setName] = useState('Rahul Kumar');
  const [roleTitle, setRoleTitle] = useState('AI Engineer & ML Solutions Architect');
  const [bio, setBio] = useState('Designing and deploying resilient cognitive intelligence agents, deep learning pipelines, and vector retrieval architectures.');
  const [githubUrl, setGithubUrl] = useState('https://github.com/rahul-ai');
  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/in/rahul-ai');
  const [email, setEmail] = useState('rahul.kumar@talentsphere.io');
  
  const [skillsList, setSkillsList] = useState<string[]>([
    'Python', 'PyTorch', 'LangChain', 'PostgreSQL', 'Docker', 'AWS SageMaker', 'React', 'Vector Databases'
  ]);
  const [newSkill, setNewSkill] = useState('');

  const [projectsList, setProjectsList] = useState([
    { title: 'Agentic Workflow Orchestrator', tech: 'Python, LangChain, ChromaDB', desc: 'Engineered a Socratic multi-agent planner using vector embeddings, reducing latency of local inference runs by 40%.' },
    { title: 'Deduplicated Ingestion Pipeline', tech: 'Node.js, PostgreSQL, Docker', desc: 'Designed a real-time web scraper with deduplication filters, feeding 10k+ scraped opportunity listings into a clean DB index.' }
  ]);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjTech, setNewProjTech] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim() && !skillsList.includes(newSkill.trim())) {
      setSkillsList([...skillsList, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkillsList(skillsList.filter(s => s !== skill));
  };

  const handleAddProject = () => {
    if (newProjTitle.trim() && newProjDesc.trim()) {
      setProjectsList([...projectsList, {
        title: newProjTitle.trim(),
        tech: newProjTech.trim() || 'General Stack',
        desc: newProjDesc.trim()
      }]);
      setNewProjTitle('');
      setNewProjTech('');
      setNewProjDesc('');
    }
  };

  const handleRemoveProject = (index: number) => {
    setProjectsList(projectsList.filter((_, i) => i !== index));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      selectedTheme === 'minimal' ? 'bg-white text-zinc-900' :
      selectedTheme === 'obsidian' ? 'bg-zinc-950 text-zinc-100' :
      'bg-black text-green-500 font-mono'
    }`}>
      <Header />
      <main className="pt-20">
        
        {/* Preview Control Hub */}
        <section className={`py-4 border-b transition-colors duration-300 ${
          selectedTheme === 'minimal' ? 'bg-zinc-50 border-zinc-200' :
          selectedTheme === 'obsidian' ? 'bg-zinc-900/50 border-zinc-800' :
          'bg-zinc-950 border-green-500/20'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Select Portfolio template Theme:</span>
              <div className="flex gap-1.5">
                {(['minimal', 'obsidian', 'console'] as const).map((theme) => (
                  <button
                    key={theme}
                    onClick={() => setSelectedTheme(theme)}
                    className={`px-3 py-1 text-[10px] font-extrabold uppercase rounded-lg border transition-all ${
                      selectedTheme === theme
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold rounded-lg"
              >
                {isEditing ? 'Close Editor' : 'Edit Portfolio Details'}
              </button>
              <button
                onClick={() => {
                  localStorage.setItem('talentsphere_portfolio_data', JSON.stringify({ name, roleTitle, bio, githubUrl, linkedinUrl, email, skillsList, projectsList, selectedTheme }));
                  alert('Portfolio template settings committed to local ledger!');
                }}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg"
              >
                Save Draft
              </button>
            </div>

          </div>
        </section>

        {/* Inline Live Editor Panel */}
        {isEditing && (
          <section className="bg-zinc-100 py-6 border-b border-zinc-200 text-zinc-900 font-sans">
            <div className="max-w-4xl mx-auto px-4 grid sm:grid-cols-2 gap-6">
              
              <div className="space-y-4">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-500">Personal Information</h3>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-650 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-650 uppercase mb-1">Role/Headline Title</label>
                  <input
                    type="text"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-650 uppercase mb-1">Bio Summary</label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-655 uppercase mb-1">Github URL</label>
                    <input
                      type="text"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-lg px-2 py-1.5 text-[10px] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-655 uppercase mb-1">Linkedin URL</label>
                    <input
                      type="text"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-lg px-2 py-1.5 text-[10px] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-655 uppercase mb-1">Email</label>
                    <input
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-lg px-2 py-1.5 text-[10px] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-500">Skills & Vetted Projects</h3>
                
                {/* Skills add list */}
                <div>
                  <label className="block text-[10px] font-bold text-zinc-655 uppercase mb-1">Add Skill Tags</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="e.g. PyTorch"
                      className="flex-1 bg-white border border-zinc-300 rounded-lg px-3 py-1 text-xs focus:outline-none"
                    />
                    <button
                      onClick={handleAddSkill}
                      className="px-3 py-1 bg-zinc-905 text-white text-xs font-bold rounded-lg"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {skillsList.map(skill => (
                      <span key={skill} className="px-2 py-0.5 bg-zinc-200 rounded text-[9px] font-bold text-zinc-700 flex items-center gap-1">
                        {skill}
                        <button onClick={() => handleRemoveSkill(skill)} className="text-red-500 font-extrabold">×</button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects add list */}
                <div className="border-t pt-3 space-y-2">
                  <span className="block text-[10px] font-bold text-zinc-650 uppercase">Append Featured Project</span>
                  <input
                    type="text"
                    value={newProjTitle}
                    onChange={(e) => setNewProjTitle(e.target.value)}
                    placeholder="Project Title"
                    className="w-full bg-white border border-zinc-300 rounded-lg px-2 py-1 text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newProjTech}
                    onChange={(e) => setNewProjTech(e.target.value)}
                    placeholder="Technologies (comma-separated)"
                    className="w-full bg-white border border-zinc-300 rounded-lg px-2 py-1 text-xs focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={newProjDesc}
                    onChange={(e) => setNewProjDesc(e.target.value)}
                    placeholder="Project Description"
                    className="w-full bg-white border border-zinc-300 rounded-lg px-2 py-1 text-xs focus:outline-none"
                  />
                  <button
                    onClick={handleAddProject}
                    className="px-4 py-1.5 bg-zinc-900 text-white text-[10px] font-extrabold uppercase rounded-lg w-full"
                  >
                    Add Project card
                  </button>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* Portfolio Theme visualizer preview render */}
        <section className={`py-16 transition-all duration-300`}>
          <div className="max-w-4xl mx-auto px-6">
            
            {/* Theme 1: MINIMALIST LIGHT */}
            {selectedTheme === 'minimal' && (
              <div className="space-y-12 animate-fade-in font-sans">
                <div className="text-center py-6">
                  <div className="w-24 h-24 bg-zinc-900 text-white rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-4 shadow">
                    {name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <h1 className="text-3xl font-extrabold text-zinc-900 tracking-tight">{name}</h1>
                  <p className="text-base text-zinc-600 font-bold mt-1">{roleTitle}</p>
                  <p className="text-xs text-zinc-500 max-w-xl mx-auto mt-4 leading-relaxed font-semibold">{bio}</p>
                  
                  <div className="flex justify-center gap-4 mt-6">
                    <a href={githubUrl} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-900 flex items-center gap-1.5 text-xs font-bold">
                      <Github className="w-4 h-4" /> GitHub
                    </a>
                    <a href={linkedinUrl} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-900 flex items-center gap-1.5 text-xs font-bold">
                      <Linkedin className="w-4 h-4" /> LinkedIn
                    </a>
                    <a href={`mailto:${email}`} className="text-zinc-500 hover:text-zinc-900 flex items-center gap-1.5 text-xs font-bold">
                      <Mail className="w-4 h-4" /> Email
                    </a>
                  </div>
                </div>

                <div className="border-t pt-8">
                  <h2 className="text-lg font-black text-zinc-900 mb-4 text-center uppercase tracking-wider">Expertise Index</h2>
                  <div className="flex flex-wrap justify-center gap-2">
                    {skillsList.map(skill => (
                      <span key={skill} className="px-3.5 py-1.5 bg-zinc-50 border rounded-full text-xs font-bold text-zinc-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-8">
                  <h2 className="text-lg font-black text-zinc-900 mb-6 text-center uppercase tracking-wider">Vetted Projects Portfolio</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {projectsList.map((proj, idx) => (
                      <div key={idx} className="bg-white border p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                        {isEditing && (
                          <button onClick={() => handleRemoveProject(idx)} className="absolute top-4 right-4 text-red-500 text-xs font-bold">Delete</button>
                        )}
                        <h3 className="font-extrabold text-sm text-zinc-900 mb-1">{proj.title}</h3>
                        <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block mb-3">{proj.tech}</span>
                        <p className="text-xs text-zinc-600 leading-relaxed font-semibold">{proj.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Theme 2: PREMIUM OBSIDIAN DARK */}
            {selectedTheme === 'obsidian' && (
              <div className="space-y-12 animate-fade-in font-sans text-zinc-200">
                <div className="text-center py-6 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="w-24 h-24 bg-gradient-to-tr from-purple-550 to-cyan-500 text-white rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-4 shadow-lg border border-purple-500/30">
                    {name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <h1 className="text-3xl font-black bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 text-transparent bg-clip-text tracking-tight">{name}</h1>
                  <p className="text-sm text-zinc-400 font-bold mt-1.5 uppercase tracking-widest">{roleTitle}</p>
                  <p className="text-xs text-zinc-500 max-w-xl mx-auto mt-4 leading-relaxed font-semibold">{bio}</p>
                  
                  <div className="flex justify-center gap-4 mt-6">
                    <a href={githubUrl} target="_blank" rel="noreferrer" className="text-zinc-405 hover:text-white flex items-center gap-1.5 text-xs font-bold">
                      <Github className="w-4 h-4 text-purple-400" /> GitHub
                    </a>
                    <a href={linkedinUrl} target="_blank" rel="noreferrer" className="text-zinc-405 hover:text-white flex items-center gap-1.5 text-xs font-bold">
                      <Linkedin className="w-4 h-4 text-purple-400" /> LinkedIn
                    </a>
                    <a href={`mailto:${email}`} className="text-zinc-405 hover:text-white flex items-center gap-1.5 text-xs font-bold">
                      <Mail className="w-4 h-4 text-purple-400" /> Email
                    </a>
                  </div>
                </div>

                <div className="border-t border-zinc-900 pt-8">
                  <h2 className="text-xs font-black text-purple-400 mb-4 text-center uppercase tracking-widest">Skill Inventory</h2>
                  <div className="flex flex-wrap justify-center gap-2">
                    {skillsList.map(skill => (
                      <span key={skill} className="px-3.5 py-1.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-bold text-zinc-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-zinc-900 pt-8">
                  <h2 className="text-xs font-black text-purple-400 mb-6 text-center uppercase tracking-widest">Interactive Project Repositories</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {projectsList.map((proj, idx) => (
                      <div key={idx} className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl hover:border-zinc-700 transition-all relative">
                        {isEditing && (
                          <button onClick={() => handleRemoveProject(idx)} className="absolute top-4 right-4 text-red-500 text-xs font-bold">Delete</button>
                        )}
                        <h3 className="font-extrabold text-sm text-zinc-100 mb-1">{proj.title}</h3>
                        <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest block mb-3">{proj.tech}</span>
                        <p className="text-xs text-zinc-400 leading-relaxed font-medium">{proj.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Theme 3: DEVELOPER monospaced CONSOLE */}
            {selectedTheme === 'console' && (
              <div className="space-y-10 animate-fade-in font-mono text-green-500">
                <div className="border border-green-500/30 p-6 rounded-xl bg-zinc-950 relative overflow-hidden">
                  <div className="absolute top-2 right-2 flex gap-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] text-green-600 block mb-2">// talentSphere console v1.0.0</span>
                  <div className="space-y-1 text-xs">
                    <p><span className="text-zinc-500">$ cat</span> profile.json</p>
                    <p className="text-white mt-1 pl-4 font-bold">{"{"}</p>
                    <p className="text-white pl-8">"name": "{name}",</p>
                    <p className="text-white pl-8">"title": "{roleTitle}",</p>
                    <p className="text-white pl-8">"bio": "{bio}",</p>
                    <p className="text-white pl-8">"email": "{email}"</p>
                    <p className="text-white pl-4 font-bold">{"}"}</p>
                  </div>

                  <div className="flex gap-4 mt-6 pt-4 border-t border-green-500/20 text-xs">
                    <a href={githubUrl} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
                      &gt; github.com
                    </a>
                    <a href={linkedinUrl} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
                      &gt; linkedin.com
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">// skill_ledger.sh</h3>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {skillsList.map(skill => (
                      <span key={skill} className="px-3 py-1 border border-green-500/30 rounded text-green-500 bg-zinc-950">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">// run_vetted_projects.exe</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {projectsList.map((proj, idx) => (
                      <div key={idx} className="border border-green-500/30 p-5 rounded bg-zinc-950 space-y-2 relative">
                        {isEditing && (
                          <button onClick={() => handleRemoveProject(idx)} className="absolute top-4 right-4 text-red-500 text-xs font-bold">Delete</button>
                        )}
                        <h4 className="font-bold text-white text-xs">&gt; {proj.title}</h4>
                        <span className="text-[10px] text-green-700 block font-bold">STACK: {proj.tech}</span>
                        <p className="text-[11px] text-green-400/80 leading-relaxed">{proj.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
export function CertificatesPage() {
  const { state } = useUserContext();
  const [activeCertTab, setActiveCertTab] = useState<'my_certs' | 'explore_certs'>('my_certs');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Dynamic XP State
  const [xp, setXp] = useState(2450);

  // Dynamic Badge rules mapping
  const dynamicBadges = [
    { id: 1, name: 'Problem Solver', icon: 'Trophy', description: 'Solve 50 coding problems', threshold: 500, earned: xp >= 500 },
    { id: 2, name: 'Streak Master', icon: 'Flame', description: 'Maintain 7-day streak', threshold: 1000, earned: xp >= 1000 },
    { id: 3, name: 'Interview Ready', icon: 'Video', description: 'Complete 5 mock interviews', threshold: 1500, earned: xp >= 1500 },
    { id: 4, name: 'Project Builder', icon: 'Rocket', description: 'Complete 3 projects', threshold: 2000, earned: xp >= 2000 },
    { id: 5, name: 'Community Star', icon: 'Star', description: 'Help 10 peers in discussions', threshold: 2500, earned: xp >= 2500 },
    { id: 6, name: 'Code Ninja', icon: 'Code2', description: 'Solve 100 coding problems', threshold: 3000, earned: xp >= 3000 },
    { id: 7, name: 'Early Bird', icon: 'Sunrise', description: 'Complete morning streak for 7 days', threshold: 3500, earned: xp >= 3500 },
    { id: 8, name: 'Quiz Champion', icon: 'Award', description: 'Score 100% in 5 quizzes', threshold: 4000, earned: xp >= 4000 }
  ];

  const earnedBadgesCount = dynamicBadges.filter(b => b.earned).length;

  const handleEarnXp = (amount: number, reason: string) => {
    setXp(prev => {
      const nextXp = prev + amount;
      // Alert check
      const newlyUnlocked = dynamicBadges.filter(b => !b.earned && nextXp >= b.threshold);
      if (newlyUnlocked.length > 0) {
        alert(`Congratulations! You unlocked new badges: ${newlyUnlocked.map(b => b.name).join(', ')}!`);
      }
      return nextXp;
    });
  };

  // Filter unique categories
  const categories = ['All', ...Array.from(new Set(certificationsData.map(c => c.category)))];

  // Filter certifications list
  const filteredCerts = certificationsData.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">Certificates & Achievements</h1>
            <p className="text-zinc-500">Track your credentials and discover industry-recognized certifications</p>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-white p-1 rounded-xl border border-zinc-200 shadow-sm self-start sm:self-center">
            <button
              onClick={() => setActiveCertTab('my_certs')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeCertTab === 'my_certs' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-650 hover:bg-zinc-50'
              }`}
            >
              My Achievements
            </button>
            <button
              onClick={() => setActiveCertTab('explore_certs')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeCertTab === 'explore_certs' ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-650 hover:bg-zinc-50'
              }`}
            >
              IT Certifications Explorer
            </button>
          </div>
        </div>

        {activeCertTab === 'my_certs' ? (
          <>
            {/* Stats */}
            <div className="grid sm:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm">
                <div className="text-3xl font-bold text-zinc-900 mb-1">3</div>
                <p className="text-sm text-zinc-500">Certificates</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm">
                <div className="text-3xl font-bold text-zinc-900 mb-1">{earnedBadgesCount}</div>
                <p className="text-sm text-zinc-500">Badges Earned</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm">
                <div className="text-3xl font-bold text-zinc-900 mb-1">{xp.toLocaleString()}</div>
                <p className="text-sm text-zinc-500">Total XP Ledger</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm">
                <div className="text-3xl font-bold text-zinc-900 mb-1">Level {Math.floor(xp / 200)}</div>
                <p className="text-sm text-zinc-500">Current Rank</p>
              </div>
            </div>

            {/* XP reward allocation ledger widget */}
            <div className="bg-zinc-900 text-white rounded-2xl p-6 border border-zinc-800 shadow-lg mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">XP Reward Allocation Ledger</h3>
              </div>
              <p className="text-xs text-zinc-350 max-w-2xl mb-4 font-medium">
                Simulate coding tasks and certification events to trigger real-time XP accumulation and unlock locked badges:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleEarnXp(200, 'Solved 10 GFG problems')}
                  className="px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-xs font-bold transition-all"
                >
                  +200 XP: Solve Problems
                </button>
                <button
                  onClick={() => handleEarnXp(400, 'Completed Portfolio Theme Project')}
                  className="px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-xs font-bold transition-all"
                >
                  +400 XP: Finish Project
                </button>
                <button
                  onClick={() => handleEarnXp(600, 'Passed AI Mentor technical validation')}
                  className="px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-xs font-bold transition-all"
                >
                  +600 XP: Technical Review Mock
                </button>
              </div>
            </div>

            {/* Certificates */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 mb-8 shadow-sm animate-fade-in">
              <h2 className="text-lg font-semibold text-zinc-900 mb-4">Earned Certificates</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {certificates.map((cert) => (
                  <div key={cert.id} className="bg-zinc-50 rounded-xl p-6 border border-zinc-200 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-zinc-205 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-zinc-700" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-zinc-900 text-sm leading-snug">{cert.title}</h3>
                          <p className="text-xs text-zinc-500 mt-0.5">{cert.issuer}</p>
                        </div>
                      </div>
                      <p className="text-xs text-zinc-650 mb-1">Earned: {new Date(cert.dateEarned).toLocaleDateString()}</p>
                      <p className="text-xs text-zinc-450 mb-3 font-mono">ID: {cert.credentialId}</p>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-2 border-t border-zinc-200">
                      {cert.skills.map((skill) => (
                        <span key={skill} className="text-[10px] bg-zinc-200 text-zinc-700 px-2 py-0.5 rounded font-semibold">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm animate-fade-in">
              <h2 className="text-lg font-semibold text-zinc-900 mb-4">Achievement Badges</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {dynamicBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl text-center flex flex-col justify-between transition-all ${
                      badge.earned ? 'bg-zinc-50 border border-zinc-250 shadow-inner' : 'bg-zinc-50 border border-zinc-150 opacity-40'
                    }`}
                  >
                    <div>
                      <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center transition-all ${
                        badge.earned ? 'bg-zinc-900 text-white shadow-lg' : 'bg-zinc-200 text-zinc-400'
                      }`}>
                        {badge.icon === 'Trophy' && <Award className="w-5 h-5" />}
                        {badge.icon === 'Flame' && <Flame className="w-5 h-5" />}
                        {badge.icon === 'Video' && <Code2 className="w-5 h-5" />}
                        {badge.icon === 'Rocket' && <Rocket className="w-5 h-5" />}
                        {badge.icon === 'Star' && <Star className="w-5 h-5" />}
                        {badge.icon === 'Code2' && <Code2 className="w-5 h-5" />}
                        {badge.icon === 'Award' && <Award className="w-5 h-5" />}
                      </div>
                      <h3 className="text-xs font-bold text-zinc-900 mb-1">{badge.name}</h3>
                      <p className="text-[10px] text-zinc-550 leading-snug">{badge.description}</p>
                    </div>
                    {!badge.earned ? (
                      <span className="text-[9px] font-bold text-red-500 mt-2 block uppercase tracking-wider">Unlocks at {badge.threshold} XP</span>
                    ) : (
                      <span className="text-[9px] font-bold text-green-600 mt-2 block uppercase tracking-wider font-extrabold">Unlocked ✓</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-6 animate-fade-in">
            {/* Search and Category Filters */}
            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search certifications (e.g. AWS, CKA, Security+)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-205 rounded-xl text-sm focus:outline-none focus:border-zinc-450 transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-100">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                      selectedCategory === cat
                        ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
                        : 'bg-zinc-50 text-zinc-550 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Certifications Directory Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCerts.map((cert) => {
                const targetGoal = state.careerGoal || '';
                const words = targetGoal.toLowerCase().split(' ');
                const isRecommended = words.some(word => 
                  word.length > 2 && (
                    cert.category.toLowerCase().includes(word) ||
                    cert.title.toLowerCase().includes(word) ||
                    cert.skills.some(sk => sk.toLowerCase().includes(word))
                  )
                );

                return (
                  <div key={cert.id} className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm hover:shadow-soft transition-all flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0 pr-2">
                          {isRecommended && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[8px] font-bold text-amber-750 bg-amber-50 border border-amber-250 rounded uppercase tracking-wider mb-1.5 w-max">
                              ★ Match for {targetGoal}
                            </span>
                          )}
                          <span className="text-[9px] font-bold text-zinc-455 uppercase tracking-wide block truncate">{cert.category}</span>
                          <h3 className="font-bold text-zinc-900 text-sm leading-snug mt-0.5 truncate" title={cert.title}>{cert.title}</h3>
                          <p className="text-xs text-zinc-505 mt-1 truncate">Provider: {cert.provider}</p>
                        </div>
                        <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg whitespace-nowrap flex-shrink-0 ${
                          cert.type === 'Free' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                        }`}>
                          {cert.type}
                        </span>
                      </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs border-y border-zinc-100 py-3">
                      <div>
                        <span className="text-[10px] text-zinc-400 block font-semibold">Price</span>
                        <span className="font-bold text-zinc-700">{cert.cost}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-400 block font-semibold">Difficulty</span>
                        <span className="font-bold text-zinc-700">{cert.difficulty}</span>
                      </div>
                      <div className="mt-1.5">
                        <span className="text-[10px] text-zinc-400 block font-semibold">Validity</span>
                        <span className="font-bold text-zinc-700">{cert.renewal}</span>
                      </div>
                      <div className="mt-1.5">
                        <span className="text-[10px] text-zinc-400 block font-semibold">Zenith ROI</span>
                        <span className="font-bold text-zinc-700">{cert.roi}/10</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] text-zinc-400 block font-semibold mb-1">Skills Verified</span>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((skill) => (
                          <span key={skill} className="px-2 py-0.5 bg-zinc-50 border text-[10px] text-zinc-650 rounded font-semibold whitespace-nowrap">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between">
                    <div className="text-[10px] text-zinc-450 font-bold uppercase truncate max-w-[130px]">
                      Hiring: {cert.companies[0]}...
                    </div>
                    <a
                      href={`https://${cert.officialLink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800 transition-colors inline-flex items-center gap-1.5"
                    >
                      Guide Page <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
              {filteredCerts.length === 0 && (
                <div className="col-span-full bg-white rounded-2xl p-12 text-center text-zinc-500 border border-zinc-200">
                  No certifications match your search parameters.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ReportsPage() {
  const { state, showToast } = useUserContext();
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const triggerPdfGeneration = async () => {
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsGenerating(false);
    setShowPdfModal(true);
    showToast("PDF report compiled successfully!", 0, 'success');
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">Readiness Reports & Analytics</h1>
            <p className="text-zinc-500">View your aggregate career evaluations and export your certified roadmap ledger</p>
          </div>
          <button
            onClick={triggerPdfGeneration}
            className="px-4 py-2 bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1.5 self-start sm:self-center"
          >
            <Search className="w-4.5 h-4.5" /> Generate Zenith PDF Report
          </button>
        </div>

        {/* Scorecards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm text-center">
            <span className="text-3xl font-black text-zinc-905 block">85%</span>
            <span className="text-[10px] text-zinc-400 block font-bold uppercase mt-1">Overall Career Score</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm text-center">
            <span className="text-3xl font-black text-zinc-905 block">82%</span>
            <span className="text-[10px] text-zinc-400 block font-bold uppercase mt-1">Resume ATS Score</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm text-center">
            <span className="text-3xl font-black text-zinc-905 block">88%</span>
            <span className="text-[10px] text-zinc-400 block font-bold uppercase mt-1">Mock Interview Score</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-sm text-center">
            <span className="text-3xl font-black text-zinc-905 block">76%</span>
            <span className="text-[10px] text-zinc-400 block font-bold uppercase mt-1">Coding platform Index</span>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Core competencies */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
            <h3 className="font-bold text-zinc-900 text-sm uppercase tracking-wider border-b pb-2">Zenith Core Competencies</h3>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-700 mb-1">
                  <span>Frontend Engineering (React/TS)</span>
                  <span className="text-zinc-900">92%</span>
                </div>
                <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden border"><div className="h-full bg-zinc-900" style={{ width: '92%' }} /></div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-700 mb-1">
                  <span>Backend Architectures (Node.js/Redis)</span>
                  <span className="text-zinc-900">85%</span>
                </div>
                <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden border"><div className="h-full bg-zinc-900" style={{ width: '85%' }} /></div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-700 mb-1">
                  <span>Data structures & Algorithms (DSA)</span>
                  <span className="text-zinc-900">76%</span>
                </div>
                <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden border"><div className="h-full bg-zinc-900" style={{ width: '76%' }} /></div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-700 mb-1">
                  <span>SQL Databases & queries</span>
                  <span className="text-zinc-900">68%</span>
                </div>
                <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden border"><div className="h-full bg-zinc-900" style={{ width: '68%' }} /></div>
              </div>
            </div>
          </div>

          {/* Target Action steps */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-4">
            <h3 className="font-bold text-zinc-900 text-sm uppercase tracking-wider border-b pb-2">Target Action sprints</h3>
            
            <div className="space-y-3 text-xs leading-relaxed text-zinc-650">
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-650 font-bold shrink-0 mt-0.5">!</div>
                <div>
                  <h4 className="font-bold text-zinc-900">Bridge SQL Database indices gaps</h4>
                  <p>Read indexing parameters, complete 3 database window function challenges in Coding room.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-655 font-bold shrink-0 mt-0.5">i</div>
                <div>
                  <h4 className="font-bold text-zinc-900">Quantify Resume achievements</h4>
                  <p>Incorporate exact performance statistics inside your project descriptions before submitting to recruiters.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ledger tables */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
          <h3 className="font-bold text-zinc-900 text-sm mb-4 uppercase tracking-wider">Recent compiled ledgers</h3>
          <div className="space-y-3">
            {[
              { name: 'Career Readiness Ledger - July 2026', date: 'Jul 1, 2026', size: '2.4 MB' },
              { name: 'ATS compatibility report - June 2026', date: 'Jun 28, 2026', size: '1.8 MB' },
            ].map((ledger, idx) => (
              <div key={idx} className="flex justify-between items-center p-4 bg-zinc-50 border border-zinc-150 rounded-xl">
                <div>
                  <span className="text-xs font-bold text-zinc-900 block">{ledger.name}</span>
                  <span className="text-[10px] text-zinc-450 block mt-0.5">Compiled: {ledger.date} · Size: {ledger.size}</span>
                </div>
                <button
                  onClick={triggerPdfGeneration}
                  className="px-3 py-1.5 bg-white border border-zinc-200 text-[10px] font-bold rounded-lg hover:bg-zinc-100"
                >
                  Compile Preview
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Loading Modal */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 text-white font-mono">
          <div className="text-center space-y-4">
            <Loader2 className="w-10 h-10 spinner mx-auto text-white" />
            <h3 className="font-bold text-sm uppercase tracking-wider">Compiling zenith ledger data...</h3>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Integrating ATS scores, roadmap milestones, and interview scores...</p>
          </div>
        </div>
      )}

      {/* PDF REPORT VIEW MODAL */}
      {showPdfModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/60 backdrop-blur-sm p-4 print:p-0 print:bg-white overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] print:max-h-none print:rounded-none overflow-y-auto print:overflow-visible shadow-2xl border border-zinc-200 flex flex-col justify-between">
            
            {/* Modal Controls */}
            <div className="p-4 border-b border-zinc-200 flex justify-between items-center bg-zinc-50 print:hidden">
              <span className="text-xs font-bold text-zinc-650 uppercase tracking-wider">Zenith PDF Report compiler</span>
              <div className="flex gap-2">
                <button
                  onClick={printReport}
                  className="px-4 py-1.5 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800 transition-colors animate-pulse"
                >
                  Print / Save PDF
                </button>
                <button
                  onClick={() => setShowPdfModal(false)}
                  className="p-1.5 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 text-zinc-600"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Print pages */}
            <div className="p-8 print:p-0 space-y-8 bg-zinc-100 print:bg-white flex-1">
              
              {/* PAGE 1: COVER & OVERVIEW */}
              <div className="bg-white p-12 border shadow-sm print:border-0 print:shadow-none w-full max-w-[800px] mx-auto min-h-[1000px] flex flex-col justify-between font-sans text-zinc-900">
                <div className="space-y-12">
                  <div className="flex justify-between items-start border-b pb-6 border-zinc-900">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">ZENITH CAREER SYSTEMS</span>
                      <h1 className="text-3xl font-extrabold tracking-tight mt-1 text-zinc-905">TalentSphere Career OS</h1>
                    </div>
                    <span className="text-[10px] font-mono border border-zinc-900 px-3 py-1 rounded">2026 EDITION</span>
                  </div>

                  <div className="space-y-4">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Candidate profile details</span>
                    <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                      <div className="border-l-2 border-zinc-900 pl-3">
                        <span className="text-[10px] text-zinc-400 block font-bold uppercase">Name</span>
                        <span className="text-sm font-bold text-zinc-900">{state.name}</span>
                      </div>
                      <div className="border-l-2 border-zinc-900 pl-3">
                        <span className="text-[10px] text-zinc-400 block font-bold uppercase">Email Address</span>
                        <span className="text-sm font-bold text-zinc-900">{state.userEmail}</span>
                      </div>
                      <div className="border-l-2 border-zinc-900 pl-3">
                        <span className="text-[10px] text-zinc-400 block font-bold uppercase">Target Roadmap Role</span>
                        <span className="text-sm font-bold text-zinc-900">{state.careerGoal || 'Full Stack Developer'}</span>
                      </div>
                      <div className="border-l-2 border-zinc-900 pl-3">
                        <span className="text-[10px] text-zinc-400 block font-bold uppercase">Readiness rating</span>
                        <span className="text-sm font-bold text-zinc-900">{state.careerReadiness}% Verified Match</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-2 border-zinc-200">1. Readiness Score Ledger</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>Resume ATS Alignment Score</span>
                          <span>82%</span>
                        </div>
                        <div className="h-2 bg-zinc-100 rounded-full overflow-hidden border border-zinc-300"><div className="h-full bg-zinc-900" style={{ width: '82%' }} /></div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>AI Mock Interview Communication & Technical Score</span>
                          <span>88%</span>
                        </div>
                        <div className="h-2 bg-zinc-100 rounded-full overflow-hidden border border-zinc-300"><div className="h-full bg-zinc-900" style={{ width: '88%' }} /></div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span>Coding Platform problem indexes</span>
                          <span>76%</span>
                        </div>
                        <div className="h-2 bg-zinc-100 rounded-full overflow-hidden border border-zinc-300"><div className="h-full bg-zinc-900" style={{ width: '76%' }} /></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-zinc-400 border-t pt-4 font-mono text-center flex justify-between">
                  <span>Security verified hash: TS-OS-{Math.floor(100000 + Math.random() * 900000)}</span>
                  <span>Page 1 of 2</span>
                </div>
              </div>

              {/* PAGE 2: ROADMAPS */}
              <div className="bg-white p-12 border shadow-sm print:border-0 print:shadow-none w-full max-w-[800px] mx-auto min-h-[1000px] flex flex-col justify-between font-sans text-zinc-900">
                <div className="space-y-12">
                  <div className="space-y-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-2 border-zinc-200">2. Career Gaps & Action Items</h3>
                    
                    <div className="space-y-4 text-xs">
                      <div className="p-4 bg-zinc-50 border rounded-xl border-zinc-200 space-y-2">
                        <span className="font-bold block text-zinc-900">Aptitude & Database gaps detected</span>
                        <p className="text-zinc-600 leading-relaxed">
                          Socratic agents mapped a 14% deficit in transactional isolation level details and average quantitative aptitude. We recommend dedicating 4 hours next week to practice core subjects.
                        </p>
                      </div>

                      <div className="p-4 bg-zinc-50 border rounded-xl border-zinc-200 space-y-2">
                        <span className="font-bold block text-zinc-900">ATS Resume enhancements required</span>
                        <p className="text-zinc-600 leading-relaxed">
                          Your resume score is 82% compared to target Google SDE profile match benchmarks of 90%. To close this gap, list key cloud services and scale constraints explicitly.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-2 border-zinc-200">3. Recommended Projects & Course sprints</h3>
                    <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-zinc-705">
                      <div className="border border-zinc-200 rounded-xl p-4 space-y-1.5">
                        <span className="text-[10px] text-zinc-400 block uppercase font-bold">Project recommendation</span>
                        <span className="text-zinc-900 font-bold block">Redis cluster rate limiter middleware</span>
                        <span className="text-[9px] text-zinc-500 font-medium block">Builds backend caching scale capability</span>
                      </div>
                      <div className="border border-zinc-200 rounded-xl p-4 space-y-1.5">
                        <span className="text-[10px] text-zinc-400 block uppercase font-bold">Course recommendation</span>
                        <span className="text-zinc-900 font-bold block">Designing High-scale Data systems (DDIA)</span>
                        <span className="text-[9px] text-zinc-500 font-medium block">Vetted course target on DBMS transactions</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-zinc-450 border-t pt-4 font-mono text-center flex justify-between">
                  <span>Compiled dynamically: TalentSphere Zenith system</span>
                  <span>Page 2 of 2</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
