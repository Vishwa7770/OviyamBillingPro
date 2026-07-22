import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw, Search, CheckCircle2, ArrowLeft } from 'lucide-react';
import { purchaseService } from '../../services/purchaseService';
import { useCompany } from '../../context/CompanyContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import type { PurchaseEntry, PaymentMethod } from '../../types';

export const PurchaseReturnPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [searchNo, setSearchNo] = useState('');
  const [targetPurchase, setTargetPurchase] = useState<PurchaseEntry | null>(null);
  const [returnQtys, setReturnQtys] = useState<Record<string, number>>({});
  const [reason, setReason] = useState('Defective goods / Damaged during transit');
  const [refundMethod, setRefundMethod] = useState<PaymentMethod>('Bank Transfer');

  const handleSearchPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const found = purchaseService.getPurchaseById(searchNo.trim());
    if (found) {
      setTargetPurchase(found);
      const initialQtys: Record<string, number> = {};
      found.items.forEach((it) => {
        initialQtys[it.productId] = 0;
      });
      setReturnQtys(initialQtys);
    } else {
      toastError(`Purchase #${searchNo} not found`);
    }
  };

  const handleProcessReturn = () => {
    if (!targetPurchase) return;

    const returnItems = targetPurchase.items
      .map((it) => {
        const q = returnQtys[it.productId] || 0;
        if (q > 0) {
          return {
            productId: it.productId,
            productName: it.name,
            returnQty: q,
            purchasePrice: it.purchasePrice,
            refundAmount: q * it.purchasePrice,
          };
        }
        return null;
      })
      .filter(Boolean) as { productId: string; productName: string; returnQty: number; purchasePrice: number; refundAmount: number }[];

    if (returnItems.length === 0) {
      toastError('Please specify return quantity for at least one item');
      return;
    }

    const totalRefund = returnItems.reduce((acc, r) => acc + r.refundAmount, 0);

    try {
      purchaseService.createPurchaseReturn({
        purchaseId: targetPurchase.id,
        purchaseNo: targetPurchase.purchaseNo,
        supplierId: targetPurchase.supplierId,
        supplierName: targetPurchase.supplierName,
        date: new Date().toISOString().split('T')[0],
        items: returnItems,
        totalRefundAmount: totalRefund,
        refundMethod,
        reason,
        creditNoteNo: `DN-SUPP-${Date.now().toString().slice(-4)}`,
        performedBy: user?.name || 'Admin',
      });

      success(`Purchase Return Debit Note generated! Refund/Credit: ${symbol}${totalRefund.toLocaleString()}`);
      setTargetPurchase(null);
      setSearchNo('');
    } catch {
      toastError('Failed to process purchase return');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <button
          onClick={() => navigate('/purchases')}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <RotateCcw className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Purchase Returns & Debit Notes
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Return damaged or defective items to vendor, issue Debit Notes, and reduce inventory stock.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <form onSubmit={handleSearchPurchase} className="flex gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Enter Purchase GRN No (e.g. PUR-2026-0001)..."
              value={searchNo}
              onChange={(e) => setSearchNo(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-mono"
            />
          </div>
          <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow">
            Find GRN
          </button>
        </form>

        {targetPurchase && (
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 animate-in fade-in">
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-slate-900 dark:text-white">Supplier: {targetPurchase.supplierName}</span>
                <span className="ml-2 font-mono text-slate-400">({targetPurchase.purchaseNo})</span>
              </div>
              <span className="font-mono text-indigo-600 dark:text-cyan-400 font-bold">Inward Net: {symbol}{targetPurchase.netAmount.toLocaleString()}</span>
            </div>

            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b text-[11px] font-bold text-slate-400 uppercase">
                  <th className="py-2">Product Description</th>
                  <th className="py-2 text-center">Inward Qty</th>
                  <th className="py-2 text-center">Return Qty</th>
                  <th className="py-2 text-right">Cost Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {targetPurchase.items.map((it) => (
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
                    <td className="py-2 text-right font-mono">{symbol}{it.purchasePrice}</td>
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
                <label className="block text-xs font-semibold mb-1">Refund / Credit Mode</label>
                <select
                  value={refundMethod}
                  onChange={(e) => setRefundMethod(e.target.value as PaymentMethod)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold"
                >
                  <option value="Bank Transfer">Vendor Bank Transfer Refund</option>
                  <option value="Store Credit">Vendor Debit Note Credit</option>
                  <option value="Cash">Cash Cashout</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleProcessReturn}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Issue Debit Note & Reduce Stock
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
