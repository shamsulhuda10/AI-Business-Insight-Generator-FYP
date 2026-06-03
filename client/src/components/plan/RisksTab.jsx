import { motion } from 'framer-motion';
import { ShieldAlert, AlertCircle, ArrowUpRight, ArrowRight, ShieldCheck } from 'lucide-react';
import clsx from 'clsx';

const severityConfig = {
  High: { badge: 'bg-red-50 text-red-600 border-red-100', icon: ShieldAlert },
  Medium: { badge: 'bg-amber-50 text-amber-700 border-amber-100', icon: AlertCircle },
  Low: { badge: 'bg-blue-50 text-blue-600 border-blue-100', icon: AlertCircle },
};

const likelihoodConfig = {
  High: 'text-red-600',
  Medium: 'text-amber-600',
  Low: 'text-blue-600',
};

export default function RisksTab({ plan }) {
  const risks = plan.risks || [];
  if (!risks.length) return <div className="text-textSecondary text-xs font-semibold py-4">No risk analysis data.</div>;

  return (
    <div className="space-y-4">
      {risks.map((risk, i) => {
        const severity = severityConfig[risk.severity] || severityConfig.Medium;
        const SeverityIcon = severity.icon;

        return (
          <motion.div
            key={risk.id || i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="card p-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-3 pb-3 border-b border-borderColor/60">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={clsx('w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0', severity.badge)}>
                  <SeverityIcon size={14} />
                </div>
                <h4 className="font-display font-semibold text-textPrimary text-xs sm:text-sm truncate">
                  {risk.name}
                </h4>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span className={clsx('badge text-[10px] uppercase font-bold tracking-wider px-2 py-0 border', severity.badge)}>
                  {risk.severity} Severity
                </span>
              </div>
            </div>

            {/* Content grid */}
            <div className="grid sm:grid-cols-3 gap-4 mb-4 text-xs">
              <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-2.5">
                <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">Category</p>
                <p className="font-semibold text-textPrimary capitalize">{risk.category}</p>
              </div>
              <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-2.5">
                <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">Likelihood</p>
                <p className={clsx('font-semibold uppercase tracking-wider text-[11px]', likelihoodConfig[risk.likelihood] || 'text-textPrimary')}>
                  {risk.likelihood}
                </p>
              </div>
              <div className="bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-2.5">
                <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">Impact Score</p>
                <p className="font-semibold text-textPrimary">{risk.impact || 'Medium'}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-textSecondary leading-relaxed mb-4">{risk.description}</p>

            {/* Mitigation */}
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-lg p-3.5 flex items-start gap-3">
              <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                <ShieldCheck size={13} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider mb-0.5">Mitigation Strategy</p>
                <p className="text-xs text-emerald-800 leading-relaxed font-medium">{risk.mitigation}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
