import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Users, 
  Lock, 
  AlertTriangle, 
  Database, 
  Activity, 
  Cpu, 
  ArrowRight,
  History,
  HardDrive
} from 'lucide-react';
import { securityService } from '../../services/securityService';

export const SecurityDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [metrics] = useState(() => securityService.getSecurityMetrics());
  const [recentAlerts] = useState(() => securityService.getSecurityAlerts());

  const cards = [
    { title: 'System Health Score', value: `${metrics.systemHealthScore}%`, sub: 'All systems operational', icon: Activity, color: 'from-emerald-500 to-teal-600' },
    { title: 'Total Workforce Staff', value: metrics.activeUsers, sub: `${metrics.loggedInUsers} currently logged in`, icon: Users, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Security Alerts', value: metrics.securityAlertsCount, sub: 'Requires admin investigation', icon: AlertTriangle, color: 'from-rose-500 to-pink-600' },
    { title: 'Failed Logins Today', value: metrics.failedLoginsToday, sub: 'Within normal threshold', icon: Lock, color: 'from-amber-500 to-orange-600' },
    { title: 'Storage Utilization', value: `${metrics.storageUsageMB} MB`, sub: 'Local Mock DB size', icon: HardDrive, color: 'from-cyan-500 to-blue-600' },
    { title: 'Server RAM Allocation', value: `${metrics.memoryUsageGB} / 4.0 GB`, sub: 'Sub-second query response', icon: Cpu, color: 'from-purple-500 to-violet-600' },
    { title: 'Latest DB Backup', value: 'Today 11:00 AM', sub: 'Verified 42.8 MB snapshot', icon: Database, color: 'from-blue-500 to-indigo-600' },
    { title: 'Blocked Access IP', value: metrics.blockedUsersCount, sub: 'IP 192.168.1.45 flagged', icon: ShieldCheck, color: 'from-slate-600 to-slate-700' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-rose-600 dark:text-rose-400" /> Security Center & System Administration
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Audit logs register, automated DB backups, threat detection, resource monitor, and session security.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/security/audit')}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1.5"
          >
            <History className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Master Audit Register
          </button>
          <button
            onClick={() => navigate('/security/backup')}
            className="px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-bold text-xs flex items-center gap-1.5"
          >
            <Database className="w-4 h-4" /> Backup Vault
          </button>
          <button
            onClick={() => navigate('/security/monitoring')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Cpu className="w-4 h-4" /> Resource Health
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{c.title}</span>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${c.color} text-white shadow`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-1 font-mono">{c.value}</div>
              <div className="text-[10px] text-slate-400 font-medium">{c.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Security Alerts Stream */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600" /> Active Security Threat Events
          </h3>
          <button
            onClick={() => navigate('/security/notifications')}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            Notification Feed <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {recentAlerts.map((alt) => (
            <div
              key={alt.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">{alt.title}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    alt.severity === 'Critical' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {alt.severity} Severity
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">User: {alt.user} • IP: {alt.ipAddress} • {alt.timestamp}</div>
              </div>

              <span className={`px-3 py-1 rounded-full text-[10px] font-bold w-fit ${
                alt.status === 'Resolved' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
              }`}>
                {alt.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
