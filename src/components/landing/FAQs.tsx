import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'What makes TalentSphere different from other learning platforms?',
    answer: 'Unlike platforms that focus only on courses, TalentSphere provides an end-to-end career journey. We help you discover careers, generate personalized roadmaps, learn skills, build projects, practice interview skills, and connect with recruiters - all in one platform.',
  },
  {
    question: 'Is TalentSphere free to use?',
    answer: 'Yes! TalentSphere has a generous free tier that includes career discovery, limited daily practice problems, basic roadmap features, and community access. Pro and Enterprise plans unlock additional features like AI mock interviews, unlimited problems, and recruiter access.',
  },
  {
    question: 'How does the AI Career Discovery work?',
    answer: 'Our AI analyzes your interests, strengths, and goals to recommend suitable career paths. You can explore detailed role descriptions, required skills, salary insights, and growth opportunities for 50+ roles across 9 technology domains.',
  },
  {
    question: 'Are the mock interviews with real people?',
    answer: 'Our mock interviews are AI-powered, which means you can practice anytime. The AI evaluates your responses, provides feedback on communication and technical knowledge, and generates improvement suggestions. This helps you prepare before real interviews.',
  },
  {
    question: 'How do recruiters use TalentSphere?',
    answer: 'Recruiters can post jobs and search for candidates based on verified skills, project portfolios, mock interview scores, and career readiness ratings. This helps them find pre-vetted talent efficiently.',
  },
  {
    question: 'Can I use TalentSphere while working full-time?',
    answer: 'Absolutely! Our personalized roadways adapt to your available study hours. Whether you have 30 minutes or 3 hours per day, our AI creates a realistic learning schedule that fits your lifestyle.',
  },
];

export function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-zinc-600">
            Everything you need to know about TalentSphere
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-zinc-200"
            >
              <button
                className="w-full px-6 py-4 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-zinc-900">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-zinc-400 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-zinc-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
