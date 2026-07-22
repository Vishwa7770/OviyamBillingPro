import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Printer, ArrowLeft } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useCompany } from '../../context/CompanyContext';
import type { PayrollRecord } from '../../types';

export const PayrollPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [payroll] = useState<PayrollRecord[]>(() => employeeService.getPayrollRecords());

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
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
              <CreditCard className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Monthly Payroll & Salary Vouchers
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Staff compensation structure, basic salary, allowances, deductions, and printable payslips.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center gap-1"
        >
          <Printer className="w-4 h-4" /> Print Payslips
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase">
            <tr>
              <th className="py-3 px-4">Employee</th>
              <th className="py-3 px-3">Month</th>
              <th className="py-3 px-3 text-right">Basic Salary</th>
              <th className="py-3 px-3 text-right">Allowances</th>
              <th className="py-3 px-3 text-right">Deductions</th>
              <th className="py-3 px-3 text-right">Net Salary</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {payroll.map((p) => (
              <tr key={p.id}>
                <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{p.employeeName}</td>
                <td className="py-3 px-3 font-mono text-slate-500">{p.month}</td>
                <td className="py-3 px-3 text-right font-mono">{symbol}{p.basicSalary.toLocaleString()}</td>
                <td className="py-3 px-3 text-right font-mono text-emerald-600">+{symbol}{p.allowance + p.bonus}</td>
                <td className="py-3 px-3 text-right font-mono text-rose-600">-{symbol}{p.deduction}</td>
                <td className="py-3 px-3 text-right font-black font-mono text-indigo-600 dark:text-cyan-400">{symbol}{p.netSalary.toLocaleString()}</td>
                <td className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-600">{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
