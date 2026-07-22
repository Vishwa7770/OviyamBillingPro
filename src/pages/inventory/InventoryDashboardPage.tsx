import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Boxes, 
  AlertTriangle, 
  AlertCircle, 
  DollarSign, 
  Zap, 
  Hourglass, 
  Plus, 
  TrendingUp
} from 'lucide-react';
import { inventoryService } from '../../services/inventoryService';
import { useCompany } from '../../context/CompanyContext';
import { SalesOverviewChart } from '../dashboard/SalesOverviewChart';
import { MOCK_CHART_SALES } from '../../services/dbService';

export const InventoryDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [metrics] = useState(() => inventoryService.getInventoryMetrics());
  const [movements] = useState(() => inventoryService.getStockMovements().slice(0, 6));

  const cards = [
    { title: 'Total Stock Units', value: metrics.totalStockUnits.toLocaleString(), sub: 'In physical warehouses', icon: Boxes, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Low Stock Alerts', value: metrics.lowStockAlerts, sub: 'Below reorder point', icon: AlertTriangle, color: 'from-amber-500 to-orange-600' },
    { title: 'Out of Stock Items', value: metrics.outOfStockAlerts, sub: 'Needs reorder', icon: AlertCircle, color: 'from-rose-500 to-pink-600' },
    { title: 'Total Valuation', value: `${symbol}${metrics.totalInventoryValuation.toLocaleString()}`, sub: 'Assigned stock value', icon: DollarSign, color: 'from-emerald-500 to-teal-600' },
    { title: 'Fast Moving SKUs', value: metrics.fastMovingCount, sub: 'High turnover rate', icon: Zap, color: 'from-cyan-500 to-blue-600' },
    { title: 'Slow Moving SKUs', value: metrics.slowMovingCount, sub: 'Low turnover items', icon: Hourglass, color: 'from-purple-500 to-violet-600' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Boxes className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Inventory & Warehouse Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Stock movements, inventory valuation, reorder alerts, and warehouse auditing.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/inventory/low-stock')}
            className="px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 font-bold text-xs border border-amber-200 dark:border-amber-800 flex items-center gap-1.5"
          >
            <AlertTriangle className="w-4 h-4" /> Low Stock Alerts ({metrics.lowStockAlerts})
          </button>
          <button
            onClick={() => navigate('/inventory/movements')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" /> Record Stock Movement
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{c.title}</span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">{c.value}</h3>
                </div>
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${c.color} text-white shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 font-medium">
                {c.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Movement Chart & Audit Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesOverviewChart data={MOCK_CHART_SALES} />
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recent Movements
              </h3>
              <button
                onClick={() => navigate('/inventory/movements')}
                className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline"
              >
                View Log
              </button>
            </div>

            <div className="space-y-3">
              {movements.map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 dark:text-white truncate max-w-[140px]">{m.productName}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold capitalize ${m.type === 'stock_in' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                      {m.type.replace('_', ' ')} ({m.quantity > 0 ? `+${m.quantity}` : m.quantity})
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 flex justify-between">
                    <span>{m.performedBy}</span>
                    <span>{m.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
