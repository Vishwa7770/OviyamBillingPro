import type { 
  User, 
  Role, 
  CompanyProfile, 
  AppSettings, 
  DashboardMetrics, 
  ChartDataPoint, 
  CategoryDistribution, 
  RecentBill, 
  NotificationItem, 
  ActivityLog 
} from '../types';

const STORAGE_KEYS = {
  USERS: 'oviyam_users',
  ROLES: 'oviyam_roles',
  COMPANY: 'oviyam_company',
  SETTINGS: 'oviyam_settings',
  METRICS: 'oviyam_metrics',
  RECENT_BILLS: 'oviyam_recent_bills',
  NOTIFICATIONS: 'oviyam_notifications',
  ACTIVITIES: 'oviyam_activities',
};

// Initial Seed Data
const DEFAULT_COMPANY: CompanyProfile = {
  id: 'comp_01',
  name: 'Oviyam Technologies',
  tagline: 'Smart Billing • Inventory • Business Management',
  logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
  email: 'support@oviyamtech.com',
  phone: '+91 (800) 555-0199',
  address: '100 Innovation Park, Tech Hub',
  city: 'Bengaluru',
  country: 'India',
  currency: '₹',
  taxId: 'GSTIN29AAACO0000A1Z5',
  website: 'https://oviyamtech.com',
};

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  lowStockThreshold: 10,
  defaultTaxRate: 18,
  invoicePrefix: 'INV-2026-',
  quotationPrefix: 'QT-2026-',
  purchasePrefix: 'PUR-2026-',
  returnPrefix: 'RET-2026-',
  receiptPrefix: 'REC-2026-',
  currencySymbol: '₹',
  dateFormat: 'DD/MM/YYYY',
  enableNotifications: true,
  allowNegativeStock: false,
  autoBarcodeGeneration: true,
  expiryWarningDays: 60,
  defaultWarehouse: 'Main WH-01',
  defaultPrinterType: 'A4',
  autoPrintReceiptOnCheckout: true,
  termsAndConditions: 'Goods once sold cannot be returned without original cash receipt. Subject to local jurisdiction.',
  invoiceFooterText: 'Thank you for your business! Powered by Oviyam Billing Pro Enterprise ERP.',
};

const DEFAULT_ROLES: Role[] = [
  {
    id: 'role_superadmin',
    name: 'Super Admin',
    description: 'Full un-restricted system access across all tenants, modules, security, and global settings.',
    permissions: [
      { module: 'dashboard', actions: ['read', 'manage'] },
      { module: 'billing', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'products', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'inventory', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'customers', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'suppliers', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'purchases', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'reports', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'employees', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'settings', actions: ['read', 'create', 'update', 'delete', 'manage'] },
    ],
  },
  {
    id: 'role_admin',
    name: 'Admin',
    description: 'Full business management rights including staff management, reports, and store settings.',
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'billing', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'products', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'inventory', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'customers', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'suppliers', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'purchases', actions: ['read', 'create', 'update', 'delete', 'manage'] },
      { module: 'reports', actions: ['read', 'create', 'update', 'manage'] },
      { module: 'employees', actions: ['read', 'create', 'update', 'delete'] },
      { module: 'settings', actions: ['read', 'update'] },
    ],
  },
  {
    id: 'role_manager',
    name: 'Manager',
    description: 'Oversees inventory, daily sales, billing operations, and customer relationships.',
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'billing', actions: ['read', 'create', 'update', 'delete'] },
      { module: 'products', actions: ['read', 'create', 'update'] },
      { module: 'inventory', actions: ['read', 'create', 'update'] },
      { module: 'customers', actions: ['read', 'create', 'update'] },
      { module: 'suppliers', actions: ['read', 'create', 'update'] },
      { module: 'purchases', actions: ['read', 'create', 'update'] },
      { module: 'reports', actions: ['read'] },
      { module: 'employees', actions: ['read'] },
      { module: 'settings', actions: ['read'] },
    ],
  },
  {
    id: 'role_cashier',
    name: 'Cashier',
    description: 'Front-desk point of sale access for billing, generating receipts, and customer lookup.',
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'billing', actions: ['read', 'create', 'update'] },
      { module: 'products', actions: ['read'] },
      { module: 'inventory', actions: ['read'] },
      { module: 'customers', actions: ['read', 'create'] },
      { module: 'suppliers', actions: ['read'] },
      { module: 'purchases', actions: [] },
      { module: 'reports', actions: [] },
      { module: 'employees', actions: [] },
      { module: 'settings', actions: [] },
    ],
  },
  {
    id: 'role_staff',
    name: 'Staff',
    description: 'General inventory stock checking and product catalog reference role.',
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'billing', actions: ['read'] },
      { module: 'products', actions: ['read'] },
      { module: 'inventory', actions: ['read'] },
      { module: 'customers', actions: ['read'] },
      { module: 'suppliers', actions: ['read'] },
      { module: 'purchases', actions: [] },
      { module: 'reports', actions: [] },
      { module: 'employees', actions: [] },
      { module: 'settings', actions: [] },
    ],
  },
];

