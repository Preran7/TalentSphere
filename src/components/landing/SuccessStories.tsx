import { Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    quote: "TalentSphere's personalized roadmap helped me land my dream job at Google. The mock interviews were incredibly accurate.",
    rating: 5,
  },
  {
    name: 'Alex Rivera',
    role: 'ML Engineer at Meta',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    quote: "The project-based learning approach really helped me build a portfolio that stood out. Got 5 offers within 2 months!",
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Data Scientist at Amazon',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    quote: "The career readiness score gave me confidence. I knew exactly what to improve before applying to companies.",
    rating: 5,
  },
];

export function SuccessStories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
            Success Stories
          </h2>
          <p className="text-lg text-zinc-600">
            Join thousands of students who launched their careers with TalentSphere
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white rounded-2xl p-6 border border-zinc-200"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-zinc-300 mb-4" />
              <p className="text-zinc-700 mb-6">{testimonial.quote}</p>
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
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/success-stories" className="text-zinc-900 font-medium hover:text-zinc-700">
            Read More Stories
          </Link>
        </div>
      </div>
    </section>
  );
}
