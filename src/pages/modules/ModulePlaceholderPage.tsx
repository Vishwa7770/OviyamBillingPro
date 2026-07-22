import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import type { ModuleName } from '../../types';

interface Props {
  title: string;
  module: ModuleName;
  description: string;
}

export const ModulePlaceholderPage: React.FC<Props> = ({ title, description }) => {
  return (
    <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center max-w-2xl mx-auto my-12 animate-in fade-in duration-300">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-inner">
        <Sparkles className="w-8 h-8" />
      </div>

      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/40 mb-4">
        <ShieldCheck className="w-3.5 h-3.5" /> Scalable Architecture Ready
      </div>

      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
        {title} Module
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
        {description}
      </p>

      <div className="mt-8 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 text-left text-xs space-y-2">
        <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
          <span>Phase 1 Architecture Status:</span>
          <span className="text-emerald-500 font-bold">✓ Ready for Phase 2 integration</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400">
          The database schema, TypeScript domain interfaces, role permissions, and API services for {title} are fully wired into the foundation.
        </p>
      </div>

      <div className="mt-8">
        <a
          href="/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 transition-all"
        >
          <span>Return to Executive Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
