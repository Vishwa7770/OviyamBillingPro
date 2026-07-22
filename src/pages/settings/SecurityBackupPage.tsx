import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, Download, RefreshCw, ArrowLeft, History } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const SecurityBackupPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();

  const handleDownloadBackup = () => {
    const backupData = {
      timestamp: new Date().toISOString(),
      version: '2.4.0',
      storageKeys: Object.keys(localStorage).map((k) => ({
        key: k,
        val: localStorage.getItem(k),
      })),
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Oviyam_ERP_Database_Backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    success('System JSON database backup exported!');
  };

  const handleResetData = () => {
    if (window.confirm('Reset local mock database to default factory state? This will clear local changes.')) {
      localStorage.clear();
      sessionStorage.clear();
      success('Database reset to defaults. Reloading...');
      setTimeout(() => window.location.reload(), 1000);
    }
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
              <Database className="w-6 h-6 text-rose-600 dark:text-rose-400" /> Database Backup, Security & Audit Logs
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Export manual JSON database backups, reset demo data, and review user audit trails.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Download className="w-4 h-4 text-emerald-600" /> Export System JSON Backup
          </h3>
          <p className="text-xs text-slate-500">
            Download a full snapshot of all products, invoices, customers, suppliers, purchases, and settings.
          </p>
          <button
            onClick={handleDownloadBackup}
            className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Download Backup (.json)
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <History className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Audit Activity Trails
          </h3>
          <p className="text-xs text-slate-500">
            View security activity audit logs tracking user logins, invoice creations, and setting updates.
          </p>
          <button
            onClick={() => navigate('/employees/activity')}
            className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow flex items-center justify-center gap-1.5"
          >
            <History className="w-4 h-4" /> Open Activity Audit Logs
          </button>
        </div>

        <div className="sm:col-span-2 p-6 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900 shadow-sm space-y-3">
          <h3 className="font-bold text-sm text-rose-600 flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> Factory Reset Local Database
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Clear all browser localStorage mock data and reset pre-seeded products, customers, billing, and employees to initial state.
          </p>
          <button
            onClick={handleResetData}
            className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs shadow flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" /> Reset Local Mock DB
          </button>
        </div>
      </div>
    </div>
  );
};