const DEFAULT_USERS: User[] = [
  {
    id: 'user_01',
    name: 'Vikramaditya Sharma',
    email: 'superadmin@oviyam.com',
    role: 'Super Admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    status: 'active',
    lastLogin: '2026-07-20 21:30',
    companyId: 'comp_01',
  },
  {
    id: 'user_02',
    name: 'Ananya Roy',
    email: 'admin@oviyam.com',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    status: 'active',
    lastLogin: '2026-07-20 18:45',
    companyId: 'comp_01',
  },
  {
    id: 'user_03',
    name: 'Rohan Deshmukh',
    email: 'manager@oviyam.com',
    role: 'Manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    status: 'active',
    lastLogin: '2026-07-20 19:15',
    companyId: 'comp_01',
  },
  {
    id: 'user_04',
    name: 'Priya Patel',
    email: 'cashier@oviyam.com',
    role: 'Cashier',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80',
    status: 'active',
    lastLogin: '2026-07-20 20:10',
    companyId: 'comp_01',
  },
  {
    id: 'user_05',
    name: 'Karthik Raja',
    email: 'staff@oviyam.com',
    role: 'Staff',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    status: 'active',
    lastLogin: '2026-07-19 14:00',
    companyId: 'comp_01',
  },
];

const DEFAULT_METRICS: DashboardMetrics = {
  todaySales: 48950,
  todaySalesChange: 14.2,
  monthlySales: 1245000,
  monthlySalesChange: 8.7,
  totalProducts: 1420,
  totalCustomers: 856,
  totalSuppliers: 42,
  lowStockCount: 18,
  revenue: 1580000,
  expenses: 335000,
};

export const MOCK_CHART_SALES: ChartDataPoint[] = [
  { date: 'Mon', sales: 32000, revenue: 38000, expenses: 12000 },
  { date: 'Tue', sales: 45000, revenue: 52000, expenses: 15000 },
  { date: 'Wed', sales: 38000, revenue: 44000, expenses: 11000 },
  { date: 'Thu', sales: 51000, revenue: 61000, expenses: 18000 },
  { date: 'Fri', sales: 64000, revenue: 76000, expenses: 22000 },
  { date: 'Sat', sales: 78000, revenue: 92000, expenses: 28000 },
  { date: 'Sun', sales: 48950, revenue: 58000, expenses: 14000 },
];

export const MOCK_CATEGORY_DISTRIBUTION: CategoryDistribution[] = [
  { name: 'Electronics & Hardware', value: 45, color: '#6366f1' },
  { name: 'Office Supplies', value: 25, color: '#06b6d4' },
  { name: 'Services & Subscriptions', value: 18, color: '#10b981' },
  { name: 'Accessories', value: 12, color: '#f59e0b' },
];

const DEFAULT_RECENT_BILLS: RecentBill[] = [
  { id: 'b1', invoiceNo: 'INV-2026-0891', customerName: 'Apex Logistics Ltd', amount: 14850, itemCount: 5, paymentStatus: 'paid', date: '2026-07-20 21:10' },
  { id: 'b2', invoiceNo: 'INV-2026-0890', customerName: 'GreenField Enterprises', amount: 8400, itemCount: 3, paymentStatus: 'paid', date: '2026-07-20 20:45' },
  { id: 'b3', invoiceNo: 'INV-2026-0889', customerName: 'Nexus Digital Systems', amount: 26500, itemCount: 12, paymentStatus: 'partially_paid', date: '2026-07-20 19:30' },
  { id: 'b4', invoiceNo: 'INV-2026-0888', customerName: 'Dr. Meera Vasudevan', amount: 3200, itemCount: 2, paymentStatus: 'paid', date: '2026-07-20 18:20' },
  { id: 'b5', invoiceNo: 'INV-2026-0887', customerName: 'Synergy Retail Co.', amount: 41200, itemCount: 18, paymentStatus: 'pending', date: '2026-07-20 17:05' },
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', title: 'Low Stock Alert', message: 'Wireless Barcode Scanners count is down to 3 items.', type: 'warning', timestamp: '10 mins ago', read: false },
  { id: 'n2', title: 'Daily Target Reached', message: "Today's sales crossed ₹45,000 threshold.", type: 'success', timestamp: '45 mins ago', read: false },
  { id: 'n3', title: 'GST Return Backup Ready', message: 'Automated monthly tax report generated successfully.', type: 'info', timestamp: '2 hours ago', read: true },
];

