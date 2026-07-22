import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, AlertCircle, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 text-center animate-in fade-in duration-300">
      <div className="max-w-md space-y-4 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-cyan-400 mx-auto flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>

        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">404 - Page Not Found</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          The ERP module page or route you requested does not exist or has been relocated.
        </p>

        <div className="flex gap-2 justify-center pt-2">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow flex items-center gap-1.5"
          >
            <LayoutDashboard className="w-4 h-4" /> ERP Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
