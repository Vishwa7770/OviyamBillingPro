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
  FileText, 
  Upload, 
  Trash2,
  Crown
} from 'lucide-react';
import { customerService } from '../../services/customerService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { Customer, LedgerEntry, CRMDocument } from '../../types';

export const CustomerProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [documents, setDocuments] = useState<CRMDocument[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'ledger' | 'documents'>('overview');

  // Document Upload state
  const [docType, setDocType] = useState<CRMDocument['docType']>('GST Certificate');
  const [docFileName, setDocFileName] = useState('');

  useEffect(() => {
    if (id) {
      const found = customerService.getCustomerById(id);
      if (found) {
        setCustomer(found);
        setLedger(customerService.getLedger(id));
        setDocuments(customerService.getDocuments(id));
      } else {
        navigate('/customers/list');
      }
    }
  }, [id, navigate]);

  if (!customer) return null;

  const waUrl = customerService.getWhatsAppLink(
    customer.whatsapp,
    `Hello ${customer.name}, greeting from Oviyam Technologies! Your current outstanding balance is ${symbol}${customer.outstandingBalance}.`
  );

  const mailUrl = customerService.getMailtoLink(
    customer.email,
    'Statement & Account Update - Oviyam Technologies',
    `Hi ${customer.name},\n\nWe appreciate your business! Your account statement shows a current balance of ${symbol}${customer.outstandingBalance}.\n\nThank you!`
  );

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docFileName.trim()) return;

    try {
      customerService.addDocument({
        entityId: customer.id,
        entityType: 'customer',
        docType,
        fileName: docFileName,
        fileSize: '850 KB',
        fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      });
      setDocuments(customerService.getDocuments(customer.id));
      setDocFileName('');
      success('Document attached to customer profile');
    } catch {
      toastError('Failed to attach document');
    }
  };

  const handleDeleteDocument = (docId: string) => {
    customerService.deleteDocument(docId);
    setDocuments(customerService.getDocuments(customer.id));
    success('Document deleted');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/customers/list')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">{customer.name}</h1>
              {customer.isPremium && (
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-black bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
                  <Crown className="w-3 h-3" /> VIP Client
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              Code: {customer.code} • GSTIN: {customer.gstNumber} • Type: {customer.customerType}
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
            <MessageSquare className="w-4 h-4" /> Send WhatsApp
          </a>
          <a
            href={mailUrl}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Mail className="w-4 h-4" /> Send Email
          </a>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print Ledger
          </button>
          <button
            onClick={() => navigate(`/customers/edit/${customer.id}`)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Edit className="w-4 h-4" /> Edit Account
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${activeTab === 'overview' ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
        >
          Profile Overview
        </button>
        <button
          onClick={() => setActiveTab('ledger')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${activeTab === 'ledger' ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
        >
          Account Ledger & Statement ({ledger.length})
        </button>
        <button
          onClick={() => setActiveTab('documents')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-colors ${activeTab === 'documents' ? 'border-indigo-600 text-indigo-600 dark:text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
        >
          Compliance Documents ({documents.length})
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-6">
              <img
                src={customer.photoUrl}
                alt={customer.name}
                className="w-28 h-28 rounded-full object-cover border-2 border-indigo-500 shrink-0 shadow-md"
              />
              <div className="space-y-3 flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-600 dark:text-cyan-400 uppercase tracking-wider">{customer.customerType} CLIENT</span>
                  <span className="text-xs text-slate-400 font-mono">Last Purchase: {customer.lastPurchaseDate}</span>
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">{customer.name}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Phone className="w-4 h-4 text-slate-400" /> {customer.phone}
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Mail className="w-4 h-4 text-slate-400" /> {customer.email}
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 sm:col-span-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" /> {customer.address}, {customer.city}, {customer.state} - {customer.pincode}
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">Total Lifetime Purchases</span>
                <div className="text-xl font-black text-slate-900 dark:text-white mt-1">{symbol}{customer.totalPurchases.toLocaleString()}</div>
                <div className="text-[10px] text-slate-400 mt-1">Cumulative checkouts</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">Outstanding Balance Due</span>
                <div className="text-xl font-black text-rose-600 dark:text-rose-400 mt-1">{symbol}{customer.outstandingBalance.toLocaleString()}</div>
                <div className="text-[10px] text-rose-500 font-bold mt-1">Pending payment</div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">Assigned Credit Limit</span>
                <div className="text-xl font-black text-indigo-600 dark:text-cyan-400 mt-1">{symbol}{customer.creditLimit.toLocaleString()}</div>
                <div className="text-[10px] text-slate-400 mt-1">Terms: {customer.paymentTerms}</div>
              </div>
            </div>
          </div>

          {/* Right Tax & Notes */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-500" /> Business Tax Profile
              </h4>
              <div className="text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">GSTIN:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{customer.gstNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">PAN:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{customer.panNumber}</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Account Notes</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{customer.notes || 'No notes specified.'}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'ledger' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Statement of Account Ledger</h3>
            <span className="text-xs font-bold text-rose-500">Current Balance: {symbol}{customer.outstandingBalance.toLocaleString()}</span>
          </div>

          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase">
                <th className="pb-2">Date</th>
                <th className="pb-2">Voucher Type</th>
                <th className="pb-2">Voucher No</th>
                <th className="pb-2">Description</th>
                <th className="pb-2 text-right">Debit (+Dr)</th>
                <th className="pb-2 text-right">Credit (-Cr)</th>
                <th className="pb-2 text-right">Running Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ledger.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-2.5 text-slate-500 font-mono">{l.date}</td>
                  <td className="py-2.5 font-bold text-slate-800 dark:text-slate-200">{l.voucherType}</td>
                  <td className="py-2.5 font-mono text-indigo-600 dark:text-cyan-400">{l.voucherNo}</td>
                  <td className="py-2.5 text-slate-600 dark:text-slate-400">{l.description}</td>
                  <td className="py-2.5 text-right font-bold text-slate-900 dark:text-white">{l.debit > 0 ? `${symbol}${l.debit.toLocaleString()}` : '-'}</td>
                  <td className="py-2.5 text-right font-bold text-emerald-600">{l.credit > 0 ? `${symbol}${l.credit.toLocaleString()}` : '-'}</td>
                  <td className="py-2.5 text-right font-black text-indigo-600 dark:text-cyan-400">{symbol}{l.runningBalance.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Attach Compliance Document</h3>
            <form onSubmit={handleAddDocument} className="flex flex-col sm:flex-row gap-3">
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value as any)}
                className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
              >
                <option value="GST Certificate">GST Certificate</option>
                <option value="PAN Card">PAN Card</option>
                <option value="Business License">Business License</option>
                <option value="Prescription">Prescription</option>
                <option value="ID Proof">ID Proof</option>
              </select>
              <input
                type="text"
                required
                value={docFileName}
                onChange={(e) => setDocFileName(e.target.value)}
                placeholder="e.g. GST_Certificate_2026.pdf"
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow flex items-center gap-1.5"
              >
                <Upload className="w-4 h-4" /> Attach Document
              </button>
            </form>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Attached Files ({documents.length})</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {documents.map((d) => (
                <div key={d.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-indigo-600 dark:text-cyan-400 shrink-0" />
                    <div>
                      <div className="font-bold text-xs text-slate-900 dark:text-white">{d.fileName}</div>
                      <div className="text-[10px] text-slate-400">{d.docType} • {d.fileSize} • {d.uploadedAt}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteDocument(d.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
