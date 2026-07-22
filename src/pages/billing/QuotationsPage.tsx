import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, ArrowLeft, Play } from 'lucide-react';
import { billingService } from '../../services/billingService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { Quotation } from '../../types';

export const QuotationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [quotations] = useState<Quotation[]>(() => billingService.getQuotations());

  const handleConvertToPOS = (quoteNo: string) => {
    success(`Quotation ${quoteNo} converted to live POS Checkout!`);
    navigate('/billing/pos');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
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
              <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Quotations & Estimates
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Commercial proposals and estimates with 1-click conversion to live sales invoice.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/billing/pos')}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Quotation
        </button>
      </div>

      <div className="space-y-4">
        {quotations.map((q) => (
          <div
            key={q.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-purple-600 dark:text-purple-400 text-xs">{q.quotationNo}</span>
                <span className="font-bold text-sm text-slate-900 dark:text-white">{q.customerName}</span>
              </div>
              <p className="text-xs text-slate-500">{q.notes}</p>
              <div className="text-[10px] text-slate-400 font-mono">Date: {q.date} • Valid Until: {q.validUntil}</div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-black text-slate-900 dark:text-white text-sm font-mono">{symbol}{q.netTotal.toLocaleString()}</span>
              <button
                onClick={() => handleConvertToPOS(q.quotationNo)}
                className="px-3.5 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center gap-1 shadow"
              >
                <Play className="w-3.5 h-3.5" /> Convert to POS Invoice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
