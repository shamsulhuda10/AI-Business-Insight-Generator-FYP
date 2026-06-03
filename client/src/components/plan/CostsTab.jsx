import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip as ChartTooltip,
  Legend as ChartLegend,
} from 'chart.js';
import { Bar as ChartBar } from 'react-chartjs-2';
import { Banknote, TrendingUp, Clock, Target } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, ChartTooltip, ChartLegend);

function fmt(n) {
  if (n >= 1000000) return `PKR ${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `PKR ${(n / 1000).toFixed(0)}k`;
  return `PKR ${n}`;
}

export default function CostsTab({ plan }) {
  const costs = plan.costEstimates;
  if (!costs) return <div className="text-textSecondary text-xs font-semibold py-4">No cost data available.</div>;

  const startupTotal = Object.values(costs.startup).reduce((a, b) => a + b, 0);
  const monthlyTotal = Object.values(costs.monthly).reduce((a, b) => a + b, 0);

  const startupItems = [
    { label: 'Development', value: costs.startup.development, color: 'bg-brand-500' },
    { label: 'Marketing', value: costs.startup.marketing, color: 'bg-accent-500' },
    { label: 'Design', value: costs.startup.design, color: 'bg-amber-500' },
    { label: 'Infrastructure', value: costs.startup.infrastructure, color: 'bg-emerald-500' },
    { label: 'Legal', value: costs.startup.legal, color: 'bg-rose-500' },
    { label: 'Misc', value: costs.startup.miscellaneous, color: 'bg-cyan-500' },
  ];

  const revenueChartData = {
    labels: ['Year 1', 'Year 2', 'Year 3'],
    datasets: [
      {
        label: 'Revenue',
        data: [costs.year1Revenue, costs.year2Revenue, costs.year3Revenue],
        backgroundColor: ['rgba(30,58,95,0.85)', 'rgba(15,118,110,0.85)', 'rgba(13,99,92,0.85)'],
        borderColor: ['#1E3A5F', '#0F766E', '#0D635C'],
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#FFFFFF',
        titleColor: '#1F2937',
        bodyColor: '#6B7280',
        borderColor: '#E5E7EB',
        borderWidth: 1,
        callbacks: {
          label: ctx => ` ${fmt(ctx.raw)}`,
        },
      },
    },
    scales: {
      x: { grid: { color: '#F3F4F6' }, ticks: { color: '#6B7280', font: { size: 10 } } },
      y: {
        grid: { color: '#F3F4F6' },
        ticks: { color: '#6B7280', font: { size: 10 }, callback: v => fmt(v) },
      },
    },
  };

  return (
    <div className="space-y-5">
      {/* Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Banknote, label: 'Total Startup Cost', value: fmt(startupTotal), color: 'text-brand-500', bg: 'bg-brand-50 border border-brand-100/60' },
          { icon: TrendingUp, label: 'Monthly Burn Rate', value: fmt(monthlyTotal), color: 'text-amber-600', bg: 'bg-amber-50 border border-amber-100/60' },
          { icon: Clock, label: 'Time to Revenue', value: costs.timeToRevenue, color: 'text-emerald-600', bg: 'bg-emerald-50 border border-emerald-100/60' },
          { icon: Target, label: 'Break-even Month', value: `Month ${costs.breakEvenMonth}`, color: 'text-accent-500', bg: 'bg-accent-50 border border-accent-100/60' },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`card p-4 ${kpi.bg}`}
            >
              <Icon size={16} className={`${kpi.color} mb-2`} />
              <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">{kpi.label}</p>
              <p className="text-base sm:text-lg font-bold font-display text-textPrimary">{kpi.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Startup cost breakdown */}
        <div className="card">
          <h3 className="section-heading">Startup Cost Breakdown</h3>
          <p className="section-sub mb-4">Initial seed allocation breakdown.</p>
          
          <div className="space-y-3.5">
            {startupItems.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1 font-medium">
                  <span className="text-textSecondary">{item.label}</span>
                  <span className="text-textPrimary font-semibold">{fmt(item.value)}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.value / startupTotal) * 100}%` }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
            <div className="pt-3 border-t border-borderColor flex justify-between text-sm font-semibold">
              <span className="text-textSecondary">Total Startup Budget</span>
              <span className="text-brand-500 font-bold">{fmt(startupTotal)}</span>
            </div>
          </div>
        </div>

        {/* Monthly costs */}
        <div className="card">
          <h3 className="section-heading">Monthly Operating Costs</h3>
          <p className="section-sub mb-4">Recurring operational expenditures.</p>
          
          <div className="space-y-3">
            {[
              { label: 'Team Salaries', value: costs.monthly.salaries },
              { label: 'Marketing Spend', value: costs.monthly.marketing },
              { label: 'Hosting & Cloud', value: costs.monthly.hosting },
              { label: 'Tools & Software', value: costs.monthly.tools },
              { label: 'Customer Support', value: costs.monthly.support },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-2.5 border-b border-borderColor last:border-0">
                <span className="text-xs text-textSecondary font-medium">{item.label}</span>
                <span className="text-xs font-bold text-textPrimary">{fmt(item.value)}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm pt-2 font-semibold">
              <span className="text-textSecondary font-bold">Monthly Total</span>
              <span className="text-brand-500 font-bold">{fmt(monthlyTotal)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Projection Chart */}
      <div className="card">
        <h3 className="section-heading">3-Year Revenue Projection</h3>
        <p className="section-sub mb-5">AI estimates built on sector benchmarks.</p>
        <div style={{ height: 200 }}>
          <ChartBar data={revenueChartData} options={chartOptions} />
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-borderColor">
          {[
            { label: 'Year 1', value: costs.year1Revenue },
            { label: 'Year 2', value: costs.year2Revenue },
            { label: 'Year 3', value: costs.year3Revenue },
          ].map((y, i) => (
            <div key={i} className="text-center bg-[#FAF8F5] border border-borderColor/60 rounded-lg p-2.5">
              <p className="text-[10px] text-textSecondary uppercase tracking-wider font-semibold mb-0.5">{y.label}</p>
              <p className="text-base font-bold font-display text-brand-500">{fmt(y.value)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
