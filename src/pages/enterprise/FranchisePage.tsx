import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, ArrowLeft, Plus, X } from 'lucide-react';
import { enterpriseService } from '../../services/enterpriseService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { FranchiseEntity } from '../../types';

export const FranchisePage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [franchises, setFranchises] = useState<FranchiseEntity[]>(() => enterpriseService.getFranchises());
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [location, setLocation] = useState('');
  const [annualRevenue, setAnnualRevenue] = useState(5000000);
  const [royaltyPercentage, setRoyaltyPercentage] = useState(5.0);

  const handleCreateFranchise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !ownerName.trim()) return;

    const newFranchise = enterpriseService.createFranchise({
      name,
      ownerName,
      location: location || 'Commercial Street, Bengaluru',
      licenseNo: `FRAN-LIC-2026-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Active',
      annualRevenue,
      royaltyPercentage,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2029-12-31',
    });

    setFranchises([newFranchise, ...franchises]);
    setShowModal(false);
    setName('');
    setOwnerName('');
    success(`Franchise Agreement "${newFranchise.name}" created!`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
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
              <Award className="w-6 h-6 text-amber-600 dark:text-amber-400" /> Franchise Business Network Operations ({franchises.length})
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Franchise agreements, license validity, 5% royalty calculations, and franchisee store outlets.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Franchise
        </button>
      </div>

      <div className="space-y-4">
        {franchises.map((f) => (
          <div key={f.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 dark:text-white">{f.name}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-600">{f.status}</span>
            </div>
            <p className="text-xs text-slate-500">Owner: {f.ownerName} • Location: {f.location}</p>
            <div className="flex items-center justify-between pt-2 border-t text-xs font-mono">
              <span className="text-slate-400">Royalty Rate: {f.royaltyPercentage}%</span>
              <span className="font-bold text-emerald-600">Annual Revenue: {symbol}{(f.annualRevenue / 100000).toFixed(2)} Lakhs</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Franchise Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-600" /> Create Franchise Business Agreement
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateFranchise} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Franchise Outlet Name</label>
                <input type="text" required placeholder="e.g. Oviyam Optics Indiranagar Franchise" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold" />
              </div>

              <div>
                <label className="block font-semibold mb-1">Franchise Owner Name</label>
                <input type="text" required placeholder="e.g. Vikram Sharma" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
              </div>

              <div>
                <label className="block font-semibold mb-1">Store Location Address</label>
                <input type="text" placeholder="100ft Road, Indiranagar, Bengaluru" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Royalty %</label>
                  <input type="number" step="0.1" value={royaltyPercentage} onChange={(e) => setRoyaltyPercentage(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Est. Annual Rev (₹)</label>
                  <input type="number" value={annualRevenue} onChange={(e) => setAnnualRevenue(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 font-bold">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-amber-600 text-white font-bold shadow">
                  Save Franchise
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
