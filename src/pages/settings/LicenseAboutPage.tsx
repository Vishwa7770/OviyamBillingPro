import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, ArrowLeft, ShieldCheck } from 'lucide-react';

export const LicenseAboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/settings')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Info className="w-6 h-6 text-slate-600 dark:text-slate-400" /> License & System Diagnostics
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Oviyam Billing Pro version specifications, build details, runtime diagnostics, and support information.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-4">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">Oviyam Billing Pro Enterprise ERP</h2>
            <div className="text-xs text-indigo-600 dark:text-cyan-400 font-mono font-bold mt-0.5">Version 2.4.0 (Build 2026.07.21)</div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-600 font-bold text-xs flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Active License
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="text-slate-400 text-[10px]">LICENSE TYPE</div>
            <div className="font-bold text-slate-900 dark:text-white">Enterprise Unlimited Multi-User</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="text-slate-400 text-[10px]">EXPIRY DATE</div>
            <div className="font-bold text-emerald-600">Lifetime Perpetual (2030-12-31)</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="text-slate-400 text-[10px]">FRONTEND FRAMEWORK</div>
            <div className="font-bold text-slate-900 dark:text-white">React 18 + TypeScript + Tailwind CSS</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div className="text-slate-400 text-[10px]">BUNDLER & SERVING</div>
            <div className="font-bold text-slate-900 dark:text-white">Vite 8.1.5 (Local Mock DB)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
