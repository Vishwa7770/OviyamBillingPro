import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Printer } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';

export const PrinterSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useCompany();
  const { success } = useToast();

  const [defaultPrinterType, setDefaultPrinterType] = useState(settings.defaultPrinterType || 'A4');
  const [autoPrintReceiptOnCheckout, setAutoPrintReceiptOnCheckout] = useState(settings.autoPrintReceiptOnCheckout ?? true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      defaultPrinterType,
      autoPrintReceiptOnCheckout,
    });
    success('Printer hardware profiles updated!');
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
              <Printer className="w-6 h-6 text-amber-600 dark:text-amber-400" /> Printer & Hardware Profiles
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Configure A4 Laser Invoices, 80mm Thermal Receipt rolls, and auto-print checkout behavior.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Default POS Printer Profile</label>
            <select
              value={defaultPrinterType}
              onChange={(e) => setDefaultPrinterType(e.target.value as 'A4' | '80mm Thermal' | '58mm Thermal')}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
            >
              <option value="A4">A4 Full Page Laser Invoice</option>
              <option value="80mm Thermal">80mm Thermal Receipt Printer (Standard)</option>
              <option value="58mm Thermal">58mm Mini Thermal Roll</option>
            </select>
          </div>

          <div className="pt-6">
            <label className="flex items-center gap-2 font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={autoPrintReceiptOnCheckout}
                onChange={(e) => setAutoPrintReceiptOnCheckout(e.target.checked)}
                className="w-4 h-4 rounded text-amber-600"
              />
              Auto-Open Print Dialog Immediately Upon POS Checkout
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-amber-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Save Printer Settings
          </button>
        </div>
      </form>
    </div>
  );
};
