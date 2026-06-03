import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';
import {
  Search, Plus, FileText, Trash2, Eye, Calendar, ListChecks,
  AlertTriangle, Sparkles, TrendingUp
} from 'lucide-react';
import { formatDistanceToNow } from '../utils/dateUtils';

export default function Dashboard() {
  const { plans, deletePlan, user } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filtered = plans.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.idea.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id, title, e) => {
    e.stopPropagation();
    if (window.confirm(`Delete "${title}"? This cannot be undone.`)) {
      deletePlan(id);
      toast.success('Plan deleted');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-4 border-b border-borderColor">
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold text-textPrimary leading-tight tracking-tight">
            Good {getGreeting()},<br/> <span className="italic font-light">{user?.name?.split(' ')[0] || 'Founder'}</span>
          </h1>
          <p className="text-sm text-textSecondary mt-2">
            You are currently managing <span className="text-brand-500 font-semibold">{plans.length} strategic plan{plans.length !== 1 ? 's' : ''}</span>.
          </p>
        </div>
        <button onClick={() => navigate('/new-plan')} className="bg-[#0B1426] text-white hover:bg-[#15233B] px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-sm transition-all mb-1">
          <Plus size={16} /> Generate Strategy
        </button>
      </div>

      {/* Stats bar */}
      {plans.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: FileText, label: 'Total Plans', value: plans.length, color: 'text-brand-500', bg: 'bg-brand-50 border border-brand-100/60' },
            { icon: ListChecks, label: 'Total Tasks', value: plans.reduce((a, p) => a + (p.tasks?.length || 0), 0), color: 'text-accent-500', bg: 'bg-accent-50 border border-accent-100/60' },
            { icon: AlertTriangle, label: 'Total Risks', value: plans.reduce((a, p) => a + (p.risks?.length || 0), 0), color: 'text-red-600', bg: 'bg-red-50 border border-red-100/60' },
            { icon: TrendingUp, label: 'Avg. Budget', value: `PKR ${Math.round(plans.reduce((a, p) => a + (p.budget || 0), 0) / plans.length).toLocaleString()}`, color: 'text-emerald-600', bg: 'bg-emerald-50 border border-emerald-100/60' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-borderColor rounded-xl p-5 flex items-center gap-4 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="absolute inset-0 texture-dots opacity-20 pointer-events-none" />
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.bg} relative z-10`}>
                <stat.icon size={15} className={stat.color} />
              </div>
              <div className="min-w-0 relative z-10">
                <p className="text-[10px] text-textSecondary uppercase tracking-widest font-semibold mb-0.5">{stat.label}</p>
                <p className="text-xl font-bold font-display text-textPrimary truncate">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Search */}
      {plans.length > 0 && (
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search your business plans..."
            className="input-field pl-10 text-xs sm:text-sm w-full"
          />
        </div>
      )}

      {/* Plans grid */}
      <AnimatePresence mode="wait">
        {plans.length === 0 ? (
          <EmptyState navigate={navigate} />
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white border border-borderColor rounded-xl shadow-sm"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-50 border border-borderColor flex items-center justify-center mx-auto mb-3">
              <Search size={16} className="text-textSecondary" />
            </div>
            <p className="text-textPrimary font-semibold text-sm mb-1">No plans match "{search}"</p>
            <p className="text-textSecondary text-xs">Try a different search query</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((plan, i) => {
              const highRisks = plan.risks?.filter(r => r.severity === 'High').length || 0;
              return (
                <motion.div
                  key={plan.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -2 }}
                  onClick={() => navigate(`/plan/${plan.id}`)}
                  className="bg-white border border-borderColor rounded-xl cursor-pointer group relative flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-brand-50 to-transparent opacity-50 pointer-events-none" />
                  <div className="absolute top-0 right-0 w-32 h-32 texture-dots opacity-20 mask-radial" />
                  <div className="p-6 relative z-10 flex-1">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0 border border-brand-100">
                        <FileText size={15} className="text-brand-500" />
                      </div>
                      
                      {/* Action buttons */}
                      <div className="flex gap-1">
                        <button
                          onClick={e => { e.stopPropagation(); navigate(`/plan/${plan.id}`); }}
                          className="w-8 h-8 rounded-lg border border-borderColor bg-white hover:bg-slate-50 flex items-center justify-center text-textSecondary transition-all flex-shrink-0"
                          title="View Plan"
                        >
                          <Eye size={12} />
                        </button>
                        <button
                          onClick={e => handleDelete(plan.id, plan.title, e)}
                          className="w-8 h-8 rounded-lg border border-red-100 bg-white hover:bg-red-50 flex items-center justify-center text-red-500 transition-all flex-shrink-0"
                          title="Delete Plan"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-display font-semibold text-textPrimary text-lg mb-2 line-clamp-1 group-hover:text-brand-600 transition-colors">
                      {plan.title}
                    </h3>
                    <p className="text-sm text-textSecondary line-clamp-2 mb-6 leading-relaxed">
                      {plan.idea}
                    </p>
                  </div>

                  <div className="px-6 pb-6 pt-0 relative z-10">
                    {/* Stats mini grid */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-2.5 text-center transition-colors group-hover:border-brand-100 group-hover:bg-brand-50/30">
                        <p className="text-sm font-bold text-textPrimary">{plan.tasks?.length || 0}</p>
                        <p className="text-[9px] text-textSecondary font-semibold uppercase tracking-wider">Tasks</p>
                      </div>
                      <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-2.5 text-center transition-colors group-hover:border-red-100 group-hover:bg-red-50/30">
                        <p className={`text-sm font-bold ${highRisks > 0 ? 'text-error' : 'text-textPrimary'}`}>{plan.risks?.length || 0}</p>
                        <p className="text-[9px] text-textSecondary font-semibold uppercase tracking-wider">Risks</p>
                      </div>
                      <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-2.5 text-center transition-colors group-hover:border-emerald-100 group-hover:bg-emerald-50/30">
                        <p className="text-sm font-bold text-brand-600">
                          {plan.budget >= 1000000
                            ? `${(plan.budget / 1000000).toFixed(1)}M`
                            : `${Math.round((plan.budget || 100000) / 1000)}k`}
                        </p>
                        <p className="text-[9px] text-textSecondary font-semibold uppercase tracking-wider">Budget</p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-borderColor/60">
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Calendar size={13} />
                        <span className="text-xs font-medium">{formatDistanceToNow(plan.createdAt)}</span>
                      </div>
                      {plan.industry && (
                        <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-borderColor font-semibold uppercase tracking-wider truncate max-w-[100px]">
                          {plan.industry}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EmptyState({ navigate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 bg-white border border-borderColor rounded-xl shadow-sm px-6 text-center"
    >
      <div className="w-12 h-12 rounded-lg bg-brand-50 border border-brand-100 flex items-center justify-center mb-4">
        <Sparkles size={20} className="text-brand-500" />
      </div>
      <h2 className="text-base font-display font-bold text-textPrimary mb-1.5">No business plans found</h2>
      <p className="text-xs text-textSecondary max-w-sm mb-6 leading-relaxed">
        Describe your startup idea and our engine will compile a full business strategy template instantly.
      </p>
      <button onClick={() => navigate('/new-plan')} className="btn-primary text-xs flex items-center gap-1.5">
        <Sparkles size={14} />
        Generate First Plan
      </button>
    </motion.div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
