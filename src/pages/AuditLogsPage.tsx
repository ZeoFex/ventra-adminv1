import { useQuery } from '@tanstack/react-query';
import { History, Loader2, Search, Filter, Download } from 'lucide-react';
import { platformService } from '../services/api';
import { cn } from '../lib/utils';

export function AuditLogsPage() {
  const { data: logs, isLoading } = useQuery({
    queryKey: ['platform-audit-logs'],
    queryFn: platformService.getAuditLogs,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const logEntries = Array.isArray(logs) ? logs : (logs?.items || []);

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-h text-3xl font-bold text-on-surface">Platform Audit Logs</h2>
          <p className="text-on-surface-variant mt-1">Real-time event streaming for all system interactions and configuration changes.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-on-surface text-sm font-ui font-medium rounded flex items-center gap-2 hover:bg-surface-container-high transition-colors">
            <Download className="w-4 h-4" />
            Export Logs
          </button>
        </div>
      </div>

      <div className="bg-surface-container border border-outline-variant/20 rounded-2xl overflow-hidden flex flex-col shadow-sm">
        <div className="p-4 border-b border-outline-variant/20 bg-surface-container-high/30 flex gap-4">
           <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
             <input 
               type="text" 
               placeholder="Search logs by action, user or business ID..."
               className="w-full bg-surface-container-highest border border-outline-variant/30 text-on-surface rounded-lg py-2 pl-10 pr-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline/30 text-sm"
             />
           </div>
           <button className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-on-surface text-xs font-ui font-bold rounded flex items-center gap-2 hover:bg-surface-container-high">
             <Filter className="w-4 h-4" />
             Filter
           </button>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant/30">
                <th className="px-8 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Timestamp</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Action</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Actor (User)</th>
                <th className="px-6 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary">Context (Business)</th>
                <th className="px-8 py-4 font-ui font-bold text-[10px] uppercase tracking-widest text-primary text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 font-mono text-[11px]">
              {logEntries.map((log: any, idx: number) => (
                <tr key={log.id || idx} className="hover:bg-surface-container-highest/30 transition-colors">
                  <td className="px-8 py-4 text-on-surface-variant">{log.timestamp || new Date().toISOString()}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                      log.action?.includes('DELETE') ? "bg-error/10 text-error" : 
                      log.action?.includes('UPDATE') ? "bg-secondary-container/30 text-secondary" :
                      "bg-primary/10 text-primary"
                    )}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-on-surface font-bold">{log.actorEmail || 'system@ventrapos.com'}</td>
                  <td className="px-6 py-4 text-outline">{log.businessId || 'GLOBAL'}</td>
                  <td className="px-8 py-4 text-right">
                    <button className="text-primary hover:underline">View Metadata</button>
                  </td>
                </tr>
              ))}
              {logEntries.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-outline font-ui font-medium">
                    No log entries found for the selected period.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
