import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Download, 
  Printer, 
  Trash2, 
  Edit, 
  Eye, 
  SlidersHorizontal, 
  CheckSquare, 
  Square, 
  MessageSquare,
  Truck
} from 'lucide-react';
import { supplierService } from '../../services/supplierService';
import { customerService } from '../../services/customerService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import { Modal } from '../../components/common/Modal';
import type { Supplier } from '../../types';

export const SupplierListPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [suppliers, setSuppliers] = useState<Supplier[]>(() => supplierService.getSuppliers());

  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const [sortField, setSortField] = useState<keyof Supplier>('companyName');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [deleteModalId, setDeleteModalId] = useState<string | null>(null);
  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);
  const [showColVisibilityModal, setShowColVisibilityModal] = useState(false);

  const [columns, setColumns] = useState({
    logo: true,
    code: true,
    company: true,
    contact: true,
    phone: true,
    email: true,
    city: true,
    gst: true,
    payables: true,
    purchases: true,
    status: true,
  });

  const filteredSuppliers = useMemo(() => {
    return suppliers
      .filter((s) => {
        const matchesSearch =
          s.companyName.toLowerCase().includes(search.toLowerCase()) ||
          s.contactPerson.toLowerCase().includes(search.toLowerCase()) ||
          s.code.toLowerCase().includes(search.toLowerCase()) ||
          s.phone.includes(search) ||
          s.email.toLowerCase().includes(search.toLowerCase()) ||
          s.gstNumber.toLowerCase().includes(search.toLowerCase()) ||
          s.city.toLowerCase().includes(search.toLowerCase());

        const matchesStatus = selectedStatus === 'all' || s.status === selectedStatus;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        if (typeof valA === 'string') {
          valA = (valA as string).toLowerCase();
          valB = (valB as string).toLowerCase();
        }

        if (valA! < valB!) return sortOrder === 'asc' ? -1 : 1;
        if (valA! > valB!) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [suppliers, search, selectedStatus, sortField, sortOrder]);

  const totalPages = Math.ceil(filteredSuppliers.length / pageSize) || 1;
  const paginatedSuppliers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredSuppliers.slice(start, start + pageSize);
  }, [filteredSuppliers, currentPage, pageSize]);

  const handleSort = (field: keyof Supplier) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === paginatedSuppliers.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedSuppliers.map((s) => s.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleDeleteOne = () => {
    if (!deleteModalId) return;
    try {
      supplierService.deleteSupplier(deleteModalId);
      setSuppliers(supplierService.getSuppliers());
      success('Supplier record deleted');
      setDeleteModalId(null);
    } catch {
      toastError('Failed to delete supplier');
    }
  };

  const handleBulkDelete = () => {
    try {
      supplierService.bulkDeleteSuppliers(selectedIds);
      setSuppliers(supplierService.getSuppliers());
      setSelectedIds([]);
      setShowBulkDeleteModal(false);
      success(`${selectedIds.length} suppliers deleted`);
    } catch {
      toastError('Failed to execute bulk delete');
    }
  };

  const handleExportCSV = () => {
    const headers = ['Code', 'CompanyName', 'ContactPerson', 'Phone', 'WhatsApp', 'Email', 'City', 'State', 'GST', 'OutstandingPayable', 'TotalPurchases', 'Status'];
    const rows = filteredSuppliers.map((s) => [
      s.code,
      `"${s.companyName}"`,
      `"${s.contactPerson}"`,
      s.phone,
      s.whatsapp,
      s.email,
      `"${s.city}"`,
      `"${s.state}"`,
      s.gstNumber,
      s.outstandingPayable,
      s.totalPurchases,
      s.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = `Oviyam_Suppliers_Master_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    success('Supplier directory exported to CSV');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Truck className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Vendor Master Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            100 commercial vendor accounts, purchase totals, and open payables.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <button
            onClick={() => navigate('/suppliers/new')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Vendor
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search by vendor name, contact, phone, GST, city..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
          >
            <option value="all">All Status</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>

          <button
            onClick={() => setShowColVisibilityModal(true)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
            title="Toggle Columns"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Selected Action Bar */}
      {selectedIds.length > 0 && (
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 flex items-center justify-between animate-in fade-in">
          <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            {selectedIds.length} vendor accounts selected
          </div>
          <button
            onClick={() => setShowBulkDeleteModal(true)}
            className="px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Delete Selected
          </button>
        </div>
      )}

      {/* Main Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4 w-10">
                  <button onClick={handleSelectAll}>
                    {selectedIds.length > 0 && selectedIds.length === paginatedSuppliers.length ? (
                      <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </th>
                {columns.logo && <th className="py-3 px-3">Logo</th>}
                {columns.code && <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('code')}>ID</th>}
                {columns.company && <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('companyName')}>Company Name</th>}
                {columns.contact && <th className="py-3 px-3">Contact Person</th>}
                {columns.phone && <th className="py-3 px-3">Phone & WA</th>}
                {columns.email && <th className="py-3 px-3">Email</th>}
                {columns.city && <th className="py-3 px-3">City</th>}
                {columns.gst && <th className="py-3 px-3">GSTIN</th>}
                {columns.payables && <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('outstandingPayable')}>Outstanding Payable</th>}
                {columns.purchases && <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('totalPurchases')}>Total Purchases</th>}
                {columns.status && <th className="py-3 px-3">Status</th>}
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {paginatedSuppliers.length === 0 ? (
                <tr>
                  <td colSpan={13} className="py-12 text-center text-slate-400">
                    No suppliers found matching filter.
                  </td>
                </tr>
              ) : (
                paginatedSuppliers.map((s) => {
                  const isSelected = selectedIds.includes(s.id);
                  const waUrl = customerService.getWhatsAppLink(
                    s.whatsapp,
                    `Hello ${s.companyName}, greeting from Oviyam Technologies regarding PO inward status.`
                  );

                  return (
                    <tr
                      key={s.id}
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${
                        isSelected ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
                      }`}
                    >
                      <td className="py-3 px-4">
                        <button onClick={() => toggleSelectOne(s.id)}>
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      </td>
                      {columns.logo && (
                        <td className="py-3 px-3">
                          <img src={s.logoUrl} alt={s.companyName} className="w-8 h-8 rounded-lg object-cover border border-slate-200" />
                        </td>
                      )}
                      {columns.code && <td className="py-3 px-3 font-mono font-bold text-indigo-600 dark:text-cyan-400">{s.code}</td>}
                      {columns.company && (
                        <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                          <Link to={`/suppliers/${s.id}`} className="hover:text-indigo-600 dark:hover:text-cyan-400">
                            {s.companyName}
                          </Link>
                        </td>
                      )}
                      {columns.contact && <td className="py-3 px-3 font-semibold text-slate-700 dark:text-slate-300">{s.contactPerson}</td>}
                      {columns.phone && (
                        <td className="py-3 px-3">
                          <div className="font-mono text-slate-800 dark:text-slate-200">{s.phone}</div>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 hover:underline"
                          >
                            <MessageSquare className="w-3 h-3" /> WhatsApp
                          </a>
                        </td>
                      )}
                      {columns.email && <td className="py-3 px-3 text-slate-600 dark:text-slate-400 truncate max-w-[140px]">{s.email}</td>}
                      {columns.city && <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{s.city}</td>}
                      {columns.gst && <td className="py-3 px-3 font-mono text-slate-500">{s.gstNumber}</td>}
                      {columns.payables && (
                        <td className="py-3 px-3 font-black text-rose-600 dark:text-rose-400">
                          {symbol}{s.outstandingPayable.toLocaleString()}
                        </td>
                      )}
                      {columns.purchases && <td className="py-3 px-3 font-extrabold text-slate-900 dark:text-white">{symbol}{s.totalPurchases.toLocaleString()}</td>}
                      {columns.status && (
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${s.status === 'active' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                            {s.status}
                          </span>
                        </td>
                      )}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => navigate(`/suppliers/${s.id}`)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => navigate(`/suppliers/edit/${s.id}`)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800"
                            title="Edit Supplier"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteModalId(s.id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800"
                            title="Delete Supplier"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 bg-slate-50/50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-slate-500">
            Showing <span className="font-bold text-slate-900 dark:text-white">{paginatedSuppliers.length}</span> of{' '}
            <span className="font-bold text-slate-900 dark:text-white">{filteredSuppliers.length}</span> suppliers
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">Per page:</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold disabled:opacity-50"
              >
                Prev
              </button>
              <span className="px-2 font-bold text-slate-900 dark:text-white">
                {currentPage} / {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteModalId}
        onClose={() => setDeleteModalId(null)}
        title="Confirm Supplier Deletion"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Are you sure you want to remove this supplier account?
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setDeleteModalId(null)}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteOne}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-500 shadow-md"
            >
              Delete Vendor
            </button>
          </div>
        </div>
      </Modal>

      {/* Bulk Delete Modal */}
      <Modal
        isOpen={showBulkDeleteModal}
        onClose={() => setShowBulkDeleteModal(false)}
        title="Bulk Delete Supplier Accounts"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Are you sure you want to delete <span className="font-bold text-rose-500">{selectedIds.length}</span> selected supplier accounts?
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setShowBulkDeleteModal(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              onClick={handleBulkDelete}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-500 shadow-md"
            >
              Confirm Bulk Delete
            </button>
          </div>
        </div>
      </Modal>

      {/* Column Visibility Modal */}
      <Modal
        isOpen={showColVisibilityModal}
        onClose={() => setShowColVisibilityModal(false)}
        title="Customize Column Visibility"
        maxWidth="sm"
      >
        <div className="space-y-3">
          {Object.keys(columns).map((key) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300 capitalize">
              <input
                type="checkbox"
                checked={columns[key as keyof typeof columns]}
                onChange={(e) => setColumns({ ...columns, [key]: e.target.checked })}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span>{key}</span>
            </label>
          ))}
          <div className="flex justify-end pt-3">
            <button
              onClick={() => setShowColVisibilityModal(false)}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
            >
              Apply Columns
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
