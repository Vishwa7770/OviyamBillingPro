import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Printer, CheckCircle2, ArrowLeft } from 'lucide-react';
import { billingService } from '../../services/billingService';
import { useCompany } from '../../context/CompanyContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const DailyClosingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [openingCash, setOpeningCash] = useState(5000);
  const [actualCashInput, setActualCashInput] = useState(42200);
  const [expensesInput, setExpensesInput] = useState(1200);
  const [notes, setNotes] = useState('Night shift closed with verified cash counter.');

  const metrics = billingService.getBillingDashboardMetrics();
  const expectedClosingCash = openingCash + metrics.cashCollectionTotal - expensesInput;
  const cashDifference = actualCashInput - expectedClosingCash;

  const handleCloseShift = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      billingService.closeShift({
        shiftDate: new Date().toISOString().split('T')[0],
        openedBy: 'Priya Patel (Cashier)',
        closedBy: user?.name || 'Manager',
        openingCash,
        cashSales: metrics.cashCollectionTotal,
        upiSales: metrics.upiCollectionTotal,
        cardSales: metrics.cardCollectionTotal,
        otherSales: 0,
        totalExpenses: expensesInput,
        expectedClosingCash,
        actualClosingCash: actualCashInput,
        cashDifference,
        notes,
      });

      success('Daily Cash Register Shift closed & reconciled successfully!');
    } catch {
      toastError('Failed to close shift');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/billing')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Landmark className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Daily Cash Register Shift Closing
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cash drawer float reconciliation, collection summary, and shift handover.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1.5"
        >
          <Printer className="w-4 h-4" /> Print Closing Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Reconcile Today's Shift Drawer</h3>

          <form onSubmit={handleCloseShift} className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Opening Cash Float</label>
                <input
                  type="number"
                  value={openingCash}
                  onChange={(e) => setOpeningCash(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Total Shift Expenses</label>
                <input
                  type="number"
                  value={expensesInput}
                  onChange={(e) => setExpensesInput(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs pt-2">
              <div>
                <label className="block font-semibold mb-1">Actual Cash Counted in Drawer</label>
                <input
                  type="number"
                  value={actualCashInput}
                  onChange={(e) => setActualCashInput(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold text-indigo-600"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Cash Difference Variance</label>
                <div className={`px-3 py-2 rounded-xl border text-xs font-black font-mono ${cashDifference === 0 ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-rose-50 text-rose-600 border-rose-200'}`}>
                  {symbol}{cashDifference.toLocaleString()} ({cashDifference === 0 ? 'Exact Match' : 'Discrepancy'})
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Shift Handover Notes</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Close & Submit Shift Handover
              </button>
            </div>
          </form>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Shift Collection Breakdown</h4>
          <div className="text-xs space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Cash Sales:</span>
              <span className="font-bold text-slate-900 dark:text-white font-mono">{symbol}{metrics.cashCollectionTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">UPI Digital:</span>
              <span className="font-bold text-slate-900 dark:text-white font-mono">{symbol}{metrics.upiCollectionTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Card Swipes:</span>
              <span className="font-bold text-slate-900 dark:text-white font-mono">{symbol}{metrics.cardCollectionTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t pt-2 font-black text-slate-900 dark:text-white">
              <span>Total Collections:</span>
              <span className="font-mono text-indigo-600 dark:text-cyan-400">{symbol}{metrics.todaySalesTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
