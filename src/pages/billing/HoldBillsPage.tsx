import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Play, Trash2, ArrowLeft } from 'lucide-react';
import { billingService } from '../../services/billingService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { HoldBill } from '../../types';

export const HoldBillsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [holds, setHolds] = useState<HoldBill[]>(() => billingService.getHoldBills());

  const handleResumeHold = (id: string) => {
    billingService.removeHoldBill(id);
    success('Held cart loaded into POS Counter!');
    navigate('/billing/pos');
  };

  const handleDeleteHold = (id: string) => {
    billingService.removeHoldBill(id);
    setHolds(billingService.getHoldBills());
    success('Hold bill removed');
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
              <Clock className="w-6 h-6 text-amber-500" /> Hold Bills Queue
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Saved checkout carts held for customer verification.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/billing/pos')}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow"
        >
          Back to POS Counter
        </button>
      </div>

      <div className="space-y-4">
        {holds.length === 0 ? (
          <div className="p-12 rounded-2xl bg-white dark:bg-slate-900 border text-center text-slate-400 text-xs">
            No bills on hold right now.
          </div>
        ) : (
          holds.map((h) => (
            <div
              key={h.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400 text-xs">{h.holdNo}</span>
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{h.customerName}</span>
                </div>
                <p className="text-xs text-slate-500">{h.notes}</p>
                <div className="text-[10px] text-slate-400 font-mono">Timestamp: {h.timestamp} • Items: {h.items.length}</div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-black text-slate-900 dark:text-white text-sm font-mono">{symbol}{h.subtotal.toLocaleString()}</span>
                <button
                  onClick={() => handleResumeHold(h.id)}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1 shadow"
                >
                  <Play className="w-3.5 h-3.5" /> Resume Bill
                </button>
                <button
                  onClick={() => handleDeleteHold(h.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
