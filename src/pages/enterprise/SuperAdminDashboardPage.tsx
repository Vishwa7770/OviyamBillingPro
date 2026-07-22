import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Store, 
  Users, 
  Boxes, 
  CreditCard, 
  TrendingUp, 
  Landmark, 
  ArrowRight,
  RefreshCcw,
  Award
} from 'lucide-react';
import { enterpriseService } from '../../services/enterpriseService';
import { useCompany } from '../../context/CompanyContext';

export const SuperAdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [metrics] = useState(() => enterpriseService.getEnterpriseMetrics());
  const [branches] = useState(() => enterpriseService.getBranches().slice(0, 6));

  const cards = [
    { title: 'Total Holding Companies', value: metrics.totalCompaniesCount, sub: 'Active corporate entities', icon: Building2, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Total Store Branches', value: metrics.totalBranchesCount, sub: 'Outlets across 10 cities', icon: Store, color: 'from-cyan-500 to-blue-600' },
    { title: 'Enterprise Workforce', value: metrics.totalEmployeesCount, sub: '500 active staff members', icon: Users, color: 'from-emerald-500 to-teal-600' },
    { title: 'Global Customer Base', value: metrics.totalCustomersCount, sub: '5,000 registered buyers', icon: Users, color: 'from-purple-500 to-violet-600' },
    { title: 'Consolidated Revenue', value: `${symbol}${(metrics.totalEnterpriseRevenue / 100000).toFixed(2)} L`, sub: 'Gross group turnover', icon: TrendingUp, color: 'from-blue-500 to-indigo-600' },
    { title: 'Group Procurement Cost', value: `${symbol}${(metrics.totalPurchasesCost / 100000).toFixed(2)} L`, sub: '50 outlets inwarding', icon: CreditCard, color: 'from-amber-500 to-orange-600' },
    { title: 'Overall Inventory Value', value: `${symbol}${(metrics.overallInventoryValuation / 100000).toFixed(2)} L`, sub: 'Stock valuation (cost basis)', icon: Boxes, color: 'from-teal-500 to-emerald-600' },
    { title: 'Outstanding Receivables', value: `${symbol}${(metrics.totalReceivables / 100000).toFixed(2)} L`, sub: 'Branch customer ledgers', icon: Landmark, color: 'from-rose-500 to-pink-600' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Super Admin Enterprise ERP Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Multi-company corporate holdco, 50-branch network, inter-branch stock transfers, and franchise performance.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/enterprise/companies')}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Building2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> 10 Companies
          </button>
          <button
            onClick={() => navigate('/enterprise/transfers')}
            className="px-3.5 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800 font-bold text-xs flex items-center gap-1.5"
          >
            <RefreshCcw className="w-4 h-4" /> Stock Transfers
          </button>
          <button
            onClick={() => navigate('/enterprise/franchise')}
            className="px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 font-bold text-xs flex items-center gap-1.5"
          >
            <Award className="w-4 h-4" /> Franchises
          </button>
          <button
            onClick={() => navigate('/enterprise/branches')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Store className="w-4 h-4" /> 50 Branches Network
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{c.title}</span>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${c.color} text-white shadow`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-1 font-mono">{c.value}</div>
              <div className="text-[10px] text-slate-400 font-medium">{c.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Top Performing Branches Grid */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Store className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Active Branch Store Network Leaderboard
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Branch sales performance, store manager assignments, and stock valuation</p>
          </div>
          <button
            onClick={() => navigate('/enterprise/branches')}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            View All 50 Outlets <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {branches.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 dark:text-white truncate max-w-[180px]">{b.name}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-cyan-400">
                  {b.code}
                </span>
              </div>
              <div className="text-[10px] text-slate-400">{b.companyName}</div>
              <div className="flex items-center justify-between pt-2 border-t text-xs font-mono">
                <span className="text-slate-500">Today Sales:</span>
                <span className="font-bold text-emerald-600">{symbol}{b.salesToday.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
