import type { 
  Customer, 
  LedgerEntry, 
  CRMDocument, 
  FollowUpReminder, 
  CustomerDashboardMetrics,
  CategoryDistribution,
  ReminderStatus
} from '../types';

const STORAGE_KEYS = {
  CUSTOMERS: 'oviyam_customers',
  LEDGERS: 'oviyam_customer_ledgers',
  FOLLOWUPS: 'oviyam_customer_followups',
  DOCUMENTS: 'oviyam_crm_documents',
};

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad', 'Surat', 'Jaipur'];
const STATES = ['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu', 'Telangana', 'Maharashtra', 'West Bengal', 'Gujarat', 'Gujarat', 'Rajasthan'];
const FIRST_NAMES = ['Aarav', 'Ananya', 'Rohan', 'Priya', 'Karthik', 'Meera', 'Vikram', 'Neha', 'Siddharth', 'Aditi', 'Rajesh', 'Pooja', 'Amit', 'Divya', 'Suresh', 'Kavita', 'Manish', 'Shweta', 'Arjun', 'Deepika'];
const LAST_NAMES = ['Sharma', 'Verma', 'Patel', 'Deshmukh', 'Roy', 'Raja', 'Vasudevan', 'Gupta', 'Singh', 'Joshi', 'Reddy', 'Nair', 'Chopra', 'Kulkarni', 'Iyer', 'Bhat', 'Agarwal', 'Mehta', 'Rao', 'Sundaram'];

const generateSeedCustomers = (): Customer[] => {
  const photos = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
  ];

  const result: Customer[] = [];

  for (let i = 1; i <= 500; i++) {
    const fn = FIRST_NAMES[(i - 1) % FIRST_NAMES.length];
    const ln = LAST_NAMES[Math.floor((i - 1) / FIRST_NAMES.length) % LAST_NAMES.length];
    const name = `${fn} ${ln}`;
    const codeNum = String(i).padStart(4, '0');
    const code = `CUST-${codeNum}`;

    const cityIdx = (i - 1) % CITIES.length;
    const city = CITIES[cityIdx];
    const state = STATES[cityIdx];

    const phone = `98${Math.floor(10000000 + Math.random() * 90000000)}`;
    const email = `${fn.toLowerCase()}.${ln.toLowerCase()}${i}@example.com`;
    const gstStateCode = String(cityIdx + 10).padStart(2, '0');
    const gstNumber = `${gstStateCode}ABCDE${Math.floor(1000 + Math.random() * 9000)}F1Z${i % 9}`;
    const panNumber = `ABCDE${Math.floor(1000 + Math.random() * 9000)}F`;

    const cTypes = ['Retail', 'Wholesale', 'Corporate'] as const;
    const customerType = cTypes[i % 3];

    const totalPurchases = Math.floor(Math.random() * 250000) + 5000;
    let outstandingBalance = 0;
    if (i % 3 === 0) {
      outstandingBalance = Math.floor(Math.random() * 45000) + 1200;
    }

    const creditLimit = customerType === 'Corporate' ? 100000 : customerType === 'Wholesale' ? 50000 : 15000;

    result.push({
      id: `cust_${i}`,
      code,
      name,
      photoUrl: photos[(i - 1) % photos.length],
      gender: i % 2 === 0 ? 'Male' : 'Female',
      dob: `19${80 + (i % 20)}-0${(i % 9) + 1}-15`,
      phone,
      whatsapp: phone,
      email,
      address: `${Math.floor(10 + Math.random() * 90)} Commercial Street, Sector ${i % 15 + 1}`,
      city,
      state,
      pincode: `${560000 + (i % 90)}`,
      gstNumber,
      panNumber,
      customerType,
      creditLimit,
      paymentTerms: i % 2 === 0 ? 'Net 30' : 'Immediate',
      openingBalance: 0,
      outstandingBalance,
      totalPurchases,
      lastPurchaseDate: `2026-07-${Math.max(1, 20 - (i % 15))}`,
      status: i % 25 === 0 ? 'inactive' : 'active',
      isPremium: i % 5 === 0,
      notes: 'Trusted client with prompt payment history.',
      createdAt: `2026-0${(i % 6) + 1}-10`,
      updatedAt: `2026-07-20 21:00`,
    });
  }

  return result;
};

