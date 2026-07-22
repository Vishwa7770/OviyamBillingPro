import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Printer, 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  Building2, 
  Landmark 
} from 'lucide-react';
import { supplierService } from '../../services/supplierService';
import { customerService } from '../../services/customerService';
import { useCompany } from '../../context/CompanyContext';
import type { Supplier, LedgerEntry } from '../../types';

export const SupplierProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { settings } = useCompany();
  const symbol = settings.currencySymbol || '₹';

  const [supplier, setSupplier] = useState<Supplier | null>(null);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);

  useEffect(() => {
    if (id) {
      const found = supplierService.getSupplierById(id);
      if (found) {
        setSupplier(found);
        setLedger(supplierService.getSupplierLedger(id));
      } else {
        navigate('/suppliers/list');
      }
    }
  }, [id, navigate]);

  if (!supplier) return null;

  const waUrl = customerService.getWhatsAppLink(
    supplier.whatsapp,
    `Hello ${supplier.companyName}, greeting from Oviyam Technologies regarding open purchase orders.`
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/suppliers/list')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">{supplier.companyName}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              Code: {supplier.code} • Contact: {supplier.contactPerson} • GSTIN: {supplier.gstNumber}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" /> WhatsApp
          </a>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print Ledger
          </button>
          <button
            onClick={() => navigate(`/suppliers/edit/${supplier.id}`)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Edit className="w-4 h-4" /> Edit Vendor
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-6">
            <img
              src={supplier.logoUrl}
              alt={supplier.companyName}
              className="w-24 h-24 rounded-2xl object-cover border border-slate-200 shrink-0 shadow-sm"
            />
            <div className="space-y-3 flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 dark:text-cyan-400 uppercase tracking-wider">VENDOR PROFILE</span>
                <span className="text-xs text-slate-400 font-mono">Last Inward: {supplier.lastPurchaseDate}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">{supplier.companyName}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Phone className="w-4 h-4 text-slate-400" /> {supplier.phone}
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Mail className="w-4 h-4 text-slate-400" /> {supplier.email}
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" /> {supplier.address}, {supplier.city}, {supplier.state} - {supplier.pincode}
                </div>
              </div>
            </div>
          </div>

          {/* Financial Payables Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">Lifetime Purchase PO Inwards</span>
              <div className="text-xl font-black text-slate-900 dark:text-white mt-1">{symbol}{supplier.totalPurchases.toLocaleString()}</div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">Outstanding Vendor Payable Balance</span>
              <div className="text-xl font-black text-rose-600 dark:text-rose-400 mt-1">{symbol}{supplier.outstandingPayable.toLocaleString()}</div>
            </div>
          </div>

          {/* Vendor Ledger */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Vendor Purchase & Payment Ledger</h3>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase">
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Voucher Type</th>
                  <th className="pb-2">Voucher No</th>
                  <th className="pb-2">Description</th>
                  <th className="pb-2 text-right">Debit (-Dr)</th>
                  <th className="pb-2 text-right">Credit (+Cr)</th>
                  <th className="pb-2 text-right">Payable Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {ledger.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 text-slate-500 font-mono">{l.date}</td>
                    <td className="py-2.5 font-bold text-slate-800 dark:text-slate-200">{l.voucherType}</td>
                    <td className="py-2.5 font-mono text-indigo-600 dark:text-cyan-400">{l.voucherNo}</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-400">{l.description}</td>
                    <td className="py-2.5 text-right font-bold text-emerald-600">{l.debit > 0 ? `${symbol}${l.debit.toLocaleString()}` : '-'}</td>
                    <td className="py-2.5 text-right font-bold text-slate-900 dark:text-white">{l.credit > 0 ? `${symbol}${l.credit.toLocaleString()}` : '-'}</td>
                    <td className="py-2.5 text-right font-black text-rose-600 dark:text-rose-400">{symbol}{l.runningBalance.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Landmark className="w-4 h-4 text-emerald-500" /> Bank Transfer Details
            </h4>
            <div className="text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Bank:</span>
                <span className="font-bold text-slate-900 dark:text-white">{supplier.bankName || 'HDFC Bank'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Account No:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{supplier.accountNumber || '501001234567'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">IFSC Code:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{supplier.ifscCode || 'HDFC0001234'}</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-500" /> GST & Tax Profile
            </h4>
            <div className="text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">GSTIN:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{supplier.gstNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">PAN:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{supplier.panNumber}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
