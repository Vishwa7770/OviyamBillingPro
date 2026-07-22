import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useToast } from '../../context/ToastContext';
import type { AttendanceRecord, AttendanceStatus } from '../../types';

export const AttendancePage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => employeeService.getAttendanceRecords());

  const [selectedEmpId, setSelectedEmpId] = useState('emp_1');
  const [status, setStatus] = useState<AttendanceStatus>('Present');
  const [checkIn, setCheckIn] = useState('09:00 AM');
  const [checkOut, setCheckOut] = useState('06:00 PM');

  const employees = employeeService.getEmployees();

  const handleMarkAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find((e) => e.id === selectedEmpId);
    if (!emp) return;

    employeeService.markAttendance({
      employeeId: emp.employeeId,
      employeeName: emp.fullName,
      date: new Date().toISOString().split('T')[0],
      checkIn,
      checkOut,
      status,
    });

    setAttendance(employeeService.getAttendanceRecords());
    success(`Marked attendance for ${emp.fullName} as ${status}`);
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
              <Clock className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Daily Attendance Register
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Staff check-in logger, shift times, and attendance status tracking.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Mark Daily Attendance</h3>

          <form onSubmit={handleMarkAttendance} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Select Employee Staff</label>
              <select
                value={selectedEmpId}
                onChange={(e) => setSelectedEmpId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              >
                {employees.map((e) => (
                  <option key={e.id} value={e.id}>{e.fullName} ({e.role})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as AttendanceStatus)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              >
                <option value="Present">Present</option>
                <option value="Late">Late</option>
                <option value="Half Day">Half Day</option>
                <option value="WFH">Work From Home</option>
                <option value="Absent">Absent</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1">Check-in Time</label>
                <input
                  type="text"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Check-out Time</label>
                <input
                  type="text"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" /> Save Attendance Log
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Today's Attendance Logs</h3>
          <div className="space-y-2 text-xs">
            {attendance.map((a) => (
              <div key={a.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">{a.employeeName}</span>
                  <div className="text-[10px] text-slate-400">Check-in: {a.checkIn} • Check-out: {a.checkOut}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${a.status === 'Present' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
