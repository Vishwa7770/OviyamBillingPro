import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Receipt } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';

export const BillingSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useCompany();
  const { success } = useToast();

  const [invoicePrefix, setInvoicePrefix] = useState(settings.invoicePrefix || 'INV-2026-');
  const [quotationPrefix, setQuotationPrefix] = useState(settings.quotationPrefix || 'QT-2026-');
  const [purchasePrefix, setPurchasePrefix] = useState(settings.purchasePrefix || 'PUR-2026-');
  const [returnPrefix, setReturnPrefix] = useState(settings.returnPrefix || 'RET-2026-');
  const [termsAndConditions, setTermsAndConditions] = useState(settings.termsAndConditions || '');
  const [invoiceFooterText, setInvoiceFooterText] = useState(settings.invoiceFooterText || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      invoicePrefix,
      quotationPrefix,
      purchasePrefix,
      returnPrefix,
      termsAndConditions,
      invoiceFooterText,
    });
    success('Billing & Invoice format settings updated!');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/settings')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Receipt className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Billing & Invoice Formatting
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Configure invoice numbering sequence prefixes, legal terms & conditions, and footer notes.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Invoice Number Prefix</label>
            <input
              type="text"
              required
              value={invoicePrefix}
              onChange={(e) => setInvoicePrefix(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold text-indigo-600 dark:text-cyan-400"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Quotation Prefix</label>
            <input
              type="text"
              required
              value={quotationPrefix}
              onChange={(e) => setQuotationPrefix(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Purchase Inward Prefix</label>
            <input
              type="text"
              required
              value={purchasePrefix}
              onChange={(e) => setPurchasePrefix(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Sales Return / Credit Note Prefix</label>
            <input
              type="text"
              required
              value={returnPrefix}
              onChange={(e) => setReturnPrefix(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-semibold mb-1">Invoice Terms & Conditions</label>
            <textarea
              rows={3}
              value={termsAndConditions}
              onChange={(e) => setTermsAndConditions(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-semibold mb-1">Invoice Footer Note</label>
            <input
              type="text"
              value={invoiceFooterText}
              onChange={(e) => setInvoiceFooterText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
            />
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Save Billing Rules
          </button>
        </div>
      </form>
    </div>
  );
};
