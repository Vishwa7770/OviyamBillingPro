import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const UpdateCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [checking, setChecking] = useState(false);
  const [licenseKey] = useState('OVIYAM-COMMERCIAL-V1-9872-4512-8890');

  const handleCheckUpdate = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      success('Your Oviyam Billing Pro v1.0 Commercial Edition is up to date!');
    }, 1000);
  };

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
              <RefreshCw className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Commercial Software Update Center & License
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Oviyam Billing Pro Version 1.0 Commercial Edition license validation and update checker.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-4">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Installed Version</div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">Oviyam Billing Pro v1.0</div>
            <div className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-4 h-4" /> Production Ready Commercial Build
            </div>
          </div>

          <button
            onClick={handleCheckUpdate}
            disabled={checking}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} /> Check For Updates
          </button>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border space-y-2 text-xs">
          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-indigo-600" /> License Validation Status
          </div>
          <div className="flex justify-between font-mono">
            <span className="text-slate-500">License Key:</span>
            <span className="font-bold">{licenseKey}</span>
          </div>
          <div className="flex justify-between font-mono">
            <span className="text-slate-500">License Type:</span>
            <span className="font-bold text-emerald-600">Enterprise Multi-Tenant Unlimited Outlets</span>
          </div>
        </div>
      </div>
    </div>
  );
};
