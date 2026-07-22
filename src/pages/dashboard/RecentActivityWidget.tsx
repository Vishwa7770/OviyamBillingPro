import React from 'react';
import type { ActivityLog } from '../../types';
import { Clock, UserCheck } from 'lucide-react';

interface Props {
  activities: ActivityLog[];
}

export const RecentActivityWidget: React.FC<Props> = ({ activities }) => {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recent Activity
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Live operational log stream</p>
        </div>
      </div>

      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
        {activities.map((a) => (
          <div key={a.id} className="flex items-start gap-3 text-xs pb-3 border-b border-slate-100 dark:border-slate-800/80 last:border-0 last:pb-0">
            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
              <UserCheck className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900 dark:text-white truncate">{a.user}</span>
                <span className="text-[10px] text-slate-400 shrink-0">{a.timestamp}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">{a.action}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {a.module}
                </span>
                <span className="text-[10px] text-indigo-500 font-medium">({a.role})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
