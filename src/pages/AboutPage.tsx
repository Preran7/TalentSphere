import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Heart, Lightbulb, Target, Users, Zap } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">
                Our Mission is to Bridge
                <span className="text-zinc-700"> Education and Employment</span>
              </h1>
              <p className="text-lg text-zinc-600">
                TalentSphere exists to help every student discover their ideal career path,
                build relevant skills, and land their dream job.
              </p>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white border border-zinc-200 rounded-2xl p-8">
                <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-zinc-600" />
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 mb-4">Our Vision</h2>
                <p className="text-zinc-600">
                  A world where every student can access personalized career guidance,
                  quality learning resources, and meaningful job opportunities - regardless
                  of their background or location.
                </p>
              </div>
              <div className="bg-white border border-zinc-200 rounded-2xl p-8">
                <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-zinc-600" />
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 mb-4">Our Mission</h2>
                <p className="text-zinc-600">
                  To create the most comprehensive AI-powered career operating system that
                  guides students from career discovery to placement with personalized
                  learning paths and real connections.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why We Built TalentSphere */}
        <section className="py-20 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
                Why We Built TalentSphere
              </h2>
              <p className="text-lg text-zinc-600">
                We saw students struggling with the same problems everywhere
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Compass,
                  title: 'Career Confusion',
                  description: 'Students don\'t know what roles exist or which one suits them',
                },
                {
                  icon: Zap,
                  title: 'Scattered Resources',
                  description: 'Learning content is fragmented across platforms with no clear path',
                },
                {
                  icon: Users,
                  title: 'Skill-Opportunity Gap',
                  description: 'Academic skills don\'t match industry requirements',
                },
              ].map((problem) => (
                <div key={problem.title} className="bg-white rounded-xl p-6 border border-zinc-200">
                  <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center mb-4">
                    <problem.icon className="w-5 h-5 text-zinc-600" />
                  </div>
                  <h3 className="font-semibold text-zinc-900 mb-2">{problem.title}</h3>
                  <p className="text-zinc-600 text-sm">{problem.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
                Built by Passionate People
              </h2>
              <p className="text-lg text-zinc-600">
                Our team brings together expertise in education, technology, and career development
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: 'Jane Cooper', role: 'CEO & Co-founder', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200' },
                { name: 'Michael Chen', role: 'CTO & Co-founder', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200' },
                { name: 'Sarah Wilson', role: 'Head of Product', image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200' },
                { name: 'David Park', role: 'Head of Engineering', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200' },
              ].map((member) => (
                <div key={member.name} className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-semibold text-zinc-900">{member.name}</h3>
                  <p className="text-sm text-zinc-500">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-zinc-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-zinc-300">
                These principles guide everything we do at TalentSphere
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { title: 'Student First', desc: 'Every decision starts with student impact' },
                { title: 'Quality Learning', desc: 'We curate the best content and experiences' },
                { title: 'Transparency', desc: 'Clear pricing, honest guidance, real outcomes' },
                { title: 'Innovation', desc: 'Pushing boundaries in AI-powered career guidance' },
              ].map((value) => (
                <div key={value.title} className="text-center">
                  <Heart className="w-8 h-8 text-white mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-zinc-400 text-sm">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Join the Movement
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Whether you're a student starting your career journey or an organization
              looking to hire top talent, TalentSphere is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="btn-primary">
                Start Learning
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Partner With Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
