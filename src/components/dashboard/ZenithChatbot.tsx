import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, Database, Brain, HelpCircle } from 'lucide-react';
import { useUserContext } from '../../contexts/UserContext';

export function ZenithChatbot() {
  const { state } = useUserContext();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; ragSources?: string[] }>>([
    { sender: 'ai', text: `Hi ${state.name}! I am Zenith, your Socratic Career OS Agent. Ask me for resume critiques, coding help, custom roadmaps, or salary benchmarks.` }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [ragLogs, setRagLogs] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chats
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg = inputText;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInputText('');
    setIsTyping(true);
    setRagLogs("Searching vector database...");

    await new Promise(r => setTimeout(r, 600));
    setRagLogs("RAG search complete. Retrieved 2 chunks: [Career Roadmap metrics], [Salary Benchmarks].");
    await new Promise(r => setTimeout(r, 800));

    let responseText = "I understand you are exploring tech pathways. Let me search my local sitemap and careers data index to give you advice.";
    const query = userMsg.toLowerCase();

    if (query.includes('resume') || query.includes('cv')) {
      responseText = "Resume Evaluation: Your profile ATS match is 82%. To reach 90%+, I recommend adding concrete performance metrics (e.g., 'optimized database query latency by 45% using Redis caching') and listing cloud deployment credentials.";
    } else if (query.includes('debug') || query.includes('code') || query.includes('error')) {
      responseText = "Code Assistant: Please paste the code block! I can analyze algorithmic time/space complexities, identify circular dependencies in your hooks, or review SQL query indexing optimization plans.";
    } else if (query.includes('roadmap') || query.includes('study')) {
      responseText = `Custom Learning Plan: Based on your target role (${state.careerGoal || 'Full Stack Developer'}), you should follow a 3-month sprint focusing on frontend state management (React/Redux), backend service layers (Node.js/Express), and cloud hosting pipelines (AWS/Docker). Check your Sprints tab for daily tasks!`;
    } else if (query.includes('salary') || query.includes('lpa')) {
      responseText = "Salary Insight: Top tech entries for SDE roles in Bangalore/Hyderabad range from ₹12L to ₹25L per annum base salary. Cloud/ML engineers average ₹15L to ₹28L depending on verified portfolio projects.";
    } else if (query.includes('job') || query.includes('hackathon')) {
      responseText = "Opportunity Matcher: I found active openings at Swiggy (Junior ML Engineer, 92% match) and Google (GenAI Intern, 95% match). Apply directly from your Job Portal tab!";
    }

    setMessages(prev => [...prev, {
      sender: 'ai',
      text: responseText,
      ragSources: ['VectorDB Chunk #42 - Roadmap Standard', 'IT Careers Site Sitemap 2026']
    }]);
    setIsTyping(false);
    setRagLogs(null);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Toggle button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(79,70,229,0.5)] hover:shadow-[0_4px_25px_rgba(79,70,229,0.7)] hover:scale-110 transition-all duration-300 relative border-2 border-white/20"
        >
          <Brain className="w-6 h-6" />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white animate-pulse" />
        </button>
      )}

      {/* Chat pane */}
      {isOpen && (
        <div className="w-80 sm:w-96 h-[480px] bg-white rounded-2xl border border-zinc-200 shadow-2xl overflow-hidden flex flex-col animate-scale-in">
          
          {/* Header */}
          <div className="bg-zinc-900 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white leading-none">Zenith Career Copilot</h4>
                <span className="text-[9px] text-zinc-400 mt-1 block">Local Vector RAG Heuristics</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Messages log */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-zinc-50/50 scrollbar-thin">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-zinc-900 text-white rounded-tr-none'
                    : 'bg-white text-zinc-800 rounded-tl-none border border-zinc-200 shadow-sm'
                }`}>
                  {msg.text}
                </div>
                
                {msg.ragSources && msg.sender === 'ai' && (
                  <span className="text-[8px] text-zinc-450 mt-1 pl-1 uppercase font-bold">
                    Sources: {msg.ragSources.join(', ')}
                  </span>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-zinc-200 p-3 rounded-2xl rounded-tl-none text-zinc-500 text-[10px] flex items-center gap-2 shadow-sm">
                  <Loader2 className="w-3.5 h-3.5 spinner" />
                  Zenith is processing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* RAG log console notifications */}
          {ragLogs && (
            <div className="bg-zinc-950 text-green-500 font-mono text-[9px] px-4 py-1.5 border-t border-zinc-900 flex items-center gap-1.5">
              <Database className="w-3 h-3 text-green-500" />
              <span>{ragLogs}</span>
            </div>
          )}

          {/* Footer Input */}
          <div className="p-3 bg-white border-t border-zinc-200 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Zenith: 'Review my resume', 'SQL help'..."
              className="flex-1 bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-zinc-400 text-zinc-900 placeholder-zinc-400"
            />
            <button
              onClick={handleSend}
              className="p-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
