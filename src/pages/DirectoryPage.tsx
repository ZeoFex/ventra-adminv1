import { Filter, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '../lib/utils';
import type { PlatformBusinessListItem } from '../types';
import { useNavigate } from 'react-router-dom';
import { platformService } from '../services/api';
import { DirectoryPageSkeleton } from '../components/LoadingSkeletons';

function formatCreatedAt(iso: string) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

function formatByStatusBreakdown(byStatus: Record<string, number>) {
  return Object.entries(byStatus)
    .map(([k, v]) => `${k}: ${v}`)
    .join(' · ');
}

function subscriptionTone(status: string) {
  const s = status.toLowerCase();
  if (s === 'active') return { dot: 'bg-primary', pill: 'bg-primary/10 text-primary' };
  if (s === 'past_due') return { dot: 'bg-error', pill: 'bg-error-container/30 text-error' };
  return { dot: 'bg-outline', pill: 'bg-surface-container-highest text-on-surface-variant' };
}

export function DirectoryPage() {
  const navigate = useNavigate();
  const [offset, setOffset] = useState(0);
  const pageSize = 200;

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['platform-businesses', offset, pageSize],
    queryFn: () => platformService.getBusinesses({ offset, limit: pageSize }),
  });

  const { data: billingSummary } = useQuery({
    queryKey: ['platform-billing-summary'],
    queryFn: () => platformService.getBillingSummary(),
  });

  if (isLoading && !data) {
    return <DirectoryPageSkeleton />;
  }

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const limit = data?.limit ?? pageSize;
  const currentOffset = data?.offset ?? offset;
  const rangeFrom = total === 0 ? 0 : currentOffset + 1;
  const rangeTo = currentOffset + items.length;
  const canPrev = currentOffset > 0;
  const canNext = currentOffset + items.length < total;

  const goPrev = () => {
    if (!canPrev) return;
    setOffset((o) => Math.max(0, o - limit));
  };

  const goNext = () => {
    if (!canNext) return;
    setOffset((o) => o + limit);
  };

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      {isFetching && data ? (
        <div className="fixed top-20 right-8 z-40 text-[10px] font-ui font-bold uppercase tracking-widest text-primary bg-surface-container px-3 py-1.5 rounded-full border border-outline-variant/30 shadow-lg">
          Updating…
        </div>
      ) : null}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-h text-3xl font-bold text-on-surface">Business Directory</h2>
          <p className="text-on-surface-variant mt-1">
            Paginated from <code className="text-primary text-xs">GET /api/platform/businesses</code>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-on-surface text-sm font-ui font-medium rounded flex items-center gap-2 hover:bg-surface-container-high transition-colors"
          >
            <Filter className="w-4 h-4" />
            Advanced Filters
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-primary-container text-on-primary-container text-sm font-ui font-bold rounded flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary-container/10"
          >
            <Plus className="w-4 h-4" />
            Onboard Business
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          label="Businesses (billing)"
          value={(billingSummary?.businessesTotal ?? total).toLocaleString()}
          hint={
            billingSummary
              ? `${Object.keys(billingSummary.plans).length} plan tiers · referral signups ${billingSummary.businessesWithReferralSignup}`
              : 'From list until billing loads'
          }
        />
        <SummaryCard
          label="Active subscriptions"
          value={billingSummary == null ? '—' : billingSummary.subscriptionStatus.active.toLocaleString()}
          hint={
            billingSummary == null
              ? undefined
              : `Past due: ${billingSummary.subscriptionStatus.past_due.toLocaleString()}`
          }
          color="primary"
        />
        <SummaryCard
          label="Past due"
          value={billingSummary == null ? '—' : billingSummary.subscriptionStatus.past_due.toLocaleString()}
          hint={billingSummary == null ? undefined : 'From billing summary · subscriptionStatus'}
          color="tertiary"
        />
        <SummaryCard
          label="Pending subscriptions"
          value={billingSummary == null ? '—' : billingSummary.pendingSubscriptions.total.toLocaleString()}
          hint={
            billingSummary
              ? formatByStatusBreakdown(billingSummary.pendingSubscriptions.byStatus)
              : undefined
          }
          color="secondary"
        />
      </div>

      <div className="bg-surface-container border border-outline-variant/20 rounded-2xl overflow-hidden flex flex-col shadow-sm">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant/30">
                <th className="px-8 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">
                  Name
                </th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">
                  Slug
                </th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">
                  Plan
                </th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">
                  Subscription
                </th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">
                  Status
                </th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">
                  Contact
                </th>
                <th className="px-8 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary text-right">
                  Created
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {items.map((biz: PlatformBusinessListItem) => {
                const sub = subscriptionTone(biz.subscriptionStatus);
                return (
                  <tr
                    key={biz.id}
                    className="hover:bg-surface-container-highest/30 transition-colors group cursor-pointer"
                    onClick={() => navigate(`/merchant/${biz.id}`)}
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center font-bold text-xs text-primary shrink-0">
                          {biz.name
                            .split(/\s+/)
                            .filter(Boolean)
                            .map((n) => n[0])
                            .join('')
                            .slice(0, 2)
                            .toUpperCase() || '?'}
                        </div>
                        <span className="font-ui font-bold text-sm text-on-surface">{biz.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 font-sans text-xs text-on-surface-variant font-medium max-w-[200px] truncate" title={biz.slug}>
                      {biz.slug}
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-ui text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20 text-primary uppercase tracking-tight">
                        {biz.plan}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-ui font-bold uppercase tracking-wider',
                          sub.pill,
                        )}
                      >
                        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', sub.dot)} />
                        {biz.subscriptionStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={cn(
                          'inline-flex items-center px-2 py-0.5 rounded text-[10px] font-ui font-bold uppercase',
                          biz.status?.toLowerCase() === 'active'
                            ? 'bg-surface-container-highest text-on-surface'
                            : 'bg-error-container/20 text-error',
                        )}
                      >
                        {biz.status?.replace(/_/g, ' ') ?? '—'}
                      </span>
                    </td>
                    <td className="px-6 py-5 font-sans text-xs text-on-surface-variant font-medium max-w-[220px] truncate" title={biz.contactEmail}>
                      {biz.contactEmail}
                    </td>
                    <td className="px-8 py-5 font-sans text-xs text-on-surface-variant text-right font-medium whitespace-nowrap">
                      {formatCreatedAt(biz.createdAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-8 py-6 border-t border-outline-variant/30 bg-surface-container flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm font-sans text-on-surface-variant">
            Showing{' '}
            <span className="font-ui font-bold text-on-surface">
              {rangeFrom}-{rangeTo}
            </span>{' '}
            of <span className="font-ui font-bold text-on-surface">{total}</span>
            <span className="text-outline ml-2 text-xs">· limit {limit}</span>
          </p>
          <div className="flex gap-2 items-center">
            <button
              type="button"
              disabled={!canPrev}
              onClick={goPrev}
              className={cn(
                'w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant/30 transition-all text-on-surface-variant',
                canPrev ? 'hover:bg-surface-container-high' : 'opacity-40 cursor-not-allowed',
              )}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-ui font-medium text-on-surface-variant px-2 tabular-nums">
              offset {currentOffset}
            </span>
            <button
              type="button"
              disabled={!canNext}
              onClick={goNext}
              className={cn(
                'w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant/30 transition-all text-on-surface-variant',
                canNext ? 'hover:bg-surface-container-high' : 'opacity-40 cursor-not-allowed',
              )}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  color,
  hint,
}: {
  label: string;
  value: string;
  color?: string;
  hint?: string;
}) {
  return (
    <div className="bg-surface-container border border-outline-variant/20 p-6 rounded-xl shadow-sm transition-all hover:bg-surface-container-high">
      <p className="font-ui text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">{label}</p>
      <p
        className={cn(
          'font-h text-2xl font-bold transition-colors',
          color === 'primary'
            ? 'text-primary'
            : color === 'tertiary'
              ? 'text-tertiary'
              : color === 'secondary'
                ? 'text-secondary'
                : 'text-on-surface',
        )}
      >
        {value}
      </p>
      {hint ? (
        <p className="text-[11px] text-outline mt-2 leading-snug line-clamp-2" title={hint}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
