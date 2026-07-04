import { ArrowRight, MessageCircle, Sparkles, BookOpen, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AITutor() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Chat Interface */}
          <div className="relative order-2 lg:order-1">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-elevated overflow-hidden">
              {/* Chat Header */}
              <div className="p-4 border-b border-zinc-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-zinc-600" />
                </div>
                <div>
                  <h3 className="font-medium text-zinc-900">AI Tutor</h3>
                  <p className="text-xs text-zinc-600">Always ready to help</p>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-6 space-y-4 bg-zinc-50 min-h-[300px]">
                {/* Student Message */}
                <div className="flex justify-end">
                  <div className="bg-zinc-900 text-white px-4 py-2 rounded-2xl rounded-br-md max-w-[80%]">
                    <p className="text-sm">Can you explain how React hooks work?</p>
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-zinc-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-zinc-600" />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md max-w-[85%] border border-zinc-200">
                    <p className="text-sm text-zinc-700 mb-3">
                      React Hooks let you use state and other React features in functional components. Here's a simple example:
                    </p>
                    <div className="bg-zinc-900 rounded-lg p-3 text-sm font-mono text-zinc-400">
                      <pre>{`const [count, setCount] = useState(0);

// useEffect runs after render
useEffect(() => {
  document.title = \`Count: \${count}\`;
}, [count]);`}</pre>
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
                  <button className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center hover:bg-zinc-800 transition-colors">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 rounded-full text-sm font-medium text-zinc-700 mb-6">
              <MessageCircle className="w-4 h-4" />
              AI Tutor
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-6">
              24/7 Learning Assistant
            </h2>
            <p className="text-lg text-zinc-600 mb-8">
              Get instant explanations, code examples, and step-by-step guidance. Our AI tutor
              adapts to your learning style and helps you understand complex concepts.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Socratic learning approach',
                'Code explanations and debugging help',
                'Practice problem generation',
                'Concept reinforcement',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3 h-3 text-zinc-600" />
                  </div>
                  <span className="text-zinc-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/dashboard/learning" className="btn-primary">
              Start Learning
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
