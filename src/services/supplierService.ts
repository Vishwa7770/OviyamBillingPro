import type { 
  Supplier, 
  LedgerEntry, 
  SupplierDashboardMetrics 
} from '../types';

const STORAGE_KEYS = {
  SUPPLIERS: 'oviyam_suppliers',
  LEDGERS: 'oviyam_supplier_ledgers',
};

const VENDOR_NAMES = [
  'VisionMaster Electronics Ltd', 'Oviyam Tech Supplies Pvt Ltd', 'TitanHardware Systems', 'NovaPrint Thermal Paper Mills',
  'ConnectX Cables & Adapters', 'DuraMax Office Furniture Co.', 'PulseLine Power & UPS Corp', 'ShieldVault CCTV Security',
  'CoreEdge Display Monitors', 'CyberGear Peripherals', 'Apex Network Infrastructure', 'OmniPulse Audio & Acoustics',
  'TechPro Workstation Distributors', 'GreenField Paper & Stationary', 'Synergy POS Terminals & Drawers'
];

const CONTACT_PERSONS = [
  'Ramesh Kumar', 'Sonia Gandhi', 'Anil Kapoor', 'Meenakshi Sundaram', 'Rajiv Menon', 'Harish Chandra',
  'Pooja Hegde', 'Sunil Gavaskar', 'Aishwarya Sen', 'Vijay Mallya', 'Nikhil Kamath', 'Tarun Tahiliani'
];

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad', 'Surat', 'Jaipur'];
const STATES = ['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu', 'Telangana', 'Maharashtra', 'West Bengal', 'Gujarat', 'Gujarat', 'Rajasthan'];

const generateSeedSuppliers = (): Supplier[] => {
  const logos = [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=80&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=80&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80&auto=format&fit=crop&q=80',
  ];

  const result: Supplier[] = [];

  for (let i = 1; i <= 100; i++) {
    const compName = VENDOR_NAMES[(i - 1) % VENDOR_NAMES.length];
    const contact = CONTACT_PERSONS[(i - 1) % CONTACT_PERSONS.length];
    const codeNum = String(i).padStart(4, '0');
    const code = `SUPP-${codeNum}`;

    const cityIdx = (i - 1) % CITIES.length;
    const city = CITIES[cityIdx];
    const state = STATES[cityIdx];

    const phone = `97${Math.floor(10000000 + Math.random() * 90000000)}`;
    const email = `contact@${compName.toLowerCase().replace(/[^a-z]/g, '')}.com`;
    const gstStateCode = String(cityIdx + 10).padStart(2, '0');
    const gstNumber = `${gstStateCode}SUPP${Math.floor(1000 + Math.random() * 9000)}F1Z${i % 9}`;
    const panNumber = `SUPP${Math.floor(1000 + Math.random() * 9000)}F`;

    const totalPurchases = Math.floor(Math.random() * 1200000) + 50000;
    let outstandingPayable = 0;
    if (i % 2 === 0) {
      outstandingPayable = Math.floor(Math.random() * 180000) + 5000;
    }

    result.push({
      id: `supp_${i}`,
      code,
      companyName: i > 15 ? `${compName} (Unit ${i})` : compName,
      contactPerson: contact,
      logoUrl: logos[(i - 1) % logos.length],
      phone,
      whatsapp: phone,
      email,
      address: `Industrial Estate Phase ${i % 5 + 1}, Plot ${i * 4}`,
      city,
      state,
      pincode: `${560000 + (i % 90)}`,
      gstNumber,
      panNumber,
      bankName: i % 2 === 0 ? 'HDFC Bank Ltd' : 'State Bank of India',
      accountNumber: `50100${Math.floor(10000000 + Math.random() * 90000000)}`,
      ifscCode: i % 2 === 0 ? 'HDFC0001234' : 'SBIN0004567',
      openingBalance: 0,
      outstandingPayable,
      totalPurchases,
      lastPurchaseDate: `2026-07-${Math.max(1, 20 - (i % 12))}`,
      paymentTerms: 'Net 30',
      creditDays: 30,
      status: i % 20 === 0 ? 'inactive' : 'active',
      notes: 'Authorized primary manufacturer distributor.',
      createdAt: `2026-01-10`,
      updatedAt: `2026-07-20 21:00`,
    });
  }

  return result;
};

