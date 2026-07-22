import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, ArrowLeft, Plus } from 'lucide-react';
import type { Branch } from '../../types';

const INITIAL_BRANCHES: Branch[] = [
  { id: 'br_1', name: 'HQ Main Store', code: 'BR-01', address: '42 MG Road, Business District', phone: '9876543210', email: 'hq@oviyam.com', manager: 'Rohan Deshmukh', status: 'active' },
  { id: 'br_2', name: 'Koramangala Retail Outlet', code: 'BR-02', address: '100 80ft Road, Koramangala', phone: '9876543211', email: 'kora@oviyam.com', manager: 'Priya Patel', status: 'active' },
];

export const BranchSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const [branches] = useState<Branch[]>(INITIAL_BRANCHES);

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
              <Store className="w-6 h-6 text-blue-600 dark:text-blue-400" /> Multi-Branch Store Locations
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage multi-outlet store locations, branch manager assignments, and warehouse linkages.
            </p>
          </div>
        </div>

        <button className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Branch
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {branches.map((b) => (
          <div key={b.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white text-sm">{b.name}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-blue-100 text-blue-600">{b.code}</span>
            </div>
            <p className="text-xs text-slate-500">{b.address}</p>
            <div className="text-[10px] text-slate-400 font-mono">Manager: {b.manager} • Phone: {b.phone}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
