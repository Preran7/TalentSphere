import { useState } from 'react';
import { sampleJobs } from '../../data/careers';
import { Briefcase, MapPin, Clock, Heart, Filter, Search, TrendingUp, Building2, IndianRupee, ArrowRight, Sparkles, CheckCircle, Loader2 } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

const indianLocations = [
  'All Locations',
  'Bangalore',
  'Hyderabad',
  'Mumbai',
  'Delhi NCR',
  'Pune',
  'Chennai',
  'Remote',
];

const jobTypes = [
  'All Types',
  'Full-time',
  'Part-time',
  'Internship',
  'Contract',
];

export function JobPortal() {
  const { state, applyToJob, applications, showToast } = useUserContext();
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedType, setSelectedType] = useState('All Types');
  const [applyingJobId, setApplyingJobId] = useState<number | null>(null);

  const toggleSave = (id: number, jobTitle: string, company: string) => {
    setSavedJobs((prev) => {
      const isAdding = !prev.includes(id);
      if (isAdding) {
        showToast(`Saved ${jobTitle} at ${company}`, 10, 'success');
      }
      return prev.includes(id) ? prev.filter((j) => j !== id) : [...prev, id]
    });
  };

  const handleApply = async (jobId: number, jobTitle: string, company: string) => {
    setApplyingJobId(jobId);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    applyToJob(jobId, jobTitle, company);
    setApplyingJobId(null);
  };

  const filteredJobs = sampleJobs.filter((job) => {
    if (selectedLocation !== 'All Locations' && job.location !== selectedLocation) return false;
    if (selectedType !== 'All Types') {
      const normalizedType = selectedType.toLowerCase().replace('-', '_');
      if (job.type !== normalizedType) return false;
    }
    return true;
  });

  const stats = [
    { label: 'Available Jobs', value: filteredJobs.length, icon: Sparkles },
    { label: 'Applications', value: applications.length, icon: Briefcase },
    { label: 'Interviews', value: Math.min(3, applications.length), icon: Building2 },
    { label: 'Saved Jobs', value: savedJobs.length, icon: Heart },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between stagger-item stagger-item-1">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Job Portal</h1>
          <p className="text-zinc-500">Jobs matched to your skills and experience</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 text-zinc-600 rounded-full text-sm border border-zinc-200">
          <TrendingUp className="w-4 h-4" />
          <span className="font-medium">+24 new matches today</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`bg-white rounded-xl p-6 border border-zinc-200 hover:border-zinc-900 transition-all duration-150 stagger-item stagger-item-${i + 1}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center group-hover:bg-zinc-900 transition-colors">
                <stat.icon className="w-5 h-5 text-zinc-600" />
              </div>
              <div className="text-3xl font-bold text-zinc-900">{stat.value}</div>
            </div>
            <p className="text-sm text-zinc-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-zinc-200 p-4 stagger-item stagger-item-5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[280px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search jobs, companies, or skills..."
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 hover:border-zinc-400 transition-colors"
            />
          </div>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 text-sm min-w-[140px] hover:border-zinc-400 transition-colors"
          >
            {indianLocations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 text-sm min-w-[120px] hover:border-zinc-400 transition-colors"
          >
            {jobTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm hover:bg-zinc-100 transition-colors hover:border-zinc-400">
            <Filter className="w-4 h-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Salary Range Summary */}
      <div className="bg-zinc-900 rounded-2xl p-6 stagger-item stagger-item-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-zinc-900" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/80">Your Expected Salary Range</p>
              <p className="text-2xl font-bold text-white">₹18L - ₹35L per annum</p>
            </div>
          </div>
          <button className="text-sm text-white font-medium hover:text-zinc-100 flex items-center gap-1 transition-colors">
            Update Preferences <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.map((job, index) => {
          const application = applications.find(a => a.jobId === job.id);
          const isApplied = !!application;
          const isSaved = savedJobs.includes(job.id);
          const isApplying = applyingJobId === job.id;

          return (
            <div
              key={job.id}
              className={`bg-white rounded-xl border p-6 transition-all duration-150 hover:border-zinc-400 stagger-item stagger-item-${Math.min(index + 1, 8)} ${
                isApplied ? 'border-green-200 bg-green-50/30' : 'border-zinc-200'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold text-zinc-600 border shrink-0 transition-colors ${
                  isApplied ? 'bg-green-100 border-green-200' : 'bg-zinc-100 border-zinc-200'
                }`}>
                  {job.company[0]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-zinc-900 text-lg">{job.title}</h3>
                        {isApplied && (
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-200 flex items-center gap-1 animate-scale-in">
                            <CheckCircle className="w-3 h-3" />
                            Applied
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-zinc-500">{job.company}</p>
                    </div>
                    <button
                      onClick={() => toggleSave(job.id, job.title, job.company)}
                      className="p-2 hover:bg-zinc-50 rounded-lg transition-colors shrink-0"
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          isSaved ? 'fill-red-500 text-red-500' : 'text-zinc-400 hover:text-red-400'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-sm text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {job.posted}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4" />
                      {job.type.replace('_', '-')}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-zinc-900">{job.salary}</span>
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200">
                        {job.match}% match
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-2 text-sm text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors">
                        View Details
                      </button>
                      <button
                        onClick={() => !isApplied && !isApplying && handleApply(job.id, job.title, job.company)}
                        disabled={isApplied || isApplying}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150 flex items-center gap-2 btn-press ${
                          isApplied
                            ? 'bg-green-100 text-green-700 border border-green-200 cursor-default'
                            : 'bg-zinc-900 text-white hover:bg-zinc-800'
                        }`}
                      >
                        {isApplying ? (
                          <>
                            <Loader2 className="w-4 h-4 spinner" />
                            Applying...
                          </>
                        ) : isApplied ? (
                          <>
                            <CheckCircle className="w-4 h-4 success-tick" />
                            Applied
                          </>
                        ) : (
                          'Apply Now'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Application History */}
      {applications.length > 0 && (
        <div className="bg-white rounded-xl border border-zinc-200 p-6 stagger-item stagger-item-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-zinc-900">Your Applications</h2>
            <span className="text-sm text-zinc-500">{applications.length} total</span>
          </div>
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.jobId} className="flex items-center justify-between p-4 bg-zinc-50 rounded-lg border border-zinc-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-bold text-zinc-600 text-sm border border-zinc-200">
                    {app.company[0]}
                  </div>
                  <div>
                    <p className="font-medium text-zinc-900">{app.jobTitle}</p>
                    <p className="text-sm text-zinc-500">{app.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full border border-green-200">
                    {app.status}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 pt-4">
        <button className="px-3 py-2 text-sm text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50 rounded-lg transition-colors">
          Previous
        </button>
        <button className="px-3 py-2 text-sm bg-zinc-900 text-white rounded-lg">1</button>
        <button className="px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-50 rounded-lg transition-colors">2</button>
        <button className="px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-50 rounded-lg transition-colors">3</button>
        <span className="px-2 text-zinc-400">...</span>
        <button className="px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-50 rounded-lg transition-colors">8</button>
        <button className="px-3 py-2 text-sm text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50 rounded-lg transition-colors">
          Next
        </button>
      </div>
    </div>
  );
}
