import { motion } from 'motion/react';
import { Store, CreditCard, TrendingUp, AlertTriangle, CheckCircle2, ChevronRight, Filter, Download, Plus, Loader2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { cn } from '../lib/utils';
import { SystemSignal } from '../types';
import { platformService } from '../services/api';

export function DashboardPage() {
  const { data: overview, isLoading: overviewLoading } = useQuery({
    queryKey: ['platform-overview'],
    queryFn: platformService.getOverview,
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['platform-stats'],
    queryFn: platformService.getStats,
  });

  if (overviewLoading || statsLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const planData = overview?.planBreakdown || [
    { name: 'Starter', value: 0, color: 'var(--color-primary-container)' },
    { name: 'Growth', value: 0, color: 'var(--color-secondary)' },
    { name: 'Pro', value: 0, color: 'var(--color-surface-container-highest)' },
  ];

  const signals = overview?.recentSignals || [];
  const totalBusinesses = overview?.totalBusinesses || 0;

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-h text-3xl font-bold text-on-surface">Platform Overview</h2>
          <p className="text-on-surface-variant mt-1">Real-time performance metrics and subscription health for VentraPOS network.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-on-surface text-sm font-ui font-medium rounded flex items-center gap-2 hover:bg-surface-container-high transition-colors">
            <TrendingUp className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="px-4 py-2 bg-primary-container text-on-primary-container text-sm font-ui font-bold rounded flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary-container/10">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Store />} 
          label="Total Businesses" 
          value={totalBusinesses.toLocaleString()} 
          trend={overview?.growthTrend || "+0%"} 
          subValue={overview?.growthSubText || "0 since last month"} 
          color="primary"
        />
        <StatCard 
          icon={<AlertTriangle />} 
          label="Active Subscriptions" 
          value={(overview?.activeSubscriptions || 0).toLocaleString()} 
          trend="Stable" 
          subValue={`${overview?.fleetPercentage || 0}% of total fleet`} 
          color="secondary"
        />
        <StatCard 
          icon={<CreditCard />} 
          label="Monthly Revenue (MRR)" 
          value={`$${(overview?.mrr || 0).toLocaleString()}`} 
          trend={overview?.revenueTrend || "+0%"} 
          subValue={`Avg. $${overview?.avgRevenue || 0} per business`} 
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8">
            <div className="flex justify-between items-center mb-10">
              <h4 className="font-h text-xl font-bold flex items-center gap-2">
                Plan Breakdown
              </h4>
              <div className="flex gap-6 text-[10px] font-ui font-bold text-outline uppercase tracking-wider">
                {planData.map((plan: any) => (
                  <div key={plan.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: plan.color }}></span>
                    {plan.name}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex h-14 w-full rounded-xl overflow-hidden mb-8 border border-outline-variant/10 shadow-inner">
              {planData.map((plan: any) => (
                <div 
                  key={plan.name}
                  style={{ width: `${(plan.value / (totalBusinesses || 1)) * 100}%`, backgroundColor: plan.color }}
                  className="h-full transition-all"
                ></div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              {planData.map((plan: any) => (
                <div key={plan.name} className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10">
                  <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest mb-2">{plan.name}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-h font-bold text-on-surface">{plan.value}</span>
                    <span className="text-xs text-on-surface-variant font-medium">{Math.round((plan.value / (totalBusinesses || 1)) * 100)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8">
            <h4 className="font-h text-xl font-bold mb-8 flex items-center gap-2">
              Subscription Health
            </h4>
            <div className="space-y-8">
              <HealthBar label="Active" percentage={overview?.health?.active || 0} color="primary" />
              <HealthBar label="Past Due" percentage={overview?.health?.pastDue || 0} color="tertiary" />
              <HealthBar label="Canceled" percentage={overview?.health?.canceled || 0} color="error" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-surface-container rounded-2xl border border-outline-variant/30 flex flex-col min-h-[600px] overflow-hidden">
          <div className="p-8 border-b border-outline-variant/30">
            <div className="flex justify-between items-center">
              <h4 className="font-h text-xl font-bold flex items-center gap-2 text-error uppercase tracking-tight">
                <AlertTriangle className="w-5 h-5" />
                System Signals
              </h4>
              <span className="bg-error text-on-error px-2 py-0.5 rounded text-[10px] font-ui font-bold uppercase">{overview?.actionableAlertsCount || 0} Actionable</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-3">
            {signals.map((signal: SystemSignal) => (
              <motion.div 
                key={signal.id}
                whileHover={{ scale: 1.01 }}
                className="p-5 bg-surface-container-high/50 rounded-xl border border-outline-variant/20 hover:border-error/30 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className={cn(
                    "text-[10px] font-ui font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                    signal.type === 'suspended' ? "bg-error-container text-on-error-container" : "bg-tertiary-container text-on-tertiary-container"
                  )}>
                    {signal.type.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] text-outline font-medium">{signal.timestamp}</span>
                </div>
                <p className="text-sm font-ui font-bold text-on-surface">{signal.title}</p>
                <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">{signal.description}</p>
                <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="px-3 py-1 bg-surface-container-highest text-on-surface text-[10px] font-ui font-bold rounded-lg border border-outline-variant/30 hover:bg-surface-container-high">Investigate</button>
                  <button className="px-3 py-1 text-outline text-[10px] font-ui font-bold rounded-lg hover:text-on-surface transition-colors">Dismiss</button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="p-4 border-t border-outline-variant/20 text-center">
            <button className="text-[10px] font-ui font-bold text-outline hover:text-primary transition-colors uppercase tracking-[0.1em]">View All Alerts</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, subValue, color }: { icon: React.ReactNode, label: string, value: string, trend: string, subValue: string, color: string }) {
  return (
    <div className="bg-surface-container p-8 rounded-2xl border border-outline-variant/20 group relative overflow-hidden transition-all hover:bg-surface-container-high">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
      <div className="flex justify-between items-start mb-6">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
          color === 'primary' ? "bg-primary-container/20 text-primary" : "bg-secondary-container/20 text-secondary"
        )}>
          {icon}
        </div>
        <span className={cn(
          "text-xs font-ui font-bold px-2 py-0.5 rounded-full border flex items-center gap-1",
          trend.includes('+') ? "text-primary border-primary/20" : "text-on-surface-variant border-outline/20"
        )}>
          {trend}
        </span>
      </div>
      <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest mb-1.5">{label}</p>
      <h3 className="text-4xl font-h font-bold text-on-surface">{value}</h3>
      <p className="text-[11px] text-outline mt-3 font-medium italic">{subValue}</p>
    </div>
  );
}

function HealthBar({ label, percentage, color }: { label: string, percentage: number, color: string }) {
  const colorMap = {
    primary: 'var(--color-primary)',
    secondary: 'var(--color-secondary)',
    tertiary: 'var(--color-tertiary)',
    error: 'var(--color-error)',
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-ui font-medium text-on-surface flex items-center gap-2.5">
          {label}
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colorMap[color as keyof typeof colorMap] }}></span>
        </span>
        <span className="text-sm font-ui font-bold" style={{ color: colorMap[color as keyof typeof colorMap] }}>{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full" 
          style={{ backgroundColor: colorMap[color as keyof typeof colorMap] }}
        ></motion.div>
      </div>
    </div>
  );
}
