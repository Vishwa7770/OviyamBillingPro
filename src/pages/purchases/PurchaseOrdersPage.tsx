import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Search, CheckCircle2, XCircle, Play, ArrowLeft } from 'lucide-react';
import { purchaseService } from '../../services/purchaseService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { PurchaseOrder } from '../../types';

export const PurchaseOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [orders, setOrders] = useState<PurchaseOrder[]>(() => purchaseService.getPurchaseOrders());
  const [search, setSearch] = useState('');

  const handleUpdateStatus = (id: string, status: PurchaseOrder['status']) => {
    purchaseService.updatePOStatus(id, status);
    setOrders(purchaseService.getPurchaseOrders());
    success(`PO status updated to ${status}`);
  };

  const handleConvertToPurchase = (poNumber: string) => {
    success(`Purchase Order ${poNumber} converted to live Purchase GRN!`);
    navigate('/purchases/new');
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.poNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.supplierName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/purchases')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <FileText className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Purchase Orders (PO) Hub
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Approved procurement orders with 1-click conversion to live Purchase GRNs.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/purchases/new')}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create Purchase Order
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search PO # or Supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.map((o) => (
          <div
            key={o.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-purple-600 dark:text-purple-400 text-xs">{o.poNumber}</span>
                <span className="font-bold text-sm text-slate-900 dark:text-white">{o.supplierName}</span>
              </div>
              <p className="text-xs text-slate-500">{o.remarks}</p>
              <div className="text-[10px] text-slate-400 font-mono">Date: {o.date} • Expected: {o.expectedDelivery}</div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-black text-slate-900 dark:text-white text-sm font-mono">{symbol}{o.netTotal.toLocaleString()}</span>
              
              {o.status === 'Approved' ? (
                <button
                  onClick={() => handleConvertToPurchase(o.poNumber)}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1 shadow"
                >
                  <Play className="w-3.5 h-3.5" /> Convert to Purchase GRN
                </button>
              ) : (
                <div className="flex gap-1">
                  <button
                    onClick={() => handleUpdateStatus(o.id, 'Approved')}
                    className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(o.id, 'Rejected')}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
