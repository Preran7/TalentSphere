import { Code2, Trophy, Zap, Target, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../ui/ScrollReveal';

const features = [
  { icon: CheckCircle, label: '500+ Problems' },
  { icon: Target, label: 'Company-specific' },
  { icon: Trophy, label: 'Weekly Contests' },
];

export function CodingPractice() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <Code2 className="w-4 h-4" />
              Coding Practice
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              Master Coding Interviews
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Practice problems curated by placement experts. Solve company-specific challenges
              from Google, Microsoft, Amazon, Flipkart, and more Indian tech companies.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              {features.map((feature) => (
                <div key={feature.label} className="flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full">
                  <feature.icon className="w-4 h-4 text-zinc-600" />
                  <span className="text-sm font-medium text-zinc-700">{feature.label}</span>
                </div>
              ))}
            </div>
            <Link to="/dashboard/coding" className="btn-primary group">
              Start Practicing
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </ScrollReveal>

          {/* Right - Code Editor Preview */}
          <ScrollReveal delay={200}>
            <div className="bg-zinc-900 rounded-2xl p-6 shadow-elevated">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-xs text-zinc-500">problem.py</span>
              </div>
              <pre className="text-sm text-zinc-300 font-mono overflow-x-auto">
                <code>{`def two_sum(nums, target):
    """
    Find indices of two numbers
    that add up to target.
    """
    seen = {}
    for i, num in enumerate(nums):
        if target - num in seen:
            return [seen[target - num], i]
        seen[num] = i
    return []

# Test case
nums = [2, 7, 11, 15]
target = 9
print(two_sum(nums, target))
# Output: [0, 1]`}</code>
              </pre>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