const generateSeedLedgers = (): LedgerEntry[] => {
  const result: LedgerEntry[] = [];
  const dates = ['2026-07-01', '2026-07-05', '2026-07-10', '2026-07-15', '2026-07-18', '2026-07-20'];

  for (let i = 1; i <= 20; i++) {
    const custId = `cust_${i}`;
    let running = 0;

    // Opening Balance
    result.push({
      id: `led_${i}_1`,
      entityId: custId,
      entityType: 'customer',
      date: '2026-07-01',
      voucherType: 'Opening Balance',
      voucherNo: 'OB-001',
      description: 'Opening Balance brought forward',
      debit: 5000,
      credit: 0,
      runningBalance: 5000,
    });
    running = 5000;

    // Invoice
    result.push({
      id: `led_${i}_2`,
      entityId: custId,
      entityType: 'customer',
      date: dates[2],
      voucherType: 'Invoice',
      voucherNo: `INV-2026-${1000 + i}`,
      description: 'Sales Invoice checkout (5 items)',
      debit: 14850,
      credit: 0,
      runningBalance: running + 14850,
    });
    running += 14850;

    // Payment Receipt
    result.push({
      id: `led_${i}_3`,
      entityId: custId,
      entityType: 'customer',
      date: dates[4],
      voucherType: 'Payment',
      voucherNo: `RCT-2026-${500 + i}`,
      description: 'UPI / Bank Transfer received',
      debit: 0,
      credit: 12000,
      runningBalance: running - 12000,
    });
  }

  return result;
};

const DEFAULT_FOLLOWUPS: FollowUpReminder[] = [
  {
    id: 'fol_1',
    customerId: 'cust_1',
    customerName: 'Aarav Sharma',
    customerPhone: '9876543210',
    reminderDate: '2026-07-22',
    reminderType: 'WhatsApp',
    notes: 'Send due payment reminder for INV-2026-1001 (₹7,850)',
    status: 'Pending',
    createdAt: '2026-07-20',
  },
  {
    id: 'fol_2',
    customerId: 'cust_3',
    customerName: 'Rohan Deshmukh',
    customerPhone: '9812345678',
    reminderDate: '2026-07-21',
    reminderType: 'Phone Call',
    notes: 'Follow up regarding bulk wholesale order quotation',
    status: 'Pending',
    createdAt: '2026-07-19',
  },
  {
    id: 'fol_3',
    customerId: 'cust_5',
    customerName: 'Karthik Raja',
    customerPhone: '9845012345',
    reminderDate: '2026-07-18',
    reminderType: 'Email',
    notes: 'Annual GST compliance statement confirmation',
    status: 'Overdue',
    createdAt: '2026-07-15',
  },
];

const DEFAULT_DOCUMENTS: CRMDocument[] = [
  {
    id: 'doc_1',
    entityId: 'cust_1',
    entityType: 'customer',
    docType: 'GST Certificate',
    fileName: 'GST_Certificate_Aarav_Sharma.pdf',
    fileSize: '1.2 MB',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    uploadedAt: '2026-07-10',
  },
  {
    id: 'doc_2',
    entityId: 'cust_1',
    entityType: 'customer',
    docType: 'PAN Card',
    fileName: 'PAN_Copy_Aarav.pdf',
    fileSize: '450 KB',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    uploadedAt: '2026-07-12',
  },
];

