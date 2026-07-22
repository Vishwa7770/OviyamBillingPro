import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Package, 
  Users, 
  Truck, 
  AlertTriangle, 
  Wallet, 
  CreditCard 
} from 'lucide-react';
import type { DashboardMetrics } from '../../types';
import { MetricCardSkeleton } from './SkeletonLoader';
import { useCompany } from '../../context/CompanyContext';

interface Props {
  metrics: DashboardMetrics;
  loading?: boolean;
}

export const DashboardMetricsCards: React.FC<Props> = ({ metrics, loading }) => {
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <MetricCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Today's Sales",
      value: `${symbol}${metrics.todaySales.toLocaleString()}`,
      change: `${metrics.todaySalesChange > 0 ? '+' : ''}${metrics.todaySalesChange}%`,
      isPositive: metrics.todaySalesChange >= 0,
      sub: 'vs yesterday',
      icon: ShoppingBag,
      color: 'from-indigo-500 to-indigo-600',
      shadow: 'shadow-indigo-500/20',
    },
    {
      title: 'Monthly Sales',
      value: `${symbol}${metrics.monthlySales.toLocaleString()}`,
      change: `${metrics.monthlySalesChange > 0 ? '+' : ''}${metrics.monthlySalesChange}%`,
      isPositive: metrics.monthlySalesChange >= 0,
      sub: 'vs last month',
      icon: DollarSign,
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/20',
    },
    {
      title: 'Total Revenue',
      value: `${symbol}${metrics.revenue.toLocaleString()}`,
      change: '+12.4%',
      isPositive: true,
      sub: 'gross earnings',
      icon: Wallet,
      color: 'from-cyan-500 to-blue-600',
      shadow: 'shadow-cyan-500/20',
    },
    {
      title: 'Total Expenses',
      value: `${symbol}${metrics.expenses.toLocaleString()}`,
      change: '-3.1%',
      isPositive: true,
      sub: 'operating cost',
      icon: CreditCard,
      color: 'from-purple-500 to-violet-600',
      shadow: 'shadow-purple-500/20',
    },
    {
      title: 'Total Products',
      value: metrics.totalProducts.toLocaleString(),
      change: '+42 new',
      isPositive: true,
      sub: 'in catalog',
      icon: Package,
      color: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/20',
    },
    {
      title: 'Customers',
      value: metrics.totalCustomers.toLocaleString(),
      change: '+18 this week',
      isPositive: true,
      sub: 'registered buyers',
      icon: Users,
      color: 'from-sky-500 to-blue-600',
      shadow: 'shadow-sky-500/20',
    },
    {
      title: 'Suppliers',
      value: metrics.totalSuppliers.toLocaleString(),
      change: 'Active',
      isPositive: true,
      sub: 'vendor network',
      icon: Truck,
      color: 'from-slate-600 to-slate-800',
      shadow: 'shadow-slate-500/20',
    },
    {
      title: 'Low Stock Alert',
      value: metrics.lowStockCount.toLocaleString(),
      change: 'Action needed',
      isPositive: false,
      sub: 'below reorder point',
      icon: AlertTriangle,
      color: 'from-rose-500 to-pink-600',
      shadow: 'shadow-rose-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
      {cards.map((c, idx) => {
        const Icon = c.icon;
        return (
          <div
            key={idx}
            className="group relative p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 overflow-hidden"
          >
            {/* Ambient Backlight */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${c.color} opacity-5 group-hover:opacity-15 rounded-full blur-xl transition-opacity pointer-events-none`} />

            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {c.title}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">
                  {c.value}
                </h3>
              </div>
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${c.color} text-white shadow-md ${c.shadow} transform group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-slate-800/80">
              <span className={`font-bold flex items-center gap-1 ${c.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {c.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {c.change}
              </span>
              <span className="text-slate-400 dark:text-slate-500 text-[11px] font-medium">{c.sub}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
