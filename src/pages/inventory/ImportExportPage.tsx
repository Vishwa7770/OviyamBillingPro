import React, { useState } from 'react';
import { FileSpreadsheet, Download, Upload, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';
import { inventoryService } from '../../services/inventoryService';
import { productService } from '../../services/productService';
import { useToast } from '../../context/ToastContext';

export const ImportExportPage: React.FC = () => {
  const { success, error: toastError } = useToast();

  const [fileContent, setFileContent] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [report, setReport] = useState<{ successCount: number; errors: string[] } | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setFileContent(event.target?.result as string);
    };
    reader.readAsText(file);
  };

  const handleDownloadSample = () => {
    const csv = inventoryService.getSampleTemplateCSV();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Oviyam_Sample_Import_Template.csv';
    link.click();
    success('Sample CSV template downloaded');
  };

  const handleExecuteImport = () => {
    if (!fileContent) {
      toastError('Please select a CSV file first');
      return;
    }

    const res = inventoryService.importFromCSV(fileContent);
    setReport(res);
    if (res.successCount > 0) {
      success(`Imported ${res.successCount} product records successfully!`);
    }
  };

  const handleExportAll = () => {
    inventoryService.exportToCSV(productService.getProducts());
    success('All products exported to CSV');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Bulk Import & Export Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Bulk upload products via CSV/Excel spreadsheets or export catalog backups.
          </p>
        </div>

        <button
          onClick={handleExportAll}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 shrink-0"
        >
          <Download className="w-4 h-4" /> Export All Products
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Import Box */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Upload className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Import Products from CSV
          </h3>

          <div className="p-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl text-center hover:border-indigo-500 transition-colors bg-slate-50/50 dark:bg-slate-800/20">
            <FileText className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <div className="text-xs font-bold text-slate-900 dark:text-white mb-1">
              {fileName || 'Select or drop product CSV file here'}
            </div>
            <p className="text-[11px] text-slate-400 mb-4">Supports .csv, .txt files formatted with standard column headers.</p>

            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer shadow-md">
              <Upload className="w-4 h-4" /> Browse CSV File
              <input type="file" accept=".csv,.txt" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              onClick={handleDownloadSample}
              className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" /> Download Sample CSV Template
            </button>

            <button
              disabled={!fileContent}
              onClick={handleExecuteImport}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow disabled:opacity-50"
            >
              Run Import
            </button>
          </div>
        </div>

        {/* Validation Report Result */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Import Validation Status</h3>

            {!report ? (
              <div className="py-12 text-center text-slate-400 text-xs">
                No import action executed yet. Select a file and click "Run Import" to see validation results.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                  <div>
                    <div className="font-bold text-xs text-emerald-800 dark:text-emerald-300">Validation Passed</div>
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5">
                      Successfully imported <span className="font-bold">{report.successCount}</span> new product items.
                    </div>
                  </div>
                </div>

                {report.errors.length > 0 && (
                  <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 space-y-2">
                    <div className="font-bold text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> Import Warnings ({report.errors.length})
                    </div>
                    <div className="max-h-36 overflow-y-auto space-y-1 text-[11px] text-rose-700 dark:text-rose-400 font-mono">
                      {report.errors.map((err, i) => (
                        <div key={i}>{err}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
