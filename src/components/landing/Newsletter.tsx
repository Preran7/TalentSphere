import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 bg-zinc-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium text-white mb-6">
          <Mail className="w-4 h-4" />
          Stay Updated
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Get Career Tips Weekly
        </h2>
        <p className="text-lg text-zinc-300 mb-8">
          Join 50,000+ students receiving career advice, interview tips, and learning resources
        </p>

        {submitted ? (
          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-white font-medium">Thanks for subscribing!</div>
            <p className="text-zinc-300 mt-2">Check your inbox for confirmation.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl text-zinc-900 placeholder:text-zinc-400 outline-none"
              required
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-zinc-900 font-medium rounded-xl hover:bg-zinc-100 transition-colors flex items-center justify-center gap-2"
            >
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="text-sm text-zinc-400 mt-4">
          No spam, unsubscribe anytime. Read our{" "}
          <a href="/privacy" className="underline hover:text-white">Privacy Policy</a>.
        </p>
      </div>
    </section>
  );
}
