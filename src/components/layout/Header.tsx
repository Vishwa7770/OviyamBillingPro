import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Settings, 
  LogOut, 
  User as UserIcon, 
  ChevronDown, 
  ShieldCheck, 
  Sparkles,
  Command,
  Package,
  Users,
  Receipt,
  Truck,
  UserCheck,
  Store,
  ArrowRight,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useCompany } from '../../context/CompanyContext';
import { dbService } from '../../services/dbService';
import { productService } from '../../services/productService';
import { customerService } from '../../services/customerService';
import { supplierService } from '../../services/supplierService';
import { billingService } from '../../services/billingService';
import { employeeService } from '../../services/employeeService';
import { enterpriseService } from '../../services/enterpriseService';

interface HeaderProps {
  onToggleMobileSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const { user, logout, switchRole } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { company } = useCompany();
  const navigate = useNavigate();

  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  // Global Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const notifications = dbService.getNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;

  const roles = ['Super Admin', 'Admin', 'Manager', 'Cashier', 'Staff'] as const;

  // Global Ctrl + K Keyboard Shortcut Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 50);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter Search Data
  const query = searchQuery.trim().toLowerCase();

  const matchedModules = [
    { name: 'Billing POS Screen', path: '/billing/pos' },
    { name: 'Sales Invoices & Receipts', path: '/billing/history' },
    { name: 'Sales Returns', path: '/billing/returns' },
    { name: 'Hold Bills & Drafts', path: '/billing/hold' },
    { name: 'Quotations & Estimates', path: '/billing/quotations' },
    { name: 'Product Catalog', path: '/products/list' },
    { name: 'Categories & Brands', path: '/products/categories' },
    { name: 'Inventory & Stock Movements', path: '/inventory' },
    { name: 'Low Stock Alerts', path: '/inventory/low-stock' },
    { name: 'Barcode Generator', path: '/inventory/barcodes' },
    { name: 'Customer Directory', path: '/customers/list' },
    { name: 'Customer Follow-ups', path: '/customers/followups' },
    { name: 'Supplier Directory', path: '/suppliers/list' },
    { name: 'New Purchase Entry', path: '/purchases/new' },
    { name: 'Purchase History', path: '/purchases/history' },
    { name: 'Supplier Payments', path: '/purchases/payments' },
    { name: 'BI Reports Dashboard', path: '/reports' },
    { name: 'Financial P&L Statements', path: '/reports/financial' },
    { name: 'GST GSTR-1 Tax Returns', path: '/reports/gst' },
    { name: 'HR & Employee Directory', path: '/employees/list' },
    { name: 'Attendance & Leave Logs', path: '/employees/attendance' },
    { name: 'Payroll Payslips Generator', path: '/employees/payroll' },
    { name: 'Multi-Company Holdings', path: '/enterprise/companies' },
    { name: '50 Outlets Branch Directory', path: '/enterprise/branches' },
    { name: 'Inter-Branch Stock Transfers', path: '/enterprise/transfers' },
    { name: 'Franchise Network', path: '/enterprise/franchise' },
    { name: 'AI Business Copilot', path: '/smart/ai' },
    { name: 'WhatsApp & Email Dispatch', path: '/smart/automation' },
    { name: 'OCR Document Scanner', path: '/smart/ocr' },
    { name: 'QR Ratings & Loyalty Points', path: '/smart/feedback' },
    { name: 'Eye Test Appointments', path: '/smart/appointments' },
    { name: 'Security Audit Logs', path: '/security/audit' },
    { name: 'Backup Center Vault', path: '/security/backup' },
    { name: 'System Settings', path: '/settings' },
    { name: 'White-Label Branding Engine', path: '/settings/whitelabel' },
    { name: 'Help Center & Manual', path: '/help' },
  ].filter(m => query && m.name.toLowerCase().includes(query));

