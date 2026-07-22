import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  ShieldCheck, 
  Calendar, 
  Plus, 
  ArrowRight,
  CreditCard
} from 'lucide-react';
import { employeeService } from '../../services/employeeService';

export const EmployeeDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [metrics] = useState(() => employeeService.getEmployeeDashboardMetrics());
  const [recentEmployees] = useState(() => employeeService.getEmployees().slice(0, 6));

  const cards = [
    { title: 'Total Workforce', value: metrics.totalEmployees, sub: `${metrics.activeEmployees} active staff`, icon: Users, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Present Today', value: metrics.presentTodayCount, sub: 'On-time office check-ins', icon: UserCheck, color: 'from-emerald-500 to-teal-600' },
    { title: 'Late Arrivals', value: metrics.lateArrivalsCount, sub: 'Marked after 09:30 AM', icon: Clock, color: 'from-amber-500 to-orange-600' },
    { title: 'On Leave Today', value: metrics.onLeaveCount, sub: 'Approved leave requests', icon: Calendar, color: 'from-purple-500 to-violet-600' },
    { title: 'Store Managers', value: metrics.managersCount, sub: 'Lead shift supervisors', icon: ShieldCheck, color: 'from-cyan-500 to-blue-600' },
    { title: 'POS Cashiers', value: metrics.cashiersCount, sub: 'Billing counter operators', icon: Users, color: 'from-blue-500 to-indigo-600' },
    { title: 'System Admins', value: metrics.administratorsCount, sub: 'Full access controllers', icon: ShieldCheck, color: 'from-rose-500 to-pink-600' },
    { title: 'Absent Today', value: metrics.absentTodayCount, sub: 'Unexplained absences', icon: UserX, color: 'from-slate-600 to-slate-700' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> HR & Employee Management Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Staff directory, Role-Based Access Control (RBAC), daily attendance, leaves, and monthly payroll.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/employees/roles')}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Roles & RBAC Matrix
          </button>
          <button
            onClick={() => navigate('/employees/attendance')}
            className="px-3.5 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800 font-bold text-xs flex items-center gap-1"
          >
            <Clock className="w-3.5 h-3.5" /> Attendance
          </button>
          <button
            onClick={() => navigate('/employees/payroll')}
            className="px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-bold text-xs flex items-center gap-1"
          >
            <CreditCard className="w-3.5 h-3.5" /> Payroll Payslips
          </button>
          <button
            onClick={() => navigate('/employees/new')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Employee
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

      {/* Employee Directory Preview Grid */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Active Employee Directory
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Staff profiles, designations, and department assignments</p>
          </div>
          <button
            onClick={() => navigate('/employees/list')}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            View All 100 Employees <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentEmployees.map((emp) => (
            <div
              key={emp.id}
              onClick={() => navigate(`/employees/${emp.id}`)}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-indigo-500 cursor-pointer transition-all flex items-center gap-3"
            >
              <img src={emp.photoUrl} alt={emp.fullName} className="w-12 h-12 rounded-xl object-cover border shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{emp.fullName}</div>
                <div className="text-[10px] text-indigo-600 dark:text-cyan-400 font-bold font-mono">{emp.employeeId} • {emp.role}</div>
                <div className="text-[10px] text-slate-400 truncate">{emp.designation} ({emp.department})</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
