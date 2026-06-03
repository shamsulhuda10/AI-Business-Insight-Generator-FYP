import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  ArcElement, PointElement, LineElement,
  Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  TrendingUp, CheckCircle2, AlertTriangle, Banknote,
  Target, ListChecks, BarChart2, Activity
} from 'lucide-react';

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  ArcElement, PointElement, LineElement,
  Title, Tooltip, Legend, Filler
);

// Chart.js light theme options
const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: { color: '#6B7280', font: { size: 10, weight: 'bold' }, boxWidth: 10, padding: 12 },
    },
    tooltip: {
      backgroundColor: '#FFFFFF',
      borderColor: '#E5E7EB',
      borderWidth: 1,
      titleColor: '#0B1426',
      bodyColor: '#6B7280',
      titleFont: { size: 12, weight: 'bold', family: '"Inter", sans-serif' },
      bodyFont: { size: 11, family: '"Inter", sans-serif' },
      padding: 12,
      cornerRadius: 8,
      displayColors: true,
      boxPadding: 4,
    },
  },
  scales: {
    x: {
      ticks: { color: '#6B7280', font: { size: 9 } },
      grid: { color: '#F3F4F6' },
    },
    y: {
      ticks: { color: '#6B7280', font: { size: 9 } },
      grid: { color: '#F3F4F6' },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { color: '#6B7280', font: { size: 10, weight: 'bold' }, boxWidth: 10, padding: 10 },
    },
    tooltip: {
      backgroundColor: '#FFFFFF',
      borderColor: '#E5E7EB',
      borderWidth: 1,
      titleColor: '#0B1426',
      bodyColor: '#6B7280',
      titleFont: { size: 12, weight: 'bold', family: '"Inter", sans-serif' },
      bodyFont: { size: 11, family: '"Inter", sans-serif' },
      padding: 12,
      cornerRadius: 8,
    },
  },
  cutout: '65%',
};

