import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Save, 
  ArrowLeft, 
  Sparkles, 
  Barcode as BarcodeIcon, 
  Package, 
  DollarSign, 
  Layers, 
  Image as ImageIcon,
  Plus
} from 'lucide-react';
import { productService } from '../../services/productService';
import { useToast } from '../../context/ToastContext';
import { BarcodeCanvas } from '../../components/common/BarcodeCanvas';
import type { Product, UnitType } from '../../types';

export const ProductFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);

  const { success, error: toastError } = useToast();

  const categories = productService.getCategories();
  const brands = productService.getBrands();

  const [formData, setFormData] = useState<Partial<Product>>({
    code: '',
    barcode: '',
    sku: '',
    name: '',
    categoryId: categories[0]?.id || '',
    categoryName: categories[0]?.name || '',
    brandId: brands[0]?.id || '',
    brandName: brands[0]?.name || '',
    description: '',
    purchasePrice: 100,
    sellingPrice: 150,
    mrp: 200,
    gstPercentage: 18,
    discount: 0,
    currentStock: 10,
    minStock: 5,
    maxStock: 100,
    unit: 'Pcs',
    warehouse: 'Central Warehouse (WH-01)',
    imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&auto=format&fit=crop&q=80',
    status: 'active',
    isFeatured: false,
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && id) {
      const existing = productService.getProductById(id);
      if (existing) {
        setFormData(existing);
      } else {
        toastError('Product not found');
        navigate('/products/list');
      }
    } else {
      // Auto-generate initial Code & Barcode for Add mode
      setFormData((prev) => ({
        ...prev,
        code: productService.generateNextCode(),
        barcode: productService.generateNextBarcode(),
        sku: `SKU-${Date.now().toString().slice(-6)}`,
      }));
    }
  }, [isEdit, id, navigate, toastError]);

  const handleAutoCode = () => {
    setFormData((prev) => ({ ...prev, code: productService.generateNextCode() }));
  };

  const handleAutoBarcode = () => {
    setFormData((prev) => ({ ...prev, barcode: productService.generateNextBarcode() }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name?.trim()) errs.name = 'Product name is required';
    if (!formData.code?.trim()) errs.code = 'Product code is required';
    if (!formData.barcode?.trim()) errs.barcode = 'Barcode is required';
    if ((formData.purchasePrice ?? 0) < 0) errs.purchasePrice = 'Cost cannot be negative';
    if ((formData.sellingPrice ?? 0) < 0) errs.sellingPrice = 'Price cannot be negative';
    if ((formData.currentStock ?? 0) < 0) errs.currentStock = 'Stock cannot be negative';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = (andNew: boolean = false) => {
    if (!validate()) {
      toastError('Please fix validation errors');
      return;
    }

    try {
      const selectedCat = categories.find((c) => c.id === formData.categoryId);
      const selectedBrand = brands.find((b) => b.id === formData.brandId);

      const payload = {
        ...formData,
        categoryName: selectedCat?.name || formData.categoryName || 'General',
        brandName: selectedBrand?.name || formData.brandName || 'Generic',
      } as any;

      if (isEdit && id) {
        productService.updateProduct(id, payload);
        success('Product updated successfully!');
        navigate('/products/list');
      } else {
        productService.addProduct(payload);
        success('New product added successfully!');

        if (andNew) {
          setFormData({
            code: productService.generateNextCode(),
            barcode: productService.generateNextBarcode(),
            sku: `SKU-${Date.now().toString().slice(-6)}`,
            name: '',
            categoryId: categories[0]?.id || '',
            brandId: brands[0]?.id || '',
            description: '',
            purchasePrice: 100,
            sellingPrice: 150,
            mrp: 200,
            gstPercentage: 18,
            discount: 0,
            currentStock: 10,
            minStock: 5,
            maxStock: 100,
            unit: 'Pcs',
            warehouse: 'Central Warehouse (WH-01)',
            imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&auto=format&fit=crop&q=80',
            status: 'active',
            isFeatured: false,
            notes: '',
          });
        } else {
          navigate('/products/list');
        }
      }
    } catch {
      toastError('Failed to save product');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/products/list')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {isEdit ? 'Edit Product Master' : 'Add New Product'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEdit ? `Updating product record #${id}` : 'Fill in catalog information, pricing & initial inventory'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/products/list')}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
          >
            Cancel
          </button>
          {!isEdit && (
            <button
              onClick={() => handleSave(true)}
              className="px-4 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Save & New
            </button>
          )}
          <button
            onClick={() => handleSave(false)}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Save Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form Fields */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: General Info */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Package className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> General Information
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Product Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Wireless 2D Barcode Scanner PRO"
                  className={`w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                    errors.name ? 'border-rose-500' : 'border-slate-200 dark:border-slate-700'
                  } text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500`}
                />
                {errors.name && <p className="text-[10px] text-rose-500 mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Product Code <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoCode}
                      className="text-[10px] font-bold text-indigo-600 dark:text-cyan-400 flex items-center gap-0.5 hover:underline"
                    >
                      <Sparkles className="w-3 h-3" /> Auto Gen
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.code || ''}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Barcode <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoBarcode}
                      className="text-[10px] font-bold text-indigo-600 dark:text-cyan-400 flex items-center gap-0.5 hover:underline"
                    >
                      <BarcodeIcon className="w-3 h-3" /> Auto Gen
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.barcode || ''}
                    onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">SKU</label>
                  <input
                    type="text"
                    value={formData.sku || ''}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={formData.categoryId || ''}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Brand</label>
                  <select
                    value={formData.brandId || ''}
                    onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Commercial product specs and notes..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Pricing & Tax */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <DollarSign className="w-4 h-4 text-emerald-500" /> Pricing & Tax Structure
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Purchase Cost</label>
                <input
                  type="number"
                  value={formData.purchasePrice ?? 0}
                  onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Selling Price</label>
                <input
                  type="number"
                  value={formData.sellingPrice ?? 0}
                  onChange={(e) => setFormData({ ...formData, sellingPrice: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">MRP</label>
                <input
                  type="number"
                  value={formData.mrp ?? 0}
                  onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">GST Rate %</label>
                <select
                  value={formData.gstPercentage ?? 18}
                  onChange={(e) => setFormData({ ...formData, gstPercentage: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                >
                  <option value={0}>0% (Exempt)</option>
                  <option value={5}>5%</option>
                  <option value={12}>12%</option>
                  <option value={18}>18% (Standard)</option>
                  <option value={28}>28% (Luxury)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Default Discount %</label>
                <input
                  type="number"
                  value={formData.discount ?? 0}
                  onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Inventory Levels */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Layers className="w-4 h-4 text-cyan-500" /> Inventory & Warehouse Levels
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Opening Stock</label>
                <input
                  type="number"
                  value={formData.currentStock ?? 0}
                  onChange={(e) => setFormData({ ...formData, currentStock: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Min Stock Threshold</label>
                <input
                  type="number"
                  value={formData.minStock ?? 5}
                  onChange={(e) => setFormData({ ...formData, minStock: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Max Capacity</label>
                <input
                  type="number"
                  value={formData.maxStock ?? 100}
                  onChange={(e) => setFormData({ ...formData, maxStock: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Unit</label>
                <select
                  value={formData.unit || 'Pcs'}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value as UnitType })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                >
                  <option value="Pcs">Pcs</option>
                  <option value="Box">Box</option>
                  <option value="Set">Set</option>
                  <option value="Kg">Kg</option>
                  <option value="Ltr">Ltr</option>
                  <option value="Mtr">Mtr</option>
                  <option value="Packet">Packet</option>
                  <option value="Dozen">Dozen</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Primary Warehouse</label>
              <input
                type="text"
                value={formData.warehouse || ''}
                onChange={(e) => setFormData({ ...formData, warehouse: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Right Sidebar Controls */}
        <div className="space-y-6">
          {/* Barcode Live Preview */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Barcode Live Label</h4>
            <BarcodeCanvas value={formData.barcode || '89012340000'} />
          </div>

          {/* Media & Image Upload */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-purple-500" /> Product Image
            </h4>

            {formData.imageUrl && (
              <img
                src={formData.imageUrl}
                alt="Product Preview"
                className="w-full h-40 rounded-xl object-cover border border-slate-200 dark:border-slate-800 shadow-sm"
              />
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Image URL</label>
              <input
                type="text"
                value={formData.imageUrl || ''}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Status & Featured */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Status & Options</h4>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select
                  value={formData.status || 'active'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={formData.isFeatured || false}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Feature on POS Quick Bar</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