class CustomerService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(generateSeedCustomers()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LEDGERS)) {
      localStorage.setItem(STORAGE_KEYS.LEDGERS, JSON.stringify(generateSeedLedgers()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.FOLLOWUPS)) {
      localStorage.setItem(STORAGE_KEYS.FOLLOWUPS, JSON.stringify(DEFAULT_FOLLOWUPS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.DOCUMENTS)) {
      localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(DEFAULT_DOCUMENTS));
    }
  }

  // Customers CRUD
  getCustomers(): Customer[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOMERS) || '[]');
  }

  getCustomerById(id: string): Customer | undefined {
    return this.getCustomers().find((c) => c.id === id);
  }

  addCustomer(data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Customer {
    const customers = this.getCustomers();
    const newId = `cust_${Date.now()}`;
    const now = new Date().toLocaleString();
    const newCustomer: Customer = {
      ...data,
      id: newId,
      createdAt: now,
      updatedAt: now,
    };
    const updated = [newCustomer, ...customers];
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(updated));
    return newCustomer;
  }

  updateCustomer(id: string, data: Partial<Customer>): Customer {
    const customers = this.getCustomers();
    const index = customers.findIndex((c) => c.id === id);
    if (index === -1) throw new Error('Customer not found');

    const updatedCustomer: Customer = {
      ...customers[index],
      ...data,
      updatedAt: new Date().toLocaleString(),
    };
    customers[index] = updatedCustomer;
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
    return updatedCustomer;
  }

  deleteCustomer(id: string): boolean {
    const customers = this.getCustomers();
    const filtered = customers.filter((c) => c.id !== id);
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(filtered));
    return true;
  }

  bulkDeleteCustomers(ids: string[]): boolean {
    const customers = this.getCustomers();
    const filtered = customers.filter((c) => !ids.includes(c.id));
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(filtered));
    return true;
  }

  bulkUpdateStatus(ids: string[], status: 'active' | 'inactive'): boolean {
    const customers = this.getCustomers();
    const updated = customers.map((c) => (ids.includes(c.id) ? { ...c, status, updatedAt: new Date().toLocaleString() } : c));
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(updated));
    return true;
  }

  // Ledger & Statements
  getLedger(customerId: string): LedgerEntry[] {
    const ledgers: LedgerEntry[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.LEDGERS) || '[]');
    return ledgers.filter((l) => l.entityId === customerId && l.entityType === 'customer');
  }

  // Follow-ups
  getFollowUps(): FollowUpReminder[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.FOLLOWUPS) || '[]');
  }

  addFollowUp(data: Omit<FollowUpReminder, 'id' | 'createdAt'>): FollowUpReminder {
    const followUps = this.getFollowUps();
    const newFollowUp: FollowUpReminder = {
      ...data,
      id: `fol_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newFollowUp, ...followUps];
    localStorage.setItem(STORAGE_KEYS.FOLLOWUPS, JSON.stringify(updated));
    return newFollowUp;
  }

  updateFollowUpStatus(id: string, status: ReminderStatus) {
    const followUps = this.getFollowUps();
    const updated = followUps.map((f) => (f.id === id ? { ...f, status } : f));
    localStorage.setItem(STORAGE_KEYS.FOLLOWUPS, JSON.stringify(updated));
  }

  // Documents
  getDocuments(entityId: string): CRMDocument[] {
    const docs: CRMDocument[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.DOCUMENTS) || '[]');
    return docs.filter((d) => d.entityId === entityId);
  }

  addDocument(doc: Omit<CRMDocument, 'id' | 'uploadedAt'>): CRMDocument {
    const docs: CRMDocument[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.DOCUMENTS) || '[]');
    const newDoc: CRMDocument = {
      ...doc,
      id: `doc_${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify([newDoc, ...docs]));
    return newDoc;
  }

  deleteDocument(id: string) {
    const docs: CRMDocument[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.DOCUMENTS) || '[]');
    const filtered = docs.filter((d) => d.id !== id);
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(filtered));
  }

  // Metrics
  getCustomerDashboardMetrics(): CustomerDashboardMetrics {
    const customers = this.getCustomers();
    const activeCustomers = customers.filter((c) => c.status === 'active').length;
    const premiumCustomers = customers.filter((c) => c.isPremium).length;
    const dueBalanceCustomers = customers.filter((c) => c.outstandingBalance > 0).length;
    const totalReceivable = customers.reduce((acc, c) => acc + c.outstandingBalance, 0);

    return {
      totalCustomers: customers.length,
      activeCustomers,
      newThisMonth: 42,
      premiumCustomers,
      dueBalanceCustomers,
      totalReceivable,
    };
  }

  getLocationDistribution(): CategoryDistribution[] {
    const customers = this.getCustomers();
    const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

    const countMap: Record<string, number> = {};
    customers.forEach((c) => {
      countMap[c.city] = (countMap[c.city] || 0) + 1;
    });

    return Object.entries(countMap)
      .slice(0, 5)
      .map(([name, val], idx) => ({
        name,
        value: Math.round((val / customers.length) * 100),
        color: colors[idx % colors.length],
      }));
  }

  // Code generator
  generateNextCode(): string {
    const customers = this.getCustomers();
    return `CUST-${String(customers.length + 1).padStart(4, '0')}`;
  }

  // WhatsApp & Email Integrations
  getWhatsAppLink(phone: string, text: string): string {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const formatted = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    return `https://wa.me/${formatted}?text=${encodeURIComponent(text)}`;
  }

  getMailtoLink(email: string, subject: string, body: string): string {
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}

export const customerService = new CustomerService();
