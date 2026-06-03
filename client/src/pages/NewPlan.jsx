import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { generateFullPlan } from '../utils/aiEngine';
import toast from 'react-hot-toast';
import {
  Sparkles, Lightbulb, ArrowRight, ChevronDown, Brain,
  Loader2, CheckCircle2, Zap, TrendingUp, Shield, ListChecks,
  FileText, AlertTriangle
} from 'lucide-react';

const industries = [
  { value: 'tech', label: 'Technology / SaaS' },
  { value: 'retail', label: 'Retail / Consumer Goods' },
  { value: 'food', label: 'Food & Beverage' },
  { value: 'health', label: 'Healthcare / MedTech' },
  { value: 'education', label: 'Education / EdTech' },
  { value: 'finance', label: 'Finance / FinTech' },
  { value: 'realestate', label: 'Real Estate / PropTech' },
  { value: 'ecommerce', label: 'E-Commerce' },
  { value: 'other', label: 'Other Sector' },
];

const ideaExamples = [
  "An AI-powered platform that helps small businesses automate their social media marketing...",
  "A subscription box service delivering curated artisan coffee blends from around the world...",
  "A mobile app connecting local farmers directly to urban consumers for fresh produce delivery...",
  "A SaaS tool that uses machine learning to predict and reduce employee churn for HR teams...",
];

const loadingSteps = [
  { icon: Brain,        label: 'Analyzing your business idea...',    color: 'text-brand-500'   },
  { icon: TrendingUp,   label: 'Generating market analysis...',      color: 'text-emerald-600' },
  { icon: ListChecks,   label: 'Building task roadmap...',           color: 'text-brand-500'  },
  { icon: Zap,          label: 'Estimating costs & revenue...',      color: 'text-accent-500'   },
  { icon: Shield,       label: 'Identifying risks & mitigations...', color: 'text-red-600'    },
  { icon: CheckCircle2, label: 'Finalizing your plan...',            color: 'text-emerald-600' },
];

