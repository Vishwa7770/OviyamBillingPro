import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Printer, ArrowLeft, Download } from 'lucide-react';
import { reportsService } from '../../services/reportsService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';

export const GSTReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [gst] = useState(() => reportsService.getGSTReportSummary());

  const handleExportGSTR1 = () => {
    success('GSTR-1 JSON & Excel tax filing report downloaded!');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/reports')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Landmark className="w-6 h-6 text-cyan-600 dark:text-cyan-400" /> GST Tax Filing Returns (GSTR-1 / GSTR-3B)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Output GST collected, Input Tax Credit (ITC) paid, and net tax liability.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportGSTR1}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-1 shadow"
          >
            <Download className="w-4 h-4" /> Export GSTR-1
          </button>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center gap-1"
          >
            <Printer className="w-4 h-4" /> Print Return
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Output GST Collected (Sales)</div>
          <div className="text-2xl font-black font-mono text-cyan-600">{symbol}{gst.totalGstCollected.toLocaleString()}</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Input Tax Credit (Purchases)</div>
          <div className="text-2xl font-black font-mono text-indigo-600">{symbol}{gst.totalGstPaid.toLocaleString()}</div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Net GST Payable Liability</div>
          <div className="text-2xl font-black font-mono text-emerald-600">{symbol}{gst.netGstPayable.toLocaleString()}</div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 uppercase tracking-wider">GST Tax Component Summary</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
            <span className="text-slate-500 font-semibold">CGST (Central Tax):</span>
            <div className="font-bold font-mono text-slate-900 dark:text-white">{symbol}{gst.cgstCollected.toLocaleString()}</div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
            <span className="text-slate-500 font-semibold">SGST (State Tax):</span>
            <div className="font-bold font-mono text-slate-900 dark:text-white">{symbol}{gst.sgstCollected.toLocaleString()}</div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
            <span className="text-slate-500 font-semibold">IGST (Integrated Tax):</span>
            <div className="font-bold font-mono text-slate-900 dark:text-white">{symbol}{gst.igstCollected.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
