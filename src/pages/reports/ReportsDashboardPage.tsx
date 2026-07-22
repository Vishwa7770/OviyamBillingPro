import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  TrendingUp, 
  Wallet, 
  FileText, 
  Landmark, 
  Users, 
  Truck, 
  Boxes, 
  ShoppingBag, 
  Receipt,
  Printer,
  Calendar
} from 'lucide-react';

import { reportsService } from '../../services/reportsService';
import { useCompany } from '../../context/CompanyContext';
import { SalesOverviewChart } from '../dashboard/SalesOverviewChart';
import type { ReportDateRange } from '../../types';

export const ReportsDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [dateRange, setDateRange] = useState<ReportDateRange>('This Month');
  const [metrics] = useState(() => reportsService.getExecutiveMetrics());
  const [chartData] = useState(() => reportsService.getMonthlyComparisonChart());

  const cards = [
    { title: "Today's Gross Sales", value: `${symbol}${metrics.todaySalesTotal.toLocaleString()}`, sub: 'Billed invoices sum', icon: Receipt, color: 'from-indigo-500 to-indigo-600', path: '/reports/sales' },
    { title: 'Monthly Sales Revenue', value: `${symbol}${metrics.monthlySalesTotal.toLocaleString()}`, sub: 'Cumulative monthly sales', icon: TrendingUp, color: 'from-emerald-500 to-teal-600', path: '/reports/sales' },
    { title: 'Estimated Net Profit', value: `${symbol}${metrics.netProfitTotal.toLocaleString()}`, sub: 'After OPEX deduction', icon: Wallet, color: 'from-cyan-500 to-blue-600', path: '/reports/financial' },
    { title: 'Gross Profit Margin', value: `${symbol}${metrics.grossProfitTotal.toLocaleString()}`, sub: 'Sales minus COGS basis', icon: BarChart3, color: 'from-purple-500 to-violet-600', path: '/reports/financial' },
    { title: 'Total Purchase Spend', value: `${symbol}${metrics.purchaseCostTotal.toLocaleString()}`, sub: 'Vendor inward GRNs', icon: ShoppingBag, color: 'from-amber-500 to-orange-600', path: '/reports/purchases' },
    { title: 'Inventory Stock Value', value: `${symbol}${metrics.inventoryValuation.toLocaleString()}`, sub: 'Cost valuation basis', icon: Boxes, color: 'from-blue-500 to-indigo-600', path: '/reports/inventory' },
    { title: 'Outstanding Receivables', value: `${symbol}${metrics.outstandingReceivables.toLocaleString()}`, sub: 'Due from customers', icon: Users, color: 'from-rose-500 to-pink-600', path: '/reports/crm' },
    { title: 'Outstanding Payables', value: `${symbol}${metrics.outstandingPayables.toLocaleString()}`, sub: 'Due to suppliers', icon: Truck, color: 'from-slate-600 to-slate-700', path: '/reports/crm' },
    { title: 'GST Collected (Outward)', value: `${symbol}${metrics.gstCollectedTotal.toLocaleString()}`, sub: 'CGST + SGST Output', icon: Landmark, color: 'from-teal-500 to-emerald-600', path: '/reports/gst' },
    { title: 'GST Paid (Input Tax)', value: `${symbol}${metrics.gstPaidTotal.toLocaleString()}`, sub: 'ITC Credit Input', icon: FileText, color: 'from-indigo-600 to-purple-600', path: '/reports/gst' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Executive Business Intelligence Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Cross-module financial analytics, GST tax returns, sales performance, and inventory valuation.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as ReportDateRange)}
              className="bg-transparent text-slate-900 dark:text-white focus:outline-none"
            >
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
              <option value="This Quarter">This Quarter</option>
              <option value="This Year">This Year</option>
            </select>
          </div>

          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print BI Dashboard
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <div
              key={idx}
              onClick={() => navigate(c.path)}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl cursor-pointer transition-all space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{c.title}</span>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${c.color} text-white shadow`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white font-mono">{c.value}</div>
              <div className="text-[10px] text-slate-400 font-medium">{c.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Main Revenue Chart */}
      <SalesOverviewChart data={chartData} />

      {/* Quick Report Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          onClick={() => navigate('/reports/sales')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-indigo-500 cursor-pointer transition-all space-y-2"
        >
          <div className="flex items-center gap-3">
            <Receipt className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Sales & Revenue Reports</h3>
          </div>
          <p className="text-xs text-slate-500">Itemized sales by product, category, brand, customer & employee performance.</p>
        </div>

        <div
          onClick={() => navigate('/reports/financial')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-emerald-500 cursor-pointer transition-all space-y-2"
        >
          <div className="flex items-center gap-3">
            <Wallet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Financial P&L Statements</h3>
          </div>
          <p className="text-xs text-slate-500">Gross profit margins, operating expenses, net profit, and cash flow analysis.</p>
        </div>

        <div
          onClick={() => navigate('/reports/gst')}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-cyan-500 cursor-pointer transition-all space-y-2"
        >
          <div className="flex items-center gap-3">
            <Landmark className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">GST Filing & Tax Returns</h3>
          </div>
          <p className="text-xs text-slate-500">GSTR-1, GSTR-3B summaries, CGST/SGST/IGST breakdown, and HSN tax register.</p>
        </div>
      </div>
    </div>
  );
};
