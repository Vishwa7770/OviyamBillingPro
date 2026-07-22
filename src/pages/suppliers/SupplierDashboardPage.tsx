import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Truck, 
  UserCheck, 
  AlertCircle, 
  ShoppingBag, 
  Wallet, 
  UserPlus, 
  Plus, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { supplierService } from '../../services/supplierService';
import { useCompany } from '../../context/CompanyContext';
import { SalesOverviewChart } from '../dashboard/SalesOverviewChart';
import { MOCK_CHART_SALES } from '../../services/dbService';

export const SupplierDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [metrics] = useState(() => supplierService.getSupplierDashboardMetrics());
  const [suppliers] = useState(() => supplierService.getSuppliers().slice(0, 6));

  const cards = [
    { title: 'Total Suppliers', value: metrics.totalSuppliers.toLocaleString(), sub: 'Registered vendor accounts', icon: Truck, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Active Suppliers', value: metrics.activeSuppliers.toLocaleString(), sub: 'Operational vendors', icon: UserCheck, color: 'from-emerald-500 to-teal-600' },
    { title: 'Pending Payables Accounts', value: metrics.pendingPaymentsCount, sub: 'Vendors with open payables', icon: AlertCircle, color: 'from-amber-500 to-orange-600' },
    { title: 'Total Purchases', value: `${symbol}${metrics.purchaseValueTotal.toLocaleString()}`, sub: 'Cumulative PO inwards', icon: ShoppingBag, color: 'from-cyan-500 to-blue-600' },
    { title: 'Outstanding Payables', value: `${symbol}${metrics.outstandingPayablesTotal.toLocaleString()}`, sub: 'Open vendor balance due', icon: Wallet, color: 'from-rose-500 to-pink-600' },
    { title: 'New This Month', value: metrics.newSuppliersThisMonth, sub: 'Onboarded vendors', icon: UserPlus, color: 'from-purple-500 to-violet-600' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Truck className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Supplier & Vendor Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Vendor master, payables balances, purchase GRNs, and bank transfer ledgers.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/suppliers/list')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200"
          >
            Vendor Directory
          </button>
          <button
            onClick={() => navigate('/suppliers/new')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Vendor
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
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

      {/* Purchase Trend Chart */}
      <SalesOverviewChart data={MOCK_CHART_SALES} />

      {/* Vendors Overview Grid */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Key Manufacturer Distributors
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Primary commercial supply partners</p>
          </div>
          <button
            onClick={() => navigate('/suppliers/list')}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            View All Vendors <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {suppliers.map((s) => (
            <div
              key={s.id}
              onClick={() => navigate(`/suppliers/${s.id}`)}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-indigo-500 cursor-pointer transition-all flex items-start gap-3"
            >
              <img src={s.logoUrl} alt={s.companyName} className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{s.companyName}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">Contact: {s.contactPerson}</div>
                <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex justify-between items-center text-[11px]">
                  <span className="text-slate-500">Payable:</span>
                  <span className="font-extrabold text-rose-600 dark:text-rose-400">{symbol}{s.outstandingPayable.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
