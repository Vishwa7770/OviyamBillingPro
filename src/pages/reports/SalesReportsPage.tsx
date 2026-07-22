import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Receipt, Download, Printer, ArrowLeft, Search } from 'lucide-react';
import { billingService } from '../../services/billingService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';

export const SalesReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [invoices] = useState(() => billingService.getInvoices());
  const [search, setSearch] = useState('');

  const totalSales = invoices.reduce((acc, i) => acc + i.netTotal, 0);
  const totalItemsSold = invoices.reduce((acc, i) => acc + i.totalQuantity, 0);
  const avgBill = invoices.length ? Math.round(totalSales / invoices.length) : 0;

  const handleExportCSV = () => {
    const headers = ['InvoiceNo', 'Date', 'Customer', 'Phone', 'ItemsCount', 'NetTotal', 'PaymentMethod', 'Status'];
    const rows = invoices.map((inv) => [
      inv.invoiceNo,
      inv.date,
      `"${inv.customerName}"`,
      inv.customerPhone,
      inv.itemCount,
      inv.netTotal,
      inv.paymentMethod,
      inv.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = `Oviyam_Sales_Report_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    success('Sales report exported to CSV');
  };

  const filteredInvoices = invoices.filter(
    (i) => i.invoiceNo.toLowerCase().includes(search.toLowerCase()) || i.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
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
              <Receipt className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Comprehensive Sales & Revenue Report
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detailed sales breakdown, itemized billing totals, and payment channel distributions.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={() => window.print()}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Total Net Sales</div>
          <div className="text-2xl font-black font-mono text-indigo-600 dark:text-cyan-400">{symbol}{totalSales.toLocaleString()}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Total Product Units Billed</div>
          <div className="text-2xl font-black font-mono text-emerald-600">{totalItemsSold.toLocaleString()} Units</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border text-center space-y-1">
          <div className="text-xs text-slate-500 font-semibold">Average Bill Invoice Value</div>
          <div className="text-2xl font-black font-mono text-purple-600">{symbol}{avgBill.toLocaleString()}</div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border shadow-sm flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search invoice # or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase">
            <tr>
              <th className="py-3 px-4">Invoice No</th>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3">Customer</th>
              <th className="py-3 px-3 text-center">Items</th>
              <th className="py-3 px-3 text-right">Net Total</th>
              <th className="py-3 px-3">Payment Mode</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredInvoices.slice(0, 15).map((inv) => (
              <tr key={inv.id}>
                <td className="py-3 px-4 font-mono font-bold text-indigo-600 dark:text-cyan-400">{inv.invoiceNo}</td>
                <td className="py-3 px-3 font-mono text-slate-500">{inv.date}</td>
                <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{inv.customerName}</td>
                <td className="py-3 px-3 text-center font-bold">{inv.itemCount}</td>
                <td className="py-3 px-3 text-right font-black font-mono text-slate-900 dark:text-white">{symbol}{inv.netTotal.toLocaleString()}</td>
                <td className="py-3 px-3 font-bold">{inv.paymentMethod}</td>
                <td className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-600">
                    {inv.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
