import React from 'react';

export const MetricCardSkeleton: React.FC = () => (
  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 animate-pulse space-y-3">
    <div className="flex items-center justify-between">
      <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
      <div className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-slate-800" />
    </div>
    <div className="h-7 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
    <div className="h-3 w-20 bg-slate-200 dark:bg-slate-800 rounded" />
  </div>
);

export const ChartSkeleton: React.FC = () => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 animate-pulse space-y-4">
    <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
    <div className="h-64 bg-slate-100 dark:bg-slate-800/50 rounded-xl" />
  </div>
);
