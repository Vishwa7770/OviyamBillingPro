import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Receipt, 
  Landmark, 
  Boxes, 
  Printer, 
  Store, 
  Database, 
  Info, 
  ArrowRight,
  Settings
} from 'lucide-react';

export const SettingsHubPage: React.FC = () => {
  const navigate = useNavigate();

  const categories = [
    { title: 'Company Profile & Identity', desc: 'Logo, Business Name, GSTIN, Address, Phone, Email & Currency', icon: Building2, path: '/settings/company', color: 'text-indigo-600 dark:text-cyan-400' },
    { title: 'Billing & Invoice Formatting', desc: 'Invoice prefixes (INV-), quotation format, terms & conditions footer', icon: Receipt, path: '/settings/billing', color: 'text-emerald-600' },
    { title: 'GST & Tax Configuration', desc: 'GSTIN, default tax rates (5%, 12%, 18%, 28%), CGST/SGST/IGST breakdown', icon: Landmark, path: '/settings/gst', color: 'text-cyan-600 dark:text-cyan-400' },
    { title: 'Inventory & Stock Rules', desc: 'Default warehouse, negative stock rules, auto-barcodes & expiry alerts', icon: Boxes, path: '/settings/inventory', color: 'text-purple-600 dark:text-purple-400' },
    { title: 'Printer & Hardware Profiles', desc: 'A4 Laser, 80mm Thermal POS printer, barcode label printer, auto-print', icon: Printer, path: '/settings/printer', color: 'text-amber-600' },
    { title: 'Branch Store Locations', desc: 'Multi-location store outlets, branch manager assignments, and tax tags', icon: Store, path: '/settings/branches', color: 'text-blue-600' },
    { title: 'Security & Database Backup', desc: 'Download manual JSON database backup, reset demo data, audit log link', icon: Database, path: '/settings/security', color: 'text-rose-600' },
    { title: 'License & System Information', desc: 'Oviyam Billing Pro v2.4.0, build specs, license key, and support info', icon: Info, path: '/settings/about', color: 'text-slate-600 dark:text-slate-400' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> System Settings & Enterprise Administration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Configure business profile, tax rules, invoice formats, printer profiles, and multi-branch settings.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div
              key={idx}
              onClick={() => navigate(cat.path)}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500 cursor-pointer transition-all space-y-3 group flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 w-fit">
                  <Icon className={`w-6 h-6 ${cat.color}`} />
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              <div className="pt-2 flex items-center text-xs font-bold text-indigo-600 dark:text-cyan-400 gap-1 opacity-80 group-hover:opacity-100">
                Configure Settings <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
