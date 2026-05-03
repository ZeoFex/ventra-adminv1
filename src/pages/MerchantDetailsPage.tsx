import type { ReactNode } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar,
  Edit3,
  Download,
  User,
  Mail,
  Phone,
  MapPin,
  Layers,
  ArrowLeft,
  Tag,
  Building2,
  Receipt,
  Clock,
  Percent,
  Link2,
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '../lib/utils';
import type { PlatformBusinessDetail, PlatformBusinessScheduleDay } from '../types';
import { platformService } from '../services/api';
import { MerchantDetailsPageSkeleton } from '../components/LoadingSkeletons';

const SCHEDULE_DAY_ORDER = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

function formatDateTime(iso: string | null | undefined) {
  if (iso == null || iso === '') return '—';
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

function display(value: string | null | undefined) {
  if (value == null || value === '') return '—';
  return value;
}

function humanizeDay(day: string) {
  return day.charAt(0).toUpperCase() + day.slice(1);
}

export function MerchantDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: b, isLoading, isError } = useQuery({
    queryKey: ['platform-business', id],
    queryFn: () => platformService.getBusiness(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return <MerchantDetailsPageSkeleton />;
  }

  if (isError || !b) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 max-w-lg mx-auto">
        <p className="text-on-surface-variant font-ui font-bold uppercase tracking-widest">Business not found</p>
        <p className="text-sm text-outline">The API returned no data for this id, or the request failed.</p>
        <button
          type="button"
          onClick={() => navigate('/directory')}
          className="text-primary font-ui font-bold uppercase tracking-widest flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Directory
        </button>
      </div>
    );
  }

  const merchant: PlatformBusinessDetail = b;
  const addressLine = [merchant.address, merchant.city, merchant.region].filter(Boolean).join(', ');
  const schedule = merchant.schedule ?? null;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <button
              type="button"
              onClick={() => navigate('/directory')}
              className="text-primary hover:text-on-primary-container transition-colors font-ui text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Directory
            </button>
            <span className="h-1 w-1 bg-outline-variant/40 rounded-full" />
            <span className="text-[10px] font-mono font-bold text-outline uppercase tracking-wider">
              {merchant.id.slice(0, 8)}…
            </span>
          </div>
          <h1 className="font-h text-4xl font-bold text-on-surface">{merchant.name}</h1>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-container/10 text-primary text-xs font-ui font-bold uppercase tracking-tight">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {(merchant.status ?? '—').replace(/_/g, ' ')}
            </span>
            <span
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-ui font-bold uppercase tracking-tight',
                merchant.subscriptionStatus === 'active'
                  ? 'bg-primary/10 text-primary'
                  : 'bg-error-container/30 text-error',
              )}
            >
              {(merchant.subscriptionStatus ?? '—').replace(/_/g, ' ')}
            </span>
            <span className="text-on-surface-variant text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-outline" />
              Created {formatDateTime(merchant.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            className="px-5 py-2.5 border border-primary text-primary font-ui font-bold rounded-xl hover:bg-primary/5 transition-all flex items-center gap-2 text-sm uppercase tracking-wider"
          >
            <Edit3 className="w-4 h-4" />
            Edit
          </button>
          <button
            type="button"
            className="px-5 py-2.5 bg-primary text-on-primary font-ui font-bold rounded-xl hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-primary/10 text-sm uppercase tracking-wider"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 bg-surface-container border border-outline-variant/20 rounded-2xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
            <Tag className="w-32 h-32 rotate-12" />
          </div>
          <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-10 flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-primary" />
            Plan & subscription
          </h3>
          <div className="space-y-8">
            <div>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Plan</p>
              <p className="font-h text-2xl font-bold text-secondary">{merchant.plan}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 pt-6 border-t border-outline-variant/10">
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">
                  Current period ends
                </p>
                <p className="text-on-surface font-ui font-bold text-sm">
                {formatDateTime(merchant.currentPeriodEnd)}
              </p>
              </div>
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Structure</p>
                <p className="text-on-surface font-ui font-bold text-sm">{display(merchant.structure)}</p>
              </div>
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Onboarding</p>
                <p className="text-on-surface font-ui font-bold text-sm">
                  {merchant.onboardingCompleted ? 'Completed' : 'In progress'}
                  {merchant.onboardingProgress != null && (
                    <span className="block text-xs font-normal text-on-surface-variant mt-1 font-mono truncate">
                      {typeof merchant.onboardingProgress === 'object'
                        ? JSON.stringify(merchant.onboardingProgress)
                        : String(merchant.onboardingProgress)}
                    </span>
                  )}
                </p>
              </div>
            </div>
            <div className="pt-6 border-t border-outline-variant/10 text-[10px] text-outline font-mono">
              Updated {formatDateTime(merchant.updatedAt)}
            </div>
          </div>
        </div>

        <div className="md:col-span-8 bg-surface-container border border-outline-variant/20 rounded-2xl p-8 shadow-sm">
          <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-10 flex items-center gap-2.5">
            <User className="w-4 h-4 text-primary" />
            Business & contact
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <ContactInfo icon={<Building2 />} label="Legal name" value={display(merchant.legalName)} />
              <ContactInfo icon={<User />} label="Business type" value={display(merchant.businessType)} />
              <ContactInfo icon={<Mail />} label="Contact email" value={display(merchant.contactEmail)} />
            </div>
            <div className="space-y-8">
              <ContactInfo icon={<Phone />} label="Phone" value={display(merchant.phone)} />
              <ContactInfo icon={<MapPin />} label="Location" value={addressLine || '—'} />
              <ContactInfo
                icon={<Clock />}
                label="Locale / timezone"
                value={
                  [merchant.locale, merchant.timezone]
                    .map((x) => display(x))
                    .filter((x) => x !== '—')
                    .join(' · ') || '—'
                }
              />
              <ContactInfo icon={<Tag />} label="Currency" value={display(merchant.currency)} />
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-outline-variant/10">
            <p className="text-[10px] font-ui font-bold text-outline uppercase tracking-widest mb-2">Registration ID</p>
            <p className="font-mono text-sm text-on-surface">{display(merchant.registrationId)}</p>
          </div>
        </div>

        <div className="md:col-span-6 bg-surface-container border border-outline-variant/20 rounded-2xl p-8">
          <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-8 flex items-center gap-2.5">
            <Percent className="w-4 h-4 text-primary" />
            Tax
          </h3>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-on-surface-variant">Registered</span>
              <span className="font-ui font-bold text-on-surface">{merchant.taxRegistered ? 'Yes' : 'No'}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-on-surface-variant">Type</span>
              <span className="font-ui font-bold text-on-surface">{display(merchant.taxType)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-on-surface-variant">Rate</span>
              <span className="font-ui font-bold text-on-surface">
                {(() => {
                  const tr = merchant.taxRate ?? '';
                  if (tr === '') return '—';
                  return tr.includes('%') ? tr : `${tr}%`;
                })()}
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 bg-surface-container border border-outline-variant/20 rounded-2xl p-8">
          <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-8 flex items-center gap-2.5">
            <Receipt className="w-4 h-4 text-primary" />
            Receipt copy
          </h3>
          <div className="space-y-6">
            <div>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Header</p>
              <p className="text-sm text-on-surface leading-relaxed">{display(merchant.receiptHeader)}</p>
            </div>
            <div>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold">Footer</p>
              <p className="text-sm text-on-surface leading-relaxed">{display(merchant.receiptFooter)}</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-12 bg-surface-container border border-outline-variant/20 rounded-2xl p-8 overflow-x-auto">
          <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-6 flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-primary" />
            Schedule
          </h3>
          {schedule == null ? (
            <p className="text-sm text-on-surface-variant">No trading schedule on file yet.</p>
          ) : (
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-outline-variant/30 text-outline font-ui text-[10px] uppercase tracking-widest">
                  <th className="py-3 pr-4">Day</th>
                  <th className="py-3 pr-4">Open</th>
                  <th className="py-3 pr-4">Hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {SCHEDULE_DAY_ORDER.map((day) => {
                  const row: PlatformBusinessScheduleDay | undefined = schedule[day];
                  if (!row) return null;
                  return (
                    <tr key={day}>
                      <td className="py-3 pr-4 font-ui font-bold text-on-surface">{humanizeDay(day)}</td>
                      <td className="py-3 pr-4">
                        <span
                          className={cn(
                            'text-[10px] font-bold uppercase px-2 py-0.5 rounded',
                            row.isOpen ? 'bg-primary/10 text-primary' : 'bg-surface-container-highest text-outline',
                          )}
                        >
                          {row.isOpen ? 'Open' : 'Closed'}
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-mono text-on-surface-variant text-xs">
                        {row.isOpen ? `${row.openTime} – ${row.closeTime}` : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        <div className="md:col-span-12 bg-surface-container border border-outline-variant/20 rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-ui font-bold text-[10px] uppercase tracking-widest text-outline mb-4 flex items-center gap-2.5">
              <Link2 className="w-4 h-4 text-primary" />
              Referral
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-1">Code</p>
                <p className="font-mono text-on-surface">{display(merchant.referralCode)}</p>
              </div>
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-1">Referred by business</p>
                <p className="font-mono text-on-surface text-xs break-all">
                  {display(merchant.referredByBusinessId)}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-1">Reward (bps)</p>
                <p className="font-ui font-bold">{merchant.referralRewardBps}</p>
              </div>
              <div>
                <p className="text-[10px] text-outline uppercase tracking-widest mb-1">Discount reserved (bps)</p>
                <p className="font-ui font-bold">{merchant.referralDiscountReservedBps}</p>
              </div>
            </div>
          </div>
          <Link
            to="/audit-logs"
            className="shrink-0 px-5 py-2.5 rounded-xl border border-outline-variant/30 text-primary font-ui font-bold text-xs uppercase tracking-wider hover:bg-surface-container-high transition-colors text-center"
          >
            Audit logs
          </Link>
        </div>
      </div>
    </div>
  );
}

function ContactInfo({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-5 group">
      <div className="p-3 bg-surface-container-highest/50 rounded-xl text-primary transition-all group-hover:bg-primary/10 group-hover:scale-105 shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[10px] text-outline uppercase tracking-widest font-bold mb-1.5">{label}</p>
        <p className="text-on-surface font-ui font-bold text-sm tracking-wide wrap-break-word">{value}</p>
      </div>
    </div>
  );
}
