import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Landmark } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';

export const GSTSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { company, settings, updateCompany, updateSettings } = useCompany();
  const { success } = useToast();

  const [gstin, setGstin] = useState(company.taxId || 'GSTIN29AAACO0000A1Z5');
  const [defaultTaxRate, setDefaultTaxRate] = useState(settings.defaultTaxRate || 18);

  const taxSlabs = [
    { name: '0% Exempted', cgst: '0%', sgst: '0%', igst: '0%' },
    { name: '5% Reduced GST', cgst: '2.5%', sgst: '2.5%', igst: '5%' },
    { name: '12% Standard GST', cgst: '6%', sgst: '6%', igst: '12%' },
    { name: '18% Default Business GST', cgst: '9%', sgst: '9%', igst: '18%' },
    { name: '28% Luxury Tax GST', cgst: '14%', sgst: '14%', igst: '28%' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompany({ taxId: gstin });
    updateSettings({ defaultTaxRate });
    success('GST & Tax configuration updated!');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/settings')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Landmark className="w-6 h-6 text-cyan-600 dark:text-cyan-400" /> GST & Tax Configuration
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Set business GSTIN registration, default tax rate, and CGST/SGST/IGST tax slabs.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Company GSTIN Number</label>
            <input
              type="text"
              required
              value={gstin}
              onChange={(e) => setGstin(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold text-cyan-600 dark:text-cyan-400"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Default GST Rate (%)</label>
            <select
              value={defaultTaxRate}
              onChange={(e) => setDefaultTaxRate(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
            >
              <option value={0}>0% (Exempt)</option>
              <option value={5}>5% GST</option>
              <option value={12}>12% GST</option>
              <option value={18}>18% GST (Default)</option>
              <option value={28}>28% GST</option>
            </select>
          </div>
        </div>

        <div className="pt-2">
          <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">Active GST Tax Slabs Matrix</h4>
          <div className="rounded-xl border overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500">
                <tr>
                  <th className="py-2.5 px-3">Tax Slab Name</th>
                  <th className="py-2.5 px-3">CGST</th>
                  <th className="py-2.5 px-3">SGST</th>
                  <th className="py-2.5 px-3">IGST</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {taxSlabs.map((s, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 px-3 font-bold">{s.name}</td>
                    <td className="py-2.5 px-3 font-mono">{s.cgst}</td>
                    <td className="py-2.5 px-3 font-mono">{s.sgst}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-cyan-600">{s.igst}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-cyan-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Save GST Settings
          </button>
        </div>
      </form>
    </div>
  );
};
