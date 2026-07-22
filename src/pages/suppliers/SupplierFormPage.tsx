import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Save, 
  ArrowLeft, 
  Sparkles, 
  Truck, 
  Landmark, 
  Image as ImageIcon,
  Plus
} from 'lucide-react';
import { supplierService } from '../../services/supplierService';
import { useToast } from '../../context/ToastContext';
import type { Supplier } from '../../types';

export const SupplierFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);

  const { success, error: toastError } = useToast();

  const [formData, setFormData] = useState<Partial<Supplier>>({
    code: '',
    companyName: '',
    contactPerson: '',
    logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&auto=format&fit=crop&q=80',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560001',
    gstNumber: '29SUPP1234F1Z5',
    panNumber: 'SUPP1234F',
    bankName: 'HDFC Bank Ltd',
    accountNumber: '50100123456789',
    ifscCode: 'HDFC0001234',
    openingBalance: 0,
    outstandingPayable: 0,
    totalPurchases: 0,
    lastPurchaseDate: '2026-07-20',
    paymentTerms: 'Net 30',
    creditDays: 30,
    status: 'active',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && id) {
      const existing = supplierService.getSupplierById(id);
      if (existing) {
        setFormData(existing);
      } else {
        toastError('Supplier not found');
        navigate('/suppliers/list');
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        code: supplierService.generateNextCode(),
      }));
    }
  }, [isEdit, id, navigate, toastError]);

  const handleAutoCode = () => {
    setFormData((prev) => ({ ...prev, code: supplierService.generateNextCode() }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.companyName?.trim()) errs.companyName = 'Company name is required';
    if (!formData.contactPerson?.trim()) errs.contactPerson = 'Contact person is required';
    if (!formData.phone?.trim()) errs.phone = 'Phone number is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = (andNew: boolean = false) => {
    if (!validate()) {
      toastError('Please fix validation errors');
      return;
    }

    try {
      const payload = {
        ...formData,
        whatsapp: formData.whatsapp || formData.phone,
      } as any;

      if (isEdit && id) {
        supplierService.updateSupplier(id, payload);
        success('Supplier account updated successfully!');
        navigate('/suppliers/list');
      } else {
        supplierService.addSupplier(payload);
        success('New vendor account created!');

        if (andNew) {
          setFormData({
            code: supplierService.generateNextCode(),
            companyName: '',
            contactPerson: '',
            logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&auto=format&fit=crop&q=80',
            phone: '',
            whatsapp: '',
            email: '',
            address: '',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560001',
            gstNumber: '29SUPP1234F1Z5',
            panNumber: 'SUPP1234F',
            bankName: 'HDFC Bank Ltd',
            accountNumber: '50100123456789',
            ifscCode: 'HDFC0001234',
            openingBalance: 0,
            outstandingPayable: 0,
            totalPurchases: 0,
            lastPurchaseDate: '2026-07-20',
            paymentTerms: 'Net 30',
            creditDays: 30,
            status: 'active',
            notes: '',
          });
        } else {
          navigate('/suppliers/list');
        }
      }
    } catch {
      toastError('Failed to save supplier');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/suppliers/list')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {isEdit ? 'Edit Supplier Account' : 'Add New Supplier'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEdit ? `Updating vendor record #${id}` : 'Create new vendor account, GSTIN & bank details'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/suppliers/list')}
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
            <Save className="w-4 h-4" /> Save Vendor
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Company Info */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Truck className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Vendor Company Details
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Company Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.companyName || ''}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="e.g. VisionMaster Electronics Ltd"
                  className={`w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                    errors.companyName ? 'border-rose-500' : 'border-slate-200 dark:border-slate-700'
                  } text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500`}
                />
                {errors.companyName && <p className="text-[10px] text-rose-500 mt-1">{errors.companyName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Supplier Code</label>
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
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Contact Person <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.contactPerson || ''}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                  {errors.contactPerson && <p className="text-[10px] text-rose-500 mt-1">{errors.contactPerson}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value, whatsapp: e.target.value })}
                    placeholder="9786543210"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sales@visionmaster.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Bank & Tax */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Landmark className="w-4 h-4 text-emerald-500" /> Bank Transfer & GST Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">GSTIN Number</label>
                <input
                  type="text"
                  value={formData.gstNumber || ''}
                  onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Bank Name</label>
                <input
                  type="text"
                  value={formData.bankName || ''}
                  onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Account Number</label>
                <input
                  type="text"
                  value={formData.accountNumber || ''}
                  onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">IFSC Code</label>
                <input
                  type="text"
                  value={formData.ifscCode || ''}
                  onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-purple-500" /> Vendor Logo
            </h4>
            {formData.logoUrl && (
              <img
                src={formData.logoUrl}
                alt="Logo Preview"
                className="w-20 h-20 rounded-xl object-cover border border-slate-200 mx-auto shadow-sm"
              />
            )}
            <input
              type="text"
              value={formData.logoUrl || ''}
              onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
              placeholder="Logo URL..."
              className="w-full px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Status</h4>
            <select
              value={formData.status || 'active'}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
            >
              <option value="active">Active Vendor</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
