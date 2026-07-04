import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, TrendingUp, Clock, MessageSquare, Video, Mic, Star, Download, ChevronRight } from 'lucide-react';

export function InterviewResultsPage() {
  const { interviewId } = useParams();

  const mockResults = {
    id: interviewId || '1',
    type: 'Technical Interview',
    company: 'Google',
    role: 'Software Engineer',
    date: '2024-07-04',
    duration: 45,
    overallScore: 78,
    scores: {
      technical: 82,
      communication: 75,
      confidence: 70,
      problemSolving: 80,
      codeQuality: 78,
    },
    strengths: [
      'Strong understanding of data structures',
      'Good problem decomposition skills',
      'Clear explanation of approach',
    ],
    improvements: [
      'Practice more dynamic programming problems',
      'Improve code optimization techniques',
      'Work on handling edge cases initially',
    ],
    feedback: {
      question: 'Tell me about how you would design a URL shortening service.',
      response: 'I would start by identifying the core requirements...',
      score: 85,
      notes: 'Good system design approach. Could have elaborated more on the database sharding strategy.',
    },
    questions: [
      {
        question: 'Explain the Singleton pattern and when you would use it.',
        rating: 'good',
        feedback: 'Accurate explanation with appropriate use cases.',
      },
      {
        question: 'How would you implement a rate limiter?',
        rating: 'excellent',
        feedback: 'Comprehensive answer covering sliding window and token bucket algorithms.',
      },
      {
        question: 'Design a distributed cache system.',
        rating: 'needs_improvement',
        feedback: 'Good start, but needed more depth on cache invalidation strategies.',
      },
    ],
  };

  const scoreColors: Record<string, string> = {
    excellent: 'text-zinc-700',
    good: 'text-zinc-700',
    needs_improvement: 'text-zinc-700',
  };

  const ratingLabels: Record<string, string> = {
    excellent: 'Excellent',
    good: 'Good',
    needs_improvement: 'Needs Improvement',
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <Link to="/dashboard/interviews" className="text-zinc-500 hover:text-zinc-700 flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Back to Interviews
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-zinc-100 text-zinc-700 text-xs font-medium px-2 py-1 rounded-full">
                  {mockResults.type}
                </span>
                <span className="text-zinc-500">{mockResults.company}</span>
              </div>
              <h1 className="text-2xl font-bold text-zinc-900 mb-2">Interview Results</h1>
              <p className="text-zinc-600">{mockResults.role} · {mockResults.duration} mins · {new Date(mockResults.date).toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-zinc-900">{mockResults.overallScore}%</div>
              <p className="text-sm text-zinc-500">Overall Score</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Score Breakdown */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Score Breakdown</h2>
              <div className="space-y-4">
                {Object.entries(mockResults.scores).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium capitalize text-zinc-700">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="text-sm font-bold text-zinc-900">{value}%</span>
                    </div>
                    <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          value >= 80 ? 'bg-zinc-700' : value >= 60 ? 'bg-zinc-600' : 'bg-zinc-500'
                        }`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Question Analysis */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Question Analysis</h2>
              <div className="space-y-4">
                {mockResults.questions.map((q, i) => (
                  <div key={i} className="p-4 bg-zinc-50 rounded-xl">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs bg-zinc-200 text-zinc-600 px-2 py-1 rounded">Q{i + 1}</span>
                      <span className={`text-sm font-medium ${scoreColors[q.rating]}`}>
                        {ratingLabels[q.rating]}
                      </span>
                    </div>
                    <h3 className="font-medium text-zinc-900 mb-2">{q.question}</h3>
                    <p className="text-sm text-zinc-600">{q.feedback}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-zinc-50 rounded-2xl border border-zinc-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-zinc-600" />
                  <h3 className="font-semibold text-zinc-900">Strengths</h3>
                </div>
                <ul className="space-y-2">
                  {mockResults.strengths.map((strength, i) => (
                    <li key={i} className="text-sm text-zinc-700 flex items-start gap-2">
                      <Star className="w-4 h-4 text-zinc-400 mt-0.5 flex-shrink-0" />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-zinc-50 rounded-2xl border border-zinc-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-zinc-600" />
                  <h3 className="font-semibold text-zinc-900">Areas to Improve</h3>
                </div>
                <ul className="space-y-2">
                  {mockResults.improvements.map((improvement, i) => (
                    <li key={i} className="text-sm text-zinc-700 flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-zinc-600 mt-0.5 flex-shrink-0" />
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h3 className="font-semibold text-zinc-900 mb-4">Session Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-600">Duration</span>
                  <span className="font-medium text-zinc-900">{mockResults.duration} mins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-600">Questions Answered</span>
                  <span className="font-medium text-zinc-900">{mockResults.questions.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-600">Filler Words</span>
                  <span className="font-medium text-zinc-900">12</span>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-zinc-900 rounded-2xl p-6 text-white">
              <h3 className="font-semibold mb-4">Recommended Next Steps</h3>
              <ul className="space-y-3">
                <li className="text-sm text-zinc-100 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Practice Dynamic Programming problems
                </li>
                <li className="text-sm text-zinc-100 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Watch system design videos on scaling
                </li>
                <li className="text-sm text-zinc-100 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Schedule another mock interview
                </li>
              </ul>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Link to="/dashboard/interviews" className="px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 w-full flex justify-center items-center">
                <Video className="w-4 h-4 mr-2" />
                New Interview
              </Link>
              <button className="px-4 py-2 border border-zinc-200 text-zinc-900 rounded-lg text-sm font-medium hover:bg-zinc-50 w-full flex justify-center items-center">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
