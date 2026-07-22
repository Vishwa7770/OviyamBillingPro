import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Printer, ArrowLeft } from 'lucide-react';
import { purchaseService } from '../../services/purchaseService';
import { useCompany } from '../../context/CompanyContext';

export const PurchaseReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [purchases] = useState(() => purchaseService.getPurchases());

  const totalPurchases = purchases.reduce((acc, p) => acc + p.netAmount, 0);
  const totalOutstanding = purchases.reduce((acc, p) => acc + p.outstandingPayable, 0);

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
              <ShoppingBag className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Purchase & Procurement Report
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Supplier inward GRN totals, vendor cost analysis, and outstanding payables.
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
          <div className="text-xs text-slate-500 font-semibold">Total Inward Purchase Volume</div>
          <div className="text-2xl font-black font-mono text-indigo-600 dark:text-cyan-400">{symbol}{totalPurchases.toLocaleString()}</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Outstanding Supplier Payables</div>
          <div className="text-2xl font-black font-mono text-rose-600">{symbol}{totalOutstanding.toLocaleString()}</div>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase">
            <tr>
              <th className="py-3 px-4">Purchase No</th>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3">Supplier Name</th>
              <th className="py-3 px-3 text-right">Net Amount</th>
              <th className="py-3 px-3 text-right">Outstanding</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {purchases.slice(0, 15).map((p) => (
              <tr key={p.id}>
                <td className="py-3 px-4 font-mono font-bold text-indigo-600 dark:text-cyan-400">{p.purchaseNo}</td>
                <td className="py-3 px-3 font-mono text-slate-500">{p.date}</td>
                <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{p.supplierName}</td>
                <td className="py-3 px-3 text-right font-black font-mono text-slate-900 dark:text-white">{symbol}{p.netAmount.toLocaleString()}</td>
                <td className="py-3 px-3 text-right font-bold font-mono text-rose-600">{symbol}{p.outstandingPayable.toLocaleString()}</td>
                <td className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-600">{p.paymentStatus}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
