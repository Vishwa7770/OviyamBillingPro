import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { supplierService } from '../../services/supplierService';
import { purchaseService } from '../../services/purchaseService';
import { useCompany } from '../../context/CompanyContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import type { Supplier, SupplierPayment, PaymentMethod } from '../../types';

export const SupplierPaymentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [suppliers] = useState<Supplier[]>(() => supplierService.getSuppliers());
  const [payments, setPayments] = useState<SupplierPayment[]>(() => purchaseService.getSupplierPayments());

  const [selectedSuppId, setSelectedSuppId] = useState<string>(suppliers[0]?.id || '');
  const [amountInput, setAmountInput] = useState<number>(10000);
  const [paymentMode, setPaymentMode] = useState<PaymentMethod>('Bank Transfer');
  const [refNo, setRefNo] = useState(`NEFT-${Date.now().toString().slice(-6)}`);
  const [notes, setNotes] = useState('Payment voucher for vendor invoice settlement.');

  const currentSupplier = suppliers.find((s) => s.id === selectedSuppId) || suppliers[0];

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSupplier) return;
    if (amountInput <= 0) {
      toastError('Please enter a valid payment amount');
      return;
    }

    try {
      purchaseService.recordSupplierPayment({
        supplierId: currentSupplier.id,
        supplierName: currentSupplier.companyName,
        date: new Date().toISOString().split('T')[0],
        amount: amountInput,
        paymentMode,
        referenceNo: refNo,
        notes,
        recordedBy: user?.name || 'Admin',
      });

      setPayments(purchaseService.getSupplierPayments());
      success(`Supplier payment voucher of ${symbol}${amountInput.toLocaleString()} recorded for ${currentSupplier.companyName}`);
    } catch {
      toastError('Failed to record supplier payment');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/purchases')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Supplier Payables & Payment Vouchers
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Record vendor payouts, bank transfers, cheques, and update supplier payable ledger.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Record Voucher Form (2 Cols) */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Issue Payment Voucher</h3>

          <form onSubmit={handleRecordPayment} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Select Supplier Vendor</label>
              <select
                value={selectedSuppId}
                onChange={(e) => setSelectedSuppId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold"
              >
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.companyName} (Outstanding Payable: {symbol}{s.outstandingPayable.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Payment Amount ({symbol})</label>
                <input
                  type="number"
                  value={amountInput}
                  onChange={(e) => setAmountInput(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold font-mono text-emerald-600"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Payment Mode</label>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value as PaymentMethod)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold"
                >
                  <option value="Bank Transfer">Bank Transfer (NEFT/RTGS)</option>
                  <option value="Cheque">Vendor Cheque</option>
                  <option value="UPI">UPI Digital Transfer</option>
                  <option value="Cash">Cash Payout</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Reference / UTR / Cheque No</label>
              <input
                type="text"
                value={refNo}
                onChange={(e) => setRefNo(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Notes / Remarks</label>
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
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Issue Payment Voucher
              </button>
            </div>
          </form>
        </div>

        {/* Selected Vendor Summary Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Supplier Account Balance</h4>
          {currentSupplier && (
            <div className="space-y-3 text-xs">
              <div>
                <div className="text-slate-400">Vendor Name</div>
                <div className="font-bold text-slate-900 dark:text-white">{currentSupplier.companyName}</div>
                <div className="text-[10px] text-slate-400">GSTIN: {currentSupplier.gstNumber}</div>
              </div>

              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 rounded-xl space-y-0.5">
                <div className="text-rose-600 font-semibold text-[11px]">Outstanding Payable Balance:</div>
                <div className="text-xl font-black text-rose-600 font-mono">{symbol}{currentSupplier.outstandingPayable.toLocaleString()}</div>
              </div>

              <div className="pt-2 border-t text-[11px] text-slate-500 space-y-1">
                <div>Phone: {currentSupplier.phone}</div>
                <div>Payment Terms: {currentSupplier.paymentTerms}</div>
                <div>Total Lifetime Purchases: {symbol}{currentSupplier.totalPurchases.toLocaleString()}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Vouchers History */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Recent Supplier Payment Vouchers</h3>
        <div className="space-y-2">
          {payments.map((p) => (
            <div key={p.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border flex items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400">{p.paymentNo}</span>
                <span className="ml-2 font-bold text-slate-900 dark:text-white">{p.supplierName}</span>
                <div className="text-[10px] text-slate-400">Ref: {p.referenceNo} • Mode: {p.paymentMode} • Date: {p.date}</div>
              </div>
              <span className="font-black text-emerald-600 font-mono text-sm">{symbol}{p.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
