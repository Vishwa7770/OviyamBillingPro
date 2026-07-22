import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  DollarSign, 
  FolderTree, 
  Award, 
  Plus, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { productService } from '../../services/productService';
import { InventoryOverviewChart } from '../dashboard/InventoryOverviewChart';
import { useCompany } from '../../context/CompanyContext';

export const ProductDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [metrics] = useState(() => productService.getProductDashboardMetrics());
  const [categoriesDistribution] = useState(() => productService.getCategoryDistribution());
  const [recentProducts] = useState(() => productService.getProducts().slice(0, 6));

  const cards = [
    { title: 'Total Products', value: metrics.totalProducts, sub: 'In catalog master', icon: Package, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Active Products', value: metrics.activeProducts, sub: 'Listed for sale', icon: CheckCircle2, color: 'from-emerald-500 to-teal-600' },
    { title: 'Out of Stock', value: metrics.outOfStock, sub: 'Immediate restock required', icon: AlertCircle, color: 'from-rose-500 to-pink-600' },
    { title: 'Low Stock Alert', value: metrics.lowStock, sub: 'Below reorder point', icon: AlertTriangle, color: 'from-amber-500 to-orange-600' },
    { title: 'Inventory Value', value: `${symbol}${metrics.inventoryValue.toLocaleString()}`, sub: 'At purchase cost', icon: DollarSign, color: 'from-cyan-500 to-blue-600' },
    { title: 'Total Categories', value: metrics.totalCategories, sub: 'Organized taxonomy', icon: FolderTree, color: 'from-purple-500 to-violet-600' },
    { title: 'Total Brands', value: metrics.totalBrands, sub: 'Registered vendors', icon: Award, color: 'from-slate-600 to-slate-800' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Package className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Product Executive Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Catalog metrics, stock valuations, brand distributions, and quick actions.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => navigate('/products/list')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Product Catalog Table
          </button>
          <button
            onClick={() => navigate('/products/new')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" /> Add New Product
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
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

      {/* Category Breakdown & Recently Added Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <InventoryOverviewChart data={categoriesDistribution} />
        </div>

        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recently Added Products
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Latest additions to master catalog</p>
            </div>
            <button
              onClick={() => navigate('/products/list')}
              className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase">
                  <th className="pb-2 pr-3">Product</th>
                  <th className="pb-2 px-3">Category</th>
                  <th className="pb-2 px-3">Selling Price</th>
                  <th className="pb-2 px-3">Stock</th>
                  <th className="pb-2 pl-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 pr-3 flex items-center gap-2.5">
                      <img src={p.imageUrl} alt={p.name} className="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-slate-700" />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white truncate max-w-[180px]">{p.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{p.code}</div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">{p.categoryName}</td>
                    <td className="py-2.5 px-3 font-extrabold text-slate-900 dark:text-white">{symbol}{p.sellingPrice.toLocaleString()}</td>
                    <td className="py-2.5 px-3">
                      <span className={`font-bold ${p.currentStock === 0 ? 'text-rose-500' : p.currentStock <= p.minStock ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {p.currentStock} {p.unit}
                      </span>
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${p.status === 'active' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
