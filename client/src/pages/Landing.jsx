import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap, ArrowRight, Sparkles, Brain, Menu, X, BarChart3, Shield,
  CheckCircle, TrendingUp, Clock, Target, ChevronRight
} from 'lucide-react';
import { useState } from 'react';

const stats = [
  { value: '< 10s', label: 'Plan generated' },
  { value: '3-Year', label: 'Revenue forecast' },
  { value: '6 Tabs', label: 'Deep analysis' },
  { value: '100%', label: 'AI-powered' },
];

const steps = [
  { num: '01', title: 'Describe your idea', desc: 'Enter your business concept, target market, and estimated budget in a simple form.' },
  { num: '02', title: 'AI builds your plan', desc: 'Our engine generates a full multi-section business strategy in seconds using advanced AI.' },
  { num: '03', title: 'Analyze & execute', desc: 'Review financials, task roadmaps, risk matrix, and market research in one workspace.' },
];

const pillars = [
  {
    icon: Brain,
    title: 'Business Plan',
    desc: 'Full executive summary, market analysis, and competitor profiling generated instantly from your idea.',
    tags: ['Executive Summary', 'Market Analysis', 'Competitor Profiling'],
  },
  {
    icon: BarChart3,
    title: 'Financial Model',
    desc: 'Startup costs, monthly burn rates, and 3-year revenue projections visualized in interactive charts.',
    tags: ['Cost Estimation', 'Revenue Forecast', 'Break-even Analysis'],
  },
  {
    icon: Shield,
    title: 'Risk & Operations',
    desc: 'AI-generated risk matrix paired with a prioritized task roadmap to mitigate threats before they occur.',
    tags: ['Severity Matrix', 'Mitigation Strategy', 'Task Roadmap'],
  },
  {
    icon: Target,
    title: 'Market Intelligence',
    desc: 'SWOT analysis, target segment profiling, and industry trend insights compiled automatically.',
    tags: ['SWOT Analysis', 'Segment Profiling', 'Industry Trends'],
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-textPrimary overflow-x-hidden font-sans">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16 bg-[#0B1426]/96 backdrop-blur-md border-b border-white/8">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center shadow-lg">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">Insightify</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400 font-medium">
          <a href="#platform" className="hover:text-white transition-colors">Platform</a>
          <a href="#platform" className="hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Sign in</Link>
          <button onClick={() => navigate('/register')} className="bg-white text-[#0B1426] hover:bg-slate-50 text-sm font-bold py-2 px-5 rounded-lg shadow-sm transition-all hover:shadow-md">
            Get Started
          </button>
        </div>

        <button onClick={() => setMobileMenuOpen(v => !v)} className="flex md:hidden w-9 h-9 items-center justify-center text-slate-300">
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-[#0B1426] border-b border-white/10 px-6 py-5 flex flex-col gap-3 md:hidden shadow-2xl">
          <a href="#platform" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-300 py-2 border-b border-white/10">Platform</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="text-sm text-slate-300 py-2 border-b border-white/10">How It Works</a>
          <Link to="/login" className="text-sm text-slate-300 py-2 border-b border-white/10">Sign in</Link>
          <button onClick={() => { setMobileMenuOpen(false); navigate('/register'); }} className="bg-white text-[#0B1426] text-sm font-bold py-2.5 rounded-lg w-full mt-1">Get Started</button>
        </div>
      )}

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-0 md:pt-40 px-6 bg-[#0B1426] overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute top-0 left-[20%] w-[40%] h-[60%] bg-brand-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-[10%] right-[5%] w-[25%] h-[40%] bg-blue-500/8 blur-[90px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold mb-8 text-slate-300">
              <Sparkles size={12} className="text-brand-400" />
              AI-Powered Business Intelligence Platform
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white tracking-tight leading-[1.08] mb-6">
              Turn your idea into a{' '}
              <span className="italic font-light text-slate-300">complete</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-blue-300 to-slate-200">
                business strategy.
              </span>
            </h1>

            <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Insightify generates a full business plan, financial model, risk matrix,
              and market research report in under 10 seconds — powered by AI.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
              <button
                onClick={() => navigate('/register')}
                className="w-full sm:w-auto bg-white text-[#0B1426] hover:bg-slate-50 font-bold py-3.5 px-8 rounded-lg shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm"
              >
                Start for free <ArrowRight size={16} />
              </button>
              <a href="#platform" className="w-full sm:w-auto text-slate-400 hover:text-white text-sm font-medium py-3.5 px-6 rounded-lg border border-white/10 hover:border-white/20 transition-all text-center flex items-center justify-center gap-1.5">
                See how it works <ChevronRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats strip — Navy to Ivory transition */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/10">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="py-8 px-6 text-center border-r border-white/10 last:border-r-0"
              >
                <p className="text-2xl md:text-3xl font-display font-bold text-white mb-1">{s.value}</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-24 px-6 bg-[#FAF8F5] border-b border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-brand-600 uppercase tracking-widest font-bold mb-3">Simple Process</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0B1426] tracking-tight">
              From idea to strategy in <span className="italic font-light">three steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-[calc(100%_-_16px)] w-full h-px bg-slate-200 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-[#0B1426] text-white flex items-center justify-center text-sm font-bold font-display mb-5 shadow-md">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1426] mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Platform Pillars ── */}
      <section id="platform" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-brand-600 uppercase tracking-widest font-bold mb-3">Full Stack Intelligence</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0B1426] tracking-tight">
              Everything in one <span className="italic font-light">workspace</span>
            </h2>
            <p className="text-slate-500 text-base mt-4 max-w-xl mx-auto">
              No switching tools. No half-baked outputs. A complete business intelligence suite in one platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group p-8 rounded-2xl border border-slate-200 bg-[#FAF8F5] hover:bg-white hover:border-brand-100 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0B1426] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform shadow-md">
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1426] mb-2">{p.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag, j) => (
                      <span key={j} className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why Insightify ── */}
      <section className="py-24 px-6 bg-[#FAF8F5] border-t border-slate-200">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs text-brand-600 uppercase tracking-widest font-bold mb-3">Why Insightify</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0B1426] tracking-tight leading-tight mb-6">
              Built for founders who move <span className="italic font-light">fast</span>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Traditional business planning takes weeks. Insightify compresses that into seconds — giving you a validated, structured plan with the depth investors and operators expect.
            </p>
            <ul className="space-y-4">
              {[
                { icon: Clock, text: 'Full business plan generated in under 10 seconds' },
                { icon: TrendingUp, text: '3-year financial projections with break-even analysis' },
                { icon: CheckCircle, text: 'Risk matrix with AI-generated mitigation strategies' },
                { icon: Target, text: 'SWOT and market research compiled automatically' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#0B1426] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={14} className="text-white" />
                    </div>
                    <span className="text-slate-700 text-sm font-medium leading-relaxed">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Visual panel */}
          <div className="rounded-2xl bg-[#0B1426] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 blur-[60px] rounded-full" />
            <div className="relative z-10 space-y-4">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Sample Output</p>
              <div className="space-y-3">
                {[
                  { label: 'Business Plan', pct: 100 },
                  { label: 'Financial Model', pct: 100 },
                  { label: 'Risk Matrix', pct: 100 },
                  { label: 'Market Research', pct: 100 },
                  { label: 'Task Roadmap', pct: 100 },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-xs text-slate-400 font-medium">{item.label}</span>
                      <span className="text-xs text-emerald-400 font-semibold">✓ Done</span>
                    </div>
                    <motion.div
                      className="h-1.5 bg-white/5 rounded-full overflow-hidden"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-brand-500 to-brand-300 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                      />
                    </motion.div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs text-slate-400 font-medium">All sections generated in 8.2 seconds</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 px-6 bg-[#0B1426] text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-2xl mx-auto relative z-10">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-4">Get Started Free</p>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight mb-5 leading-tight">
            Ready to build your<br /><span className="italic font-light text-slate-300">first strategy?</span>
          </h2>
          <p className="text-slate-500 text-base mb-10">
            No credit card. No templates. Just describe your idea and let AI do the work.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-[#0B1426] hover:bg-slate-50 font-bold py-4 px-10 rounded-lg shadow-xl transition-all hover:shadow-2xl hover:-translate-y-0.5 inline-flex items-center gap-2.5 text-sm"
          >
            Create Your First Plan <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 bg-[#0B1426] border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-none">
        <div className="flex items-center gap-2">
          <Zap size={14} className="text-white" />
          <span className="text-sm font-semibold text-white tracking-tight">Insightify</span>
        </div>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Insightify. All rights reserved.</p>
        <div className="flex items-center gap-6 text-xs text-slate-600">
          <Link to="/login" className="hover:text-slate-400 transition-colors">Sign in</Link>
          <Link to="/register" className="hover:text-slate-400 transition-colors">Get Started</Link>
        </div>
      </footer>
    </div>
  );
}
