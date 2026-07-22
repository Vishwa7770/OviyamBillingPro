import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  UserPlus, 
  Crown, 
  AlertCircle, 
  Wallet, 
  Plus, 
  ArrowRight,
  MapPin,
  TrendingUp
} from 'lucide-react';
import { customerService } from '../../services/customerService';
import { useCompany } from '../../context/CompanyContext';
import { InventoryOverviewChart } from '../dashboard/InventoryOverviewChart';
import { SalesOverviewChart } from '../dashboard/SalesOverviewChart';
import { MOCK_CHART_SALES } from '../../services/dbService';

export const CustomerDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [metrics] = useState(() => customerService.getCustomerDashboardMetrics());
  const [locations] = useState(() => customerService.getLocationDistribution());
  const [topCustomers] = useState(() => customerService.getCustomers().slice(0, 6));

  const cards = [
    { title: 'Total Customers', value: metrics.totalCustomers.toLocaleString(), sub: 'Registered CRM accounts', icon: Users, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Active Customers', value: metrics.activeCustomers.toLocaleString(), sub: 'Frequent buyers', icon: UserCheck, color: 'from-emerald-500 to-teal-600' },
    { title: 'New This Month', value: metrics.newThisMonth, sub: 'Fresh registrations', icon: UserPlus, color: 'from-cyan-500 to-blue-600' },
    { title: 'Premium VIP Clients', value: metrics.premiumCustomers, sub: 'Tier 1 business buyers', icon: Crown, color: 'from-purple-500 to-violet-600' },
    { title: 'Due Balance Accounts', value: metrics.dueBalanceCustomers, sub: 'Accounts with receivables', icon: AlertCircle, color: 'from-amber-500 to-orange-600' },
    { title: 'Total Receivable', value: `${symbol}${metrics.totalReceivable.toLocaleString()}`, sub: 'Outstanding dues balance', icon: Wallet, color: 'from-rose-500 to-pink-600' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Customer Relationship Management (CRM)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Client directory, receivables, credit limits, growth trends, and follow-ups.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={() => navigate('/customers/list')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200"
          >
            Customer Directory
          </button>
          <button
            onClick={() => navigate('/customers/followups')}
            className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 font-bold text-xs"
          >
            Follow-up Reminders
          </button>
          <button
            onClick={() => navigate('/customers/new')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Customer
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

      {/* Growth Trend & Demographics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesOverviewChart data={MOCK_CHART_SALES} />
        </div>
        <div>
          <InventoryOverviewChart data={locations} />
        </div>
      </div>

      {/* Top Customer Accounts */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Top Revenue Clients
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Clients with highest cumulative transaction volume</p>
          </div>
          <button
            onClick={() => navigate('/customers/list')}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            View All 500 Clients <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topCustomers.map((c) => (
            <div
              key={c.id}
              onClick={() => navigate(`/customers/${c.id}`)}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-indigo-500 cursor-pointer transition-all flex items-start gap-3"
            >
              <img src={c.photoUrl} alt={c.name} className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-indigo-500/20" />
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{c.name}</div>
                <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3" /> {c.city}, {c.state}
                </div>
                <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex justify-between items-center text-[11px]">
                  <span className="text-slate-500">Purchases:</span>
                  <span className="font-extrabold text-indigo-600 dark:text-cyan-400">{symbol}{c.totalPurchases.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