function fmt(n) {
  if (n >= 1000000) return `PKR ${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `PKR ${(n / 1000).toFixed(0)}k`;
  return `PKR ${n}`;
}

export default function AnalyticsDashboard({ plan }) {
  const costs = plan.costEstimates;
  const tasks = plan.tasks || [];
  const risks = plan.risks || [];

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const highRisks = risks.filter(r => r.severity === 'High').length;
  const startupTotal = costs
    ? Object.values(costs.startup || {}).reduce((a, b) => a + b, 0)
    : 0;
  const monthlyTotal = costs
    ? Object.values(costs.monthly || {}).reduce((a, b) => a + b, 0)
    : 0;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const kpis = [
    { label: 'Task Completion', value: `${completionRate}%`, sub: `${completedTasks}/${totalTasks} done`, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50 border border-emerald-100/60' },
    { label: 'High-Risk Threats', value: highRisks, sub: `of {risks.length} total risks`, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50 border border-red-100/60' },
    { label: 'Startup Capital', value: fmt(startupTotal), sub: 'One-time seed cost', icon: Banknote, color: 'text-brand-500', bg: 'bg-brand-50 border border-brand-100/60' },
    { label: 'Monthly Burn', value: fmt(monthlyTotal), sub: 'Recurring overhead', icon: Activity, color: 'text-amber-700', bg: 'bg-amber-50 border border-amber-100/60' },
  ];

  // Startup Costs Bar
  const startupLabels = costs
    ? Object.keys(costs.startup || {}).map(k => k.charAt(0).toUpperCase() + k.slice(1))
    : [];
  const startupValues = costs ? Object.values(costs.startup || {}) : [];

  const startupBarData = {
    labels: startupLabels,
    datasets: [{
      label: 'Startup Cost (PKR)',
      data: startupValues,
      backgroundColor: [
        'rgba(30,58,95,0.85)', 'rgba(15,118,110,0.85)', 'rgba(245,158,11,0.85)',
        'rgba(16,185,129,0.85)', 'rgba(239,68,68,0.85)', 'rgba(13,99,92,0.85)',
      ],
      borderRadius: 4,
      borderSkipped: false,
    }],
  };

  // Monthly Costs Doughnut
  const monthlyLabels = costs
    ? Object.keys(costs.monthly || {}).map(k => k.charAt(0).toUpperCase() + k.slice(1))
    : [];
  const monthlyValues = costs ? Object.values(costs.monthly || {}) : [];

  const monthlyDoughnutData = {
    labels: monthlyLabels,
    datasets: [{
      data: monthlyValues,
      backgroundColor: [
        'rgba(30,58,95,0.85)', 'rgba(15,118,110,0.85)', 'rgba(245,158,11,0.85)',
        'rgba(16,185,129,0.85)', 'rgba(13,99,92,0.85)',
      ],
      borderColor: '#FFFFFF',
      borderWidth: 2,
    }],
  };

  // Revenue vs Cumulative Cost
  const y1 = costs?.year1Revenue || 0;
  const y2 = costs?.year2Revenue || 0;
  const y3 = costs?.year3Revenue || 0;

  const revenueLineData = {
    labels: ['Start', 'Month 3', 'Month 6', 'Year 1', 'Year 2', 'Year 3'],
    datasets: [
      {
        label: 'Revenue Profile (PKR)',
        data: [0, Math.round(y1 * 0.1), Math.round(y1 * 0.4), y1, y2, y3],
        borderColor: '#0F766E',
        backgroundColor: 'rgba(15,118,110,0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#FFFFFF',
        pointBorderColor: '#0F766E',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: 'Cumulative Costs (PKR)',
        data: [
          startupTotal,
          startupTotal + monthlyTotal * 3,
          startupTotal + monthlyTotal * 6,
          startupTotal + monthlyTotal * 12,
          startupTotal + monthlyTotal * 24,
          startupTotal + monthlyTotal * 36,
        ],
        borderColor: '#0B1426',
        backgroundColor: 'rgba(11,20,38,0.05)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#FFFFFF',
        pointBorderColor: '#0B1426',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  // Task Status Doughnut
  const taskStatuses = ['Todo', 'In Progress', 'Completed'];
  const taskCounts = taskStatuses.map(s => tasks.filter(t => t.status === s).length);

  const taskDoughnutData = {
    labels: taskStatuses,
    datasets: [{
      data: taskCounts,
      backgroundColor: ['rgba(30,58,95,0.85)', 'rgba(245,158,11,0.85)', 'rgba(16,185,129,0.85)'],
      borderColor: '#FFFFFF',
      borderWidth: 2,
    }],
  };

  // Task Priority Bar
  const priorities = ['High', 'Medium', 'Low'];
  const priorityCounts = priorities.map(p => tasks.filter(t => t.priority === p).length);

  const priorityBarData = {
    labels: priorities,
    datasets: [{
      label: 'Tasks Count',
      data: priorityCounts,
      backgroundColor: ['rgba(239,68,68,0.85)', 'rgba(245,158,11,0.85)', 'rgba(16,185,129,0.85)'],
      borderRadius: 4,
      borderSkipped: false,
    }],
  };

  // Risk Severity Doughnut
  const riskLevels = ['High', 'Medium', 'Low'];
  const riskCounts = riskLevels.map(s => risks.filter(r => r.severity === s).length);

  const riskDoughnutData = {
    labels: riskLevels,
    datasets: [{
      data: riskCounts,
      backgroundColor: ['rgba(239,68,68,0.85)', 'rgba(245,158,11,0.85)', 'rgba(16,185,129,0.85)'],
      borderColor: '#FFFFFF',
      borderWidth: 2,
    }],
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h2 className="text-sm font-display font-bold text-textPrimary uppercase tracking-wider">Analytics Overview</h2>
        <p className="text-[10px] text-textSecondary font-medium mt-0.5">Visual validation and strategic modeling matrices</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-white border border-borderColor rounded-xl p-5 flex items-center gap-4 relative overflow-hidden group shadow-sm`}
          >
            <div className="absolute inset-0 texture-dots opacity-20 pointer-events-none" />
            <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center flex-shrink-0 relative z-10`}>
              <kpi.icon size={16} className={kpi.color} />
            </div>
            <div className="relative z-10">
              <p className="text-xl font-bold font-display text-textPrimary">{kpi.value}</p>
              <p className="text-[10px] text-textSecondary uppercase tracking-widest font-semibold mt-0.5 mb-0.5">{kpi.label}</p>
              <p className="text-[9px] text-textSecondary">{kpi.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Line Chart */}
      {(y1 > 0 || y2 > 0 || y3 > 0) && (
        <div className="bg-white border border-borderColor rounded-xl p-6 relative overflow-hidden shadow-sm">
          <div className="absolute inset-0 texture-dots opacity-10 pointer-events-none" />
          <div className="flex items-center gap-2 mb-6 relative z-10">
            <TrendingUp size={16} className="text-brand-600" />
            <h3 className="text-xs font-bold text-textPrimary uppercase tracking-widest">Revenue & Cost Projections</h3>
          </div>
          <div style={{ height: 260 }} className="relative z-10">
            <Line data={revenueLineData} options={baseOptions} />
          </div>
          {costs?.breakEvenMonth && (
            <p className="text-[11px] text-textSecondary font-semibold uppercase tracking-widest mt-6 text-center relative z-10">
              Break-Even Target: <span className="text-emerald-700">Month {costs.breakEvenMonth}</span>
              {costs.timeToRevenue && (
                <> · Revenue Realization: <span className="text-[#0B1426]">{costs.timeToRevenue}</span></>
              )}
            </p>
          )}
        </div>
      )}

      {/* Cost Breakdowns */}
      {costs && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Banknote size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Startup Capital Allocation</h3>
            </div>
            <div style={{ height: 200 }}>
              <Bar data={startupBarData} options={{ ...baseOptions, plugins: { ...baseOptions.plugins, legend: { display: false } } }} />
            </div>
            <p className="text-[10px] text-textSecondary font-semibold uppercase tracking-wider text-right mt-3">Total Startup Cost: <span className="text-brand-500 font-bold">{fmt(startupTotal)}</span></p>
          </div>

          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Monthly Operating Overhead</h3>
            </div>
            <div style={{ height: 200 }}>
              <Doughnut data={monthlyDoughnutData} options={doughnutOptions} />
            </div>
            <p className="text-[10px] text-textSecondary font-semibold uppercase tracking-wider text-right mt-3">Total Monthly Burn: <span className="text-amber-700 font-bold">{fmt(monthlyTotal)}</span></p>
          </div>
        </div>
      )}

      {/* Task distribution */}
      {tasks.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <ListChecks size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Task Status Breakdown</h3>
            </div>
            <div style={{ height: 200 }}>
              <Doughnut data={taskDoughnutData} options={doughnutOptions} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-2 mb-4">
              <Target size={15} className="text-brand-500" />
              <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Task Priority Distribution</h3>
            </div>
            <div style={{ height: 200 }}>
              <Bar data={priorityBarData} options={{ ...baseOptions, plugins: { ...baseOptions.plugins, legend: { display: false } } }} />
            </div>
          </div>
        </div>
      )}

      {/* Risk Metrics */}
      {risks.length > 0 && (
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={15} className="text-brand-500" />
            <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Risk Matrix Distribution</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4 items-center">
            <div style={{ height: 180 }} className="md:col-span-1">
              <Doughnut data={riskDoughnutData} options={doughnutOptions} />
            </div>
            <div className="md:col-span-2 space-y-2 max-h-[180px] overflow-y-auto pr-1">
              {risks.map((risk, i) => {
                const colorMap = { High: 'bg-red-500', Medium: 'bg-amber-500', Low: 'bg-emerald-500' };
                const textMap = { High: 'text-red-600', Medium: 'text-amber-700', Low: 'text-emerald-700' };
                return (
                  <div key={i} className="flex items-center gap-2.5 text-[11px] py-1 border-b border-borderColor/40 last:border-0">
                    <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${colorMap[risk.severity] || 'bg-slate-400'}`} />
                    <span className="text-textPrimary font-semibold flex-1 truncate">{risk.name}</span>
                    <span className={`font-bold ${textMap[risk.severity] || 'text-textSecondary'}`}>{risk.severity}</span>
                    <span className="text-textSecondary font-semibold w-16 text-right uppercase tracking-wider text-[9px]">{risk.likelihood}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Revenue projection cards */}
      {costs && (y1 > 0 || y2 > 0 || y3 > 0) && (
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-brand-500" />
            <h3 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Strategic Revenue Milestones</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Year 1 Forecast', value: fmt(y1), color: 'text-brand-500' },
              { label: 'Year 2 Forecast', value: fmt(y2), color: 'text-accent-500' },
              { label: 'Year 3 Forecast', value: fmt(y3), color: 'text-emerald-600' },
            ].map((item, i) => (
              <div key={i} className="rounded-lg p-4 text-center bg-[#FAF8F5] border border-borderColor/60">
                <p className={`text-base font-bold font-display ${item.color}`}>{item.value}</p>
                <p className="text-[9px] text-textSecondary uppercase tracking-wider font-semibold mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
