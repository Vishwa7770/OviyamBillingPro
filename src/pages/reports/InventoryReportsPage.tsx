import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Boxes, Printer, ArrowLeft } from 'lucide-react';
import { productService } from '../../services/productService';
import { useCompany } from '../../context/CompanyContext';

export const InventoryReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [products] = useState(() => productService.getProducts());

  const totalStockUnits = products.reduce((acc, p) => acc + p.currentStock, 0);
  const totalValuation = products.reduce((acc, p) => acc + p.currentStock * p.purchasePrice, 0);
  const lowStockCount = products.filter((p) => p.currentStock <= p.minStock).length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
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
              <Boxes className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Stock Valuation & Inventory Audit Report
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Current stock units, cost basis inventory valuation, and low stock warnings.
            </p>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center gap-1"
        >
          <Printer className="w-4 h-4" /> Print
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Total Stock Units</div>
          <div className="text-2xl font-black font-mono text-indigo-600 dark:text-cyan-400">{totalStockUnits.toLocaleString()} Units</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Inventory Valuation (Cost Basis)</div>
          <div className="text-2xl font-black font-mono text-emerald-600">{symbol}{totalValuation.toLocaleString()}</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Low Stock SKU Alerts</div>
          <div className="text-2xl font-black font-mono text-amber-600">{lowStockCount} SKUs</div>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase">
            <tr>
              <th className="py-3 px-4">SKU / Barcode</th>
              <th className="py-3 px-3">Product Name</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3 text-center">Stock Qty</th>
              <th className="py-3 px-3 text-right">Cost Price</th>
              <th className="py-3 px-3 text-right">Stock Valuation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {products.slice(0, 15).map((p) => (
              <tr key={p.id}>
                <td className="py-3 px-4 font-mono text-indigo-600 dark:text-cyan-400 font-bold">{p.code}</td>
                <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{p.name}</td>
                <td className="py-3 px-3">{p.categoryName}</td>
                <td className="py-3 px-3 text-center font-bold">{p.currentStock} {p.unit}</td>
                <td className="py-3 px-3 text-right font-mono">{symbol}{p.purchasePrice}</td>
                <td className="py-3 px-3 text-right font-black font-mono text-slate-900 dark:text-white">{symbol}{(p.currentStock * p.purchasePrice).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
