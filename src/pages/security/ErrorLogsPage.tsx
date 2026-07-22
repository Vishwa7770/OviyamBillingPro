import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { securityService } from '../../services/securityService';
import type { SystemErrorLog } from '../../types';

export const ErrorLogsPage: React.FC = () => {
  const navigate = useNavigate();
  const [errors] = useState<SystemErrorLog[]>(() => securityService.getErrorLogs());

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
              <AlertCircle className="w-6 h-6 text-rose-600 dark:text-rose-400" /> Application Exception & Error Tracker
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              System exception log viewer, API errors, permission denials, and stack traces.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {errors.map((e) => (
          <div key={e.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" /> {e.errorType} Exception
              </span>
              <span className="text-[10px] text-slate-400 font-mono">{e.timestamp}</span>
            </div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">{e.message}</p>
            <div className="text-[10px] text-slate-500 font-mono">Source: {e.source} • Triggered By: {e.user}</div>

            {e.stackTrace && (
              <pre className="p-3 rounded-xl bg-slate-900 text-rose-300 text-[10px] font-mono overflow-x-auto">
                {e.stackTrace}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
