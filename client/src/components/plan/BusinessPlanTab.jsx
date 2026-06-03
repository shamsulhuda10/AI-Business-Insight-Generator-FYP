import { motion } from 'framer-motion';
import { BookOpen, TrendingUp, Package, Megaphone, Settings, BarChart3 } from 'lucide-react';

const sections = [
  { key: 'executiveSummary', label: 'Executive Summary', icon: BookOpen, styleClass: 'bg-brand-50 text-brand-500 border-brand-100' },
  { key: 'marketAnalysis', label: 'Market Analysis', icon: TrendingUp, styleClass: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { key: 'productDescription', label: 'Product Description', icon: Package, styleClass: 'bg-accent-50 text-accent-500 border-accent-100' },
  { key: 'marketingStrategy', label: 'Marketing Strategy', icon: Megaphone, styleClass: 'bg-amber-50 text-amber-600 border-amber-100' },
  { key: 'operationsPlan', label: 'Operations Plan', icon: Settings, styleClass: 'bg-rose-50 text-rose-600 border-rose-100' },
  { key: 'financialOverview', label: 'Financial Overview', icon: BarChart3, styleClass: 'bg-cyan-50 text-cyan-600 border-cyan-100' },
];

export default function BusinessPlanTab({ plan }) {
  const bp = plan.businessPlan;
  if (!bp) return <div className="text-textSecondary text-xs font-semibold py-4">No business plan data.</div>;

  return (
    <div className="space-y-4">
      {sections.map((sec, i) => {
        const Icon = sec.icon;
        const content = bp[sec.key];
        return (
          <motion.div
            key={sec.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="card p-5"
          >
            <div className="flex items-start gap-4">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border ${sec.styleClass} shadow-sm`}>
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold text-textPrimary text-sm mb-1.5">{sec.label}</h3>
                <p className="text-xs sm:text-sm text-textSecondary leading-relaxed">{content}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
