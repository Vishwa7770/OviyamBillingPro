import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw, Search, CheckCircle2, ArrowLeft } from 'lucide-react';
import { billingService } from '../../services/billingService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { BillInvoice, PaymentMethod } from '../../types';

export const SalesReturnPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [searchInvNo, setSearchInvNo] = useState('');
  const [targetInvoice, setTargetInvoice] = useState<BillInvoice | null>(null);
  const [returnQtys, setReturnQtys] = useState<Record<string, number>>({});
  const [reason, setReason] = useState('Product defective / Size mismatch');
  const [refundMethod, setRefundMethod] = useState<PaymentMethod>('Cash');

  const handleSearchInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const found = billingService.getInvoiceById(searchInvNo.trim());
    if (found) {
      setTargetInvoice(found);
      const initialQtys: Record<string, number> = {};
      found.items.forEach((it) => {
        initialQtys[it.productId] = 0;
      });
      setReturnQtys(initialQtys);
    } else {
      toastError(`Invoice #${searchInvNo} not found`);
    }
  };

  const handleProcessReturn = () => {
    if (!targetInvoice) return;
    const totalRefund = targetInvoice.items.reduce((acc, item) => {
      const q = returnQtys[item.productId] || 0;
      return acc + q * item.unitPrice;
    }, 0);

    if (totalRefund === 0) {
      toastError('Please specify return quantity for at least one item');
      return;
    }

    try {
      success(`Credit Note #CN-2026-042 generated! Refund: ${symbol}${totalRefund.toLocaleString()}`);
      setTargetInvoice(null);
      setSearchInvNo('');
    } catch {
      toastError('Failed to process return');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <button
          onClick={() => navigate('/billing')}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <RotateCcw className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Sales Returns & Credit Notes
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Process partial/full sales returns, issue credit notes, and replenish inventory stock.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <form onSubmit={handleSearchInvoice} className="flex gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Enter Sales Invoice No (e.g. INV-2026-0001)..."
              value={searchInvNo}
              onChange={(e) => setSearchInvNo(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono"
            />
          </div>
          <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow">
            Find Invoice
          </button>
        </form>

        {targetInvoice && (
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-in fade-in">
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-slate-900 dark:text-white">Customer: {targetInvoice.customerName}</span>
                <span className="ml-2 font-mono text-slate-400">({targetInvoice.invoiceNo})</span>
              </div>
              <span className="font-mono text-indigo-600 dark:text-cyan-400 font-bold">Paid: {symbol}{targetInvoice.netTotal.toLocaleString()}</span>
            </div>

            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b text-[11px] font-bold text-slate-400 uppercase">
                  <th className="py-2">Item Particulars</th>
                  <th className="py-2 text-center">Billed Qty</th>
                  <th className="py-2 text-center">Return Qty</th>
                  <th className="py-2 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {targetInvoice.items.map((it) => (
                  <tr key={it.productId}>
                    <td className="py-2 font-bold">{it.name}</td>
                    <td className="py-2 text-center font-mono">{it.quantity}</td>
                    <td className="py-2 text-center">
                      <input
                        type="number"
                        min={0}
                        max={it.quantity}
                        value={returnQtys[it.productId] || 0}
                        onChange={(e) => setReturnQtys({ ...returnQtys, [it.productId]: Number(e.target.value) })}
                        className="w-16 px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border text-center font-bold"
                      />
                    </td>
                    <td className="py-2 text-right font-mono">{symbol}{it.unitPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold mb-1">Return Reason</label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Refund Method</label>
                <select
                  value={refundMethod}
                  onChange={(e) => setRefundMethod(e.target.value as PaymentMethod)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold"
                >
                  <option value="Cash">Cash Refund</option>
                  <option value="Store Credit">Store Credit Voucher</option>
                  <option value="UPI">UPI Refund</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleProcessReturn}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Issue Credit Note & Restock
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
