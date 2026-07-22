import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Printer
} from 'lucide-react';
import { productService } from '../../services/productService';
import { inventoryService } from '../../services/inventoryService';
import { useCompany } from '../../context/CompanyContext';
import { BarcodeCanvas } from '../../components/common/BarcodeCanvas';
import type { Product, StockMovement } from '../../types';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [product, setProduct] = useState<Product | null>(null);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'barcode'>('overview');

  useEffect(() => {
    if (id) {
      const found = productService.getProductById(id);
      if (found) {
        setProduct(found);
        const allMovements = inventoryService.getStockMovements();
        setMovements(allMovements.filter((m) => m.productId === id));
      } else {
        navigate('/products/list');
      }
    }
  }, [id, navigate]);

  if (!product) return null;

  const margin = Math.round(((product.sellingPrice - product.purchasePrice) / product.sellingPrice) * 100);

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/products/list')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">{product.name}</h1>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${product.status === 'active' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400' : 'bg-slate-100 text-slate-500'}`}>
                {product.status}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              Code: {product.code} • SKU: {product.sku} • Barcode: {product.barcode}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print Profile
          </button>
          <button
            onClick={() => navigate(`/products/edit/${product.id}`)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Edit className="w-4 h-4" /> Edit Product
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${activeTab === 'overview' ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
        >
          Product Overview
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${activeTab === 'history' ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
        >
          Stock Movement Log ({movements.length})
        </button>
        <button
          onClick={() => setActiveTab('barcode')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${activeTab === 'barcode' ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
        >
          Printable Barcode & QR Label
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Profile Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-6">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-44 h-44 rounded-2xl object-cover border border-slate-200 dark:border-slate-800 shadow-md shrink-0"
              />
              <div className="space-y-3 flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 uppercase tracking-wider">{product.categoryName}</span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{product.brandName}</span>
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">{product.name}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{product.description}</p>

                <div className="pt-2 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400">Warehouse Location:</span>
                    <div className="font-bold text-slate-800 dark:text-slate-200">{product.warehouse}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">GST Tax Rate:</span>
                    <div className="font-bold text-slate-800 dark:text-slate-200">{product.gstPercentage}% GST</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial & Stock Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">Purchase Cost</span>
                <div className="text-xl font-black text-slate-900 dark:text-white mt-1">{symbol}{product.purchasePrice.toLocaleString()}</div>
                <div className="text-[10px] text-slate-400 mt-1">Vendor Inward Price</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">Selling Price</span>
                <div className="text-xl font-black text-indigo-600 dark:text-cyan-400 mt-1">{symbol}{product.sellingPrice.toLocaleString()}</div>
                <div className="text-[10px] text-emerald-500 font-bold mt-1">+{margin}% Profit Margin</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">Current Stock</span>
                <div className="text-xl font-black text-slate-900 dark:text-white mt-1">{product.currentStock} {product.unit}</div>
                <div className="text-[10px] text-slate-400 mt-1">Min Threshold: {product.minStock} {product.unit}</div>
              </div>
            </div>
          </div>

          {/* Right Barcode Canvas Preview */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Barcode & Price Tag</h4>
              <BarcodeCanvas value={product.barcode} />
              <div className="text-center">
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">{product.name}</div>
                <div className="text-indigo-600 dark:text-cyan-400 font-black text-lg mt-0.5">{symbol}{product.sellingPrice.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Stock Movement History</h3>
          {movements.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">No stock movement logs recorded yet for this product.</div>
          ) : (
            <div className="space-y-4">
              {movements.map((m) => (
                <div key={m.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 text-xs flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white capitalize">{m.type.replace('_', ' ')} ({m.quantity > 0 ? `+${m.quantity}` : m.quantity})</div>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">{m.remarks}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">Ref: {m.referenceNo} • By {m.performedBy}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{m.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'barcode' && (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center space-y-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">A4 Label Grid Preview</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border border-slate-200 p-6 rounded-2xl bg-slate-50">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="p-3 bg-white border border-slate-300 rounded-xl text-center">
                <BarcodeCanvas value={product.barcode} />
                <div className="text-[10px] font-bold text-slate-900 mt-1 truncate max-w-[120px]">{product.name}</div>
                <div className="text-[11px] font-extrabold text-indigo-600">{symbol}{product.sellingPrice}</div>
              </div>
            ))}
          </div>
          <button
            onClick={() => window.print()}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-2 shadow-md"
          >
            <Printer className="w-4 h-4" /> Print Barcode Sheet
          </button>
        </div>
      )}
    </div>
  );
};
