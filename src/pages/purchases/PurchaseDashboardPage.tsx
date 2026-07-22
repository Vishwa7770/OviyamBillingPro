import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Truck, 
  Clock, 
  CheckCircle2, 
  Wallet, 
  RotateCcw, 
  Boxes, 
  AlertTriangle, 
  Plus, 
  ArrowRight,
  TrendingUp,
  FileText,
  CreditCard
} from 'lucide-react';
import { purchaseService } from '../../services/purchaseService';
import { useCompany } from '../../context/CompanyContext';
import { SalesOverviewChart } from '../dashboard/SalesOverviewChart';
import { MOCK_CHART_SALES } from '../../services/dbService';

export const PurchaseDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [metrics] = useState(() => purchaseService.getPurchaseDashboardMetrics());
  const [recentPurchases] = useState(() => purchaseService.getPurchases().slice(0, 6));

  const cards = [
    { title: "Today's Inward Purchases", value: `${symbol}${metrics.todayPurchasesTotal.toLocaleString()}`, sub: 'GRN stock inward total', icon: ShoppingBag, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Monthly Purchase Volume', value: `${symbol}${metrics.monthlyPurchasesTotal.toLocaleString()}`, sub: 'Cumulative PO procurements', icon: Truck, color: 'from-emerald-500 to-teal-600' },
    { title: 'Pending Purchase Orders', value: metrics.pendingPurchaseOrdersCount, sub: 'Approved open POs awaiting GRN', icon: Clock, color: 'from-amber-500 to-orange-600' },
    { title: 'Received Purchase Orders', value: metrics.receivedOrdersCount, sub: 'Fully inwarded GRNs', icon: CheckCircle2, color: 'from-cyan-500 to-blue-600' },
    { title: 'Outstanding Payables', value: `${symbol}${metrics.outstandingPayablesTotal.toLocaleString()}`, sub: 'Open vendor balance due', icon: Wallet, color: 'from-rose-500 to-pink-600' },
    { title: 'Purchase Return Value', value: `${symbol}${metrics.purchaseReturnTotal.toLocaleString()}`, sub: 'Debit notes issued', icon: RotateCcw, color: 'from-purple-500 to-violet-600' },
    { title: 'Total Inventory Stock Value', value: `${symbol}${metrics.inventoryValuation.toLocaleString()}`, sub: 'Cost basis valuation', icon: Boxes, color: 'from-blue-500 to-indigo-600' },
    { title: 'Low Stock SKU Items', value: metrics.lowStockItemsCount, sub: 'Below reorder point', icon: AlertTriangle, color: 'from-slate-600 to-slate-700' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Purchase & Procurement Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            GRN Inward entries, Purchase Orders, supplier payables, and debit note returns.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/purchases/history')}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200"
          >
            Purchase Register
          </button>
          <button
            onClick={() => navigate('/purchases/orders')}
            className="px-3.5 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800 font-bold text-xs flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" /> Purchase Orders
          </button>
          <button
            onClick={() => navigate('/purchases/payments')}
            className="px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-bold text-xs flex items-center gap-1"
          >
            <CreditCard className="w-3.5 h-3.5" /> Supplier Payments
          </button>
          <button
            onClick={() => navigate('/purchases/new')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> New Purchase Entry
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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

      {/* Monthly Procurements Chart */}
      <SalesOverviewChart data={MOCK_CHART_SALES} />

      {/* Recent Inward GRNs */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recent Inward Purchase GRNs
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Stock inward receipts from primary distributors</p>
          </div>
          <button
            onClick={() => navigate('/purchases/history')}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            View All 2,000 Purchases <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentPurchases.map((pur) => (
            <div
              key={pur.id}
              onClick={() => navigate('/purchases/history')}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-indigo-500 cursor-pointer transition-all space-y-2"
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400">{pur.purchaseNo}</span>
                <span className="text-[10px] text-slate-400">{pur.date}</span>
              </div>
              <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{pur.supplierName}</div>
              <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                <span className="text-slate-500">{pur.items.length} items • {pur.warehouse}</span>
                <span className="font-black text-slate-900 dark:text-white">{symbol}{pur.netAmount.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
