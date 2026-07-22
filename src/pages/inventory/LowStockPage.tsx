import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  Download, 
  Plus
} from 'lucide-react';
import { inventoryService } from '../../services/inventoryService';
import { useToast } from '../../context/ToastContext';
import type { Product } from '../../types';

export const LowStockPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();

  const [lowStockProducts] = useState<Product[]>(() => inventoryService.getLowStockProducts());

  const handleExportReorderList = () => {
    inventoryService.exportToCSV(lowStockProducts);
    success('Low stock reorder list exported');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Low Stock & Reorder Alerts
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900">
              {lowStockProducts.length} Items Red Alert
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Products at or below reorder threshold requiring immediate vendor restocking.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleExportReorderList}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export Reorder CSV
          </button>
          <button
            onClick={() => navigate('/inventory/movements')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Record Stock In
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/40 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-rose-50/50 dark:bg-rose-950/20 border-b border-rose-100 dark:border-rose-900/40 text-[11px] font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider">
            <tr>
              <th className="py-3 px-4">Product</th>
              <th className="py-3 px-4">Code</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Current Stock</th>
              <th className="py-3 px-4">Min Threshold</th>
              <th className="py-3 px-4">Reorder Deficit</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {lowStockProducts.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400">
                  All inventory stock levels are healthy! No low stock alerts.
                </td>
              </tr>
            ) : (
              lowStockProducts.map((p) => {
                const deficit = p.minStock - p.currentStock + 10;
                const isOut = p.currentStock === 0;

                return (
                  <tr key={p.id} className="hover:bg-rose-50/30 dark:hover:bg-rose-950/10">
                    <td className="py-3.5 px-4 flex items-center gap-3">
                      <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-sm" />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">SKU: {p.sku}</div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-600 dark:text-cyan-400">{p.code}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{p.categoryName}</td>
                    <td className="py-3.5 px-4 font-extrabold text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {p.currentStock} {p.unit} {isOut && '(OUT OF STOCK)'}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-500">{p.minStock} {p.unit}</td>
                    <td className="py-3.5 px-4 font-bold text-amber-600 dark:text-amber-400">+{deficit} {p.unit} needed</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => navigate('/inventory/movements')}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 shadow"
                      >
                        Restock Now
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
