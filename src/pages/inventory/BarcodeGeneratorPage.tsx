import React, { useState } from 'react';
import { Barcode as BarcodeIcon, Printer, QrCode } from 'lucide-react';
import { productService } from '../../services/productService';
import { BarcodeCanvas } from '../../components/common/BarcodeCanvas';
import type { Product } from '../../types';

export const BarcodeGeneratorPage: React.FC = () => {
  const products = productService.getProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [labelType, setLabelType] = useState<'barcode' | 'qrcode'>('barcode');
  const [copies, setCopies] = useState<number>(12);

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BarcodeIcon className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Barcode & QR Code Generator
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Generate Code128 barcodes, QR codes, and print sticker label sheets for physical products.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 shrink-0"
        >
          <Printer className="w-4 h-4" /> Print Sticker Sheet
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Controls */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Label Parameters</h3>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Product</label>
            <select
              value={selectedProduct?.id}
              onChange={(e) => {
                const found = products.find((p) => p.id === e.target.value);
                if (found) setSelectedProduct(found);
              }}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Label Format</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setLabelType('barcode')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                  labelType === 'barcode' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <BarcodeIcon className="w-4 h-4" /> Barcode 128
              </button>
              <button
                type="button"
                onClick={() => setLabelType('qrcode')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                  labelType === 'qrcode' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <QrCode className="w-4 h-4" /> 2D QR Code
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Print Copies</label>
            <input
              type="number"
              min={1}
              max={48}
              value={copies}
              onChange={(e) => setCopies(Number(e.target.value))}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
            />
          </div>
        </div>

        {/* Right Printable Grid */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Live Print Preview Grid ({copies} stickers)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
            {Array.from({ length: copies }).map((_, idx) => (
              <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl text-center shadow-sm">
                <BarcodeCanvas value={selectedProduct.barcode} type={labelType} />
                <div className="text-[10px] font-bold text-slate-900 mt-1 truncate max-w-[120px] mx-auto">{selectedProduct.name}</div>
                <div className="text-[11px] font-black text-indigo-600 mt-0.5">₹{selectedProduct.sellingPrice}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
