import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Save, 
  ArrowLeft, 
  Trash2, 
  Search, 
  Barcode as BarcodeIcon,
  Truck,
  CheckCircle2
} from 'lucide-react';
import { productService } from '../../services/productService';
import { supplierService } from '../../services/supplierService';
import { purchaseService } from '../../services/purchaseService';
import { useCompany } from '../../context/CompanyContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import type { Product, Supplier, PurchaseItem, PurchaseEntry, PaymentMethod } from '../../types';

export const PurchaseFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);
  const { user } = useAuth();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const barcodeInputRef = useRef<HTMLInputElement>(null);

  const [products] = useState<Product[]>(() => productService.getProducts());
  const [suppliers] = useState<Supplier[]>(() => supplierService.getSuppliers());

  const [selectedSuppId, setSelectedSuppId] = useState<string>(suppliers[0]?.id || '');
  const [purchaseNo, setPurchaseNo] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [warehouse, setWarehouse] = useState<string>('Main WH-01');

  const [items, setItems] = useState<PurchaseItem[]>([]);
  const [productSearch, setProductSearch] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('');

  const [shippingCharges, setShippingCharges] = useState(0);
  const [additionalCharges, setAdditionalCharges] = useState(0);
  const [paidAmountInput, setPaidAmountInput] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Bank Transfer');
  const [notes, setNotes] = useState('Purchase GRN Goods Received Note.');

  useEffect(() => {
    if (isEdit && id) {
      const existing = purchaseService.getPurchaseById(id);
      if (existing) {
        setSelectedSuppId(existing.supplierId);
        setPurchaseNo(existing.purchaseNo);
        setDate(existing.date);
        setWarehouse(existing.warehouse);
        setItems(existing.items);
        setShippingCharges(existing.shippingCharges);
        setAdditionalCharges(existing.additionalCharges);
        setPaidAmountInput(existing.paidAmount);
        setPaymentMethod(existing.paymentMethod);
        setNotes(existing.notes || '');
      } else {
        toastError('Purchase record not found');
        navigate('/purchases/history');
      }
    } else {
      setPurchaseNo(purchaseService.generatePurchaseNo());
    }
  }, [isEdit, id, navigate, toastError]);

  const currentSupplier = suppliers.find((s) => s.id === selectedSuppId) || suppliers[0];

  const subtotal = items.reduce((acc, i) => acc + i.purchasePrice * i.quantity, 0);
  const gstTotal = Math.round(subtotal * 0.18);
  const netAmount = subtotal + gstTotal + shippingCharges + additionalCharges;
  const paidAmount = paidAmountInput || netAmount;
  const outstandingPayable = Math.max(0, netAmount - paidAmount);

  const handleBarcodeScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    const matched = products.find(
      (p) => p.barcode === barcodeInput.trim() || p.code.toLowerCase() === barcodeInput.trim().toLowerCase()
    );

    if (matched) {
      addItemToPurchase(matched);
      setBarcodeInput('');
      success(`Added ${matched.name} to purchase entry`);
    } else {
      toastError(`No product found for barcode: ${barcodeInput}`);
    }
  };

  const addItemToPurchase = (prod: Product) => {
    setItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.productId === prod.id);
      if (existingIdx !== -1) {
        const updated = [...prev];
        const item = updated[existingIdx];
        const q = item.quantity + 1;
        const sub = item.purchasePrice * q;
        const gst = Math.round(sub * 0.18);
        updated[existingIdx] = {
          ...item,
          quantity: q,
          gstAmount: gst,
          subtotal: sub + gst,
        };
        return updated;
      }

      const sub = prod.purchasePrice * 1;
      const gst = Math.round(sub * 0.18);

      const newItem: PurchaseItem = {
        productId: prod.id,
        productCode: prod.code,
        barcode: prod.barcode,
        name: prod.name,
        unit: prod.unit,
        quantity: 1,
        batchNumber: `BAT-2026-${Date.now().toString().slice(-4)}`,
        expiryDate: '2028-12-31',
        purchasePrice: prod.purchasePrice,
        sellingPrice: prod.sellingPrice,
        mrp: prod.mrp,
        gstPercent: 18,
        discountPercent: 0,
        discountAmount: 0,
        gstAmount: gst,
        subtotal: sub + gst,
        warehouse,
      };

      return [...prev, newItem];
    });
  };

  const updateItemQty = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((it) => {
          if (it.productId === productId) {
            const q = it.quantity + delta;
            if (q <= 0) return null;
            const sub = it.purchasePrice * q;
            const gst = Math.round(sub * (it.gstPercent / 100));
            return {
              ...it,
              quantity: q,
              gstAmount: gst,
              subtotal: sub + gst,
            };
          }
          return it;
        })
        .filter(Boolean) as PurchaseItem[]
    );
  };

  const updateItemPrice = (productId: string, newPrice: number) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.productId === productId) {
          const sub = newPrice * it.quantity;
          const gst = Math.round(sub * (it.gstPercent / 100));
          return {
            ...it,
            purchasePrice: newPrice,
            gstAmount: gst,
            subtotal: sub + gst,
          };
        }
        return it;
      })
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const handleSavePurchase = () => {
    if (items.length === 0) {
      toastError('Please add at least one product to the purchase entry');
      return;
    }

    try {
      const payload: Omit<PurchaseEntry, 'id' | 'purchaseNo' | 'createdAt' | 'updatedAt'> = {
        supplierId: currentSupplier.id,
        supplierName: currentSupplier.companyName,
        supplierGst: currentSupplier.gstNumber,
        date,
        warehouse,
        items,
        itemCount: items.length,
        totalQuantity: items.reduce((acc, i) => acc + i.quantity, 0),
        subtotal,
        discountTotal: 0,
        taxableAmount: subtotal,
        gstTotal,
        shippingCharges,
        additionalCharges,
        roundOff: 0,
        netAmount,
        paidAmount,
        outstandingPayable,
        paymentMethod,
        paymentStatus: outstandingPayable > 0 ? 'Pending' : 'Paid',
        orderStatus: 'Received',
        receivedBy: user?.name || 'Admin',
        notes,
      };

      purchaseService.createPurchase(payload);
      success(`Purchase Entry #${purchaseNo} saved & inventory stock updated!`);
      navigate('/purchases/history');
    } catch {
      toastError('Failed to save purchase entry');
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/purchases/history')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {isEdit ? `Edit Purchase Record #${purchaseNo}` : 'New Purchase GRN Entry'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Inward stock procurement, batch tracking, cost price updates, and supplier payables ledger.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/purchases/history')}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
          >
            Cancel
          </button>
          <button
            onClick={handleSavePurchase}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Save Purchase (F6)
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Form & Cart Table (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Supplier & GRN Info */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b pb-3">
              <Truck className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Supplier & Inward Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Select Supplier Vendor <span className="text-rose-500">*</span>
                </label>
                <select
                  value={selectedSuppId}
                  onChange={(e) => setSelectedSuppId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold text-slate-900 dark:text-white"
                >
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.companyName} (Payable: {symbol}{s.outstandingPayable})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Purchase GRN No</label>
                <input
                  type="text"
                  readOnly
                  value={purchaseNo}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Inward Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-slate-900 dark:text-white font-bold"
                />
              </div>
            </div>

            {/* Barcode Quick Scanner */}
            <form onSubmit={handleBarcodeScan} className="relative pt-2">
              <div className="absolute inset-y-0 left-0 pl-3 pt-2 flex items-center pointer-events-none text-slate-400">
                <BarcodeIcon className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              </div>
              <input
                ref={barcodeInputRef}
                type="text"
                placeholder="Scan Barcode / Enter Product Code to add to inward GRN..."
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-indigo-50/50 dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 text-xs font-mono font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-600"
              />
            </form>
          </div>

          {/* Items Inward Table */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Purchase Line Items ({items.length})</h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase">
                    <th className="py-2 px-2">Product Name</th>
                    <th className="py-2 px-2">Batch #</th>
                    <th className="py-2 px-2 text-center">Inward Qty</th>
                    <th className="py-2 px-2 text-right">Cost Price</th>
                    <th className="py-2 px-2 text-right">Subtotal</th>
                    <th className="py-2 px-2 text-center">Del</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {items.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400">
                        No items added yet. Search or click products on right side to add to purchase entry.
                      </td>
                    </tr>
                  ) : (
                    items.map((it) => (
                      <tr key={it.productId} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-2 font-bold text-slate-900 dark:text-white">
                          {it.name}
                          <div className="text-[10px] text-slate-400 font-mono">{it.productCode}</div>
                        </td>
                        <td className="py-2.5 px-2">
                          <input
                            type="text"
                            value={it.batchNumber || ''}
                            onChange={(e) => {
                              const b = e.target.value;
                              setItems((prev) => prev.map((item) => (item.productId === it.productId ? { ...item, batchNumber: b } : item)));
                            }}
                            className="w-24 px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border text-center font-mono text-[11px]"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-center">
                          <div className="inline-flex items-center gap-1">
                            <button onClick={() => updateItemQty(it.productId, -1)} className="w-5 h-5 rounded bg-slate-100 font-bold">-</button>
                            <span className="w-6 text-center font-bold">{it.quantity}</span>
                            <button onClick={() => updateItemQty(it.productId, 1)} className="w-5 h-5 rounded bg-slate-100 font-bold">+</button>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono">
                          <input
                            type="number"
                            value={it.purchasePrice}
                            onChange={(e) => updateItemPrice(it.productId, Number(e.target.value))}
                            className="w-20 px-2 py-1 rounded bg-slate-50 dark:bg-slate-800 border text-right font-bold"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-right font-black font-mono text-slate-900 dark:text-white">{symbol}{it.subtotal.toLocaleString()}</td>
                        <td className="py-2.5 px-2 text-center">
                          <button onClick={() => removeItem(it.productId)} className="text-slate-400 hover:text-rose-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Calculations Summary */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-2 text-xs pt-3 border-t">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <span className="text-slate-500">Subtotal:</span>
                  <div className="font-bold">{symbol}{subtotal.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-slate-500">GST (18%):</span>
                  <div className="font-bold">{symbol}{gstTotal.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-slate-500">Freight Charges:</span>
                  <input
                    type="number"
                    value={shippingCharges}
                    onChange={(e) => setShippingCharges(Number(e.target.value))}
                    className="w-full px-2 py-0.5 rounded bg-white dark:bg-slate-900 border font-bold"
                  />
                </div>
                <div>
                  <span className="text-indigo-600 font-bold">Net Total Amount:</span>
                  <div className="text-base font-black text-indigo-600 dark:text-cyan-400 font-mono">{symbol}{netAmount.toLocaleString()}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border text-xs font-bold text-slate-900 dark:text-white"
                >
                  <option value="Bank Transfer">Bank Transfer (NEFT/RTGS)</option>
                  <option value="Cheque">Vendor Cheque</option>
                  <option value="Cash">Cash Payout</option>
                  <option value="Credit">Vendor Credit (Pay Later)</option>
                </select>

                <button
                  onClick={handleSavePurchase}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Save Purchase GRN & Inward Stock (F6)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Product Search Selector (4 Cols) */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col min-h-0">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3">Product Catalog Reference</h3>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search products to inward..."
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[500px]">
            {products
              .filter((p) => p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.code.toLowerCase().includes(productSearch.toLowerCase()))
              .map((p) => (
                <div
                  key={p.id}
                  onClick={() => addItemToPurchase(p)}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border hover:border-indigo-500 cursor-pointer flex items-center justify-between gap-3"
                >
                  <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-lg object-cover border shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{p.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">Stock: {p.currentStock} {p.unit}</div>
                  </div>
                  <span className="font-extrabold text-xs font-mono text-indigo-600 dark:text-cyan-400">{symbol}{p.purchasePrice}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
