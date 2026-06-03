import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, Users, Target, AlertTriangle, Search,
  Globe, BarChart2, ArrowUp, ArrowDown, Minus, Loader2,
  Building2, ShieldAlert, Lightbulb, Link2, Sparkles, CheckCircle2
} from 'lucide-react';
import { getMarketResearch } from '../../utils/api';
import toast from 'react-hot-toast';
import clsx from 'clsx';

const severityColor = (s) => {
  if (!s) return 'text-textSecondary';
  const v = s.toLowerCase();
  if (v === 'high') return 'text-red-600';
  if (v === 'medium') return 'text-amber-750';
  return 'text-emerald-700';
};

const severityBg = (s) => {
  if (!s) return 'bg-slate-100 border-borderColor';
  const v = s.toLowerCase();
  if (v === 'high') return 'bg-red-50 border-red-100';
  if (v === 'medium') return 'bg-amber-50 border-amber-100';
  return 'bg-emerald-50 border-emerald-100';
};

const TrendIcon = ({ direction }) => {
  if (direction === 'up') return <ArrowUp size={14} className="text-emerald-600" />;
  if (direction === 'down') return <ArrowDown size={14} className="text-red-600" />;
  return <Minus size={14} className="text-textSecondary" />;
};

// SWOT Config without emojis
const swotConfig = {
  strengths:    { label: 'Strengths',    color: 'border-emerald-100 bg-emerald-50/30',     dot: 'bg-emerald-500' },
  weaknesses:   { label: 'Weaknesses',   color: 'border-red-100 bg-red-50/30',             dot: 'bg-red-500' },
  opportunities:{ label: 'Opportunities',color: 'border-brand-100 bg-brand-50/30',         dot: 'bg-brand-500' },
  threats:      { label: 'Threats',      color: 'border-amber-100 bg-amber-50/30',         dot: 'bg-amber-500' },
};

