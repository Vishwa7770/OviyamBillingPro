import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Barcode as BarcodeIcon, 
  Glasses, 
  X,
  ShoppingBag
} from 'lucide-react';
import { productService } from '../../services/productService';
import { customerService } from '../../services/customerService';
import { billingService } from '../../services/billingService';
import { useCompany } from '../../context/CompanyContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { PrintInvoiceModal } from '../../components/billing/PrintInvoiceModal';
import type { Product, Customer, CartItem, PaymentMethod, OpticalPrescription, BillInvoice } from '../../types';

export const POSBillingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const barcodeInputRef = useRef<HTMLInputElement>(null);

  // Loaded Data
  const [products] = useState<Product[]>(() => productService.getProducts());
  const [customers] = useState<Customer[]>(() => customerService.getCustomers());
  const [categories] = useState(() => productService.getCategories());

  // POS State
  const [selectedCustId, setSelectedCustId] = useState<string>(customers[0]?.id || '');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [productSearch, setProductSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [barcodeInput, setBarcodeInput] = useState('');

  // Bill Discounts & Payments
  const [billDiscountPercent, setBillDiscountPercent] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [paidAmountInput, setPaidAmountInput] = useState<number>(0);

  // Optical Prescription State
  const [showPrescription, setShowPrescription] = useState(false);
  const [rxData, setRxData] = useState<OpticalPrescription>({
    doctorName: 'Dr. Meera Vasudevan',
    prescriptionNo: 'RX-2026-901',
    prescriptionDate: new Date().toISOString().split('T')[0],
    sphRight: '-1.50',
    cylRight: '-0.50',
    axisRight: '90',
    sphLeft: '-1.25',
    cylLeft: '-0.25',
    axisLeft: '180',
    addRight: '+1.50',
    addLeft: '+1.50',
    pd: '64mm',
    lensType: 'Blue Cut',
    frameType: 'Full Rim',
  });

  // Print Modal
  const [lastInvoice, setLastInvoice] = useState<BillInvoice | null>(null);
  const [showPrintModal, setShowPrintModal] = useState(false);

  // Selected Customer object
  const currentCustomer = customers.find((c) => c.id === selectedCustId) || customers[0];

  // Cart Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const itemDiscountTotal = cart.reduce((acc, item) => acc + item.discountAmount, 0);
  const billDiscountAmount = Math.round(((subtotal - itemDiscountTotal) * billDiscountPercent) / 100);
  const taxableAmount = subtotal - itemDiscountTotal - billDiscountAmount;
  const gstTotal = Math.round(taxableAmount * 0.18);
  const cgstTotal = Math.round(gstTotal / 2);
  const sgstTotal = Math.round(gstTotal / 2);
  const netTotal = taxableAmount + gstTotal;

  const paidAmount = paidAmountInput || netTotal;
  const balanceAmount = Math.max(0, netTotal - paidAmount);
  const changeReturn = Math.max(0, paidAmount - netTotal);

  // Filter Products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.code.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.barcode.includes(productSearch);
    const matchesCat = selectedCategory === 'all' || p.categoryId === selectedCategory;
    return matchesSearch && matchesCat && p.status === 'active';
  });

  // Handle Barcode Scan / Enter
  const handleBarcodeScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    const matched = products.find(
      (p) => p.barcode === barcodeInput.trim() || p.code.toLowerCase() === barcodeInput.trim().toLowerCase()
    );

    if (matched) {
      addToCart(matched);
      setBarcodeInput('');
      success(`Added ${matched.name} to cart`);
    } else {
      toastError(`No product found for barcode: ${barcodeInput}`);
    }
  };

  // Cart Management
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((i) => i.productId === product.id);
      if (existingIdx !== -1) {
        const updated = [...prev];
        const item = updated[existingIdx];
        const newQty = item.quantity + 1;
        const sub = product.sellingPrice * newQty;
        const disc = Math.round((sub * product.discount) / 100);
        const gst = Math.round((sub - disc) * 0.18);
        updated[existingIdx] = {
          ...item,
          quantity: newQty,
          discountAmount: disc,
          gstAmount: gst,
          subtotal: sub - disc + gst,
        };
        return updated;
      }

      const sub = product.sellingPrice * 1;
      const disc = Math.round((sub * product.discount) / 100);
      const gst = Math.round((sub - disc) * 0.18);

      const newItem: CartItem = {
        productId: product.id,
        productCode: product.code,
        barcode: product.barcode,
        name: product.name,
        unit: product.unit,
        unitPrice: product.sellingPrice,
        mrp: product.mrp,
        purchasePrice: product.purchasePrice,
        quantity: 1,
        discountPercent: product.discount,
        discountAmount: disc,
        gstPercent: 18,
        gstAmount: gst,
        subtotal: sub - disc + gst,
      };
      return [...prev, newItem];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            const sub = item.unitPrice * newQty;
            const disc = Math.round((sub * item.discountPercent) / 100);
            const gst = Math.round((sub - disc) * (item.gstPercent / 100));
            return {
              ...item,
              quantity: newQty,
              discountAmount: disc,
              gstAmount: gst,
              subtotal: sub - disc + gst,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  // Hold Bill
  const handleHoldBill = () => {
    if (cart.length === 0) {
      toastError('Cart is empty');
      return;
    }
    try {
      billingService.holdCart({
        customerId: currentCustomer.id,
        customerName: currentCustomer.name,
        items: cart,
        subtotal: netTotal,
        notes: 'POS Counter Hold',
      });
      setCart([]);
      success('Cart saved to Hold Bills queue!');
    } catch {
      toastError('Failed to hold bill');
    }
  };

  // Complete POS Sale
  const handleCompleteSale = () => {
    if (cart.length === 0) {
      toastError('Cart is empty. Add products before completing checkout.');
      return;
    }

    try {
      const inv = billingService.createInvoice({
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        customerId: currentCustomer.id,
        customerName: currentCustomer.name,
        customerPhone: currentCustomer.phone,
        customerGst: currentCustomer.gstNumber,
        items: cart,
        itemCount: cart.length,
        totalQuantity: cart.reduce((acc, i) => acc + i.quantity, 0),
        subtotal,
        itemDiscountTotal,
        billDiscountPercent,
        billDiscountAmount,
        taxableAmount,
        cgstTotal,
        sgstTotal,
        igstTotal: 0,
        roundOff: 0,
        netTotal,
        paidAmount,
        balanceAmount,
        changeReturn,
        paymentMethod,
        status: balanceAmount > 0 ? 'Partially Paid' : 'Paid',
        salesperson: user?.name || 'Cashier',
        opticalPrescription: showPrescription ? rxData : undefined,
      });

      setLastInvoice(inv);
      setShowPrintModal(true);
      setCart([]);
      setBillDiscountPercent(0);
      setPaidAmountInput(0);
      success(`POS Bill #${inv.invoiceNo} checked out successfully!`);
    } catch {
      toastError('Failed to complete sale');
    }
  };

  // Keyboard Shortcuts (F2-F8, ESC)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F2') {
        e.preventDefault();
        setCart([]);
      } else if (e.key === 'F3') {
        e.preventDefault();
        // focus customer
      } else if (e.key === 'F4') {
        e.preventDefault();
        barcodeInputRef.current?.focus();
      } else if (e.key === 'F5') {
        e.preventDefault();
        handleHoldBill();
      } else if (e.key === 'F6') {
        e.preventDefault();
        handleCompleteSale();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setCart([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cart, currentCustomer, netTotal, paidAmount, paymentMethod, showPrescription, rxData]);

  return (
    <div className="h-[calc(100vh-5.5rem)] flex flex-col gap-4 animate-in fade-in duration-300">
      {/* Top POS Toolbar */}
      <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/billing')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 text-xs font-bold"
          >
            ← Exit POS
          </button>
          <div>
            <h1 className="text-base font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-cyan-400" /> POS Checkout Counter
            </h1>
            <p className="text-[11px] text-slate-400">Press F4 for Barcode, F5 to Hold, F6 to Checkout</p>
          </div>
        </div>

        {/* Barcode Quick Scanner Form */}
        <form onSubmit={handleBarcodeScan} className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <BarcodeIcon className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
          </div>
          <input
            ref={barcodeInputRef}
            type="text"
            placeholder="Scan Barcode / Enter Product Code & Press Enter..."
            value={barcodeInput}
            onChange={(e) => setBarcodeInput(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-indigo-50/50 dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 text-xs font-mono font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-600"
          />
        </form>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPrescription(!showPrescription)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              showPrescription
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800'
            }`}
          >
            <Glasses className="w-4 h-4" /> Optical Rx {showPrescription ? 'On' : 'Off'}
          </button>
          <button
            onClick={handleHoldBill}
            className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 text-xs font-bold flex items-center gap-1"
          >
            <Clock className="w-3.5 h-3.5" /> Hold (F5)
          </button>
        </div>
      </div>

      {/* Main Split Screen */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0">
        {/* LEFT COLUMN: Customer + Optical Rx + Cart Table + Summary (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4 min-h-0">
          {/* Customer Selection Card */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <img
                src={currentCustomer?.photoUrl}
                alt={currentCustomer?.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <label className="block text-[10px] font-bold text-slate-400 uppercase">Selected Customer</label>
                <select
                  value={selectedCustId}
                  onChange={(e) => setSelectedCustId(e.target.value)}
                  className="w-full bg-transparent font-bold text-xs text-slate-900 dark:text-white focus:outline-none truncate"
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                      {c.name} ({c.phone}) - Due: {symbol}{c.outstandingBalance}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              onClick={() => navigate('/customers/new')}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-cyan-400 hover:bg-slate-200"
              title="Add New Customer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Optical Rx Prescription Collapsible Drawer */}
          {showPrescription && (
            <div className="p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-3 shrink-0 animate-in fade-in">
              <div className="flex justify-between items-center text-xs font-bold text-purple-900 dark:text-purple-300">
                <span className="flex items-center gap-1.5"><Glasses className="w-4 h-4" /> Optical Eye Prescription Specs</span>
                <button onClick={() => setShowPrescription(false)}><X className="w-4 h-4" /></button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] text-purple-700 dark:text-purple-300 font-bold">Doctor Name</label>
                  <input
                    type="text"
                    value={rxData.doctorName}
                    onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                    className="w-full px-2 py-1 rounded bg-white dark:bg-slate-900 border border-purple-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-purple-700 dark:text-purple-300 font-bold">Pupil Distance (PD)</label>
                  <input
                    type="text"
                    value={rxData.pd}
                    onChange={(e) => setRxData({ ...rxData, pd: e.target.value })}
                    className="w-full px-2 py-1 rounded bg-white dark:bg-slate-900 border border-purple-200 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-purple-700 dark:text-purple-300 font-bold">Lens Type</label>
                  <select
                    value={rxData.lensType}
                    onChange={(e) => setRxData({ ...rxData, lensType: e.target.value as any })}
                    className="w-full px-2 py-1 rounded bg-white dark:bg-slate-900 border border-purple-200 text-xs font-bold"
                  >
                    <option value="Single Vision">Single Vision</option>
                    <option value="Bifocal">Bifocal</option>
                    <option value="Progressive">Progressive</option>
                    <option value="Blue Cut">Blue Cut</option>
                    <option value="Anti-Glare">Anti-Glare</option>
                    <option value="Photochromic">Photochromic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-purple-700 dark:text-purple-300 font-bold">Frame Type</label>
                  <select
                    value={rxData.frameType}
                    onChange={(e) => setRxData({ ...rxData, frameType: e.target.value as any })}
                    className="w-full px-2 py-1 rounded bg-white dark:bg-slate-900 border border-purple-200 text-xs font-bold"
                  >
                    <option value="Full Rim">Full Rim</option>
                    <option value="Half Rim">Half Rim</option>
                    <option value="Rimless">Rimless</option>
                    <option value="Sunglasses">Sunglasses</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono pt-1">
                <div className="p-2 rounded bg-white dark:bg-slate-900 border border-purple-200 space-y-1">
                  <div className="font-bold text-[10px] text-purple-800 dark:text-purple-300">RIGHT EYE (OD)</div>
                  <div className="grid grid-cols-4 gap-1 text-[11px]">
                    <input placeholder="SPH" value={rxData.sphRight} onChange={(e) => setRxData({ ...rxData, sphRight: e.target.value })} className="w-full p-1 border rounded text-center" />
                    <input placeholder="CYL" value={rxData.cylRight} onChange={(e) => setRxData({ ...rxData, cylRight: e.target.value })} className="w-full p-1 border rounded text-center" />
                    <input placeholder="AXIS" value={rxData.axisRight} onChange={(e) => setRxData({ ...rxData, axisRight: e.target.value })} className="w-full p-1 border rounded text-center" />
                    <input placeholder="ADD" value={rxData.addRight} onChange={(e) => setRxData({ ...rxData, addRight: e.target.value })} className="w-full p-1 border rounded text-center" />
                  </div>
                </div>

                <div className="p-2 rounded bg-white dark:bg-slate-900 border border-purple-200 space-y-1">
                  <div className="font-bold text-[10px] text-purple-800 dark:text-purple-300">LEFT EYE (OS)</div>
                  <div className="grid grid-cols-4 gap-1 text-[11px]">
                    <input placeholder="SPH" value={rxData.sphLeft} onChange={(e) => setRxData({ ...rxData, sphLeft: e.target.value })} className="w-full p-1 border rounded text-center" />
                    <input placeholder="CYL" value={rxData.cylLeft} onChange={(e) => setRxData({ ...rxData, cylLeft: e.target.value })} className="w-full p-1 border rounded text-center" />
                    <input placeholder="AXIS" value={rxData.axisLeft} onChange={(e) => setRxData({ ...rxData, axisLeft: e.target.value })} className="w-full p-1 border rounded text-center" />
                    <input placeholder="ADD" value={rxData.addLeft} onChange={(e) => setRxData({ ...rxData, addLeft: e.target.value })} className="w-full p-1 border rounded text-center" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cart Items Table */}
          <div className="flex-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col min-h-0">
            <div className="overflow-y-auto flex-1">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase sticky top-0 z-10">
                  <tr>
                    <th className="py-2.5 px-3">Item Name</th>
                    <th className="py-2.5 px-2 text-center">Qty</th>
                    <th className="py-2.5 px-2 text-right">Price</th>
                    <th className="py-2.5 px-2 text-right">GST</th>
                    <th className="py-2.5 px-3 text-right">Total</th>
                    <th className="py-2.5 px-2 text-center">Del</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {cart.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-16 text-center text-slate-400">
                        <ShoppingBag className="w-10 h-10 mx-auto opacity-30 mb-2" />
                        POS Cart is Empty. Click products on right or scan barcode.
                      </td>
                    </tr>
                  ) : (
                    cart.map((item) => (
                      <tr key={item.productId} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-900 dark:text-white truncate max-w-[180px]">{item.name}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{item.productCode}</div>
                        </td>
                        <td className="py-2.5 px-2 text-center">
                          <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.productId, -1)}
                              className="w-5 h-5 rounded bg-white dark:bg-slate-700 font-black flex items-center justify-center text-slate-700 dark:text-slate-200"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, 1)}
                              className="w-5 h-5 rounded bg-white dark:bg-slate-700 font-black flex items-center justify-center text-slate-700 dark:text-slate-200"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono text-slate-800 dark:text-slate-200">{symbol}{item.unitPrice.toLocaleString()}</td>
                        <td className="py-2.5 px-2 text-right font-mono text-slate-500">{item.gstPercent}%</td>
                        <td className="py-2.5 px-3 text-right font-black text-slate-900 dark:text-white font-mono">{symbol}{item.subtotal.toLocaleString()}</td>
                        <td className="py-2.5 px-2 text-center">
                          <button onClick={() => removeFromCart(item.productId)} className="text-slate-400 hover:text-rose-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Subtotal & Summary Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 space-y-3 shrink-0">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400">Subtotal</span>
                  <div className="font-bold text-slate-900 dark:text-white">{symbol}{subtotal.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">GST (18%)</span>
                  <div className="font-bold text-slate-900 dark:text-white">{symbol}{gstTotal.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">Discount %</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={billDiscountPercent}
                    onChange={(e) => setBillDiscountPercent(Number(e.target.value))}
                    className="w-full px-2 py-0.5 rounded bg-white dark:bg-slate-900 border text-xs font-bold"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-cyan-400">Net Total</span>
                  <div className="text-base font-black text-indigo-600 dark:text-cyan-400 font-mono">{symbol}{netTotal.toLocaleString()}</div>
                </div>
              </div>

              {/* Checkout Bar */}
              <div className="flex items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                >
                  <option value="UPI">UPI Digital Payment</option>
                  <option value="Cash">Cash Drawer</option>
                  <option value="Card">POS Card Swipe</option>
                  <option value="Credit">Customer Credit</option>
                  <option value="Split Payment">Split Payment</option>
                </select>

                <button
                  onClick={handleCompleteSale}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" /> Checkout & Print Invoice (F6)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Product Catalog Grid & Filters (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm p-4 flex flex-col gap-3 min-h-0">
          {/* Search & Category Filter */}
          <div className="space-y-2 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Filter products..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold shrink-0 transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2.5 min-h-0 pr-1">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                onClick={() => addToCart(prod)}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-indigo-500 cursor-pointer transition-all flex flex-col justify-between space-y-2 group"
              >
                <img
                  src={prod.imageUrl}
                  alt={prod.name}
                  className="w-full h-16 rounded-lg object-cover border border-slate-200 group-hover:scale-105 transition-transform"
                />
                <div>
                  <div className="font-bold text-[11px] text-slate-900 dark:text-white line-clamp-1">{prod.name}</div>
                  <div className="text-[9px] text-slate-400 font-mono">{prod.code}</div>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-slate-200/50 dark:border-slate-700/50 text-[10px]">
                  <span className="text-slate-500">Stock: {prod.currentStock}</span>
                  <span className="font-black text-indigo-600 dark:text-cyan-400 font-mono">{symbol}{prod.sellingPrice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Printable Invoice Modal */}
      <PrintInvoiceModal
        isOpen={showPrintModal}
        onClose={() => setShowPrintModal(false)}
        invoice={lastInvoice}
      />
    </div>
  );
};
