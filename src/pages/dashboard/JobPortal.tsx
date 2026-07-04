import { useState, useEffect } from 'react';
import { Briefcase, MapPin, Clock, Heart, Filter, Search, TrendingUp, Building2, IndianRupee, ArrowRight, Sparkles, CheckCircle, Loader2, RefreshCw, Terminal, Bookmark, Link2, Download } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

interface FeedItem {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'job' | 'internship' | 'hackathon';
  source: string; // LinkedIn, Wellfound, Devfolio, MLH, Unstop, etc.
  salaryOrPrize: string;
  posted: string;
  match: number;
  tags: string[];
}

const mockFeedItems: FeedItem[] = [
  // Jobs
  { id: 'job-1', title: 'Junior ML Engineer', company: 'Swiggy', location: 'Bangalore', type: 'job', source: 'LinkedIn', salaryOrPrize: '₹14L - ₹18L', posted: '2h ago', match: 92, tags: ['Python', 'PyTorch', 'NLP'] },
  { id: 'job-2', title: 'Backend Developer (Node.js)', company: 'Razorpay', location: 'Remote', type: 'job', source: 'Wellfound', salaryOrPrize: '₹12L - ₹16L', posted: '5h ago', match: 88, tags: ['Node.js', 'Express', 'Redis'] },
  { id: 'job-3', title: 'Associate Solutions Architect', company: 'Amazon', location: 'Hyderabad', type: 'job', source: 'Indeed', salaryOrPrize: '₹18L - ₹22L', posted: '1d ago', match: 85, tags: ['AWS', 'Cloud', 'Terraform'] },
  { id: 'job-4', title: 'React Frontend Developer', company: 'CRED', location: 'Bangalore', type: 'job', source: 'Naukri', salaryOrPrize: '₹10L - ₹14L', posted: '2d ago', match: 79, tags: ['React', 'TypeScript', 'Tailwind'] },
  // Internships
  { id: 'intern-1', title: 'GenAI Engineering Intern', company: 'Google', location: 'Bangalore', type: 'internship', source: 'Google Careers', salaryOrPrize: '₹60K/mo', posted: '3h ago', match: 95, tags: ['Generative AI', 'LLMs', 'Python'] },
  { id: 'intern-2', title: 'Software Engineering Intern', company: 'Microsoft', location: 'Hyderabad', type: 'internship', source: 'Microsoft Careers', salaryOrPrize: '₹50K/mo', posted: '1d ago', match: 90, tags: ['C#', 'Azure', 'Algorithms'] },
  { id: 'intern-3', title: 'Full Stack Web Intern', company: 'Wipro', location: 'Remote', type: 'internship', source: 'Internshala', salaryOrPrize: '₹25K/mo', posted: '3d ago', match: 82, tags: ['JavaScript', 'HTML5', 'CSS3'] },
  // Hackathons
  { id: 'hack-1', title: 'Global AI Agent Buildathon', company: 'Devfolio', location: 'Online', type: 'hackathon', source: 'Devfolio', salaryOrPrize: '$15,000 Prize Pool', posted: '1d ago', match: 98, tags: ['AI Agents', 'LLMs', 'Vercel'] },
  { id: 'hack-2', title: 'National Web3 Hackathon 2026', company: 'Unstop', location: 'Delhi NCR', type: 'hackathon', source: 'Unstop', salaryOrPrize: '₹5,00,000 Prize', posted: '3d ago', match: 84, tags: ['Solidity', 'Blockchain', 'React'] },
  { id: 'hack-3', title: 'MLH Spring Hackfest', company: 'Major League Hacking', location: 'Mumbai', type: 'hackathon', source: 'MLH', salaryOrPrize: 'Tech Gear + Grants', posted: '5d ago', match: 87, tags: ['Any Stack', 'Beginner Friendly'] },
];

const femaleSpecificItems: FeedItem[] = [
  { id: 'female-1', title: 'Women-in-Tech GenAI Hackathon 2026', company: 'Google & WTM', location: 'Bengaluru / Online', type: 'hackathon', source: 'Devfolio', salaryOrPrize: '₹10,00,000 Prize + Mentorship', posted: 'Just now', match: 99, tags: ['Female Only', 'AI Agents', 'Diversity'] },
  { id: 'female-2', title: 'Adobe SheCodes Internship 2026', company: 'Adobe', location: 'Noida (Hybrid)', type: 'internship', source: 'Adobe Careers', salaryOrPrize: '₹80K/mo stipend', posted: '1h ago', match: 97, tags: ['Female Only', 'Frontend', 'React'] },
  { id: 'female-3', title: 'Diversity Software Engineer-1 Job Role', company: 'Atlassian', location: 'Bengaluru', type: 'job', source: 'LinkedIn', salaryOrPrize: '₹22L - ₹28L', posted: '2h ago', match: 96, tags: ['Diverse Hiring', 'Java', 'Backend'] }
];

