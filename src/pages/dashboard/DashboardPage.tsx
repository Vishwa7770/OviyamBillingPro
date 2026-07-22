import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import { dbService, MOCK_CHART_SALES, MOCK_CATEGORY_DISTRIBUTION } from '../../services/dbService';
import { DashboardMetricsCards } from './DashboardMetricsCards';
import { SalesOverviewChart } from './SalesOverviewChart';
import { RevenueChart } from './RevenueChart';
import { InventoryOverviewChart } from './InventoryOverviewChart';
import { RecentActivityWidget } from './RecentActivityWidget';
import { RecentBillsWidget } from './RecentBillsWidget';
import { Sparkles, Calendar, Download, RefreshCw } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { company } = useCompany();
  const { success } = useToast();

  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(() => dbService.getDashboardMetrics());
  const [recentBills, setRecentBills] = useState(() => dbService.getRecentBills());
  const [activities, setActivities] = useState(() => dbService.getActivities());

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setMetrics(dbService.getDashboardMetrics());
    setRecentBills(dbService.getRecentBills());
    setActivities(dbService.getActivities());
    setTimeout(() => setLoading(false), 300);
  };

  const handleExportReport = () => {
    const dateStr = new Date().toISOString().split('T')[0];
    const headers = ['Metric', 'Value'];
    const rows = [
      ['Today Sales', metrics.todaySales],
      ['Monthly Sales', metrics.monthlySales],
      ['Total Products', metrics.totalProducts],
      ['Total Customers', metrics.totalCustomers],
      ['Total Suppliers', metrics.totalSuppliers],
      ['Low Stock SKUs', metrics.lowStockCount],
      ['Gross Revenue', metrics.revenue],
      ['Operating Expenses', metrics.expenses],
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = `${company.name.replace(/[^a-z0-9]/gi, '_')}_Executive_Dashboard_${dateStr}.csv`;
    link.click();
    success('Executive Dashboard summary report exported to CSV successfully!');
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Banner / Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900 via-slate-900 to-slate-950 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden border border-indigo-500/20">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-1">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Welcome back, {user?.name}</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {user?.role}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">
            {company.name} Executive Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time business insights, daily turnover, and operational health overview.
          </p>
        </div>

        <div className="flex items-center gap-2 relative z-10 shrink-0">
          <button
            onClick={handleRefresh}
            className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
            title="Refresh Data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <div className="px-3 py-2 rounded-xl bg-slate-800/80 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>
          <button
            onClick={handleExportReport}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-lg shadow-indigo-600/30"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <DashboardMetricsCards metrics={metrics} loading={loading} />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesOverviewChart data={MOCK_CHART_SALES} />
        </div>
        <div>
          <InventoryOverviewChart data={MOCK_CATEGORY_DISTRIBUTION} />
        </div>
      </div>

      {/* Financial Bar & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={MOCK_CHART_SALES} />
        </div>
        <div>
          <RecentActivityWidget activities={activities} />
        </div>
      </div>

      {/* Recent Bills Data Table */}
      <RecentBillsWidget bills={recentBills} />
    </div>
  );
};
