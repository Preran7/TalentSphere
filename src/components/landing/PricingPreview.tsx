import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    description: 'Perfect for getting started',
    features: [
      'Career Discovery',
      '5 Practice Problems/Day',
      'Basic Roadmap',
      'Community Access',
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Pro',
    price: '₹999',
    period: '/month',
    description: 'For serious learners',
    features: [
      'Everything in Free',
      'Unlimited Problems',
      'AI Mock Interviews',
      'Resume Builder',
      'Personalized Projects',
      'Priority Support',
    ],
    cta: 'Start Free Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For universities & companies',
    features: [
      'Everything in Pro',
      'Custom Branding',
      'Admin Dashboard',
      'Recruiter Portal',
      'Dedicated Support',
      'SLA & Security',
    ],
    cta: 'Contact Sales',
    featured: false,
  },
];

export function PricingPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-zinc-600">
            Start free, upgrade when you're ready to accelerate your career
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                plan.featured ? 'border-zinc-900' : 'border-zinc-200 hover:border-zinc-400'
              } p-8 relative`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-zinc-900 text-white text-sm font-medium px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-zinc-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-zinc-900">{plan.price}</span>
                  {plan.period && <span className="text-zinc-500">{plan.period}</span>}
                </div>
                <p className="text-sm text-zinc-500 mt-2">{plan.description}</p>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-zinc-900 flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={plan.featured ? '/pricing' : '/pricing'}
                className={`w-full block text-center py-3 rounded-xl font-medium transition-all duration-200 ${
                  plan.featured
                    ? 'bg-zinc-900 text-white hover:bg-zinc-800 hover:scale-[1.02]'
                    : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 hover:scale-[1.02]'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