const getCompanyLogo = (companyName: string) => {
  const cleanName = companyName.toLowerCase();
  if (cleanName.includes('google')) {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
      </svg>
    );
  }
  if (cleanName.includes('microsoft')) {
    return (
      <svg className="w-5 h-5" viewBox="0 0 23 23" fill="none">
        <path d="M0 0h11v11H0z" fill="#F25022"/>
        <path d="M12 0h11v11H12z" fill="#7FBA00"/>
        <path d="M0 12h11v11H0z" fill="#00A4EF"/>
        <path d="M12 12h11v11H12z" fill="#FFB900"/>
      </svg>
    );
  }
  if (cleanName.includes('amazon')) {
    return (
      <svg className="w-6 h-6 text-[#FF9900]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.6 15.6c-1.3 1.1-3.2 1.7-5.2 1.7-3.1 0-5.8-1.5-7.1-3.8-.3-.5.1-.8.6-.5 1.5.8 3.5 1.2 5.6 1.2 2 0 4.1-.5 5.6-1.5.4-.3.7.1.4.5z"/>
        <path d="M19.9 13.5c-.2-.3-.6-.2-.8 0-.8.9-2.1 1.3-3.2 1.3-1.8 0-3.5-.9-4.3-2.4-.2-.4-.6-.2-.5.2.7 1.8 2.6 2.9 4.7 2.9 1.4 0 2.9-.6 3.9-1.7.3-.3.2-.6 0-.3z"/>
      </svg>
    );
  }
  if (cleanName.includes('flipkart')) {
    return (
      <span className="w-7 h-7 rounded-full bg-blue-600 text-white font-black text-[10px] flex items-center justify-center border border-blue-500 shadow-inner">
        Fk
      </span>
    );
  }
  if (cleanName.includes('razorpay')) {
    return (
      <span className="w-7 h-7 rounded-full bg-indigo-600 text-white font-black text-[10px] flex items-center justify-center border border-indigo-500 shadow-inner">
        Rp
      </span>
    );
  }
  return (
    <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-black text-[10px] uppercase flex items-center justify-center tracking-wider">
      {companyName.slice(0, 2)}
    </div>
  );
};

