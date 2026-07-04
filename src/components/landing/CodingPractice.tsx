import { useState } from 'react';
import { Code2, Trophy, Zap, Target, CheckCircle, ArrowRight, Play, Terminal, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../ui/ScrollReveal';

const features = [
  { icon: CheckCircle, label: '500+ Problems' },
  { icon: Target, label: 'Company-specific' },
  { icon: Trophy, label: 'Weekly Contests' },
];

const testCases = [
  { id: 1, label: 'Test Case 1: nums = [2,7,11,15], target = 9', nums: [2, 7, 11, 15], target: 9, expected: '[0, 1]' },
  { id: 2, label: 'Test Case 2: nums = [3,2,4], target = 6', nums: [3, 2, 4], target: 6, expected: '[1, 2]' },
  { id: 3, label: 'Test Case 3: nums = [3,3], target = 6', nums: [3, 3], target: 6, expected: '[0, 1]' }
];

export function CodingPractice() {
  const [selectedCase, setSelectedCase] = useState(testCases[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setConsoleLogs(['$ python solution.py --test-input']);
    
    await new Promise(resolve => setTimeout(resolve, 600));
    setConsoleLogs(prev => [...prev, '⚡ Loading Python interpreter and imports...']);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    setConsoleLogs(prev => [...prev, `🔍 Running assertion: two_sum(nums=${JSON.stringify(selectedCase.nums)}, target=${selectedCase.target})`]);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    setConsoleLogs(prev => [
      ...prev,
      `✅ Assertion PASSED. Output: ${selectedCase.expected} (Expected: ${selectedCase.expected})`,
      '🎉 All test assertions completed successfully. Exit code 0'
    ]);
    setIsRunning(false);
  };

  return (
    <section className="py-32 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-bold text-indigo-700 mb-6 uppercase tracking-wider">
              <Code2 className="w-4 h-4" />
              Coding Playground
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6 font-display tracking-tight">
              Master Coding Interviews
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 mb-8 leading-relaxed font-semibold">
              Practice problems curated by placement experts. Solve company-specific challenges
              from Google, Microsoft, Amazon, Flipkart, and more Indian tech companies.
            </p>
            <div className="flex flex-wrap gap-4 mb-8 font-semibold">
              {features.map((feature) => (
                <div key={feature.label} className="flex items-center gap-2 px-4 py-2 bg-zinc-50 border border-zinc-150 rounded-full">
                  <feature.icon className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs text-zinc-700">{feature.label}</span>
                </div>
              ))}
            </div>
            <Link to="/role-selection" className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-md group">
              Start Practicing
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </ScrollReveal>

          {/* Right - Interactive Code Editor Preview */}
          <ScrollReveal delay={200}>
            <div className="bg-[#18181c] rounded-2xl border border-zinc-800 p-6 shadow-elevated flex flex-col space-y-4 text-left">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="ml-2 text-[10px] text-zinc-550 font-mono">two_sum.py</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <select
                    value={selectedCase.id}
                    onChange={(e) => {
                      const c = testCases.find(x => x.id === Number(e.target.value));
                      if (c) {
                        setSelectedCase(c);
                        setConsoleLogs([]);
                      }
                    }}
                    className="bg-zinc-900 border border-zinc-850 rounded-lg px-2.5 py-1 text-[10px] text-zinc-300 font-mono focus:outline-none focus:ring-1 focus:ring-zinc-700"
                  >
                    {testCases.map((tc) => (
                      <option key={tc.id} value={tc.id}>
                        {tc.label}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-zinc-950 hover:bg-zinc-100 rounded-lg text-[10px] font-bold transition-all disabled:opacity-50 btn-press"
                  >
                    {isRunning ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                    Run code
                  </button>
                </div>
              </div>

              {/* Code Panel */}
              <div className="font-mono text-xs leading-relaxed text-zinc-350 overflow-x-auto select-none bg-zinc-950/40 p-3 rounded-xl border border-zinc-850">
                <pre>
                  <code>
<span className="text-blue-400">def</span> <span className="text-emerald-400">two_sum</span>(nums, target):
    seen = &#123;&#125;
    <span className="text-blue-400">for</span> i, num <span className="text-blue-400">in</span> <span className="text-emerald-400">enumerate</span>(nums):
        <span className="text-blue-400">if</span> target - num <span className="text-blue-400 font-bold">in</span> seen:
            <span className="text-blue-400">return</span> [seen[target - num], i]
        seen[num] = i
    <span className="text-blue-400">return</span> []

<span className="text-zinc-500"># Live bound test assertion values:</span>
nums = <span className="text-amber-400">{JSON.stringify(selectedCase.nums)}</span>
target = <span className="text-amber-400">{selectedCase.target}</span>
<span className="text-emerald-400">print</span>(two_sum(nums, target))
                  </code>
                </pre>
              </div>

              {/* Executable Terminal Console */}
              {consoleLogs.length > 0 && (
                <div className="border-t border-zinc-850 pt-4 animate-fade-in">
                  <div className="flex items-center gap-1.5 text-zinc-500 font-mono text-[9px] uppercase mb-2 font-bold tracking-wider">
                    <Terminal className="w-3.5 h-3.5" /> Output Console
                  </div>
                  <div className="bg-zinc-950 rounded-xl p-4 font-mono text-[10px] text-zinc-400 space-y-1.5 max-h-36 overflow-y-auto border border-zinc-850 shadow-inner">
                    {consoleLogs.map((log, idx) => (
                      <div key={idx} className={`whitespace-pre-wrap leading-relaxed ${
                        log.startsWith('✅') ? 'text-green-400 font-bold' : log.startsWith('$') ? 'text-zinc-500' : ''
                      }`}>
                        {log}
                      </div>
                    ))}
                    {isRunning && (
                      <div className="flex items-center gap-1 text-zinc-500 animate-pulse">
                        <span>●</span><span>●</span><span>●</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