export default function NewPlan() {
  const { addPlan } = useApp();
  const navigate = useNavigate();
  const [idea, setIdea] = useState('');
  const [industry, setIndustry] = useState('tech');
  const [budget, setBudget] = useState(1000000);
  const [loading, setLoading] = useState(false);
  const [loadStep, setLoadStep] = useState(0);

  const handleGenerate = async () => {
    if (idea.trim().length < 20) {
      toast.error('Please describe your idea in at least 20 characters');
      return;
    }
    setLoading(true);
    setLoadStep(0);

    const stepInterval = setInterval(() => {
      setLoadStep(s => {
        if (s >= loadingSteps.length - 2) { clearInterval(stepInterval); return s; }
        return s + 1;
      });
    }, 700);

    try {
      const plan = await generateFullPlan(idea.trim(), industry, budget);
      setLoadStep(loadingSteps.length - 1);
      await new Promise(r => setTimeout(r, 600));
      const savedPlan = await addPlan(plan);
      toast.success('Business plan generated!');
      navigate(`/plan/${savedPlan.id}`);
    } catch (err) {
      toast.error(err.message || 'Something went wrong. Please try again.');
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-borderColor text-brand-500 text-xs font-semibold mb-3 shadow-sm">
          <Sparkles size={11} /> AI Business Plan Generator
        </div>
        <h1 className="text-xl sm:text-2xl font-display font-bold text-textPrimary leading-tight">
          Describe Your Business Idea
        </h1>
        <p className="text-xs sm:text-sm text-textSecondary mt-1 leading-relaxed">
          Tell us about your venture in plain language. The AI will generate a comprehensive business plan, tasks, costs, and risk analysis in seconds.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen loadStep={loadStep} />
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-5"
          >
            {/* Main textarea */}
            <div className="card">
              <div className="flex items-center gap-2 mb-3.5">
                <Lightbulb size={16} className="text-amber-500" />
                <label className="text-sm font-semibold text-textPrimary">
                  Your Business Idea <span className="text-red-500">*</span>
                </label>
              </div>
              <textarea
                value={idea}
                onChange={e => setIdea(e.target.value)}
                placeholder="Describe your business idea in detail. Include what problem you're solving, who your target customers are, and what makes your solution unique..."
                rows={6}
                className="input-field resize-none text-xs sm:text-sm leading-relaxed"
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mt-3">
                <p className="text-[11px] text-textSecondary font-semibold">{idea.length} characters (Minimum 20)</p>
                <div className="flex flex-wrap gap-1.5">
                  {ideaExamples.slice(0, 2).map((ex, i) => (
                    <button
                      key={i}
                      onClick={() => setIdea(ex)}
                      className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-textSecondary font-medium border border-borderColor transition-all"
                    >
                      Example {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Options row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Industry */}
              <div className="card">
                <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider block mb-2.5">
                  Industry Sector
                </label>
                <div className="relative">
                  <select
                    value={industry}
                    onChange={e => setIndustry(e.target.value)}
                    className="input-field appearance-none pr-9 cursor-pointer text-xs sm:text-sm bg-white"
                  >
                    {industries.map(ind => (
                      <option key={ind.value} value={ind.value} className="bg-white text-textPrimary">
                        {ind.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-textSecondary pointer-events-none" />
                </div>
              </div>

              {/* Budget */}
              <div className="card">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider">
                    Startup Budget (PKR)
                  </label>
                  <span className="text-brand-500 font-bold font-display text-sm">
                    PKR {budget.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={100000}
                  max={10000000}
                  step={100000}
                  value={budget}
                  onChange={e => setBudget(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none bg-slate-150 cursor-pointer accent-brand-500"
                  style={{
                    background: `linear-gradient(to right, #1E3A5F 0%, #1E3A5F ${((budget - 100000) / 9900000) * 100}%, #E5E7EB ${((budget - 100000) / 9900000) * 100}%, #E5E7EB 100%)`
                  }}
                />
                <div className="flex justify-between text-[9px] text-textSecondary font-semibold mt-1.5">
                  <span>100k</span><span>5.0M</span><span>10.0M</span>
                </div>
              </div>
            </div>

            {/* What you'll get */}
            <div className="card">
              <p className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-4">
                What the AI will generate:
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: FileText, title: 'Business Plan',  desc: '6 detailed segments'    },
                  { icon: CheckCircle2, title: 'Task Roadmap',   desc: '8–12 prioritized tasks'  },
                  { icon: TrendingUp, title: 'Cost Estimates', desc: 'Startup + monthly burn' },
                  { icon: AlertTriangle, title: 'Risk Analysis',  desc: '5–8 risks + mitigation' },
                ].map((item, i) => {
                  const FeatureIcon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-3">
                      <FeatureIcon size={16} className="text-brand-500 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-textPrimary truncate leading-tight">{item.title}</p>
                        <p className="text-[10px] text-textSecondary truncate">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Generate button */}
            <motion.button
              onClick={handleGenerate}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              disabled={idea.trim().length < 20}
              className="w-full btn-primary justify-center py-3 text-sm shadow-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Sparkles size={16} />
              Generate Full Business Plan
              <ArrowRight size={14} />
            </motion.button>
            <p className="text-center text-[10px] text-textSecondary font-medium">
              Takes approximately 5–10 seconds · Powered by Groq AI
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LoadingScreen({ loadStep }) {
  return (
    <motion.div
      key="loading"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="card py-12 text-center flex flex-col items-center"
    >
      <div className="w-12 h-12 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center mb-6">
        <Loader2 size={24} className="text-brand-500 animate-spin" />
      </div>

      <h2 className="text-lg font-display font-bold text-textPrimary mb-1">
        AI is crafting your business plan
      </h2>
      <p className="text-xs text-textSecondary mb-8 max-w-xs">
        Analyzing your idea and generating market intelligence report...
      </p>

      <div className="space-y-3.5 max-w-xs w-full text-left">
        {loadingSteps.map((step, i) => {
          const Icon = step.icon;
          const isDone = i < loadStep;
          const isActive = i === loadStep;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: i <= loadStep ? 1 : 0.25, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border transition-all ${isDone ? 'bg-emerald-50 border-emerald-100' : isActive ? 'bg-brand-50 border-brand-100' : 'bg-slate-50 border-borderColor/60'}`}>
                {isDone
                  ? <CheckCircle2 size={15} className="text-emerald-600" />
                  : isActive
                    ? <Loader2 size={15} className="text-brand-500 animate-spin" />
                    : <Icon size={15} className="text-textSecondary" />
                }
              </div>
              <span className={`text-xs ${isDone ? 'text-emerald-700 line-through font-medium' : isActive ? 'text-textPrimary font-semibold animate-pulse' : 'text-textSecondary font-medium'}`}>
                {step.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 max-w-xs w-full">
        <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-brand-500 rounded-full"
            animate={{ width: `${((loadStep + 1) / loadingSteps.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <p className="text-[10px] text-textSecondary mt-2 font-semibold uppercase tracking-wider">
          Step {loadStep + 1} of {loadingSteps.length}
        </p>
      </div>
    </motion.div>
  );
}
