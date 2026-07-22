import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useToast } from '../../context/ToastContext';
import type { LeaveRequest } from '../../types';

export const LeaveManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [leaves, setLeaves] = useState<LeaveRequest[]>(() => employeeService.getLeaveRequests());

  const handleUpdateStatus = (id: string, status: LeaveRequest['status']) => {
    employeeService.updateLeaveStatus(id, status);
    setLeaves(employeeService.getLeaveRequests());
    success(`Leave request ${status.toLowerCase()}`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/employees')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Staff Leave Requests & Approvals
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Casual leave, sick leave, annual leave approvals and leave balance logs.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {leaves.map((l) => (
          <div key={l.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 dark:text-white text-sm">{l.employeeName}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-600">{l.leaveType}</span>
              </div>
              <p className="text-xs text-slate-500">{l.reason}</p>
              <div className="text-[10px] text-slate-400 font-mono">Duration: {l.startDate} to {l.endDate} ({l.daysCount} days)</div>
            </div>

            <div className="flex items-center gap-2">
              {l.status === 'Pending' ? (
                <>
                  <button onClick={() => handleUpdateStatus(l.id, 'Approved')} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg">
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleUpdateStatus(l.id, 'Rejected')} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                    <XCircle className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${l.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                  {l.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
