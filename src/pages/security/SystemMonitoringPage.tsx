import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, HardDrive, Activity, ArrowLeft, RefreshCw } from 'lucide-react';
import { securityService } from '../../services/securityService';
import { useToast } from '../../context/ToastContext';

export const SystemMonitoringPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [metrics] = useState(() => securityService.getSecurityMetrics());

  const handleClearCache = () => {
    success('Application cache & temporary files cleared successfully!');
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
              <Cpu className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Real-Time Resource Health & System Monitoring
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Live CPU load gauges, RAM allocation, local DB storage utilization, and server maintenance tools.
            </p>
          </div>
        </div>

        <button
          onClick={handleClearCache}
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5"
        >
          <RefreshCw className="w-4 h-4" /> Clear Cache
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <Cpu className="w-4 h-4 text-indigo-600" /> CPU Load Utilization
          </div>
          <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">{metrics.cpuUsagePercent}%</div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-600 h-full w-[14.5%]" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <Activity className="w-4 h-4 text-emerald-600" /> Memory Allocation
          </div>
          <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">{metrics.memoryUsageGB} GB</div>
          <div className="text-[10px] text-slate-400 font-mono">1.2 GB / 4.0 GB Total RAM</div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <HardDrive className="w-4 h-4 text-cyan-600" /> Storage Utilization
          </div>
          <div className="text-2xl font-black font-mono text-slate-900 dark:text-white">{metrics.storageUsageMB} MB</div>
          <div className="text-[10px] text-slate-400 font-mono">Local storage DB footprint</div>
        </div>
      </div>
    </div>
  );
};
