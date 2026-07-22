import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Receipt, 
  Package, 
  Boxes, 
  Users, 
  Truck, 
  ShoppingBag, 
  BarChart3, 
  UserCheck, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  ChevronDown,
  Lock,
  ListFilter,
  PlusCircle,
  FolderTree,
  Award,
  History,
  AlertTriangle,
  Barcode as BarcodeIcon,
  FileSpreadsheet,
  Clock,
  UserPlus,
  RotateCcw,
  Landmark,
  FileText,
  CreditCard,
  Wallet,
  ShieldCheck,
  Calendar,
  Database,
  Bell,
  Cpu,
  AlertCircle,
  Building2,
  Store,
  RefreshCcw,
  Sparkles,
  MessageSquare,
  Scan,
  Star,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { ModuleName } from '../../types';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface SubMenuItem {
  name: string;
  path: string;
  icon: React.ElementType;
}

interface MenuItem {
  name: string;
  path: string;
  icon: React.ElementType;
  module: ModuleName;
  phase2?: boolean;
  children?: SubMenuItem[];
}

const MENU_ITEMS: MenuItem[] = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, module: 'dashboard' },
  { 
    name: 'Smart ERP', 
    path: '/smart', 
    icon: Sparkles, 
    module: 'dashboard',
    children: [
      { name: 'AI Business Copilot', path: '/smart/ai', icon: Sparkles },
      { name: 'Customer Self Portal', path: '/smart/portal', icon: Users },
      { name: 'WhatsApp Automation', path: '/smart/automation', icon: MessageSquare },
      { name: 'OCR Document Scanner', path: '/smart/ocr', icon: Scan },
      { name: 'QR Feedback & Loyalty', path: '/smart/feedback', icon: Star },
      { name: 'Service Appointments', path: '/smart/appointments', icon: Calendar },
    ]
  },
  { 
    name: 'Billing', 
    path: '/billing', 
    icon: Receipt, 
    module: 'billing',
    children: [
      { name: 'Billing Dashboard', path: '/billing', icon: LayoutDashboard },
      { name: 'POS Counter', path: '/billing/pos', icon: Receipt },
      { name: 'Sales Invoices', path: '/billing/history', icon: ListFilter },
      { name: 'Sales Returns', path: '/billing/returns', icon: RotateCcw },
      { name: 'Hold Bills', path: '/billing/hold', icon: Clock },
      { name: 'Quotations', path: '/billing/quotations', icon: FileText },
      { name: 'Daily Closing', path: '/billing/closing', icon: Landmark },
    ]
  },
  { 
    name: 'Products', 
    path: '/products', 
    icon: Package, 
    module: 'products',
    children: [
      { name: 'Product Dashboard', path: '/products', icon: LayoutDashboard },
      { name: 'Product Catalog', path: '/products/list', icon: ListFilter },
      { name: 'Add Product', path: '/products/new', icon: PlusCircle },
      { name: 'Categories', path: '/products/categories', icon: FolderTree },
      { name: 'Brand Directory', path: '/products/brands', icon: Award },
    ]
  },
  { 
    name: 'Inventory', 
    path: '/inventory', 
    icon: Boxes, 
    module: 'inventory',
    children: [
      { name: 'Inventory Overview', path: '/inventory', icon: LayoutDashboard },
      { name: 'Stock Movements', path: '/inventory/movements', icon: History },
      { name: 'Low Stock Alerts', path: '/inventory/low-stock', icon: AlertTriangle },
      { name: 'Barcode Labels', path: '/inventory/barcodes', icon: BarcodeIcon },
      { name: 'Import / Export', path: '/inventory/import-export', icon: FileSpreadsheet },
    ]
  },
  { 
    name: 'Customers', 
    path: '/customers', 
    icon: Users, 
    module: 'customers',
    children: [
      { name: 'Customer Dashboard', path: '/customers', icon: LayoutDashboard },
      { name: 'Customer Directory', path: '/customers/list', icon: ListFilter },
      { name: 'Add Customer', path: '/customers/new', icon: PlusCircle },
      { name: 'Follow-ups', path: '/customers/followups', icon: Clock },
    ]
  },
  { 
    name: 'Suppliers', 
    path: '/suppliers', 
    icon: Truck, 
    module: 'suppliers',
    children: [
      { name: 'Vendor Dashboard', path: '/suppliers', icon: LayoutDashboard },
      { name: 'Vendor Directory', path: '/suppliers/list', icon: ListFilter },
      { name: 'Add Vendor', path: '/suppliers/new', icon: UserPlus },
    ]
  },
  { 
    name: 'Purchases', 
    path: '/purchases', 
    icon: ShoppingBag, 
    module: 'purchases',
    children: [
      { name: 'Purchase Dashboard', path: '/purchases', icon: LayoutDashboard },
      { name: 'New Purchase Entry', path: '/purchases/new', icon: PlusCircle },
      { name: 'Purchase Orders', path: '/purchases/orders', icon: FileText },
      { name: 'Purchase Register', path: '/purchases/history', icon: ListFilter },
      { name: 'Purchase Returns', path: '/purchases/returns', icon: RotateCcw },
      { name: 'Supplier Payments', path: '/purchases/payments', icon: CreditCard },
    ]
  },
  { 
    name: 'Reports', 
    path: '/reports', 
    icon: BarChart3, 
    module: 'reports',
    children: [
      { name: 'BI Dashboard', path: '/reports', icon: LayoutDashboard },
      { name: 'Sales Reports', path: '/reports/sales', icon: Receipt },
      { name: 'Purchase Reports', path: '/reports/purchases', icon: ShoppingBag },
      { name: 'Inventory Reports', path: '/reports/inventory', icon: Boxes },
      { name: 'Financial P&L', path: '/reports/financial', icon: Wallet },
      { name: 'GST Tax Returns', path: '/reports/gst', icon: Landmark },
      { name: 'CRM & Vendor Balances', path: '/reports/crm', icon: Users },
    ]
  },
  { 
    name: 'Employees', 
    path: '/employees', 
    icon: UserCheck, 
    module: 'employees',
    children: [
      { name: 'HR Dashboard', path: '/employees', icon: LayoutDashboard },
      { name: 'Employee Directory', path: '/employees/list', icon: ListFilter },
      { name: 'Add Employee', path: '/employees/new', icon: PlusCircle },
      { name: 'Roles & RBAC', path: '/employees/roles', icon: ShieldCheck },
      { name: 'Attendance', path: '/employees/attendance', icon: Clock },
      { name: 'Leave Management', path: '/employees/leaves', icon: Calendar },
      { name: 'Payroll Payslips', path: '/employees/payroll', icon: CreditCard },
      { name: 'Activity Audit Logs', path: '/employees/activity', icon: History },
    ]
  },
  { 
    name: 'Enterprise', 
    path: '/enterprise', 
    icon: Building2, 
    module: 'settings',
    children: [
      { name: 'Enterprise Hub', path: '/enterprise', icon: LayoutDashboard },
      { name: '10 Companies', path: '/enterprise/companies', icon: Building2 },
      { name: '50 Branches Network', path: '/enterprise/branches', icon: Store },
      { name: 'Stock Transfers', path: '/enterprise/transfers', icon: RefreshCcw },
      { name: 'Franchise Network', path: '/enterprise/franchise', icon: Award },
      { name: 'Consolidated Reports', path: '/enterprise/reports', icon: BarChart3 },
    ]
  },
  { 
    name: 'Security', 
    path: '/security', 
    icon: ShieldCheck, 
    module: 'settings',
    children: [
      { name: 'Security Center', path: '/security', icon: LayoutDashboard },
      { name: 'Audit Register', path: '/security/audit', icon: History },
      { name: 'Activity Timeline', path: '/security/timeline', icon: History },
      { name: 'Backup Vault', path: '/security/backup', icon: Database },
      { name: 'Notification Feed', path: '/security/notifications', icon: Bell },
      { name: 'Resource Health', path: '/security/monitoring', icon: Cpu },
      { name: 'Error Exception Logs', path: '/security/errors', icon: AlertCircle },
      { name: 'Active Sessions & 2FA', path: '/security/sessions', icon: Lock },
    ]
  },
  { name: 'Settings', path: '/settings', icon: Settings, module: 'settings' },
  { name: 'Help Center', path: '/help', icon: HelpCircle, module: 'dashboard' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const { hasPermission, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [openSubMenus, setOpenSubMenus] = useState<Record<string, boolean>>({
    'Smart ERP': location.pathname.startsWith('/smart'),
    Billing: location.pathname.startsWith('/billing'),
    Products: location.pathname.startsWith('/products'),
    Inventory: location.pathname.startsWith('/inventory'),
    Customers: location.pathname.startsWith('/customers'),
    Suppliers: location.pathname.startsWith('/suppliers'),
    Purchases: location.pathname.startsWith('/purchases'),
    Reports: location.pathname.startsWith('/reports'),
    Employees: location.pathname.startsWith('/employees'),
    Enterprise: location.pathname.startsWith('/enterprise'),
    Security: location.pathname.startsWith('/security'),
  });

  const toggleSubMenu = (name: string) => {
    setOpenSubMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const content = (
    <div className="h-full flex flex-col justify-between py-4 select-none overflow-y-auto">
      {/* Sidebar Top / Collapse Button */}
      <div className="px-3">
        <div className="flex items-center justify-between mb-6 px-2">
          {!collapsed && (
            <span className="text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              Main Menu
            </span>
          )}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ml-auto"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {MENU_ITEMS.map((item) => {
            const allowed = hasPermission(item.module, 'read');
            const Icon = item.icon;
            if (!allowed) return null;

            const hasChildren = item.children && item.children.length > 0;
            const isSubOpen = openSubMenus[item.name];
            const isMainActive = location.pathname.startsWith(item.path) && (item.path !== '/dashboard' || location.pathname === '/dashboard');

            if (hasChildren && !collapsed) {
              return (
                <div key={item.name} className="space-y-1">
                  <button
                    onClick={() => toggleSubMenu(item.name)}
                    className={`
                      w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all
                      ${isMainActive ? 'text-indigo-600 dark:text-cyan-400 font-bold bg-indigo-50/50 dark:bg-slate-800/60' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 shrink-0" />
                      <span>{item.name}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isSubOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isSubOpen && (
                    <div className="pl-6 space-y-1 border-l-2 border-indigo-100 dark:border-slate-800 ml-4 py-1">
                      {item.children!.map((sub) => {
                        const SubIcon = sub.icon;
                        const isSubActive = location.pathname === sub.path;
                        return (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            onClick={onCloseMobile}
                            className={`
                              flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                              ${isSubActive ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'}
                            `}
                          >
                            <SubIcon className="w-3.5 h-3.5" />
                            <span className="truncate">{sub.name}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                className={({ isActive }) => `
                  group relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-150
                  ${
                    isActive
                      ? 'bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/25 dark:shadow-indigo-500/15'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100'
                  }
                  ${collapsed ? 'justify-center px-2' : ''}
                `}
                title={collapsed ? item.name : undefined}
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                    {!collapsed && (
                      <div className="flex items-center justify-between flex-1 min-w-0">
                        <span className="truncate">{item.name}</span>
                        {item.phase2 && (
                          <span className="ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900">
                            P2
                          </span>
                        )}
                      </div>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="px-3 border-t border-slate-200 dark:border-slate-800 pt-4 shrink-0">
        {!collapsed && (
          <div className="mb-3 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800">
            <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">Active Role</div>
            <div className="font-bold text-xs text-indigo-600 dark:text-cyan-400 flex items-center gap-1.5 mt-0.5">
              <Lock className="w-3 h-3" /> {user?.role}
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors
            ${collapsed ? 'justify-center px-2' : ''}
          `}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`
          hidden lg:block sticky top-16 h-[calc(100vh-4rem)] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 z-20 shrink-0
          ${collapsed ? 'w-20' : 'w-64'}
        `}
      >
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative w-64 bg-white dark:bg-slate-900 h-full shadow-2xl z-10 flex flex-col">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
