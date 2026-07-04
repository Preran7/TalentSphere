import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Video, FileText, HelpCircle, MessageCircle, TrendingUp } from 'lucide-react';

const resources = [
  {
    icon: BookOpen,
    title: 'Blog',
    description: 'Career tips, industry insights, and success stories',
    articles: 150,
    color: 'blue',
  },
  {
    icon: FileText,
    title: 'Career Guides',
    description: 'Comprehensive guides for every career path',
    articles: 45,
    color: 'emerald',
  },
  {
    icon: Video,
    title: 'Video Tutorials',
    description: 'Watch and learn from industry experts',
    articles: 200,
    color: 'violet',
  },
  {
    icon: MessageCircle,
    title: 'Interview Prep',
    description: 'Common questions and expert answers',
    articles: 300,
    color: 'orange',
  },
  {
    icon: TrendingUp,
    title: 'Resume Tips',
    description: 'Build resumes that get you hired',
    articles: 50,
    color: 'pink',
  },
  {
    icon: HelpCircle,
    title: 'Help Center',
    description: 'Get answers to all your questions',
    articles: 100,
    color: 'cyan',
  },
];

const recentArticles = [
  {
    title: 'How to Land a Software Engineer Role at Google in 2024',
    category: 'Interview Prep',
    readTime: '12 min',
  },
  {
    title: 'The Complete Guide to System Design Interviews',
    category: 'Technical',
    readTime: '20 min',
  },
  {
    title: 'Building a Portfolio That Stands Out',
    category: 'Career Tips',
    readTime: '8 min',
  },
  {
    title: 'Mastering Behavioral Interviews: The STAR Method',
    category: 'Interview Prep',
    readTime: '10 min',
  },
];

export function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">
                Learning Resources
              </h1>
              <p className="text-lg text-zinc-600">
                Everything you need to accelerate your career journey
              </p>
            </div>
          </div>
        </section>

        {/* Resource Categories */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((resource) => (
                <div
                  key={resource.title}
                  className="group bg-white rounded-2xl p-6 border border-zinc-200 hover:shadow-elevated hover:border-zinc-300 transition-all duration-300 cursor-pointer"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      resource.color === 'blue'
                        ? 'bg-zinc-100 text-zinc-700'
                        : resource.color === 'emerald'
                        ? 'bg-zinc-100 text-zinc-700'
                        : resource.color === 'violet'
                        ? 'bg-zinc-100 text-zinc-700'
                        : resource.color === 'orange'
                        ? 'bg-zinc-100 text-zinc-700'
                        : resource.color === 'pink'
                        ? 'bg-zinc-100 text-zinc-700'
                        : 'bg-zinc-100 text-zinc-700'
                    }`}
                  >
                    <resource.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-2">{resource.title}</h3>
                  <p className="text-zinc-600 mb-4">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-500">{resource.articles} articles</span>
                    <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Articles */}
        <section className="py-20 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-zinc-900">Recent Articles</h2>
              <Link to="#" className="text-zinc-700 font-medium hover:text-zinc-900">
                View All
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {recentArticles.map((article) => (
                <div
                  key={article.title}
                  className="bg-white rounded-xl p-6 border border-zinc-200 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <span className="text-xs font-medium text-zinc-700 bg-zinc-100 px-2 py-1 rounded-full">
                    {article.category}
                  </span>
                  <h3 className="text-lg font-semibold text-zinc-900 mt-3 mb-2">{article.title}</h3>
                  <span className="text-sm text-zinc-500">{article.readTime} read</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-zinc-900 mb-6">
              Ready to Put Knowledge into Action?
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Start your personalized learning journey today
            </p>
            <Link to="/dashboard" className="btn-primary">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
