import { Header } from '../components/landing/Header';
import { Footer } from '../components/landing/Footer';
import { Link } from 'react-router-dom';
import { Check, Zap, Users, Building2 } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    description: 'Perfect for getting started',
    features: [
      'Career Discovery',
      '5 Practice Problems/Day',
      'Basic Roadmap Generator',
      'Community Access',
      '1 Resume Template',
      'Basic Skills Tracking',
    ],
    cta: 'Get Started',
    href: '/dashboard',
    featured: false,
  },
  {
    name: 'Pro',
    price: '₹999',
    period: '/month',
    description: 'For serious learners',
    features: [
      'Everything in Free',
      'Unlimited Practice Problems',
      'AI Mock Interviews',
      'Advanced Resume Builder',
      'Personalized Projects',
      'AI Tutor Access',
      'Portfolio Builder',
      'Priority Support',
      'Certificate Verification',
    ],
    cta: 'Start Free Trial',
    href: '/dashboard',
    featured: true,
    badge: 'Most Popular',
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
      'Multi-user Management',
      'Dedicated Support',
      'SLA & Security Review',
      'Custom Integrations',
      'Training & Onboarding',
    ],
    cta: 'Contact Sales',
    href: '/contact',
    featured: false,
  },
];

const faqs = [
  {
    question: 'Can I switch plans anytime?',
    answer: 'Yes! You can upgrade or downgrade your plan at any time. When you upgrade, you\'ll have immediate access to new features. When you downgrade, the change takes effect at the end of your billing cycle.',
  },
  {
    question: 'Do you offer discounts for students?',
    answer: 'We offer a 50% discount on Pro plans for verified students. Simply sign up with your .edu or .ac.in email address or upload your student ID for verification.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, UPI, net banking, and wallets like Paytm, PhonePe, and Google Pay. Enterprise plans can be invoiced.',
  },
  {
    question: 'Is there a free trial for Pro?',
    answer: 'Yes! We offer a 14-day free trial for the Pro plan. No payment required to start. You\'ll have full access to all Pro features during the trial.',
  },
  {
    question: 'Can I cancel my subscription?',
    answer: 'Absolutely. You can cancel anytime from your account settings. You\'ll retain access to Pro features until your current billing period ends.',
  },
];

export function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">
                Simple, Transparent Pricing
              </h1>
              <p className="text-lg text-zinc-600">
                Start free, upgrade when you're ready to accelerate your career journey
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={plan.name}
                  className={`bg-white rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                    plan.featured
                      ? 'border-zinc-900'
                      : 'border-zinc-200 hover:border-zinc-400'
                  } p-8 relative`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {plan.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-zinc-900 text-white text-sm font-medium px-4 py-1 rounded-full">
                        {plan.badge}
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
                    to={plan.href}
                    className={`w-full block text-center py-3 rounded-xl font-medium transition-all duration-200 ${
                      plan.featured
                        ? 'bg-zinc-900 text-white hover:bg-zinc-800 hover:scale-[1.02]'
                        : 'border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 hover:border-zinc-300'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Plan Comparison */}
        <section className="py-20 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
                Compare Plans
              </h2>
            </div>
            <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-zinc-50 border-b border-zinc-200">
                  <tr>
                    <th className="py-4 px-6 text-left text-sm font-medium text-zinc-500">Features</th>
                    <th className="py-4 px-6 text-center text-sm font-medium text-zinc-500">Free</th>
                    <th className="py-4 px-6 text-center text-sm font-medium text-zinc-900 bg-zinc-100">Pro</th>
                    <th className="py-4 px-6 text-center text-sm font-medium text-zinc-500">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {[
                    ['Career Discovery', true, true, true],
                    ['Practice Problems', '5/day', 'Unlimited', 'Unlimited'],
                    ['AI Mock Interviews', false, true, true],
                    ['Resume Builder', 'Basic', 'Advanced', 'Advanced'],
                    ['AI Tutor', false, true, true],
                    ['Portfolio Builder', false, true, true],
                    ['Certificates', false, true, true],
                    ['Admin Dashboard', false, false, true],
                    ['Recruiter Portal', false, false, true],
                    ['Support', 'Community', 'Priority', 'Dedicated'],
                  ].map(([feature, free, pro, enterprise]) => (
                    <tr key={String(feature)}>
                      <td className="py-4 px-6 text-sm text-zinc-600">{feature}</td>
                      <td className="py-4 px-6 text-center">
                        {typeof free === 'boolean' ? (
                          free ? <Check className="w-5 h-5 text-zinc-900 mx-auto" /> : <span className="text-zinc-300">-</span>
                        ) : (
                          <span className="text-sm text-zinc-600">{free}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center bg-zinc-100">
                        {typeof pro === 'boolean' ? (
                          pro ? <Check className="w-5 h-5 text-zinc-900 mx-auto" /> : <span className="text-zinc-300">-</span>
                        ) : (
                          <span className="text-sm text-zinc-600">{pro}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {typeof enterprise === 'boolean' ? (
                          enterprise ? <Check className="w-5 h-5 text-zinc-900 mx-auto" /> : <span className="text-zinc-300">-</span>
                        ) : (
                          <span className="text-sm text-zinc-600">{enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-zinc-900 mb-8 text-center">FAQs</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-zinc-50 rounded-xl p-6 border border-zinc-200 hover:border-zinc-300 transition-colors">
                  <h3 className="font-medium text-zinc-900 mb-2">{faq.question}</h3>
                  <p className="text-zinc-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
