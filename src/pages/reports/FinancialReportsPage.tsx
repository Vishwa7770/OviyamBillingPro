import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Printer, ArrowLeft } from 'lucide-react';
import { reportsService } from '../../services/reportsService';
import { useCompany } from '../../context/CompanyContext';

export const FinancialReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [pnl] = useState(() => reportsService.getProfitLossStatement());

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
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
              <Wallet className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Profit & Loss (P&L) Financial Statement
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Income statement, COGS, gross margin, operating expenses, and net profit margins.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center gap-1"
        >
          <Printer className="w-4 h-4" /> Print Statement
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 uppercase tracking-wider">Statement of Income & Expenses</h3>

        <div className="space-y-3 text-xs">
          <div className="flex justify-between py-2 border-b">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Gross Sales Revenue:</span>
            <span className="font-bold font-mono text-slate-900 dark:text-white">{symbol}{pnl.totalRevenue.toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-2 border-b text-rose-600">
            <span>Less: Cost of Goods Sold (COGS):</span>
            <span className="font-bold font-mono">- {symbol}{pnl.costOfGoodsSold.toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-2 border-b bg-emerald-50 dark:bg-emerald-950/40 px-3 rounded-xl font-bold text-emerald-600">
            <span>Gross Operating Profit ({pnl.grossMarginPercent}% Margin):</span>
            <span className="font-mono">{symbol}{pnl.grossProfit.toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-2 border-b text-slate-500">
            <span>Less: Operating & Administrative Expenses (OPEX):</span>
            <span className="font-bold font-mono">- {symbol}{pnl.operatingExpenses.toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-3 border-t-2 border-indigo-600 font-black text-sm text-indigo-600 dark:text-cyan-400 bg-indigo-50/50 dark:bg-slate-800/80 px-4 rounded-xl">
            <span>Net Income / Net Operating Profit ({pnl.netMarginPercent}% Margin):</span>
            <span className="font-mono">{symbol}{pnl.netProfit.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
