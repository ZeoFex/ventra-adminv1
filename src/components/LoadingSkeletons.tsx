import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '../lib/utils';

export function Skeleton({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn(
        'rounded-md bg-surface-container-highest/50 animate-pulse',
        className,
      )}
      {...props}
    />
  );
}

export function DashboardPageSkeleton() {
  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-9 w-56 rounded-lg" />
          <Skeleton className="h-4 w-full max-w-md rounded" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-36 rounded-lg" />
          <Skeleton className="h-10 w-36 rounded-lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="bg-surface-container p-8 rounded-2xl border border-outline-variant/20 space-y-6"
          >
            <div className="flex justify-between items-start">
              <Skeleton className="h-12 w-12 rounded-xl" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-10 w-40 rounded-lg" />
            <Skeleton className="h-3 w-48" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8 space-y-8">
            <div className="flex justify-between items-center">
              <Skeleton className="h-7 w-40 rounded-lg" />
              <div className="flex gap-4">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-12" />
              </div>
            </div>
            <Skeleton className="h-14 w-full rounded-xl" />
            <div className="grid grid-cols-3 gap-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10 space-y-3">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-8 w-20 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
          <div className="bg-surface-container rounded-2xl border border-outline-variant/30 p-8 space-y-8">
            <Skeleton className="h-7 w-52 rounded-lg" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-10" />
                </div>
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-surface-container rounded-2xl border border-outline-variant/30 min-h-[520px] flex flex-col overflow-hidden">
          <div className="p-8 border-b border-outline-variant/30 flex justify-between items-center">
            <Skeleton className="h-7 w-40 rounded-lg" />
            <Skeleton className="h-6 w-24 rounded" />
          </div>
          <div className="flex-1 p-3 space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="p-5 rounded-xl border border-outline-variant/20 space-y-3 bg-surface-container-high/30">
                <div className="flex justify-between">
                  <Skeleton className="h-5 w-20 rounded" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-4 w-full max-w-[200px]" />
                <Skeleton className="h-3 w-full max-w-[280px]" />
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-outline-variant/20 flex justify-center">
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DirectoryPageSkeleton() {
  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-9 w-64 rounded-lg" />
          <Skeleton className="h-4 w-full max-w-lg rounded" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-40 rounded-lg" />
          <Skeleton className="h-10 w-44 rounded-lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-surface-container border border-outline-variant/20 p-6 rounded-xl space-y-3"
          >
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-8 w-20 rounded-lg" />
          </div>
        ))}
      </div>

      <div className="bg-surface-container border border-outline-variant/20 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant/30">
                {['w-40', 'w-24', 'w-20', 'w-28', 'w-20', 'w-36', 'w-28'].map((w, i) => (
                  <th key={i} className={cn('py-4', i === 0 ? 'pl-8 pr-6' : i === 6 ? 'px-8 text-right' : 'px-6')}>
                    <Skeleton className={cn('h-3 rounded', w, i === 6 && 'ml-auto block')} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {Array.from({ length: 8 }).map((_, row) => (
                <tr key={row}>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-9 w-9 rounded-lg shrink-0" />
                      <Skeleton className="h-4 w-36 max-w-full" />
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <Skeleton className="h-4 w-24" />
                  </td>
                  <td className="px-6 py-5">
                    <Skeleton className="h-5 w-16 rounded" />
                  </td>
                  <td className="px-6 py-5">
                    <Skeleton className="h-6 w-24 rounded-full" />
                  </td>
                  <td className="px-6 py-5">
                    <Skeleton className="h-5 w-20 rounded" />
                  </td>
                  <td className="px-6 py-5">
                    <Skeleton className="h-4 w-40" />
                  </td>
                  <td className="px-8 py-5 text-right">
                    <Skeleton className="h-4 w-28 inline-block rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-6 border-t border-outline-variant/30 flex justify-between items-center">
          <Skeleton className="h-4 w-56" />
          <div className="flex gap-2 items-center">
            <Skeleton className="h-9 w-9 rounded-lg shrink-0" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-9 w-9 rounded-lg shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function MerchantDetailsPageSkeleton() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4 flex-1">
          <div className="flex items-center gap-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-2 w-2 rounded-full" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-12 w-full max-w-md rounded-lg" />
          <div className="flex items-center gap-4 mt-2">
            <Skeleton className="h-8 w-28 rounded-lg" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-11 w-36 rounded-xl" />
          <Skeleton className="h-11 w-40 rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 bg-surface-container border border-outline-variant/20 rounded-2xl p-8 space-y-8">
          <Skeleton className="h-4 w-40" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-9 w-32 rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-outline-variant/10">
            <div className="space-y-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-4 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
          <div className="pt-6 border-t border-outline-variant/10 space-y-3">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-2.5 w-full rounded-full" />
            <Skeleton className="h-3 w-40 ml-auto" />
          </div>
        </div>

        <div className="md:col-span-8 bg-surface-container border border-outline-variant/20 rounded-2xl p-8">
          <Skeleton className="h-4 w-36 mb-10" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              {[0, 1].map((i) => (
                <div key={i} className="flex gap-5">
                  <Skeleton className="h-12 w-12 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2 pt-1">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-4 w-full max-w-xs" />
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-8">
              {[0, 1].map((i) => (
                <div key={i} className="flex gap-5">
                  <Skeleton className="h-12 w-12 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2 pt-1">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-4 w-full max-w-sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-6 rounded-2xl border border-outline-variant/30 border-dashed p-10 space-y-4 flex flex-col items-center">
          <Skeleton className="h-16 w-16 rounded-3xl" />
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-full max-w-xs" />
          <Skeleton className="h-8 w-28 rounded-lg" />
        </div>
        <div className="md:col-span-6 rounded-2xl border border-outline-variant/30 border-dashed p-10 space-y-4 flex flex-col items-center">
          <Skeleton className="h-16 w-16 rounded-3xl" />
          <Skeleton className="h-6 w-52" />
          <Skeleton className="h-4 w-full max-w-xs" />
          <Skeleton className="h-8 w-28 rounded-lg" />
        </div>
        <div className="md:col-span-12 rounded-2xl border border-outline-variant/30 border-dashed p-10 flex items-center gap-8">
          <Skeleton className="h-14 w-14 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-5 w-56" />
            <Skeleton className="h-4 w-full max-w-xl" />
          </div>
          <Skeleton className="h-8 w-28 rounded-lg shrink-0" />
        </div>
      </div>
    </div>
  );
}

export function AuditLogsPageSkeleton() {
  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-9 w-72 rounded-lg" />
          <Skeleton className="h-4 w-full max-w-xl rounded" />
        </div>
        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>

      <div className="bg-surface-container border border-outline-variant/20 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-outline-variant/20 bg-surface-container-high/30 flex gap-4">
          <Skeleton className="h-10 flex-1 rounded-lg" />
          <Skeleton className="h-10 w-24 rounded-lg" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant/30">
                {['w-36', 'w-28', 'w-40', 'w-32', 'w-24'].map((w, i) => (
                  <th key={i} className={cn('py-4', i === 4 ? 'px-8 text-right' : 'px-6', i === 0 && 'pl-8')}>
                    <Skeleton className={cn('h-3 rounded', w, i === 4 && 'ml-auto block')} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {Array.from({ length: 10 }).map((_, row) => (
                <tr key={row}>
                  <td className="px-8 py-4">
                    <Skeleton className="h-4 w-44" />
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-5 w-24 rounded" />
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-4 w-48" />
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-4 w-32" />
                  </td>
                  <td className="px-8 py-4 text-right">
                    <Skeleton className="h-4 w-24 inline-block rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
