import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Receipt, 
  ShoppingCart, 
  Wallet, 
  CreditCard, 
  QrCode, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  Plus, 
  ArrowRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { billingService } from '../../services/billingService';
import { useCompany } from '../../context/CompanyContext';
import { SalesOverviewChart } from '../dashboard/SalesOverviewChart';
import { MOCK_CHART_SALES } from '../../services/dbService';

export const BillingDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [metrics] = useState(() => billingService.getBillingDashboardMetrics());
  const [recentInvoices] = useState(() => billingService.getInvoices().slice(0, 6));

  const cards = [
    { title: "Today's Sales", value: `${symbol}${metrics.todaySalesTotal.toLocaleString()}`, sub: 'Net billed amount', icon: ShoppingCart, color: 'from-indigo-500 to-indigo-600' },
    { title: "Today's Bills", value: metrics.todayBillsCount.toLocaleString(), sub: 'Invoices checked out', icon: Receipt, color: 'from-emerald-500 to-teal-600' },
    { title: 'Average Bill Value', value: `${symbol}${metrics.avgBillValue.toLocaleString()}`, sub: 'Revenue per transaction', icon: Wallet, color: 'from-cyan-500 to-blue-600' },
    { title: 'Cash Collection', value: `${symbol}${metrics.cashCollectionTotal.toLocaleString()}`, sub: 'Cash drawer total', icon: Wallet, color: 'from-amber-500 to-orange-600' },
    { title: 'UPI Collection', value: `${symbol}${metrics.upiCollectionTotal.toLocaleString()}`, sub: 'Digital QR payments', icon: QrCode, color: 'from-purple-500 to-violet-600' },
    { title: 'Card Collection', value: `${symbol}${metrics.cardCollectionTotal.toLocaleString()}`, sub: 'POS card swipes', icon: CreditCard, color: 'from-blue-500 to-indigo-600' },
    { title: 'Pending Credit Dues', value: `${symbol}${metrics.pendingPaymentsTotal.toLocaleString()}`, sub: 'Open balance receivable', icon: AlertTriangle, color: 'from-rose-500 to-pink-600' },
    { title: 'Cancelled Bills', value: metrics.cancelledBillsCount, sub: 'Voided transactions', icon: XCircle, color: 'from-slate-600 to-slate-700' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Receipt className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Point of Sale (POS) & Billing Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Counter POS billing, barcode scanning, optical specs, A4/Thermal printing, and daily closing.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/billing/history')}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200"
          >
            Sales History
          </button>
          <button
            onClick={() => navigate('/billing/hold')}
            className="px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 font-bold text-xs flex items-center gap-1"
          >
            <Clock className="w-3.5 h-3.5" /> Hold Bills
          </button>
          <button
            onClick={() => navigate('/billing/quotations')}
            className="px-3.5 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800 font-bold text-xs flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" /> Quotations
          </button>
          <button
            onClick={() => navigate('/billing/pos')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 animate-pulse"
          >
            <Plus className="w-4 h-4" /> Open POS Terminal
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

      {/* Revenue Charts */}
      <SalesOverviewChart data={MOCK_CHART_SALES} />

      {/* Recent Checked-Out Bills */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recent Checked-Out Invoices
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Live POS checkout stream</p>
          </div>
          <button
            onClick={() => navigate('/billing/history')}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            View All 1,000 Invoices <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentInvoices.map((inv) => (
            <div
              key={inv.id}
              onClick={() => navigate('/billing/history')}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-indigo-500 cursor-pointer transition-all space-y-2"
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400">{inv.invoiceNo}</span>
                <span className="text-[10px] text-slate-400">{inv.date}</span>
              </div>
              <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{inv.customerName}</div>
              <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                <span className="text-slate-500">{inv.items.length} items • {inv.paymentMethod}</span>
                <span className="font-black text-slate-900 dark:text-white">{symbol}{inv.netTotal.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
