import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCcw, ArrowLeft, CheckCircle2, Plus, X } from 'lucide-react';
import { enterpriseService } from '../../services/enterpriseService';
import { productService } from '../../services/productService';
import { useToast } from '../../context/ToastContext';
import type { StockTransferOrder, Product } from '../../types';

export const StockTransfersPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [transfers, setTransfers] = useState<StockTransferOrder[]>(() => enterpriseService.getStockTransfers());
  const [branches] = useState(() => enterpriseService.getBranches());
  const [products] = useState<Product[]>(() => productService.getProducts());
  const [showModal, setShowModal] = useState(false);

  const [sourceBranchId, setSourceBranchId] = useState(branches[0]?.id || 'branch_1');
  const [destBranchId, setDestBranchId] = useState(branches[1]?.id || 'branch_2');
  const [productId, setProductId] = useState(products[0]?.id || 'prod_1');
  const [quantity, setQuantity] = useState(10);
  const [remarks, setRemarks] = useState('');

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const sourceBranch = branches.find((b) => b.id === sourceBranchId) || branches[0];
    const destBranch = branches.find((b) => b.id === destBranchId) || branches[1];
    const selectedProd = products.find((p) => p.id === productId) || products[0];

    const newTransfer = enterpriseService.createStockTransfer({
      sourceBranchId: sourceBranch.id,
      sourceBranchName: sourceBranch.name,
      destBranchId: destBranch.id,
      destBranchName: destBranch.name,
      productId: selectedProd.id,
      productCode: selectedProd.sku,
      productName: selectedProd.name,
      quantity,
      remarks: remarks || 'Inter-branch stock rebalancing',
      requestedBy: 'Rohan Deshmukh (Manager)',
    });

    setTransfers([newTransfer, ...transfers]);
    setShowModal(false);
    success(`Stock Transfer Order ${newTransfer.transferNo} created!`);
  };

  const handleUpdateStatus = (id: string, status: StockTransferOrder['status']) => {
    enterpriseService.updateTransferStatus(id, status);
    setTransfers(enterpriseService.getStockTransfers());
    success(`Stock transfer ${status.toLowerCase()}`);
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
              <RefreshCcw className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Inter-Branch Stock Transfers ({transfers.length})
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Transfer product stock between store outlets, approval workflows, and in-transit tracking.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> New Transfer Order
        </button>
      </div>

      <div className="space-y-4">
        {transfers.map((t) => (
          <div key={t.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400 text-xs">{t.transferNo}</span>
                <span className="font-bold text-slate-900 dark:text-white text-sm">{t.productName} ({t.quantity} Units)</span>
              </div>
              <p className="text-xs text-slate-500">From: <span className="font-bold">{t.sourceBranchName}</span> → To: <span className="font-bold">{t.destBranchName}</span></p>
              <div className="text-[10px] text-slate-400 font-mono">Requested by: {t.requestedBy} • Date: {t.transferDate}</div>
            </div>

            <div className="flex items-center gap-2">
              {t.status === 'In Transit' || t.status === 'Pending Approval' ? (
                <button
                  onClick={() => handleUpdateStatus(t.id, 'Received')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mark Received
                </button>
              ) : (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-600">
                  {t.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* New Transfer Order Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <RefreshCcw className="w-5 h-5 text-purple-600" /> New Inter-Branch Stock Transfer Order
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTransfer} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Source Store Branch</label>
                <select value={sourceBranchId} onChange={(e) => setSourceBranchId(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold">
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Destination Store Branch</label>
                <select value={destBranchId} onChange={(e) => setDestBranchId(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold">
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Select Product SKU</label>
                <select value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold">
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Transfer Quantity (Units)</label>
                <input type="number" min={1} required value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold" />
              </div>

              <div>
                <label className="block font-semibold mb-1">Remarks / Note</label>
                <input type="text" placeholder="Stock rebalancing for demand" value={remarks} onChange={(e) => setRemarks(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 font-bold">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-purple-600 text-white font-bold shadow">
                  Submit Transfer Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
