import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PricingPreview() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Free Starter',
      price: '₹0',
      description: 'Perfect for getting started',
      features: [
        'AI Career Discovery tools',
        '5 Daily Coding Playground runs',
        'Initial milestone roadmap',
        'Public Portfolio & community workspace',
      ],
      cta: 'Start Free Journey',
      featured: false,
    },
    {
      name: 'Pro Career Upgrade',
      price: isYearly ? '₹799' : '₹999',
      period: '/month',
      description: 'For serious learners accelerating placement',
      features: [
        'Everything in Free Starter',
        'Unlimited coding problem compilations',
        'Full AI Mock Interviews with telemetry feedback',
        'Interactive ATS Resume builder & JD optimizer',
        'Custom roadmap modules & portfolio certification',
        'Direct connection to tech recruiters',
      ],
      cta: 'Start Pro Free Trial',
      featured: true,
    },
    {
      name: 'Enterprise / Univ',
      price: 'Custom',
      description: 'For colleges & corporate hiring pipelines',
      features: [
        'Everything in Pro Upgrade',
        'Institution custom branding & domains',
        'Centralized Student Placement tracking dashboards',
        'Integrated Recruiter & Assessment portals',
        'Dedicated success managers',
        'API audit logs & custom security levels',
      ],
      cta: 'Contact Sales',
      featured: false,
    },
  ];

  return (
    <section className="py-32 bg-white font-sans border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4 font-display tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base sm:text-lg text-zinc-500 leading-relaxed font-semibold">
            Start free, upgrade when you're ready to accelerate your career.
          </p>

          {/* Toggle Switch */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-xs font-bold uppercase tracking-wider transition-colors ${!isYearly ? 'text-indigo-600' : 'text-zinc-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="w-12 h-6 bg-zinc-200 rounded-full p-1 transition-all duration-300 relative focus:outline-none"
            >
              <div
                className={`w-4 h-4 bg-indigo-650 rounded-full transition-transform duration-300 ${
                  isYearly ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-bold uppercase tracking-wider transition-colors ${isYearly ? 'text-indigo-600' : 'text-zinc-400'}`}>
                Yearly
              </span>
              <span className="bg-green-50 border border-green-200 text-green-700 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto pt-6">
          {plans.map((plan, index) => {
            if (plan.featured) {
              return (
                <div
                  key={plan.name}
                  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[1.5px] rounded-2xl md:scale-105 z-10 shadow-xl flex transition-transform duration-300 hover:shadow-2xl text-left"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-white rounded-[14.5px] p-8 h-full w-full relative flex flex-col justify-between">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Most Popular
                      </span>
                    </div>

                    <div>
                      <div className="text-center mb-8 border-b border-zinc-100 pb-6 mt-2">
                        <h3 className="text-base font-black text-zinc-900 uppercase tracking-wider mb-2">{plan.name}</h3>
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-4xl font-black text-zinc-900 font-display">{plan.price}</span>
                          {plan.period && <span className="text-xs text-zinc-500 font-bold uppercase">{plan.period}</span>}
                        </div>
                        {isYearly && <span className="text-[10px] text-green-600 font-bold block mt-1">Billed annually</span>}
                        <p className="text-xs text-zinc-500 mt-2 font-semibold">{plan.description}</p>
                      </div>

                      <ul className="space-y-4 mb-8">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <Check className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                            <span className="text-xs text-zinc-600 font-bold">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/role-selection"
                      className="w-full text-center py-3 bg-indigo-650 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all duration-300 shadow-md block"
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={plan.name}
                className="bg-white rounded-2xl border border-zinc-200 hover:border-zinc-400 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-lg text-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div>
                  <div className="text-center mb-8 border-b border-zinc-100 pb-6 mt-2">
                    <h3 className="text-base font-black text-zinc-900 uppercase tracking-wider mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-black text-zinc-900 font-display">{plan.price}</span>
                      {plan.period && <span className="text-xs text-zinc-500 font-bold uppercase">{plan.period}</span>}
                    </div>
                    <p className="text-xs text-zinc-500 mt-2 font-semibold">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-zinc-600 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-zinc-600 font-bold">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/role-selection"
                  className="w-full text-center py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-bold text-xs rounded-xl transition-all duration-300 block"
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
