import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowLeft } from 'lucide-react';
import { securityService } from '../../services/securityService';
import type { DetailedAuditLog } from '../../types';

export const ActivityTimelinePage: React.FC = () => {
  const navigate = useNavigate();
  const [logs] = useState<DetailedAuditLog[]>(() => securityService.getAuditLogs().slice(0, 30));

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/security')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Activity className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Interactive Activity Timeline
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chronological visual activity feed of operational events across all store modules.
            </p>
          </div>
        </div>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-200 dark:before:bg-slate-800">
        {logs.map((l) => (
          <div key={l.id} className="relative flex items-start gap-4">
            <div className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-indigo-600 ring-4 ring-white dark:ring-slate-900" />
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 dark:text-white">{l.user} ({l.role})</span>
                <span className="text-[10px] text-slate-400 font-mono">{l.timestamp}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">{l.action}</p>
              <div className="text-[10px] text-slate-400 font-mono">Module: {l.module} • IP: {l.ipAddress}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
