import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, ArrowLeft, Download, Award, FileText, Calendar } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const CustomerPortalPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();

  const handleDownloadPDF = (invNo: string) => {
    const textContent = `====================================================
               OVIYAM BILLING PRO
        Customer Invoice & Optical Prescription
====================================================
Invoice Number: ${invNo}
Customer: Rajesh Kumar
Date: 2026-07-21
Branch: HQ Main Store (BR-01)

ITEMS PURCHASED:
1. Ray-Ban Wayfarer Classic Frame   x1  - Rs. 8,500
2. Essilor Blue Cut Optical Lens    x1  - Rs. 1,500
----------------------------------------------------
Subtotal:                               Rs. 10,000
GST (18%):                              Rs.  1,800
NET TOTAL:                              Rs. 11,800
Payment Status: PAID (UPI Transaction)

OPTICAL PRESCRIPTION:
Right Eye (OD): SPH -1.25 | CYL -0.50 | AXIS 90
Left Eye (OS) : SPH -1.50 | CYL -0.25 | AXIS 85
PD: 63mm

Thank you for your business!
====================================================`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${invNo}_Invoice_Prescription.txt`;
    link.click();
    success(`Invoice ${invNo} downloaded successfully!`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Users className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Customer Self-Service Portal
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Customer profile portal view, purchase history, optical prescriptions, and loyalty reward points.
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-600 font-bold text-xs flex items-center gap-1">
          <Award className="w-4 h-4" /> Gold Member (1,250 Pts)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <FileText className="w-4 h-4 text-indigo-600" /> Total Invoices
          </div>
          <div className="text-xl font-black font-mono text-slate-900 dark:text-white">12 Purchases</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <Award className="w-4 h-4 text-amber-600" /> Reward Balance
          </div>
          <div className="text-xl font-black font-mono text-amber-600">1,250 Pts</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border space-y-2">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <Calendar className="w-4 h-4 text-emerald-600" /> Optical Eye Test
          </div>
          <div className="text-xl font-black font-mono text-slate-900 dark:text-white">Valid (Jul 2026)</div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Recent Invoices & Prescriptions</h3>
        <div className="space-y-3 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-900 dark:text-white">Ray-Ban Wayfarer + Blue Cut Optical Lenses</div>
              <div className="text-[10px] text-slate-400 font-mono">Invoice #INV-2026-0892 • Date: 2026-07-21</div>
            </div>
            <button
              onClick={() => handleDownloadPDF('INV-2026-0892')}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow flex items-center gap-1 transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-900 dark:text-white">Titan Eyeplus Titanium Rimless Frame</div>
              <div className="text-[10px] text-slate-400 font-mono">Invoice #INV-2026-0850 • Date: 2026-06-15</div>
            </div>
            <button
              onClick={() => handleDownloadPDF('INV-2026-0850')}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow flex items-center gap-1 transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