export default function MarketResearchTab({ plan }) {
  const [data, setData] = useState(plan.marketResearch || null);
  const [loading, setLoading] = useState(false);
  const [loadMsg, setLoadMsg] = useState('');

  const loadingMessages = [
    'Searching industry databases...',
    'Analyzing direct & indirect competitors...',
    'Synthesizing macro industry trends...',
    'Mapping target demographic segments...',
    'Compiling market research report...',
  ];

  const handleFetch = async () => {
    setLoading(true);
    let step = 0;
    setLoadMsg(loadingMessages[0]);

    const interval = setInterval(() => {
      step = Math.min(step + 1, loadingMessages.length - 1);
      setLoadMsg(loadingMessages[step]);
    }, 2000);

    try {
      const result = await getMarketResearch(plan.idea, plan.industry, plan.budget);
      setData(result);
      toast.success('Market research generated!');
    } catch (err) {
      toast.error(err.message || 'Market research failed. Please try again.');
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  // Empty state before research is fetched
  if (!data && !loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center px-6 bg-white border border-borderColor rounded-xl shadow-sm">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-12 h-12 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-5"
        >
          <BarChart2 size={22} className="text-emerald-600" />
        </motion.div>
        <h2 className="text-base font-display font-bold text-textPrimary mb-1.5">Market Analysis Engine</h2>
        <p className="text-xs text-textSecondary max-w-sm mb-6 leading-relaxed">
          Compile market size reports, competitor SWOT charts, and sector trend breakdowns based on your startup profile.
        </p>
        <button onClick={handleFetch} className="btn-primary text-xs flex items-center gap-1.5">
          <Search size={14} /> Run Market Analysis
        </button>
        <p className="text-[10px] text-textSecondary mt-2">Takes approximately 5-8 seconds · Powered by AI advisor</p>
      </div>
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-white border border-borderColor rounded-xl shadow-sm">
        <div className="w-12 h-12 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-5">
          <Loader2 size={20} className="text-emerald-600 animate-spin" />
        </div>
        <h2 className="text-base font-display font-bold text-textPrimary mb-1">Synthesizing Market Intelligence</h2>
        <motion.p
          key={loadMsg}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-emerald-600 font-semibold uppercase tracking-wider mt-1.5"
        >
          {loadMsg}
        </motion.p>
      </div>
    );
  }

  // Render complete research reports
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-5 pb-6"
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between bg-white border border-borderColor p-4 rounded-xl shadow-sm">
          <div>
            <h2 className="text-sm font-display font-bold text-textPrimary uppercase tracking-wider">Strategic Market Research</h2>
            <p className="text-[10px] text-textSecondary font-medium mt-0.5">Synthesized parameters based on seed concept</p>
          </div>
          <button onClick={handleFetch} className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1">
            <Search size={12} /> Refresh Data
          </button>
        </div>

        {/* Executive summary block */}
        {data.researchSummary && (
          <div className="card bg-emerald-50/40 border border-emerald-100 p-5">
            <div className="flex items-start gap-3">
              <Lightbulb size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider mb-1">Executive Market Insights</p>
                <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed font-medium">{data.researchSummary}</p>
              </div>
            </div>
          </div>
        )}

        {/* Market sizing grids */}
        {data.marketSize && (
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Globe size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Market Sizing Breakdown</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'TAM (Total Market)', value: data.marketSize.current, icon: Globe },
                { label: 'SAM (Projected Size)', value: data.marketSize.projected, icon: TrendingUp },
                { label: 'CAGR Growth Rate', value: data.marketSize.cagr, icon: Sparkles },
                { label: 'Primary Data Source', value: data.marketSize.source, icon: Link2 },
              ].map((item, i) => {
                const ItemIcon = item.icon;
                return (
                  <div key={i} className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-3 text-center">
                    <div className="w-7 h-7 rounded-full bg-white border border-borderColor/60 flex items-center justify-center mx-auto mb-2 text-textSecondary">
                      <ItemIcon size={12} />
                    </div>
                    <p className="text-xs font-bold text-textPrimary leading-tight truncate">{item.value}</p>
                    <p className="text-[9px] text-textSecondary uppercase tracking-wider font-semibold mt-1">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Industry trends */}
        {data.trends && data.trends.length > 0 && (
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Macro Industry Trends</h3>
            </div>
            <div className="space-y-3">
              {data.trends.map((trend, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-3.5"
                >
                  <div className="flex items-center gap-1 mt-0.5">
                    <TrendIcon direction={trend.direction} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="text-xs font-bold text-textPrimary">{trend.title}</p>
                      <span className={clsx('text-[8px] uppercase tracking-wider font-bold px-2 py-0 border rounded-full', severityBg(trend.impact), severityColor(trend.impact))}>
                        {trend.impact} Impact
                      </span>
                    </div>
                    <p className="text-xs text-textSecondary leading-relaxed">{trend.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Competitor Analysis */}
        {data.competitors && data.competitors.length > 0 && (
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Building2 size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Competitor Benchmarking</h3>
            </div>
            <div className="space-y-3">
              {data.competitors.map((comp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white border border-borderColor/60 rounded-lg p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="text-xs font-bold text-textPrimary">{comp.name}</p>
                      {comp.website && (
                        <p className="text-[9px] text-textSecondary font-mono">{comp.website}</p>
                      )}
                    </div>
                    {comp.marketShare && (
                      <span className="text-[9px] px-2 py-0.5 rounded bg-slate-100 border border-borderColor text-textSecondary font-semibold uppercase tracking-wider">
                        {comp.marketShare} share
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-textSecondary mb-3">{comp.description}</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="bg-emerald-50/40 border border-emerald-100 rounded-lg p-2.5">
                      <p className="text-[9px] text-emerald-700 font-bold uppercase tracking-wider mb-1">Key Advantage</p>
                      <p className="text-xs text-emerald-900 leading-normal font-medium">{comp.strengths}</p>
                    </div>
                    <div className="bg-red-50/40 border border-red-100 rounded-lg p-2.5">
                      <p className="text-[9px] text-red-700 font-bold uppercase tracking-wider mb-1">Identified Gap</p>
                      <p className="text-xs text-red-900 leading-normal font-medium">{comp.weakness}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Target Audience Profile */}
        {data.targetAudience && (
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Users size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Target Demographic Profile</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                {[
                  { label: 'Primary Cohort Segment', value: data.targetAudience.primarySegment },
                  { label: 'Target Age Band', value: data.targetAudience.ageRange },
                  { label: 'Geographic Target', value: data.targetAudience.location },
                  { label: 'Engagement Pattern', value: data.targetAudience.buyingBehavior },
                ].map((item, i) => (
                  <div key={i} className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-3">
                    <p className="text-[9px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">{item.label}</p>
                    <p className="text-xs font-semibold text-textPrimary">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-4">
                <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-3">Core Customer Pain Points</p>
                <ul className="space-y-2">
                  {(data.targetAudience.painPoints || []).map((pain, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-textSecondary font-semibold">
                      <span className="text-brand-500 mt-1 flex-shrink-0">•</span>
                      {pain}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* SWOT Analysis Matrix */}
        {data.swot && (
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Target size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">SWOT Quadrants</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(swotConfig).map(([key, cfg]) => (
                <div key={key} className={clsx('rounded-lg p-4 border shadow-sm', cfg.color)}>
                  <p className="text-xs font-bold text-textPrimary uppercase tracking-wider mb-3">{cfg.label}</p>
                  <ul className="space-y-1.5">
                    {(data.swot[key] || []).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-textSecondary font-semibold">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${cfg.dot}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Entry Barriers */}
        {data.entryBarriers && data.entryBarriers.length > 0 && (
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Entry Barriers & Risks</h3>
            </div>
            <div className="space-y-3">
              {data.entryBarriers.map((b, i) => (
                <div key={i} className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-3.5">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <p className="text-xs font-bold text-textPrimary">{b.barrier}</p>
                    <span className={clsx('text-[8px] uppercase tracking-wider font-bold px-2 py-0 border rounded-full', severityBg(b.severity), severityColor(b.severity))}>
                      {b.severity} Risk
                    </span>
                  </div>
                  <p className="text-xs text-textSecondary">
                    <span className="text-brand-500 font-bold">Mitigation Strategy: </span>
                    {b.howToOvercome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compliance details */}
        {data.regulatoryNotes && (
          <div className="card bg-amber-50 border border-amber-100 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle size={16} className="text-amber-700 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">Compliance & Regulatory Advisory</p>
                <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">{data.regulatoryNotes}</p>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
