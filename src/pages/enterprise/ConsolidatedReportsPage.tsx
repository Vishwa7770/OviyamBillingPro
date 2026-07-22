import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, ArrowLeft, Printer } from 'lucide-react';
import { enterpriseService } from '../../services/enterpriseService';
import { useCompany } from '../../context/CompanyContext';

export const ConsolidatedReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [branches] = useState(() => enterpriseService.getBranches());

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/enterprise')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Consolidated Multi-Branch Analytics
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Comparative multi-outlet financial statements, inventory distribution, and revenue shares.
            </p>
          </div>
        </div>

        <button onClick={() => window.print()} className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center gap-1">
          <Printer className="w-4 h-4" /> Print Statement
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase">
            <tr>
              <th className="py-3 px-4">Branch Outlet</th>
              <th className="py-3 px-3">Company</th>
              <th className="py-3 px-3 text-right">Today Sales</th>
              <th className="py-3 px-3 text-right">Stock Valuation</th>
              <th className="py-3 px-3">Staff</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {branches.slice(0, 10).map((b) => (
              <tr key={b.id}>
                <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{b.name}</td>
                <td className="py-3 px-3 font-medium text-slate-500">{b.companyName}</td>
                <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">{symbol}{b.salesToday.toLocaleString()}</td>
                <td className="py-3 px-3 text-right font-mono font-bold">{symbol}{b.inventoryValuation.toLocaleString()}</td>
                <td className="py-3 px-3 font-mono">{b.employeeCount} Staff</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
