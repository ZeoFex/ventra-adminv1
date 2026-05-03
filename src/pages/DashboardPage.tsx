import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  Store,
  Users,
  Package,
  TrendingUp,
  Download,
  Link2,
  ClipboardList,
  Clock,
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { platformService } from '../services/api';
import { DashboardPageSkeleton } from '../components/LoadingSkeletons';

const PLAN_COLORS = [
  'var(--color-primary-container)',
  'var(--color-secondary)',
  'var(--color-tertiary)',
  'var(--color-surface-container-highest)',
];

function humanizePlanKey(key: string) {
  return key
    .split(/[-_]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

export function DashboardPage() {
  const { data: overview, isLoading: overviewLoading, isError } = useQuery({
    queryKey: ['platform-overview'],
    queryFn: () => platformService.getOverview(),
  });

  if (overviewLoading) {
    return <DashboardPageSkeleton />;
  }

  if (isError || !overview) {
    return (
      <div className="max-w-[1600px] mx-auto rounded-2xl border border-error/30 bg-error-container/10 p-8 text-on-surface">
        <p className="font-ui font-bold text-error">Unable to load platform overview.</p>
        <p className="text-sm text-on-surface-variant mt-2">Check the network tab and proxy logs, then try again.</p>
      </div>
    );
  }

  const { counts, billing, generatedAt } = overview;
  const plansTotal = Object.values(billing.plans).reduce((a, b) => a + b, 0) || billing.businessesTotal || 1;
  const planEntries = Object.entries(billing.plans).map(([key, value], i) => ({
    key,
    name: humanizePlanKey(key),
    value,
    color: PLAN_COLORS[i % PLAN_COLORS.length],
  }));

  const subActive = billing.subscriptionStatus.active;
  const subPast = billing.subscriptionStatus.past_due;
  const subTotal = subActive + subPast || 1;
  const pctActive = Math.round((subActive / subTotal) * 100);
  const pctPastDue = Math.round((subPast / subTotal) * 100);

  const generatedLabel = (() => {
    try {
      return new Date(generatedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch {
      return generatedAt;
    }
  })();

  const countRows = Object.entries(counts).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-h text-3xl font-bold text-on-surface">Platform Overview</h2>
          <p className="text-on-surface-variant mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Counts and billing snapshot from the platform API.</span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-ui text-outline uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              {generatedLabel}
            </span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-on-surface text-sm font-ui font-medium rounded flex items-center gap-2 hover:bg-surface-container-high transition-colors"
          >
            <TrendingUp className="w-4 h-4" />
            Snapshot
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-primary-container text-on-primary-container text-sm font-ui font-bold rounded flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary-container/10"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={<Store />}
          label="Businesses"
          value={counts.businesses.toLocaleString()}
          trend={null}
          subValue={`${counts.branches.toLocaleString()} branches · ${billing.businessesTotal} in billing`}
          color="primary"
        />
        <StatCard
          icon={<Users />}
          label="Active subscriptions"
          value={subActive.toLocaleString()}
          trend={subPast > 0 ? `${subPast} past due` : 'All current'}
          subValue={`${pctActive}% of billed seats (${subTotal} with status)`}
          color="secondary"
        />
        <StatCard
          icon={<Package />}
          label="Catalog"
          value={counts.products.toLocaleString()}
          trend={null}
          subValue={`${counts.customers.toLocaleString()} customers · ${counts.sales.toLocaleString()} sales`}
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
              <h4 className="font-h text-xl font-bold">Plan mix</h4>
              <div className="flex flex-wrap gap-4 text-[10px] font-ui font-bold text-outline uppercase tracking-wider">
                {planEntries.map((plan) => (
                  <div key={plan.key} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: plan.color }} />
                    {plan.name}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex h-14 w-full rounded-xl overflow-hidden mb-8 border border-outline-variant/10 shadow-inner">
              {planEntries.map((plan) => (
                <div
                  key={plan.key}
                  style={{
                    width: `${(plan.value / plansTotal) * 100}%`,
                    backgroundColor: plan.color,
                  }}
                  className="h-full min-w-[4px] transition-all"
                />
              ))}
            </div>

            <div
              className={cn(
                'grid gap-4',
                planEntries.length <= 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
              )}
            >
              {planEntries.map((plan) => (
                <div
                  key={plan.key}
                  className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10"
                >
                  <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest mb-2">
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-h font-bold text-on-surface">{plan.value}</span>
                    <span className="text-xs text-on-surface-variant font-medium">
                      {Math.round((plan.value / plansTotal) * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8">
            <h4 className="font-h text-xl font-bold mb-2">Subscription status</h4>
            <p className="text-xs text-on-surface-variant mb-8">
              Share of businesses with subscription status active vs past due ({subTotal} total).
            </p>
            <div className="space-y-8">
              <HealthBar label="Active" percentage={pctActive} color="primary" />
              <HealthBar label="Past due" percentage={pctPastDue} color="tertiary" />
            </div>
          </div>

          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8">
            <h4 className="font-h text-xl font-bold mb-2">Entity counts</h4>
            <p className="text-xs text-on-surface-variant mb-6">
              Row-level totals across the platform (same family as{' '}
              <code className="text-primary font-mono text-[11px]">GET /api/platform/stats</code>).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-3 font-mono text-[11px]">
              {countRows.map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between gap-4 border-b border-outline-variant/10 border-dashed pb-2"
                >
                  <span className="text-on-surface-variant truncate" title={key}>
                    {key}
                  </span>
                  <span className="text-on-surface font-bold shrink-0 tabular-nums">
                    {typeof value === 'number' ? value.toLocaleString() : String(value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8 space-y-6">
            <h4 className="font-h text-lg font-bold flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-primary" />
              Operations
            </h4>
            <div className="rounded-xl border border-outline-variant/20 bg-surface-container-low/50 p-4 space-y-2">
              <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest">
                Pending subscriptions
              </p>
              <p className="text-2xl font-h font-bold text-on-surface">
                {billing.pendingSubscriptions.total}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {Object.entries(billing.pendingSubscriptions.byStatus).map(([status, n]) => (
                  <span
                    key={status}
                    className="text-[10px] font-ui font-bold uppercase px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant"
                  >
                    {status}: {n}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-outline-variant/20 bg-surface-container-low/50 p-4 space-y-2">
              <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest">
                Referrals
              </p>
              <p className="text-sm text-on-surface">
                <span className="font-bold">{billing.businessesWithReferralSignup}</span> businesses with
                referral signup · <span className="font-bold">{billing.referralQualifications}</span> qualifications
              </p>
            </div>
            <Link
              to="/audit-logs"
              className="flex items-center justify-between gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low/50 p-4 hover:bg-surface-container-high/50 transition-colors"
            >
              <div>
                <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest">Audit logs</p>
                <p className="text-2xl font-h font-bold text-on-surface">{counts.auditLogs.toLocaleString()}</p>
              </div>
              <ClipboardList className="w-8 h-8 text-primary shrink-0 opacity-80" />
            </Link>
          </div>

          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8">
            <h4 className="font-h text-lg font-bold flex items-center gap-2 mb-4">
              <Link2 className="w-5 h-5 text-primary" />
              Related lists
            </h4>
            <p className="text-[11px] text-on-surface-variant mb-4">
              API paths from <code className="text-primary">billing.relatedPlatformLists</code>
            </p>
            <ul className="space-y-3">
              {Object.entries(billing.relatedPlatformLists).map(([label, path]) => (
                <li key={label}>
                  <span className="text-[10px] font-ui font-bold text-outline uppercase tracking-wider block mb-0.5">
                    {label.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <code className="text-[11px] text-primary break-all">{path}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  trend,
  subValue,
  color,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  trend: string | null;
  subValue: string;
  color: string;
}) {
  return (
    <div className="bg-surface-container p-8 rounded-2xl border border-outline-variant/20 group relative overflow-hidden transition-all hover:bg-surface-container-high">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform" />
      <div className="flex justify-between items-start mb-6">
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center transition-colors',
            color === 'primary'
              ? 'bg-primary-container/20 text-primary'
              : 'bg-secondary-container/20 text-secondary',
          )}
        >
          {icon}
        </div>
        {trend != null && trend !== '' && (
          <span
            className={cn(
              'text-xs font-ui font-bold px-2 py-0.5 rounded-full border max-w-[140px] truncate',
              trend.includes('past due')
                ? 'text-tertiary border-tertiary/30'
                : trend === 'All current'
                  ? 'text-primary border-primary/20'
                  : 'text-on-surface-variant border-outline/20',
            )}
            title={trend}
          >
            {trend}
          </span>
        )}
      </div>
      <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest mb-1.5">{label}</p>
      <h3 className="text-4xl font-h font-bold text-on-surface">{value}</h3>
      <p className="text-[11px] text-outline mt-3 font-medium leading-relaxed">{subValue}</p>
    </div>
  );
}

function HealthBar({ label, percentage, color }: { label: string; percentage: number; color: string }) {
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
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: colorMap[color as keyof typeof colorMap] }}
          />
        </span>
        <span className="text-sm font-ui font-bold tabular-nums" style={{ color: colorMap[color as keyof typeof colorMap] }}>
          {percentage}%
        </span>
      </div>
      <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: colorMap[color as keyof typeof colorMap] }}
        />
      </div>
    </div>
  );
}
