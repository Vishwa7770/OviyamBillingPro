import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scan, ArrowLeft, Upload, CheckCircle2 } from 'lucide-react';
import { smartService } from '../../services/smartService';
import { useToast } from '../../context/ToastContext';
import type { OCRScanResult } from '../../types';

export const OCRScannerPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [result, setResult] = useState<OCRScanResult | null>(null);
  const [scanning, setScanning] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanning(true);
    const res = await smartService.extractOCR(file);
    setResult(res);
    setScanning(false);
    success('OCR text extraction completed!');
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
              <Scan className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Smart OCR Document Scanner
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Upload supplier purchase invoices or optical prescriptions for instant automated data extraction.
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border-2 border-dashed border-indigo-200 dark:border-slate-800 text-center space-y-3">
        <Upload className="w-10 h-10 text-indigo-600 mx-auto" />
        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Upload Document Image or PDF</h3>
        <p className="text-xs text-slate-500">Supports PNG, JPG, WebP, PDF purchase bills</p>
        <label className="inline-block px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow cursor-pointer">
          {scanning ? 'Extracting OCR Data...' : 'Browse File'}
          <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*,application/pdf" />
        </label>
      </div>

      {result && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Extracted Document Fields
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-semibold">Document Type</label>
              <input type="text" readOnly value={result.documentType} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold" />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold">Supplier / Doctor Name</label>
              <input type="text" readOnly value={result.supplierOrDoctorName} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold" />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold">Invoice Total Amount</label>
              <input type="text" readOnly value={`₹${result.totalAmount?.toLocaleString()}`} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold text-emerald-600" />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 font-semibold mb-1">Raw Extracted OCR Text</label>
            <pre className="p-3 rounded-xl bg-slate-900 text-emerald-400 text-[10px] font-mono overflow-x-auto">
              {result.rawText}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
