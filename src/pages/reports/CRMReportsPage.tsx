import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Truck, Printer, ArrowLeft } from 'lucide-react';
import { customerService } from '../../services/customerService';
import { supplierService } from '../../services/supplierService';
import { useCompany } from '../../context/CompanyContext';

export const CRMReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [customers] = useState(() => customerService.getCustomers());
  const [suppliers] = useState(() => supplierService.getSuppliers());

  const totalReceivables = customers.reduce((acc, c) => acc + c.outstandingBalance, 0);
  const totalPayables = suppliers.reduce((acc, s) => acc + s.outstandingPayable, 0);

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/reports')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Users className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> CRM & Vendor Balances Report
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Customer receivables aging, lifetime customer value (CLV), and vendor payables.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center gap-1"
        >
          <Printer className="w-4 h-4" /> Print
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold flex items-center justify-center gap-1">
            <Users className="w-4 h-4 text-emerald-600" /> Customer Receivables (Due)
          </div>
          <div className="text-2xl font-black font-mono text-emerald-600">{symbol}{totalReceivables.toLocaleString()}</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold flex items-center justify-center gap-1">
            <Truck className="w-4 h-4 text-rose-600" /> Supplier Payables (Due)
          </div>
          <div className="text-2xl font-black font-mono text-rose-600">{symbol}{totalPayables.toLocaleString()}</div>
        </div>
      </div>

      {/* Top Customers Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Top Customers by Lifetime Purchase Value</h3>
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase">
            <tr>
              <th className="py-2.5 px-3">Customer Name</th>
              <th className="py-2.5 px-3">Phone</th>
              <th className="py-2.5 px-3 text-right">Lifetime Purchases</th>
              <th className="py-2.5 px-3 text-right">Due Receivable</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {customers.slice(0, 5).map((c) => (
              <tr key={c.id}>
                <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{c.name}</td>
                <td className="py-2.5 px-3 font-mono">{c.phone}</td>
                <td className="py-2.5 px-3 text-right font-black font-mono text-indigo-600 dark:text-cyan-400">{symbol}{c.totalPurchases.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right font-bold font-mono text-emerald-600">{symbol}{c.outstandingBalance.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
