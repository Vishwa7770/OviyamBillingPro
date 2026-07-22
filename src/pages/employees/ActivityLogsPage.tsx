import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, ArrowLeft } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import type { ActivityLog } from '../../types';

export const ActivityLogsPage: React.FC = () => {
  const navigate = useNavigate();
  const [logs] = useState<ActivityLog[]>(() => employeeService.getActivityLogs());

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/employees')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <History className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> System-Wide User Activity Audit Trail
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Complete operational audit log tracking user actions across POS, Inventory, Purchases & Settings.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 dark:text-white">{log.user}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-cyan-400">{log.role}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300">{log.action}</p>
              <div className="text-[10px] text-slate-400 font-mono">Module: {log.module} • {log.timestamp}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
