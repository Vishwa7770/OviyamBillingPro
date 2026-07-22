import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, LogOut, Smartphone, Monitor } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface UserSession {
  id: string;
  user: string;
  role: string;
  device: string;
  ipAddress: string;
  loginTime: string;
  isCurrent: boolean;
}

const INITIAL_SESSIONS: UserSession[] = [
  { id: 'sess_1', user: 'Ananya Roy (CEO)', role: 'Super Admin', device: 'Windows 11 POS Terminal (Chrome)', ipAddress: '192.168.1.10', loginTime: 'Today 09:00 AM', isCurrent: true },
  { id: 'sess_2', user: 'Priya Patel', role: 'Cashier', device: 'iPad POS Terminal (Safari)', ipAddress: '192.168.1.45', loginTime: 'Today 10:15 AM', isCurrent: false },
];

export const ActiveSessionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [sessions, setSessions] = useState<UserSession[]>(INITIAL_SESSIONS);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const handleForceLogout = (id: string, user: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    success(`Terminated active session for ${user}`);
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
              <ShieldCheck className="w-6 h-6 text-rose-600 dark:text-rose-400" /> Active User Sessions & 2FA Security
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage active user sessions, terminate unauthorized devices, and configure 2FA authentication.
            </p>
          </div>
        </div>
      </div>

      {/* 2FA Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Two-Factor Authentication (2FA)</h3>
          <p className="text-xs text-slate-500">Require TOTP Authenticator App verification code on login.</p>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={twoFactorEnabled}
            onChange={(e) => {
              setTwoFactorEnabled(e.target.checked);
              success(`2FA Authentication ${e.target.checked ? 'Enabled' : 'Disabled'}`);
            }}
            className="w-4 h-4 rounded text-indigo-600"
          />
          <span className="font-bold text-xs">{twoFactorEnabled ? 'Enabled' : 'Disabled'}</span>
        </label>
      </div>

      {/* Active Sessions List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Currently Active User Sessions ({sessions.length})</h3>
        {sessions.map((s) => (
          <div key={s.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              {s.device.includes('iPad') ? <Smartphone className="w-5 h-5 text-indigo-600" /> : <Monitor className="w-5 h-5 text-indigo-600" />}
              <div>
                <div className="font-bold text-slate-900 dark:text-white">{s.user} {s.isCurrent && '(Your Current Session)'}</div>
                <div className="text-[10px] text-slate-400 font-mono">{s.device} • IP: {s.ipAddress} • {s.loginTime}</div>
              </div>
            </div>

            {!s.isCurrent && (
              <button
                onClick={() => handleForceLogout(s.id, s.user)}
                className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 font-bold text-xs flex items-center gap-1 hover:bg-rose-100"
              >
                <LogOut className="w-3.5 h-3.5" /> Force Logout
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
