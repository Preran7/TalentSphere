import { useState } from 'react';
import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar, Target, Zap, Users, CheckCircle, Sparkles } from 'lucide-react';

export function RoadmapGeneratorPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    careerRole: 'Full Stack Developer',
    educationLevel: '4th Year',
    currentSkillLevel: 'Intermediate',
    dailyStudyHours: 3,
    timeline: 6,
    targetCompanies: [] as string[],
    learningStyle: 'Visual',
  });

  const [roadmapGenerated, setRoadmapGenerated] = useState(false);

  const careerRoles = [
    'Full Stack Developer',
    'Backend Developer',
    'Frontend Developer',
    'AI Engineer',
    'Data Scientist',
    'DevOps Engineer',
    'Cloud Engineer',
    'Security Engineer',
    'Product Manager',
  ];

  const companies = ['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix', 'Uber', 'Airbnb'];

  const toggleCompany = (company: string) => {
    setFormData((prev) => ({
      ...prev,
      targetCompanies: prev.targetCompanies.includes(company)
        ? prev.targetCompanies.filter((c) => c !== company)
        : [...prev.targetCompanies, company],
    }));
  };

  const generateRoadmap = () => {
    setRoadmapGenerated(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-4">
              <Sparkles className="w-4 h-4" />
              AI Roadmap Generator
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
              Create Your Personalized Career Roadmap
            </h1>
            <p className="text-lg text-zinc-600">
              Tell us about your goals and we'll generate a customized learning plan.
            </p>
          </div>
        </section>

        {/* Generator Form */}
        {!roadmapGenerated ? (
          <section className="py-12">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white rounded-2xl border border-zinc-200 shadow-soft overflow-hidden">
                {/* Progress Steps */}
                <div className="flex border-b border-zinc-100">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={`flex-1 py-4 text-center text-sm font-medium ${
                        step >= s ? 'text-zinc-900 bg-zinc-100' : 'text-zinc-400'
                      }`}
                    >
                      Step {s}
                    </div>
                  ))}
                </div>

                <div className="p-8">
                  {/* Step 1: Career Role */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-4">
                          What career role are you targeting?
                        </label>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {careerRoles.map((role) => (
                            <button
                              key={role}
                              onClick={() => setFormData({ ...formData, careerRole: role })}
                              className={`p-4 rounded-xl border text-left transition-all ${
                                formData.careerRole === role
                                  ? 'border-zinc-900 bg-zinc-100'
                                  : 'border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              <span className="font-medium text-zinc-900">{role}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Education & Skills */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-3">
                          Your current education level
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {['Before 12th', 'After 12th', '1st Year', '2nd Year', '3rd Year', '4th Year', 'Graduate'].map((level) => (
                            <button
                              key={level}
                              onClick={() => setFormData({ ...formData, educationLevel: level })}
                              className={`p-3 rounded-lg border text-center text-sm transition-all ${
                                formData.educationLevel === level
                                  ? 'border-zinc-900 bg-zinc-100'
                                  : 'border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              {level}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-3">
                          Current skill level
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                            <button
                              key={level}
                              onClick={() => setFormData({ ...formData, currentSkillLevel: level })}
                              className={`p-4 rounded-lg border text-center transition-all ${
                                formData.currentSkillLevel === level
                                  ? 'border-zinc-900 bg-zinc-100'
                                  : 'border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              <span className="font-medium text-zinc-900">{level}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-3">
                          Daily study hours available
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            type="range"
                            min="1"
                            max="8"
                            value={formData.dailyStudyHours}
                            onChange={(e) => setFormData({ ...formData, dailyStudyHours: Number(e.target.value) })}
                            className="flex-1"
                          />
                          <span className="text-2xl font-bold text-zinc-900">{formData.dailyStudyHours}h</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Timeline & Companies */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-3">
                          Your target timeline
                        </label>
                        <div className="grid grid-cols-4 gap-3">
                          {[3, 6, 9, 12].map((months) => (
                            <button
                              key={months}
                              onClick={() => setFormData({ ...formData, timeline: months })}
                              className={`p-4 rounded-lg border text-center transition-all ${
                                formData.timeline === months
                                  ? 'border-zinc-900 bg-zinc-100'
                                  : 'border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              <span className="font-bold text-zinc-900">{months}</span>
                              <span className="text-sm text-zinc-500"> months</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-3">
                          Target companies (optional)
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {companies.map((company) => (
                            <button
                              key={company}
                              onClick={() => toggleCompany(company)}
                              className={`px-4 py-2 rounded-full text-sm transition-all ${
                                formData.targetCompanies.includes(company)
                                  ? 'bg-zinc-900 text-white'
                                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                              }`}
                            >
                              {company}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-3">
                          Preferred learning style
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {['Visual', 'Hands-on', 'Reading'].map((style) => (
                            <button
                              key={style}
                              onClick={() => setFormData({ ...formData, learningStyle: style })}
                              className={`p-3 rounded-lg border text-center transition-all ${
                                formData.learningStyle === style
                                  ? 'border-zinc-900 bg-zinc-100'
                                  : 'border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              {style}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex justify-between mt-8 pt-6 border-t border-zinc-100">
                    {step > 1 ? (
                      <button
                        onClick={() => setStep(step - 1)}
                        className="btn-secondary"
                      >
                        Previous
                      </button>
                    ) : (
                      <div />
                    )}
                    {step < 3 ? (
                      <button
                        onClick={() => setStep(step + 1)}
                        className="btn-primary"
                      >
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </button>
                    ) : (
                      <button
                        onClick={generateRoadmap}
                        className="btn-primary bg-zinc-900 hover:bg-zinc-800"
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Roadmap
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
          /* Generated Roadmap */
          <section className="py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Summary Card */}
              <div className="bg-zinc-900 rounded-2xl p-8 text-white mb-8">
                <h2 className="text-2xl font-bold mb-4">Your Personalized Roadmap</h2>
                <div className="grid sm:grid-cols-4 gap-6">
                  <div>
                    <p className="text-zinc-300 text-sm">Career Role</p>
                    <p className="text-xl font-bold">{formData.careerRole}</p>
                  </div>
                  <div>
                    <p className="text-zinc-300 text-sm">Duration</p>
                    <p className="text-xl font-bold">{formData.timeline} months</p>
                  </div>
                  <div>
                    <p className="text-zinc-300 text-sm">Daily Study</p>
                    <p className="text-xl font-bold">{formData.dailyStudyHours}h/day</p>
                  </div>
                  <div>
                    <p className="text-zinc-300 text-sm">Level</p>
                    <p className="text-xl font-bold">{formData.currentSkillLevel}</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white rounded-2xl border border-zinc-200 p-8">
                <h3 className="text-xl font-semibold text-zinc-900 mb-6">Learning Timeline</h3>
                <div className="space-y-6">
                  {[
                    { phase: 'Foundation', weeks: 'Week 1-4', topics: ['HTML/CSS', 'JavaScript Basics', 'Git', 'Problem Solving'], status: 'current' },
                    { phase: 'Core Development', weeks: 'Week 5-12', topics: ['React', 'Node.js', 'Databases', 'APIs'], status: 'upcoming' },
                    { phase: 'Projects', weeks: 'Week 13-20', topics: ['Portfolio Projects', 'Full Stack App', 'Deployment'], status: 'upcoming' },
                    { phase: 'Interview Prep', weeks: 'Week 21-24', topics: ['DSA', 'System Design', 'Mock Interviews'], status: 'upcoming' },
                  ].map((phase, i) => (
                    <div
                      key={i}
                      className={`p-6 rounded-xl border ${
                        phase.status === 'current'
                          ? 'border-zinc-900 bg-zinc-100'
                          : 'border-zinc-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-zinc-900">{phase.phase}</h4>
                        <span className="text-sm text-zinc-500">{phase.weeks}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {phase.topics.map((topic) => (
                          <span key={topic} className="text-xs bg-white border border-zinc-200 text-zinc-600 px-2 py-1 rounded">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">
                  <Link to="/dashboard" className="btn-primary">
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <button onClick={() => {
                    setRoadmapGenerated(false);
                    setStep(1);
                  }} className="btn-secondary">
                    Regenerate
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
