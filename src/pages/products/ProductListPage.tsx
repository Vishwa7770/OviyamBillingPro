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
  ArrowUpDown,
  Barcode as BarcodeIcon,
  AlertTriangle
} from 'lucide-react';
import { productService } from '../../services/productService';
import { inventoryService } from '../../services/inventoryService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import { Modal } from '../../components/common/Modal';
import type { Product } from '../../types';

export const ProductListPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [products, setProducts] = useState<Product[]>(() => productService.getProducts());
  const categories = useMemo(() => productService.getCategories(), []);
  const brands = useMemo(() => productService.getBrands(), []);

  // Filters & Search
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Sorting
  const [sortField, setSortField] = useState<keyof Product>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Selection & Pagination
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modals
  const [deleteModalId, setDeleteModalId] = useState<string | null>(null);
  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);
  const [showColVisibilityModal, setShowColVisibilityModal] = useState(false);

  // Column visibility state
  const [columns, setColumns] = useState({
    image: true,
    code: true,
    barcode: true,
    name: true,
    category: true,
    brand: true,
    cost: true,
    price: true,
    stock: true,
    gst: true,
    status: true,
  });

  // Filtered & Sorted list
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch = 
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.code.toLowerCase().includes(search.toLowerCase()) ||
          p.barcode.includes(search) ||
          p.sku.toLowerCase().includes(search.toLowerCase());
        
        const matchesCat = selectedCategory === 'all' || p.categoryId === selectedCategory;
        const matchesBrand = selectedBrand === 'all' || p.brandId === selectedBrand;
        const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;

        return matchesSearch && matchesCat && matchesBrand && matchesStatus;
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
  }, [products, search, selectedCategory, selectedBrand, selectedStatus, sortField, sortOrder]);

  // Paginated data
  const totalPages = Math.ceil(filteredProducts.length / pageSize) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  // Handlers
  const handleSort = (field: keyof Product) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === paginatedProducts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedProducts.map((p) => p.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleDeleteOne = () => {
    if (!deleteModalId) return;
    try {
      productService.deleteProduct(deleteModalId);
      setProducts(productService.getProducts());
      success('Product deleted successfully');
      setDeleteModalId(null);
    } catch {
      toastError('Failed to delete product');
    }
  };

  const handleBulkDelete = () => {
    try {
      productService.bulkDeleteProducts(selectedIds);
      setProducts(productService.getProducts());
      setSelectedIds([]);
      setShowBulkDeleteModal(false);
      success(`${selectedIds.length} products deleted`);
    } catch {
      toastError('Failed to execute bulk delete');
    }
  };

  const handleExportCSV = () => {
    inventoryService.exportToCSV(filteredProducts);
    success('Product list exported to CSV');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Product Catalog Master
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Manage product items, pricing, SKU codes, barcodes, and stock levels.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <button
            onClick={() => navigate('/products/new')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Input */}
          <div className="relative lg:col-span-2">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search by name, code, barcode, SKU..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Categories ({categories.length})</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Brand Filter */}
          <div className="relative">
            <select
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Brands ({brands.length})</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter & Column Vis */}
          <div className="flex items-center gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>

            <button
              onClick={() => setShowColVisibilityModal(true)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shrink-0"
              title="Toggle Column Visibility"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selected Items Bulk Action Bar */}
        {selectedIds.length > 0 && (
          <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 flex items-center justify-between animate-in fade-in">
            <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {selectedIds.length} items selected
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  productService.bulkUpdateStatus(selectedIds, 'active');
                  setProducts(productService.getProducts());
                  setSelectedIds([]);
                  success('Selected items updated to Active');
                }}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500"
              >
                Mark Active
              </button>
              <button
                onClick={() => {
                  productService.bulkUpdateStatus(selectedIds, 'inactive');
                  setProducts(productService.getProducts());
                  setSelectedIds([]);
                  success('Selected items updated to Inactive');
                }}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-600 text-white hover:bg-amber-500"
              >
                Mark Inactive
              </button>
              <button
                onClick={() => setShowBulkDeleteModal(true)}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white hover:bg-rose-500 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Bulk Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Data Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4 w-10">
                  <button onClick={handleSelectAll}>
                    {selectedIds.length > 0 && selectedIds.length === paginatedProducts.length ? (
                      <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </th>
                {columns.image && <th className="py-3 px-3">Image</th>}
                {columns.code && (
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('code')}>
                    <div className="flex items-center gap-1">
                      Code <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                )}
                {columns.barcode && <th className="py-3 px-3">Barcode</th>}
                {columns.name && (
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('name')}>
                    <div className="flex items-center gap-1">
                      Product Name <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                )}
                {columns.category && <th className="py-3 px-3">Category</th>}
                {columns.brand && <th className="py-3 px-3">Brand</th>}
                {columns.cost && (
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('purchasePrice')}>
                    <div className="flex items-center gap-1">
                      Cost <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                )}
                {columns.price && (
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('sellingPrice')}>
                    <div className="flex items-center gap-1">
                      Selling Price <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                )}
                {columns.stock && (
                  <th className="py-3 px-3 cursor-pointer" onClick={() => handleSort('currentStock')}>
                    <div className="flex items-center gap-1">
                      Stock <ArrowUpDown className="w-3 h-3" />
                    </div>
                  </th>
                )}
                {columns.gst && <th className="py-3 px-3">GST %</th>}
                {columns.status && <th className="py-3 px-3">Status</th>}
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {paginatedProducts.length === 0 ? (
                <tr>
                  <td colSpan={13} className="py-12 text-center text-slate-400">
                    No products found matching criteria.
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((p) => {
                  const isSelected = selectedIds.includes(p.id);
                  const isLowStock = p.currentStock > 0 && p.currentStock <= p.minStock;
                  const isOut = p.currentStock === 0;

                  return (
                    <tr
                      key={p.id}
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${
                        isSelected ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : ''
                      }`}
                    >
                      <td className="py-3 px-4">
                        <button onClick={() => toggleSelectOne(p.id)}>
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      </td>
                      {columns.image && (
                        <td className="py-3 px-3">
                          <img
                            src={p.imageUrl}
                            alt={p.name}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-800 shadow-sm"
                          />
                        </td>
                      )}
                      {columns.code && <td className="py-3 px-3 font-mono font-bold text-indigo-600 dark:text-cyan-400">{p.code}</td>}
                      {columns.barcode && (
                        <td className="py-3 px-3 font-mono text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-3">
                          <BarcodeIcon className="w-3.5 h-3.5 text-slate-400" /> {p.barcode}
                        </td>
                      )}
                      {columns.name && (
                        <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                          <Link to={`/products/${p.id}`} className="hover:text-indigo-600 dark:hover:text-cyan-400">
                            {p.name}
                          </Link>
                          {p.isFeatured && (
                            <span className="ml-1.5 text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
                              FEATURED
                            </span>
                          )}
                        </td>
                      )}
                      {columns.category && <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{p.categoryName}</td>}
                      {columns.brand && <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{p.brandName}</td>}
                      {columns.cost && <td className="py-3 px-3 font-medium text-slate-500">{symbol}{p.purchasePrice.toLocaleString()}</td>}
                      {columns.price && <td className="py-3 px-3 font-extrabold text-slate-900 dark:text-white">{symbol}{p.sellingPrice.toLocaleString()}</td>}
                      {columns.stock && (
                        <td className="py-3 px-3">
                          <span
                            className={`font-bold flex items-center gap-1 ${
                              isOut
                                ? 'text-rose-600 dark:text-rose-400'
                                : isLowStock
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {(isOut || isLowStock) && <AlertTriangle className="w-3.5 h-3.5" />}
                            {p.currentStock} {p.unit}
                          </span>
                        </td>
                      )}
                      {columns.gst && <td className="py-3 px-3 font-semibold text-slate-500">{p.gstPercentage}%</td>}
                      {columns.status && (
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                              p.status === 'active'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                      )}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => navigate(`/products/${p.id}`)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => navigate(`/products/edit/${p.id}`)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteModalId(p.id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800"
                            title="Delete Product"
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
            Showing <span className="font-bold text-slate-900 dark:text-white">{paginatedProducts.length}</span> of{' '}
            <span className="font-bold text-slate-900 dark:text-white">{filteredProducts.length}</span> products
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">Rows per page:</span>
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
        title="Confirm Product Deletion"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Are you sure you want to delete this product from the inventory master? This action cannot be undone.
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
              Delete Product
            </button>
          </div>
        </div>
      </Modal>

      {/* Bulk Delete Modal */}
      <Modal
        isOpen={showBulkDeleteModal}
        onClose={() => setShowBulkDeleteModal(false)}
        title="Bulk Delete Products"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            You are about to delete <span className="font-bold text-rose-500">{selectedIds.length}</span> selected products. Are you sure?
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