  const matchedProducts = query
    ? productService.getProducts().filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.sku.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query) ||
        p.brandName.toLowerCase().includes(query)
      ).slice(0, 5)
    : [];

  const matchedCustomers = query
    ? customerService.getCustomers().filter(c => 
        c.name.toLowerCase().includes(query) || 
        c.phone.includes(query) ||
        c.city.toLowerCase().includes(query)
      ).slice(0, 5)
    : [];

  const matchedInvoices = query
    ? billingService.getInvoices().filter(b => 
        b.invoiceNo.toLowerCase().includes(query) || 
        b.customerName.toLowerCase().includes(query) ||
        b.paymentMethod.toLowerCase().includes(query)
      ).slice(0, 5)
    : [];

  const matchedSuppliers = query
    ? supplierService.getSuppliers().filter(s => 
        s.companyName.toLowerCase().includes(query) || 
        s.contactPerson.toLowerCase().includes(query) ||
        s.phone.includes(query)
      ).slice(0, 4)
    : [];

  const matchedEmployees = query
    ? employeeService.getEmployees().filter(e => 
        e.fullName.toLowerCase().includes(query) || 
        e.employeeId.toLowerCase().includes(query) ||
        e.role.toLowerCase().includes(query) ||
        e.department.toLowerCase().includes(query)
      ).slice(0, 4)
    : [];

  const matchedBranches = query
    ? enterpriseService.getBranches().filter(br => 
        br.name.toLowerCase().includes(query) || 
        br.code.toLowerCase().includes(query) ||
        br.city.toLowerCase().includes(query)
      ).slice(0, 4)
    : [];

  const hasResults = query.length > 0 && (
    matchedModules.length > 0 ||
    matchedProducts.length > 0 ||
    matchedCustomers.length > 0 ||
    matchedInvoices.length > 0 ||
    matchedSuppliers.length > 0 ||
    matchedEmployees.length > 0 ||
    matchedBranches.length > 0
  );

  const handleSelectResult = (path: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between transition-colors">
      {/* Left Branding & Search */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="hidden sm:flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[10px] flex items-center justify-center font-bold text-indigo-600 dark:text-cyan-400 text-lg">
              O
            </div>
          </div>
          <div>
            <div className="font-extrabold tracking-tight text-slate-900 dark:text-white leading-none text-base flex items-center gap-1.5">
              <span>{company.name}</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-slate-800 text-indigo-600 dark:text-cyan-400 font-mono">
                HQ BR-01
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              {company.tagline}
            </div>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative flex-1 max-w-md ml-0 sm:ml-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search bills, products, customers... (Ctrl + K)"
              value={searchQuery}
              onFocus={() => setIsSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              className="w-full pl-9 pr-12 py-1.5 text-xs sm:text-sm rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all text-slate-800 dark:text-slate-100 placeholder-slate-400"
            />
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center">
              {searchQuery ? (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setIsSearchOpen(false);
                  }}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-slate-200 dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600">
                  <Command className="w-2.5 h-2.5" /> K
                </kbd>
              )}
            </div>
          </div>

          {/* Global Search Live Results Dropdown Modal */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[440px] overflow-y-auto z-50 p-3 space-y-3 animate-in fade-in zoom-in-95 duration-150">
              {!hasResults && (
                <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  No matching items found for "<span className="font-bold text-slate-900 dark:text-white">{searchQuery}</span>".
                </div>
              )}

              {/* ERP Modules Match */}
              {matchedModules.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">ERP Pages & Navigation ({matchedModules.length})</div>
                  {matchedModules.map((m, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectResult(m.path)}
                      className="w-full text-left p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs flex items-center justify-between font-medium text-slate-900 dark:text-white"
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" /> {m.name}
                      </span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </button>
                  ))}
                </div>
              )}

              {/* Products Match */}
              {matchedProducts.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Products ({matchedProducts.length})</div>
                  {matchedProducts.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSelectResult(`/products/list`)}
                      className="w-full text-left p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs flex items-center justify-between text-slate-900 dark:text-white"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <Package className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span className="font-bold truncate">{p.name}</span>
                        <span className="text-[10px] font-mono text-slate-400 shrink-0">({p.sku})</span>
                      </div>
                      <span className="font-mono font-bold text-emerald-600 shrink-0">₹{p.sellingPrice.toLocaleString()}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Customers Match */}
              {matchedCustomers.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Customers ({matchedCustomers.length})</div>
                  {matchedCustomers.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleSelectResult(`/customers/${c.id}`)}
                      className="w-full text-left p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs flex items-center justify-between text-slate-900 dark:text-white"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <Users className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        <span className="font-bold truncate">{c.name}</span>
                        <span className="text-[10px] font-mono text-slate-400 shrink-0">{c.phone}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0">{c.city}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Invoices Match */}
              {matchedInvoices.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Sales Invoices ({matchedInvoices.length})</div>
                  {matchedInvoices.map((inv) => (
                    <button
                      key={inv.id}
                      onClick={() => handleSelectResult('/billing/history')}
                      className="w-full text-left p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs flex items-center justify-between text-slate-900 dark:text-white"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <Receipt className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400 shrink-0">{inv.invoiceNo}</span>
                        <span className="text-slate-500 truncate">{inv.customerName}</span>
                      </div>
                      <span className="font-mono font-bold text-slate-900 dark:text-white shrink-0">₹{inv.netTotal.toLocaleString()}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Suppliers Match */}
              {matchedSuppliers.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Vendors / Suppliers ({matchedSuppliers.length})</div>
                  {matchedSuppliers.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleSelectResult(`/suppliers/${s.id}`)}
                      className="w-full text-left p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs flex items-center justify-between text-slate-900 dark:text-white"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <Truck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span className="font-bold truncate">{s.companyName}</span>
                        <span className="text-slate-400 truncate">({s.contactPerson})</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">{s.phone}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Employees Match */}
              {matchedEmployees.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Employees & Staff ({matchedEmployees.length})</div>
                  {matchedEmployees.map((e) => (
                    <button
                      key={e.id}
                      onClick={() => handleSelectResult(`/employees/${e.id}`)}
                      className="w-full text-left p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs flex items-center justify-between text-slate-900 dark:text-white"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <UserCheck className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span className="font-bold truncate">{e.fullName}</span>
                        <span className="text-slate-400 font-mono text-[10px]">({e.employeeId})</span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0">{e.role}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Outlets Match */}
              {matchedBranches.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Store Outlets ({matchedBranches.length})</div>
                  {matchedBranches.map((br) => (
                    <button
                      key={br.id}
                      onClick={() => handleSelectResult('/enterprise/branches')}
                      className="w-full text-left p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-xs flex items-center justify-between text-slate-900 dark:text-white"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <Store className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                        <span className="font-bold truncate">{br.name}</span>
                        <span className="text-[10px] font-mono text-indigo-600 dark:text-cyan-400 shrink-0">{br.code}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 shrink-0">{br.city}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Toolbar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Role Switcher Tag for Testing RBAC */}
        <div className="relative">
          <button
            onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
            title="Click to quickly switch roles for testing RBAC"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{user?.role || 'Guest'}</span>
            <ChevronDown className="w-3 h-3 opacity-75" />
          </button>

          {showRoleSwitcher && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Switch Role (Demo)
              </div>
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={async () => {
                    await switchRole(r);
                    setShowRoleSwitcher(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors ${
                    user?.role === r ? 'text-indigo-600 dark:text-cyan-400 font-bold bg-indigo-50/50 dark:bg-slate-800/50' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>{r}</span>
                  {user?.role === r && <Sparkles className="w-3 h-3 text-indigo-600 dark:text-cyan-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-3 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-4 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">Notifications</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  {unreadCount} new
                </span>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-semibold text-xs text-slate-900 dark:text-white">{n.title}</div>
                      <div className="text-[10px] text-slate-400 whitespace-nowrap">{n.timestamp}</div>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{n.message}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Settings */}
        <button
          onClick={() => navigate('/settings')}
          className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors hidden sm:block"
          title="Quick Settings"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/20"
            />
          </button>

          {showUserDropdown && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                <div className="font-bold text-sm text-slate-900 dark:text-white truncate">{user?.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{user?.email}</div>
                <div className="mt-1">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    {user?.role}
                  </span>
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setShowUserDropdown(false);
                    navigate('/settings');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
                >
                  <UserIcon className="w-4 h-4" /> Account & Profile
                </button>
                <button
                  onClick={() => {
                    setShowUserDropdown(false);
                    navigate('/settings');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
                >
                  <Settings className="w-4 h-4" /> System Settings
                </button>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                <button
                  onClick={() => {
                    setShowUserDropdown(false);
                    logout();
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
