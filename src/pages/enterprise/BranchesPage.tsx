import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, ArrowLeft, Search, Download, Printer, Plus, X } from 'lucide-react';
import { enterpriseService } from '../../services/enterpriseService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { BranchEntity } from '../../types';

export const BranchesPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [branches, setBranches] = useState<BranchEntity[]>(() => enterpriseService.getBranches());
  const [companies] = useState(() => enterpriseService.getCompanies());
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  // New Branch Form State
  const [branchName, setBranchName] = useState('');
  const [companyId, setCompanyId] = useState(companies[0]?.id || 'comp_1');
  const [manager, setManager] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [printerProfile, setPrinterProfile] = useState<'A4' | '80mm Thermal' | '58mm Thermal'>('80mm Thermal');

  const filteredBranches = branches.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.code.toLowerCase().includes(search.toLowerCase()) ||
    b.companyName.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branchName.trim() || !manager.trim()) return;

    const selectedComp = companies.find(c => c.id === companyId) || companies[0];

    const newBranch = enterpriseService.createBranch({
      companyId: selectedComp.id,
      companyName: selectedComp.name,
      name: branchName,
      manager,
      phone: phone || '9876543210',
      email: email || 'branch@oviyam.com',
      address: 'Commercial Street',
      city,
      state: 'Karnataka',
      pincode: '560001',
      gstNumber: selectedComp.gstNumber,
      warehouse: `WH-${branchName.substring(0, 3).toUpperCase()}`,
      printerProfile,
      status: 'active',
    });

    setBranches([newBranch, ...branches]);
    setShowModal(false);
    setBranchName('');
    setManager('');
    success(`Branch "${newBranch.name}" created successfully!`);
  };

  const handleExportCSV = () => {
    const headers = ['Branch Code', 'Branch Name', 'Parent Company', 'Manager', 'City', 'Printer', 'Status'];
    const rows = filteredBranches.map((b) => [
      b.code,
      `"${b.name}"`,
      `"${b.companyName}"`,
      `"${b.manager}"`,
      b.city,
      b.printerProfile,
      b.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = `Oviyam_Branches_Directory_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    success('Branches directory exported to CSV');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/enterprise')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Store className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Store Outlets Network Directory ({branches.length})
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Multi-branch store outlets, manager assignments, warehouses, and printer profiles.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Branch
          </button>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search branch name, code, company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b text-[11px] font-bold text-slate-500 uppercase">
              <tr>
                <th className="py-3 px-4">Branch Code</th>
                <th className="py-3 px-3">Branch Outlet Name</th>
                <th className="py-3 px-3">Parent Company</th>
                <th className="py-3 px-3">Branch Manager</th>
                <th className="py-3 px-3 text-right">Today Sales</th>
                <th className="py-3 px-3 text-right">Stock Valuation</th>
                <th className="py-3 px-4">Printer Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredBranches.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-mono font-bold text-indigo-600 dark:text-cyan-400">{b.code}</td>
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{b.name}</td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{b.companyName}</td>
                  <td className="py-3 px-3 text-slate-500">{b.manager}</td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-emerald-600">{symbol}{b.salesToday.toLocaleString()}</td>
                  <td className="py-3 px-3 text-right font-mono text-slate-900 dark:text-white">{symbol}{b.inventoryValuation.toLocaleString()}</td>
                  <td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">{b.printerProfile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Branch Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Store className="w-5 h-5 text-indigo-600" /> Create New Store Branch
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBranch} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Parent Holding Company</label>
                <select value={companyId} onChange={(e) => setCompanyId(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold">
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Branch Name</label>
                <input type="text" required placeholder="e.g. Indiranagar Retail Store" value={branchName} onChange={(e) => setBranchName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold" />
              </div>

              <div>
                <label className="block font-semibold mb-1">Branch Manager</label>
                <input type="text" required placeholder="e.g. Suresh Kumar" value={manager} onChange={(e) => setManager(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Phone</label>
                  <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">City</label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Email Address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
              </div>

              <div>
                <label className="block font-semibold mb-1">Printer Profile</label>
                <select value={printerProfile} onChange={(e) => setPrinterProfile(e.target.value as any)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold">
                  <option value="80mm Thermal">80mm Thermal POS Printer</option>
                  <option value="58mm Thermal">58mm Mobile Thermal Printer</option>
                  <option value="A4">A4 Laser Office Printer</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 font-bold">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold shadow">
                  Save Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