const DEFAULT_ACTIVITIES: ActivityLog[] = [
  { id: 'a1', user: 'Priya Patel', action: 'Generated Invoice INV-2026-0891 (₹14,850)', module: 'Billing', timestamp: '15 mins ago', role: 'Cashier' },
  { id: 'a2', user: 'Rohan Deshmukh', action: 'Adjusted inventory count for Wireless Scanners (-2)', module: 'Inventory', timestamp: '1 hour ago', role: 'Manager' },
  { id: 'a3', user: 'Ananya Roy', action: 'Added new customer "Apex Logistics Ltd"', module: 'Customers', timestamp: '3 hours ago', role: 'Admin' },
  { id: 'a4', user: 'Vikramaditya Sharma', action: 'Updated Company GSTIN Tax profile', module: 'Settings', timestamp: '5 hours ago', role: 'Super Admin' },
];

class DBService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.COMPANY)) {
      localStorage.setItem(STORAGE_KEYS.COMPANY, JSON.stringify(DEFAULT_COMPANY));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ROLES)) {
      localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(DEFAULT_ROLES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.METRICS)) {
      localStorage.setItem(STORAGE_KEYS.METRICS, JSON.stringify(DEFAULT_METRICS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.RECENT_BILLS)) {
      localStorage.setItem(STORAGE_KEYS.RECENT_BILLS, JSON.stringify(DEFAULT_RECENT_BILLS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) {
      localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(DEFAULT_ACTIVITIES));
    }
  }

  // Company
  getCompanyProfile(): CompanyProfile {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPANY) || JSON.stringify(DEFAULT_COMPANY));
  }

  updateCompanyProfile(profile: Partial<CompanyProfile>): CompanyProfile {
    const current = this.getCompanyProfile();
    const updated = { ...current, ...profile };
    localStorage.setItem(STORAGE_KEYS.COMPANY, JSON.stringify(updated));
    return updated;
  }

  // Settings
  getSettings(): AppSettings {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || JSON.stringify(DEFAULT_SETTINGS));
  }

  updateSettings(settings: Partial<AppSettings>): AppSettings {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    return updated;
  }

  // Roles & Permissions
  getRoles(): Role[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ROLES) || JSON.stringify(DEFAULT_ROLES));
  }

  getRoleByName(name: string): Role | undefined {
    return this.getRoles().find((r) => r.name === name);
  }

  // Users
  getUsers(): User[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || JSON.stringify(DEFAULT_USERS));
  }

  getUserByEmail(email: string): User | undefined {
    return this.getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  // Metrics & Feeds
  getDashboardMetrics(): DashboardMetrics {
    const base: DashboardMetrics = JSON.parse(localStorage.getItem(STORAGE_KEYS.METRICS) || JSON.stringify(DEFAULT_METRICS));
    
    // Dynamically query Phase 2 & Phase 3 services
    try {
      const customersStr = localStorage.getItem('oviyam_customers');
      if (customersStr) {
        const custs = JSON.parse(customersStr);
        base.totalCustomers = custs.length;
      }
      const suppliersStr = localStorage.getItem('oviyam_suppliers');
      if (suppliersStr) {
        const supps = JSON.parse(suppliersStr);
        base.totalSuppliers = supps.length;
      }
    } catch {
      // fallback to base metrics
    }

    return base;
  }

  getRecentBills(): RecentBill[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.RECENT_BILLS) || JSON.stringify(DEFAULT_RECENT_BILLS));
  }

  getNotifications(): NotificationItem[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || JSON.stringify(DEFAULT_NOTIFICATIONS));
  }

  markNotificationRead(id: string) {
    const notifications = this.getNotifications();
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }

  getActivities(): ActivityLog[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITIES) || JSON.stringify(DEFAULT_ACTIVITIES));
  }
}

export const dbService = new DBService();