class SupplierService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.SUPPLIERS)) {
      localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(generateSeedSuppliers()));
    }
  }

  getSuppliers(): Supplier[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SUPPLIERS) || '[]');
  }

  getSupplierById(id: string): Supplier | undefined {
    return this.getSuppliers().find((s) => s.id === id);
  }

  addSupplier(data: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>): Supplier {
    const suppliers = this.getSuppliers();
    const newId = `supp_${Date.now()}`;
    const now = new Date().toLocaleString();
    const newSupplier: Supplier = {
      ...data,
      id: newId,
      createdAt: now,
      updatedAt: now,
    };
    const updated = [newSupplier, ...suppliers];
    localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(updated));
    return newSupplier;
  }

  updateSupplier(id: string, data: Partial<Supplier>): Supplier {
    const suppliers = this.getSuppliers();
    const index = suppliers.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Supplier not found');

    const updatedSupplier: Supplier = {
      ...suppliers[index],
      ...data,
      updatedAt: new Date().toLocaleString(),
    };
    suppliers[index] = updatedSupplier;
    localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(suppliers));
    return updatedSupplier;
  }

  deleteSupplier(id: string): boolean {
    const suppliers = this.getSuppliers();
    const filtered = suppliers.filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(filtered));
    return true;
  }

  bulkDeleteSuppliers(ids: string[]): boolean {
    const suppliers = this.getSuppliers();
    const filtered = suppliers.filter((s) => !ids.includes(s.id));
    localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(filtered));
    return true;
  }

  getSupplierLedger(supplierId: string): LedgerEntry[] {
    const supplier = this.getSupplierById(supplierId);
    if (!supplier) return [];

    return [
      {
        id: `led_s1`,
        entityId: supplierId,
        entityType: 'supplier',
        date: '2026-07-01',
        voucherType: 'Opening Balance',
        voucherNo: 'OB-SUPP-01',
        description: 'Opening Payable Balance',
        debit: 0,
        credit: supplier.openingBalance || 15000,
        runningBalance: supplier.openingBalance || 15000,
      },
      {
        id: `led_s2`,
        entityId: supplierId,
        entityType: 'supplier',
        date: '2026-07-10',
        voucherType: 'Invoice',
        voucherNo: `PUR-2026-081`,
        description: 'Stock Purchase GRN Inward',
        debit: 0,
        credit: 45000,
        runningBalance: (supplier.openingBalance || 15000) + 45000,
      },
      {
        id: `led_s3`,
        entityId: supplierId,
        entityType: 'supplier',
        date: '2026-07-18',
        voucherType: 'Payment',
        voucherNo: `PAY-2026-042`,
        description: 'Bank NEFT Payment Dispatched',
        debit: 40000,
        credit: 0,
        runningBalance: (supplier.openingBalance || 15000) + 45000 - 40000,
      },
    ];
  }

  getSupplierDashboardMetrics(): SupplierDashboardMetrics {
    const suppliers = this.getSuppliers();
    const activeSuppliers = suppliers.filter((s) => s.status === 'active').length;
    const pendingPaymentsCount = suppliers.filter((s) => s.outstandingPayable > 0).length;
    const purchaseValueTotal = suppliers.reduce((acc, s) => acc + s.totalPurchases, 0);
    const outstandingPayablesTotal = suppliers.reduce((acc, s) => acc + s.outstandingPayable, 0);

    return {
      totalSuppliers: suppliers.length,
      activeSuppliers,
      pendingPaymentsCount,
      purchaseValueTotal,
      outstandingPayablesTotal,
      newSuppliersThisMonth: 8,
    };
  }

  generateNextCode(): string {
    const suppliers = this.getSuppliers();
    return `SUPP-${String(suppliers.length + 1).padStart(4, '0')}`;
  }
}

export const supplierService = new SupplierService();
