import { ArrowRight, MessageCircle, Sparkles, BookOpen, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AITutor() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Chat Interface */}
          <div className="relative order-2 lg:order-1">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-elevated overflow-hidden">
              {/* Chat Header */}
              <div className="p-4 border-b border-zinc-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-zinc-900 text-sm">Zenith Tutor Copilot</h3>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Always ready to guide you</p>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-6 space-y-4 bg-zinc-50 min-h-[300px] text-left">
                {/* Student Message */}
                <div className="flex justify-end">
                  <div className="bg-indigo-600 text-white px-4 py-2 rounded-2xl rounded-br-md max-w-[80%] shadow-sm">
                    <p className="text-sm">Can you explain how React hooks work?</p>
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md max-w-[85%] border border-zinc-200 shadow-sm">
                    <p className="text-sm text-zinc-700 mb-3">
                      React Hooks let you use state and other React features in functional components. Here's a simple example:
                    </p>
                    <div className="bg-[#1e1e24] rounded-lg p-3 text-xs font-mono text-zinc-300 border border-zinc-800 leading-relaxed">
                      <pre>{`// Declare count state variable
`}<span className="text-blue-400">const</span> [count, setCount] = <span className="text-emerald-400">useState</span>(<span className="text-amber-400">0</span>);

<span className="text-zinc-500">// useEffect runs after render</span>
<span className="text-emerald-400">useEffect</span>(() =&gt; &#123;
  document.title = <span className="text-amber-400">`Count: $&#123;count&#125;`</span>;
&#125;, [count]);</pre>
                    </div>
                    <p className="text-sm text-zinc-700 mt-3">
                      Would you like me to explain any specific hook in detail?
                    </p>
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-zinc-100">
                <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-4 py-3">
                  <input
                    type="text"
                    placeholder="Ask anything..."
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                  <button className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center hover:bg-indigo-700 transition-colors">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-bold text-indigo-700 mb-6 uppercase tracking-wider">
              <MessageCircle className="w-4 h-4" />
              AI Learning Tutor
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6 font-display tracking-tight">
              24/7 Socratic Assistant
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 mb-8 leading-relaxed font-semibold">
              Get instant explanations, code examples, and step-by-step guidance. Our AI tutor
              adapts to your learning style and helps you understand complex concepts.
            </p>
            <ul className="space-y-4 mb-8 font-semibold text-sm">
              {[
                'Socratic learning approach & conceptual breakdowns',
                'Syntactical explanations and automated debugging help',
                'Custom practice problems tailored to active weaknesses',
                'Real-time concept reinforcement & milestone tracking',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs border border-indigo-100/50">
                    <ArrowRight className="w-3 h-3" />
                  </div>
                  <span className="text-zinc-600">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/role-selection" className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-md">
              Start Learning
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
