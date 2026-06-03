import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';
import {
  ArrowLeft, Edit3, Trash2, Check, X, FileText,
  ListChecks, Banknote, Shield, Calendar, BarChart2,
  Search, ChevronDown, Bot
} from 'lucide-react';
import { formatDate } from '../utils/dateUtils';
import BusinessPlanTab from '../components/plan/BusinessPlanTab';
import TasksTab from '../components/plan/TasksTab';
import CostsTab from '../components/plan/CostsTab';
import RisksTab from '../components/plan/RisksTab';
import AIChatPanel from '../components/plan/AIChatPanel';
import MarketResearchTab from '../components/plan/MarketResearchTab';
import AnalyticsDashboard from '../components/plan/AnalyticsDashboard';

const tabs = [
  { id: 'plan',      label: 'Business Plan',   icon: FileText   },
  { id: 'tasks',     label: 'Tasks',            icon: ListChecks  },
  { id: 'costs',     label: 'Cost Estimates',   icon: Banknote   },
  { id: 'risks',     label: 'Risk Analysis',    icon: Shield     },
  { id: 'market',    label: 'Market Research',  icon: Search     },
  { id: 'analytics', label: 'Analytics',        icon: BarChart2  },
];

export default function PlanView() {
  const { id } = useParams();
  const { getPlan, updatePlan, deletePlan } = useApp();
  const navigate = useNavigate();
  const plan = getPlan(id);
  const [activeTab, setActiveTab] = useState('plan');
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(plan?.title || '');
  const [showChat, setShowChat] = useState(false);
  const [tabDropdownOpen, setTabDropdownOpen] = useState(false);

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="w-12 h-12 rounded-lg bg-slate-50 border border-borderColor flex items-center justify-center mb-4">
          <Search size={20} className="text-textSecondary" />
        </div>
        <h2 className="text-lg font-display font-bold text-textPrimary mb-1.5">Plan not found</h2>
        <p className="text-textSecondary text-xs max-w-xs mb-6">This plan may have been deleted or does not exist.</p>
        <button onClick={() => navigate('/dashboard')} className="btn-secondary text-xs">
          <ArrowLeft size={14} /> Back to Dashboard
        </button>
      </div>
    );
  }

  const handleRename = () => {
    if (!newTitle.trim()) return;
    updatePlan(id, { title: newTitle.trim() });
    setEditing(false);
    toast.success('Plan renamed');
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${plan.title}"? This cannot be undone.`)) {
      deletePlan(id);
      toast.success('Plan deleted');
      navigate('/dashboard');
    }
  };

  const tasksDone  = plan.tasks?.filter(t => t.status === 'Completed').length || 0;
  const tasksTotal = plan.tasks?.length || 0;
  const highRisks  = plan.risks?.filter(r => r.severity === 'High').length || 0;
  const progress   = tasksTotal > 0 ? Math.round((tasksDone / tasksTotal) * 100) : 0;
  const currentTab = tabs.find(t => t.id === activeTab);

  return (
    <div className="relative flex flex-col h-full space-y-4">

      {/* HEADER SECTION */}
      <div className="flex-shrink-0 space-y-3 pb-4 border-b border-borderColor bg-white p-4 sm:p-5 rounded-xl border shadow-sm">
        {/* Back navigation link */}
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 text-xs text-textSecondary hover:text-textPrimary font-semibold transition-colors"
        >
          <ArrowLeft size={13} /> Back to Dashboard
        </button>

        {/* Title editing layout */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            {editing ? (
              <div className="flex items-center gap-2">
                <input
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') handleRename();
                    if (e.key === 'Escape') setEditing(false);
                  }}
                  autoFocus
                  className="input-field text-sm sm:text-base font-display font-semibold py-1.5 flex-1"
                />
                <button onClick={handleRename} className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 hover:bg-emerald-100 transition-all">
                  <Check size={14} />
                </button>
                <button onClick={() => setEditing(false)} className="w-8 h-8 rounded-lg bg-slate-50 border border-borderColor flex items-center justify-center text-textSecondary hover:bg-slate-100 transition-all">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <h1 className="text-lg sm:text-xl font-display font-bold text-textPrimary break-words leading-tight">
                {plan.title}
              </h1>
            )}
          </div>

          {/* Action trigger buttons */}
          {!editing && (
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                onClick={() => { setEditing(true); setNewTitle(plan.title); }}
                className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
              >
                <Edit3 size={13} />
                <span className="hidden sm:inline">Rename</span>
              </button>
              <button onClick={handleDelete} className="btn-danger text-xs py-1.5 px-3 flex items-center gap-1.5">
                <Trash2 size={13} />
                <span className="hidden sm:inline">Delete</span>
              </button>
            </div>
          )}
        </div>

        {/* Metadata sub-row */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-textSecondary">
          <div className="flex items-center gap-1.5">
            <Calendar size={11} />
            <span>Created {formatDate(plan.createdAt)}</span>
          </div>
          {plan.industry && (
            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-textSecondary border border-borderColor font-semibold uppercase tracking-wider text-[9px] uppercase">
              {plan.industry}
            </span>
          )}
        </div>

        {/* Header quick metrics overview */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-[#FAF8F5] rounded-lg p-3 border border-borderColor/60 text-left">
            <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">Tasks Completed</p>
            <p className="text-sm sm:text-base font-bold font-display text-textPrimary">{tasksDone}<span className="text-textSecondary font-normal text-xs">/{tasksTotal}</span></p>
            <div className="mt-2 h-1 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-brand-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="bg-[#FAF8F5] rounded-lg p-3 border border-borderColor/60 text-left">
            <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">High Risks</p>
            <p className="text-sm sm:text-base font-bold font-display text-warning">{highRisks}</p>
            <p className="text-[9px] text-textSecondary font-semibold uppercase tracking-wider">critical threats</p>
          </div>
          <div className="bg-[#FAF8F5] rounded-lg p-3 border border-borderColor/60 text-left">
            <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">Completion Rate</p>
            <p className="text-sm sm:text-base font-bold font-display text-success">{progress}%</p>
            <p className="text-[9px] text-textSecondary font-semibold uppercase tracking-wider">overall roadmap</p>
          </div>
        </div>
      </div>

      {/* TABS SELECTOR */}
      <div className="flex-shrink-0">
        {/* Mobile screen: dropdown tab menu */}
        <div className="sm:hidden relative">
          <button
            onClick={() => setTabDropdownOpen(v => !v)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-borderColor hover:bg-slate-50 transition-all shadow-sm"
          >
            <div className="flex items-center gap-2">
              {currentTab && <currentTab.icon size={15} className="text-brand-500" />}
              <span className="text-xs font-semibold text-textPrimary">{currentTab?.label}</span>
            </div>
            <ChevronDown size={14} className={`text-textSecondary transition-transform duration-150 ${tabDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {tabDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute top-full mt-1.5 left-0 right-0 bg-white border border-borderColor rounded-lg shadow-modal z-30 overflow-hidden"
              >
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => { setActiveTab(tab.id); setTabDropdownOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold transition-all border-b border-slate-50 last:border-0 ${
                        activeTab === tab.id ? 'bg-brand-50 text-brand-500' : 'text-textSecondary hover:text-textPrimary hover:bg-slate-50'
                      }`}
                    >
                      <Icon size={14} className="flex-shrink-0" />
                      {tab.label}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop screen: grid tab buttons list */}
        <div className="hidden sm:grid grid-cols-6 gap-1 bg-slate-100/60 p-1 rounded-lg border border-borderColor/60">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1.5 py-2 px-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-white text-brand-500 border border-borderColor shadow-sm'
                    : 'text-textSecondary hover:text-textPrimary hover:bg-white/40'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-brand-500' : 'text-textSecondary'} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTAINER BODY */}
      <div className="flex-1 overflow-y-auto min-h-0 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === 'plan'      && <BusinessPlanTab plan={plan} />}
            {activeTab === 'tasks'     && <TasksTab plan={plan} updatePlan={updatePlan} />}
            {activeTab === 'costs'     && <CostsTab plan={plan} />}
            {activeTab === 'risks'     && <RisksTab plan={plan} />}
            {activeTab === 'market'    && <MarketResearchTab plan={plan} updatePlan={updatePlan} />}
            {activeTab === 'analytics' && <AnalyticsDashboard plan={plan} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FLOATING ACTION TRIGGER */}
      <motion.button
        onClick={() => setShowChat(v => !v)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-500 text-white font-semibold text-xs border border-brand-600 shadow-premium"
      >
        <Bot size={15} />
        <span>AI Strategy Advisor</span>
        {showChat && (
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        )}
      </motion.button>

      {/* FLOATING AI CHAT DRAWER PANEL */}
      <AnimatePresence>
        {showChat && (
          <>
            {/* Dark overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowChat(false)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ opacity: 0, x: 340 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 340 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-96 bg-white border-l border-borderColor shadow-modal"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-borderColor bg-[#FAF8F5]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center shadow-sm">
                    <Bot size={14} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-textPrimary">AI Strategic Advisor</p>
                    <div className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                      <p className="text-[9px] text-emerald-600 font-semibold uppercase">Online</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowChat(false)}
                  className="w-7 h-7 rounded-lg border border-borderColor bg-white flex items-center justify-center text-textSecondary hover:text-textPrimary hover:bg-slate-50 transition-all"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Drawer chat container body */}
              <div className="h-[calc(100%-53px)] overflow-hidden">
                <AIChatPanel plan={plan} updatePlan={updatePlan} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
