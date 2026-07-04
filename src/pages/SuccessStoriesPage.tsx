import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote, Star, TrendingUp, Users, Trophy } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "TalentSphere's personalized roadmap helped me land my dream job at Google. The mock interviews were incredibly realistic, and the feedback I received helped me improve dramatically.",
    rating: 5,
    timeline: '6 months',
  },
  {
    name: 'Alex Rivera',
    role: 'ML Engineer at Meta',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "The project-based learning approach really helped me build a portfolio that stood out. I received 5 offers within 2 months of completing my roadmap.",
    rating: 5,
    timeline: '8 months',
  },
  {
    name: 'Priya Sharma',
    role: 'Data Scientist at Amazon',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "The career readiness score gave me confidence. I knew exactly what to improve before applying to companies. The skills graph feature was a game-changer.",
    rating: 5,
    timeline: '4 months',
  },
  {
    name: 'Michael Johnson',
    role: 'Full Stack Developer at Stripe',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "I went from knowing basic HTML to building full-stack applications in just 6 months. The AI tutor explanation were always spot-on.",
    rating: 5,
    timeline: '6 months',
  },
  {
    name: 'Emily Park',
    role: 'DevOps Engineer at Netflix',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "The coding practice section helped me crack technical interviews at my dream company. The company-specific question banks were incredibly helpful.",
    rating: 5,
    timeline: '5 months',
  },
  {
    name: 'David Kim',
    role: 'Backend Developer at Spotify',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: "What sets TalentSphere apart is the end-to-end approach. From career discovery to getting placed, everything is connected and personalized.",
    rating: 5,
    timeline: '7 months',
  },
];

const stats = [
  { label: 'Students Placed', value: '10,000+', icon: Users },
  { label: 'Average Salary Increase', value: '45%', icon: TrendingUp },
  { label: 'Success Rate', value: '89%', icon: Trophy },
];

export function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">
                Success Stories
              </h1>
              <p className="text-lg text-zinc-600">
                Real stories from students who transformed their careers with TalentSphere
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-zinc-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-8 h-8 text-white mx-auto mb-4" />
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-zinc-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-soft"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-zinc-300 mb-4" />
                  <p className="text-zinc-700 mb-6">{testimonial.quote}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                    <div className="flex items-center gap-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-medium text-zinc-900">{testimonial.name}</h4>
                        <p className="text-sm text-zinc-500">{testimonial.role}</p>
                      </div>
                    </div>
                    <span className="text-xs bg-zinc-100 text-zinc-700 px-2 py-1 rounded-full">
                      {testimonial.timeline}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-zinc-900 mb-6">
              Your Success Story Starts Here
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Join thousands of students who have transformed their careers with TalentSphere
            </p>
            <Link to="/dashboard" className="btn-primary">
              Start Your Journey
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