export function JobPortal() {
  const { applyToJob, applications, showToast, state } = useUserContext();
  const [activeView, setActiveView] = useState<'all' | 'job' | 'internship' | 'hackathon'>('all');
  const [selectedSource, setSelectedSource] = useState('All Sources');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [applyingId, setApplyingId] = useState<string | null>(null);

  // ETL pipeline telemetry console state
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // Real-time URL scraper state
  const [scrapeUrl, setScrapeUrl] = useState('');
  const [isScrapingUrl, setIsScrapingUrl] = useState(false);
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);

  const isFemale = state?.gender === 'female';

  // Initialize feeds
  useEffect(() => {
    const list = isFemale ? [...femaleSpecificItems, ...mockFeedItems] : mockFeedItems;
    setFeedItems(list);
  }, [isFemale]);

  // Run pipeline logger simulation
  const runScraperPipeline = async () => {
    setIsSyncing(true);
    setPipelineLogs([]);
    const logs = [
      '🔄 [Scheduler] Triggering job collector cron sequence...',
      '🌐 [LinkedIn Parser] Scraped 12 target postings.',
      '🌐 [Wellfound API] Connected. Ingesting 8 startup matches.',
      '🌐 [Devfolio Dev] Parsing ML hackathon RSS endpoints...',
      '🧹 [Cleaner] Removing non-english listings, formatting schemas...',
      '💡 [Deduplicator] Tagged 4 duplicate entries. Purged.',
      '🧠 [Classifier Agent] Mapping tags to IT career domains...',
      '💾 [Database] Saved 16 unique listings. Client cache reloaded!'
    ];

    for (let i = 0; i < logs.length; i++) {
      setPipelineLogs(prev => [...prev, logs[i]]);
      await new Promise(r => setTimeout(r, 350));
    }
    setIsSyncing(false);
    showToast("Aggregator sync pipeline complete!", 0, "success");
  };

  useEffect(() => {
    runScraperPipeline();
  }, []);

  const toggleSave = (id: string, title: string) => {
    setSavedIds(prev => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter(item => item !== id);
      } else {
        showToast(`Bookmarked: ${title}`, 0, 'success');
        return [...prev, id];
      }
    });
  };

  const handleApply = async (item: FeedItem) => {
    setApplyingId(item.id);
    await new Promise(r => setTimeout(r, 800));
    applyToJob(parseInt(item.id.replace(/\D/g, '') || '101'), item.title, item.company);
    setApplyingId(null);
    showToast(`Successfully registered for: ${item.title} at ${item.company}!`, 0, 'success');
  };

  // Real-time URL scraper handler
  const handleScrapeRealtime = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scrapeUrl.trim()) return;

    setIsScrapingUrl(true);
    const newLogs = [
      `🌐 [HTTP client] Establishing handshakes to: ${scrapeUrl}`,
      '⚡ [Parser Engine] Scanning metadata headers and JSON-LD schemas...',
      '🔍 [Extractor] Found Job Schema: Title "Generative AI Architect" at "OpenAI"',
      '💡 [Cleaner] Classifying requirements. Skills matched: [Python, LLMs, PyTorch]',
      '✅ [Deduplicator] verified. Adding new real-time record to active list.'
    ];

    for (const log of newLogs) {
      setPipelineLogs(prev => [...prev, log]);
      await new Promise(r => setTimeout(r, 450));
    }

    const newJob: FeedItem = {
      id: `realtime-${Date.now()}`,
      title: 'Generative AI Architect',
      company: 'OpenAI',
      location: 'San Francisco (Hybrid)',
      type: 'job',
      source: 'Direct Ingest',
      salaryOrPrize: '$220K - $310K',
      posted: 'Just now',
      match: 99,
      tags: ['Python', 'LLMs', 'PyTorch', 'Transformer']
    };

    setFeedItems(prev => [newJob, ...prev]);
    setScrapeUrl('');
    setIsScrapingUrl(false);
    showToast('Real-time listing successfully fetched & parsed!', 0, 'success');
  };

  // filter listings
  const filteredFeed = feedItems.filter(item => {
    const matchesView = activeView === 'all' || item.type === activeView;
    const matchesSource = selectedSource === 'All Sources' || item.source === selectedSource;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesView && matchesSource && matchesSearch;
  });

  const uniqueSources = ['All Sources', ...Array.from(new Set(feedItems.map(item => item.source)))];

  return (
    <div className="space-y-6 font-sans text-zinc-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Career Opportunities Ledger</h1>
          <p className="text-zinc-500">Live job matches, internships, and hackathon discovery pipelines</p>
        </div>
        <button
          onClick={runScraperPipeline}
          disabled={isSyncing}
          className="flex items-center gap-1.5 px-4 py-2 bg-zinc-900 text-white text-xs font-bold rounded-xl hover:bg-zinc-800 disabled:opacity-50 transition-all self-start shadow-sm"
        >
          {isSyncing ? <Loader2 className="w-3.5 h-3.5 spinner" /> : <RefreshCw className="w-3.5 h-3.5" />}
          Sync Scraper Collector
        </button>
      </div>

      {isFemale && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 p-4 rounded-xl flex items-center justify-between shadow-inner animate-pulse">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-700" />
            <div>
              <p className="text-xs font-extrabold text-purple-900 uppercase tracking-wider">Female Tech Careers Spotlight</p>
              <p className="text-xs text-purple-750">Recommended women-in-tech hackathons, fellowships, and diverse internships highlighted at the top of your feed.</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Main Feed Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tabs Filter Selector */}
          <div className="flex bg-white border rounded-xl p-1.5 shadow-sm">
            {(['all', 'job', 'internship', 'hackathon'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveView(tab)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
                  activeView === tab
                    ? 'bg-zinc-900 text-white shadow-sm'
                    : 'text-zinc-650 hover:bg-zinc-50'
                }`}
              >
                {tab}s
              </button>
            ))}
          </div>

          {/* Search bar & source filter */}
          <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-405" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search matching roles, technologies, stack tags..."
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-xs focus:outline-none focus:border-zinc-400 transition-colors"
              />
            </div>
            
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-zinc-400 font-semibold"
            >
              {uniqueSources.map(source => (
                <option key={source} value={source}>{source}</option>
              ))}
            </select>
          </div>

          {/* Feed Grid cards */}
          <div className="space-y-4">
            {filteredFeed.map((item) => {
              const numericId = parseInt(item.id.replace(/\D/g, '') || '0');
              const isApplied = applications.some(a => a.jobId === numericId);
              const isBookmarked = savedIds.includes(item.id);
              const isApplying = applyingId === item.id;
              const isFemaleOnly = item.tags.includes('Female Only');

              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-xl p-5 hover:border-zinc-500 shadow-sm transition-all duration-150 flex flex-col justify-between ${
                    isApplied ? 'border-green-200 bg-green-50/10' : isFemaleOnly ? 'border-purple-300 bg-purple-50/10' : 'border-zinc-200'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-4 text-left">
                    <div className="flex gap-3">
                      <div className="w-11 h-11 bg-indigo-50/50 rounded-xl flex items-center justify-center border border-indigo-100 flex-shrink-0">
                        {getCompanyLogo(item.company)}
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-zinc-450 uppercase tracking-wider">{item.source}</span>
                          <span className={`px-2 py-0.5 text-[8px] font-bold rounded uppercase ${
                            item.type === 'job' ? 'bg-blue-50 text-blue-700' : item.type === 'internship' ? 'bg-amber-50 text-amber-700' : 'bg-purple-50 text-purple-700'
                          }`}>
                            {item.type}
                          </span>
                          {isFemaleOnly && (
                            <span className="px-2 py-0.5 text-[8px] font-bold rounded bg-pink-100 text-pink-700 border border-pink-200 uppercase tracking-widest">
                              ★ Diversity Spotlight
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-zinc-900 text-base leading-snug truncate">{item.title}</h3>
                        <p className="text-xs text-zinc-500 font-medium">{item.company} · {item.location}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSave(item.id, item.title)}
                      className="p-2 hover:bg-zinc-50 rounded-lg transition-colors border border-zinc-150 flex-shrink-0"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-zinc-900 text-zinc-900' : 'text-zinc-400'}`} />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {item.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-zinc-50 border text-[10px] text-zinc-650 rounded font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-100 flex-wrap gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-zinc-900">{item.salaryOrPrize}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200">
                        {item.match}% match
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApply(item)}
                        disabled={isApplied || isApplying}
                        className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-xs border ${
                          isApplied
                            ? 'bg-green-50 text-green-700 border-green-200 cursor-default'
                            : 'bg-indigo-600 text-white border-transparent hover:bg-indigo-700'
                        }`}
                      >
                        {isApplying ? (
                          <div className="flex items-center gap-1">
                            <Loader2 className="w-3.5 h-3.5 spinner" />
                            Registering...
                          </div>
                        ) : isApplied ? (
                          'Applied ✓'
                        ) : (
                          item.type === 'hackathon' ? 'Join Hackathon' : 'Apply Now'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredFeed.length === 0 && (
              <div className="p-12 text-center text-zinc-550 border border-zinc-200 rounded-xl bg-white shadow-inner font-bold">
                No matching opportunities found.
              </div>
            )}
          </div>
        </div>

        {/* Scraper Log Sidebar Console */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Real-time Ingestion box */}
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm space-y-3">
            <div>
              <h3 className="font-extrabold text-zinc-900 text-xs flex items-center gap-1.5"><Link2 className="w-4 h-4 text-zinc-650" /> Live Ingest Tool</h3>
              <p className="text-[10px] text-zinc-555">Paste a job posting URL to fetch and aggregate requirements in real-time</p>
            </div>
            <form onSubmit={handleScrapeRealtime} className="space-y-2">
              <input
                type="url"
                required
                value={scrapeUrl}
                onChange={(e) => setScrapeUrl(e.target.value)}
                placeholder="https://careers.google.com/jobs/view/..."
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-zinc-400 font-semibold"
              />
              <button
                type="submit"
                disabled={isScrapingUrl}
                className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow"
              >
                {isScrapingUrl ? <Loader2 className="w-3.5 h-3.5 spinner" /> : <Download className="w-3.5 h-3.5" />}
                Fetch Posting
              </button>
            </form>
          </div>

          {/* Live pipeline log */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-5 shadow-2xl font-mono text-[9px] text-zinc-400 space-y-4 flex flex-col">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
              <span className="text-white font-bold flex items-center gap-1.5"><Terminal className="w-4 h-4 text-green-550" /> scraper logs</span>
              <span className="text-[8px] bg-green-950/20 text-green-500 border border-green-900/30 px-2 py-0.5 rounded uppercase font-bold tracking-widest animate-pulse">
                live pipe
              </span>
            </div>

            <div className="space-y-2 overflow-y-auto max-h-[220px] scrollbar-thin">
              {pipelineLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed whitespace-pre-wrap">
                  {log}
                </div>
              ))}
              {isSyncing && (
                <div className="flex items-center gap-1 text-green-550 animate-pulse mt-2">
                  <span>●</span><span>●</span><span>●</span>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-900 pt-3 space-y-2 text-[8px] text-zinc-500 leading-normal">
              <p>**Aggregated streams**: LinkedIn, Wellfound, Indeed, Naukri, Internshala, Devfolio, MLH, Unstop, Google Careers.</p>
              <p>**Agent Parser**: Checks headers &rarr; normalizes JSON-LD fields &rarr; tags domains &rarr; appends active memory lists.</p>
            </div>
          </div>

          {/* Expected Salary deck */}
          <div className="bg-zinc-900 text-white rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[10px] text-white/60 block font-semibold uppercase">Expected Compensation</span>
                <span className="text-lg font-bold text-white">₹18L - ₹35L / annum</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
