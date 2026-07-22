import React, { useState } from 'react';
import type { RecentBill } from '../../types';
import { Receipt, Eye, CheckCircle, Clock, AlertCircle, X } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

interface Props {
  bills: RecentBill[];
}

export const RecentBillsWidget: React.FC<Props> = ({ bills }) => {
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';
  const [selectedBill, setSelectedBill] = useState<RecentBill | null>(null);

  const getStatusBadge = (status: RecentBill['paymentStatus']) => {
    switch (status) {
      case 'paid':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
            <CheckCircle className="w-3 h-3" /> Paid
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/40">
            <AlertCircle className="w-3 h-3" /> Pending
          </span>
        );
      case 'partially_paid':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40">
            <Clock className="w-3 h-3" /> Partial
          </span>
        );
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Receipt className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recent Invoices & Bills
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Latest checkout transactions</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              <th className="pb-3 pr-4">Invoice No</th>
              <th className="pb-3 px-4">Customer</th>
              <th className="pb-3 px-4">Items</th>
              <th className="pb-3 px-4">Amount</th>
              <th className="pb-3 px-4">Status</th>
              <th className="pb-3 px-4">Date</th>
              <th className="pb-3 pl-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {bills.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="py-3 pr-4 font-bold text-indigo-600 dark:text-cyan-400">{b.invoiceNo}</td>
                <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">{b.customerName}</td>
                <td className="py-3 px-4 text-slate-500 dark:text-slate-400">{b.itemCount} items</td>
                <td className="py-3 px-4 font-extrabold text-slate-900 dark:text-white">
                  {symbol}{b.amount.toLocaleString()}
                </td>
                <td className="py-3 px-4">{getStatusBadge(b.paymentStatus)}</td>
                <td className="py-3 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">{b.date}</td>
                <td className="py-3 pl-4 text-right">
                  <button
                    onClick={() => setSelectedBill(b)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors"
                    title="View Bill Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bill Details Modal */}
      {selectedBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-cyan-400 uppercase tracking-wider">
                  Invoice Preview
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">{selectedBill.invoiceNo}</h3>
              </div>
              <button
                onClick={() => setSelectedBill(null)}
                className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Customer Name:</span>
                <span className="font-bold text-slate-900 dark:text-white">{selectedBill.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Time:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedBill.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Item Count:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedBill.itemCount} items</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Payment Status:</span>
                <div>{getStatusBadge(selectedBill.paymentStatus)}</div>
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-sm font-black">
                <span className="text-slate-900 dark:text-white">Total Amount:</span>
                <span className="text-indigo-600 dark:text-cyan-400 text-lg">
                  {symbol}{selectedBill.amount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => setSelectedBill(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
