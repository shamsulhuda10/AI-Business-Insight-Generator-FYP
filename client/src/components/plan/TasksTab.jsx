import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Clock, User, ArrowUp, ArrowRight, ArrowDown } from 'lucide-react';
import clsx from 'clsx';

const priorityConfig = {
  High: { badge: 'badge-high', icon: ArrowUp, label: 'High' },
  Medium: { badge: 'badge-medium', icon: ArrowRight, label: 'Medium' },
  Low: { badge: 'badge-low', icon: ArrowDown, label: 'Low' },
};

const statusConfig = {
  'Todo': { color: 'text-textSecondary', bg: 'bg-slate-50 border-borderColor', label: 'To Do' },
  'In Progress': { color: 'text-brand-500', bg: 'bg-brand-50 border-brand-100', label: 'In Progress' },
  'Completed': { color: 'text-success', bg: 'bg-emerald-50 border-emerald-100', label: 'Completed' },
};

export default function TasksTab({ plan, updatePlan }) {
  const tasks = plan.tasks || [];
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'High', 'Medium', 'Low'];

  const filtered = filter === 'All' ? tasks : tasks.filter(t => t.priority === filter);

  const toggleStatus = (taskId) => {
    const updated = tasks.map(t => {
      if (t.id !== taskId) return t;
      const cycle = { 'Todo': 'In Progress', 'In Progress': 'Completed', 'Completed': 'Todo' };
      return { ...t, status: cycle[t.status] };
    });
    updatePlan(plan.id, { tasks: updated });
  };

  const done = tasks.filter(t => t.status === 'Completed').length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <p className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Overall Completion</p>
            <p className="text-sm font-bold text-textPrimary mt-0.5">{done} of {tasks.length} tasks completed</p>
          </div>
          <span className="text-2xl font-display font-extrabold text-brand-500">{pct}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full rounded-full bg-brand-500"
          />
        </div>
      </div>

      {/* Priority filter */}
      <div className="flex gap-1.5 flex-wrap">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150',
              filter === f
                ? 'bg-brand-500 text-white border-brand-600 shadow-sm'
                : 'bg-white text-textSecondary border-borderColor hover:bg-slate-50 hover:text-textPrimary'
            )}
          >
            {f}
            {f === 'All' ? ` (${tasks.length})` : ` (${tasks.filter(t => t.priority === f).length})`}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="space-y-2.5">
        {filtered.map((task, i) => {
          const priority = priorityConfig[task.priority] || priorityConfig.Medium;
          const status = statusConfig[task.status] || statusConfig['Todo'];
          const PriorityIcon = priority.icon;

          return (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className={clsx(
                'card p-4 flex items-start gap-4 cursor-pointer hover:border-brand-500/30 transition-all duration-150',
                task.status === 'Completed' ? 'bg-slate-50/50 border-borderColor/60' : ''
              )}
              onClick={() => toggleStatus(task.id)}
            >
              <div className="flex-shrink-0 pt-0.5">
                {task.status === 'Completed' ? (
                  <CheckCircle2 size={18} className="text-success" />
                ) : task.status === 'In Progress' ? (
                  <div className="w-[18px] h-[18px] rounded-full border-2 border-brand-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                  </div>
                ) : (
                  <Circle size={18} className="text-textSecondary hover:text-brand-500 transition-colors" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h4 className={clsx(
                    'text-xs sm:text-sm font-semibold leading-snug',
                    task.status === 'Completed' ? 'line-through text-textSecondary font-medium' : 'text-textPrimary'
                  )}>
                    {task.name}
                  </h4>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className={clsx(priority.badge, 'text-[10px] py-0 px-2')}>
                      <PriorityIcon size={9} className="inline-block -mt-0.5" /> {priority.label}
                    </span>
                    <span className={clsx('badge border text-[10px] py-0 px-2', status.bg, status.color)}>
                      {status.label}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-textSecondary leading-relaxed mb-3">{task.desc}</p>
                <div className="flex items-center gap-4 text-[11px] text-textSecondary font-semibold">
                  <span className="flex items-center gap-1">
                    <Clock size={11} /> {task.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={11} /> {task.owner}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="text-[10px] text-textSecondary font-medium text-center pt-2">Click any task row to update status: To Do → In Progress → Completed</p>
    </div>
  );
}
