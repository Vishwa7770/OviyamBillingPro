import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { securityService } from '../../services/securityService';
import { useToast } from '../../context/ToastContext';
import type { NotificationItem } from '../../types';

export const NotificationCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => securityService.getNotifications());

  const handleMarkRead = (id: string) => {
    securityService.markNotificationRead(id);
    setNotifications(securityService.getNotifications());
    success('Notification marked as read');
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
              <Bell className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> System Notification Center
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              System alerts, security notifications, low stock warnings, and payment reminders.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
              n.read ? 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800' : 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800'
            }`}
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-900 dark:text-white">{n.title}</span>
                <span className="text-[10px] text-slate-400 font-mono">{n.timestamp}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{n.message}</p>
            </div>

            {!n.read && (
              <button
                onClick={() => handleMarkRead(n.id)}
                className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950"
                title="Mark Read"
              >
                <CheckCircle2 className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
