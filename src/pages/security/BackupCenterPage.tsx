import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, ArrowLeft, Plus } from 'lucide-react';
import { securityService } from '../../services/securityService';
import { useToast } from '../../context/ToastContext';
import type { SystemBackupRecord } from '../../types';

export const BackupCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [backups, setBackups] = useState<SystemBackupRecord[]>(() => securityService.getBackupHistory());

  const handleManualBackup = () => {
    const created = securityService.createBackup('Manual');
    setBackups(securityService.getBackupHistory());
    success(`New backup snapshot created: ${created.filename}`);
  };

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
              <Database className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Automated Backup Vault & Snapshots
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage manual database backups, automated daily schedules, and snapshot verification.
            </p>
          </div>
        </div>

        <button
          onClick={handleManualBackup}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Snapshot Backup
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase">
            <tr>
              <th className="py-3 px-4">Backup Filename</th>
              <th className="py-3 px-3">Type</th>
              <th className="py-3 px-3 font-mono">Size</th>
              <th className="py-3 px-3">Created On</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {backups.map((b) => (
              <tr key={b.id}>
                <td className="py-3 px-4 font-mono font-bold text-indigo-600 dark:text-cyan-400 flex items-center gap-2">
                  <Database className="w-3.5 h-3.5" /> {b.filename}
                </td>
                <td className="py-3 px-3 font-bold text-slate-700 dark:text-slate-300">{b.type}</td>
                <td className="py-3 px-3 font-mono">{b.sizeMB} MB</td>
                <td className="py-3 px-3 font-mono text-slate-500">{b.createdOn}</td>
                <td className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-600">{b.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
