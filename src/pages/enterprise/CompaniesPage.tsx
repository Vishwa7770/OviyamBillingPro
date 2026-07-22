import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, ArrowLeft, Plus, X } from 'lucide-react';
import { enterpriseService } from '../../services/enterpriseService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { CompanyEntity } from '../../types';

export const CompaniesPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [companies, setCompanies] = useState<CompanyEntity[]>(() => enterpriseService.getCompanies());
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [phone, setPhone] = useState('');

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newCompany = enterpriseService.createCompany({
      name,
      businessName: businessName || `${name} Group`,
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      gstNumber: gstNumber || 'GSTIN29AAACO1234A1Z5',
      panNumber: 'ABCDE1234F',
      regNumber: 'U72200KA2025PTC100000',
      address: 'Corporate Park',
      city,
      state: 'Karnataka',
      country: 'India',
      pincode: '560001',
      phone: phone || '9876543210',
      email: `info@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      website: 'https://oviyamtech.com',
      currency: symbol,
      financialYear: '2025-2026',
      status: 'active',
    });

    setCompanies([newCompany, ...companies]);
    setShowModal(false);
    setName('');
    setBusinessName('');
    success(`Holding Company "${newCompany.name}" created successfully!`);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/enterprise')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Building2 className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Multi-Company Corporate Entities ({companies.length})
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Corporate holding entities with GSTIN, PAN, tax profile, and currency settings.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Company
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {companies.map((c) => (
          <div key={c.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-3">
            <div className="flex items-center gap-3">
              <img src={c.logoUrl} alt={c.name} className="w-12 h-12 rounded-xl object-cover border" />
              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">{c.name}</div>
                <div className="text-[10px] text-indigo-600 dark:text-cyan-400 font-mono font-bold">{c.code} • GSTIN: {c.gstNumber}</div>
              </div>
            </div>

            <div className="text-xs text-slate-500">{c.address}, {c.city}</div>
            <div className="flex items-center justify-between pt-2 border-t text-xs font-mono">
              <span className="text-slate-400">Total Outlets: {c.branchCount} Branches</span>
              <span className="font-bold text-slate-900 dark:text-white">{symbol}{(c.totalRevenue / 100000).toFixed(2)} Lakhs</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Company Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" /> Create Corporate Holding Company
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCompany} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Company Legal Name</label>
                <input type="text" required placeholder="e.g. Oviyam Surgical Optics Pvt Ltd" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold" />
              </div>

              <div>
                <label className="block font-semibold mb-1">Trade Business Name</label>
                <input type="text" placeholder="e.g. Oviyam Optics Group" value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
              </div>

              <div>
                <label className="block font-semibold mb-1">GSTIN Number</label>
                <input type="text" placeholder="29AAACO1234A1Z5" value={gstNumber} onChange={(e) => setGstNumber(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono uppercase" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">City</label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Phone</label>
                  <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 font-bold">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold shadow">
                  Save Company
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
