import { Filter, Download, Plus, ChevronLeft, ChevronRight, Store, Search, Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '../lib/utils';
import { Business } from '../types';
import { useNavigate } from 'react-router-dom';
import { platformService } from '../services/api';

export function DirectoryPage() {
  const navigate = useNavigate();
  const { data: businesses, isLoading } = useQuery({
    queryKey: ['platform-businesses'],
    queryFn: platformService.getBusinesses,
  });

  const { data: billingSummary } = useQuery({
    queryKey: ['platform-billing-summary'],
    queryFn: platformService.getBillingSummary,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const businessList = Array.isArray(businesses) ? businesses : (businesses?.items || []);
  const totalCount = businesses?.total || businessList.length;

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-h text-3xl font-bold text-on-surface">Business Directory</h2>
          <p className="text-on-surface-variant mt-1">Manage and monitor commercial entities across the global network.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-on-surface text-sm font-ui font-medium rounded flex items-center gap-2 hover:bg-surface-container-high transition-colors">
            <Filter className="w-4 h-4" />
            Advanced Filters
          </button>
          <button className="px-4 py-2 bg-primary-container text-on-primary-container text-sm font-ui font-bold rounded flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary-container/10">
            <Plus className="w-4 h-4" />
            Onboard Business
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SummaryCard label="Total Businesses" value={totalCount.toString()} />
        <SummaryCard label="Active Subscriptions" value={billingSummary?.activeSubscriptions?.toString() || "..."} color="primary" />
        <SummaryCard label="Pending Renewal" value={billingSummary?.pendingRenewals?.toString() || "..."} color="tertiary" />
        <SummaryCard label="Platform Growth" value={billingSummary?.growthRate || "+0%"} color="secondary" />
      </div>

      <div className="bg-surface-container border border-outline-variant/20 rounded-2xl overflow-hidden flex flex-col shadow-sm">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant/30">
                <th className="px-8 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Name</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Slug</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Plan</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Subscription Status</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Account Status</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Period End</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Created Date</th>
                <th className="px-8 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary text-right">Region</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {businessList.map((biz: Business) => (
                <tr 
                  key={biz.id} 
                  className="hover:bg-surface-container-highest/30 transition-colors group cursor-pointer"
                  onClick={() => navigate(`/merchant/${biz.id}`)}
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center font-bold text-xs text-primary">
                        {biz.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="font-ui font-bold text-sm text-on-surface">{biz.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-sans text-xs text-on-surface-variant font-medium">{biz.slug}</td>
                  <td className="px-6 py-5">
                    <span className="font-ui text-[10px] font-bold px-2 py-0.5 rounded border border-primary/20 text-primary uppercase tracking-tight">
                      {biz.plan}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-ui font-bold uppercase tracking-wider",
                      biz.subscriptionStatus === 'active' ? "bg-primary/10 text-primary" : "bg-error-container/30 text-error"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", biz.subscriptionStatus === 'active' ? "bg-primary" : "bg-error")}></span>
                      {biz.subscriptionStatus.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-ui font-bold uppercase",
                      biz.accountStatus === 'verified' ? "bg-surface-container-highest text-on-surface" : "bg-error-container/20 text-error"
                    )}>
                      {biz.accountStatus.replace('_', ' ')}
                    </span>
                  </td>
                  <td className={cn("px-6 py-5 font-sans text-xs font-medium", biz.subscriptionStatus === 'past_due' ? "text-error" : "text-on-surface-variant")}>
                    {biz.periodEnd}
                  </td>
                  <td className="px-6 py-5 font-sans text-xs text-on-surface-variant font-medium">{biz.createdDate}</td>
                  <td className="px-8 py-5 font-sans text-xs text-on-surface-variant text-right font-medium">{biz.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-8 py-6 border-t border-outline-variant/30 bg-surface-container flex justify-between items-center">
          <p className="text-sm font-sans text-on-surface-variant">Showing <span className="font-ui font-bold text-on-surface">1-{businessList.length}</span> of {totalCount} businesses</p>
          <div className="flex gap-2">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant/30 hover:bg-surface-container-high transition-all text-on-surface-variant">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary-container text-on-primary-container font-ui font-bold text-xs shadow-sm shadow-primary-container/20">1</button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant/30 hover:bg-surface-container-high transition-all-font-ui font-bold text-xs text-on-surface-variant">2</button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant/30 hover:bg-surface-container-high transition-all font-ui font-bold text-xs text-on-surface-variant">3</button>
            <span className="px-2 text-on-surface-variant self-center font-ui font-bold">...</span>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant/30 hover:bg-surface-container-high transition-all font-ui font-bold text-xs text-on-surface-variant">257</button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant/30 hover:bg-surface-container-high transition-all text-on-surface-variant">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color }: { label: string, value: string, color?: string }) {
  return (
    <div className="bg-surface-container border border-outline-variant/20 p-6 rounded-xl shadow-sm transition-all hover:bg-surface-container-high">
      <p className="font-ui text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">{label}</p>
      <p className={cn(
        "font-h text-2xl font-bold transition-colors",
        color === 'primary' ? "text-primary" : 
        color === 'tertiary' ? "text-tertiary" : 
        color === 'secondary' ? "text-secondary" : "text-on-surface"
      )}>{value}</p>
    </div>
  );
}
