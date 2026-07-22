import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Boxes } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';

export const InventorySettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useCompany();
  const { success } = useToast();

  const [lowStockThreshold, setLowStockThreshold] = useState(settings.lowStockThreshold || 10);
  const [allowNegativeStock, setAllowNegativeStock] = useState(settings.allowNegativeStock || false);
  const [autoBarcodeGeneration, setAutoBarcodeGeneration] = useState(settings.autoBarcodeGeneration ?? true);
  const [expiryWarningDays, setExpiryWarningDays] = useState(settings.expiryWarningDays || 60);
  const [defaultWarehouse, setDefaultWarehouse] = useState(settings.defaultWarehouse || 'Main WH-01');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      lowStockThreshold,
      allowNegativeStock,
      autoBarcodeGeneration,
      expiryWarningDays,
      defaultWarehouse,
    });
    success('Inventory & Stock rules updated!');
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
              <Boxes className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Inventory & Stock Rules
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Set stock warning thresholds, default warehouse location, auto barcode generation, and negative stock rules.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Low Stock Warning Threshold (Units)</label>
            <input
              type="number"
              value={lowStockThreshold}
              onChange={(e) => setLowStockThreshold(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Stock Expiry Warning (Days Ahead)</label>
            <input
              type="number"
              value={expiryWarningDays}
              onChange={(e) => setExpiryWarningDays(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Default Inward Warehouse</label>
            <input
              type="text"
              value={defaultWarehouse}
              onChange={(e) => setDefaultWarehouse(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
            />
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-center gap-2 font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={allowNegativeStock}
                onChange={(e) => setAllowNegativeStock(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600"
              />
              Allow Negative Stock Checkout (POS)
            </label>

            <label className="flex items-center gap-2 font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={autoBarcodeGeneration}
                onChange={(e) => setAutoBarcodeGeneration(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600"
              />
              Auto Generate Barcode EAN-13 for New SKUs
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Save Inventory Rules
          </button>
        </div>
      </form>
    </div>
  );
};
