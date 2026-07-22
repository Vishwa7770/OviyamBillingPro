import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Users, ArrowLeft, CreditCard, Clock, CheckCircle2 } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useCompany } from '../../context/CompanyContext';
import type { Employee } from '../../types';

export const EmployeeProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (id) {
      const found = employeeService.getEmployeeById(id);
      if (found) {
        setEmployee(found);
      } else {
        navigate('/employees/list');
      }
    }
  }, [id, navigate]);

  if (!employee) return null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <button
          onClick={() => navigate('/employees/list')}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Employee Profile Summary
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Staff details, attendance records, leave history, and monthly compensation.
          </p>
        </div>
      </div>

      {/* Profile Banner */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center gap-6">
        <img src={employee.photoUrl} alt={employee.fullName} className="w-24 h-24 rounded-2xl object-cover border-2 border-indigo-500 shadow-lg" />
        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h2 className="text-xl font-black text-slate-900 dark:text-white">{employee.fullName}</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-cyan-400 font-bold text-xs">
              {employee.role}
            </span>
          </div>
          <div className="text-xs text-slate-500">{employee.designation} • {employee.department}</div>
          <div className="text-xs text-slate-400 font-mono">ID: {employee.employeeId} • Joined: {employee.joiningDate}</div>
        </div>
        <button
          onClick={() => navigate(`/employees/edit/${employee.id}`)}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow"
        >
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <CreditCard className="w-4 h-4 text-emerald-600" /> Monthly Salary
          </div>
          <div className="text-xl font-black font-mono text-slate-900 dark:text-white">{symbol}{employee.salary.toLocaleString()}</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Sales Contribution
          </div>
          <div className="text-xl font-black font-mono text-indigo-600 dark:text-cyan-400">{symbol}{(employee.salesTotal || 0).toLocaleString()}</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <Clock className="w-4 h-4 text-purple-600" /> Employment Status
          </div>
          <div className="text-xl font-black text-emerald-600 uppercase text-sm">{employee.status}</div>
        </div>
      </div>
    </div>
  );
};
