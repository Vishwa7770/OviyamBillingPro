import type { 
  BillInvoice, 
  CartItem, 
  PaymentMethod, 
  InvoiceStatus, 
  Quotation, 
  HoldBill, 
  DailyShiftClosing, 
  BillingDashboardMetrics,
  OpticalPrescription
} from '../types';

import { productService } from './productService';
import { inventoryService } from './inventoryService';
import { customerService } from './customerService';

const STORAGE_KEYS = {
  INVOICES: 'oviyam_invoices',
  HOLDS: 'oviyam_hold_bills',
  QUOTATIONS: 'oviyam_quotations',
  RETURNS: 'oviyam_sales_returns',
  SHIFTS: 'oviyam_shift_closings',
};

const CUSTOMERS_LIST = [
  'Aarav Sharma', 'Ananya Roy', 'Rohan Deshmukh', 'Priya Patel', 'Karthik Raja', 'Meera Vasudevan',
  'Vikram Gupta', 'Neha Singh', 'Siddharth Joshi', 'Aditi Chopra', 'Apex Logistics Ltd', 'GreenField Enterprises'
];

const PAYMENT_METHODS: PaymentMethod[] = ['UPI', 'Cash', 'Card', 'Credit', 'Split Payment'];

const generateSeedInvoices = (): BillInvoice[] => {
  const result: BillInvoice[] = [];
  const products = productService.getProducts().slice(0, 10);

  for (let i = 1; i <= 1000; i++) {
    const custName = CUSTOMERS_LIST[(i - 1) % CUSTOMERS_LIST.length];
    const invNum = String(i).padStart(4, '0');
    const invoiceNo = `INV-2026-${invNum}`;

    const p1 = products[(i - 1) % products.length];
    const p2 = products[(i + 2) % products.length];

    const qty1 = (i % 3) + 1;
    const qty2 = (i % 2) + 1;

    const sub1 = p1.sellingPrice * qty1;
    const sub2 = p2.sellingPrice * qty2;
    const rawSubtotal = sub1 + sub2;

    const gst = Math.round(rawSubtotal * 0.18);
    const netTotal = rawSubtotal + gst;
    const pMethod = PAYMENT_METHODS[i % PAYMENT_METHODS.length];

    let status: InvoiceStatus = 'Paid';
    let paidAmount = netTotal;
    let balanceAmount = 0;

    if (pMethod === 'Credit') {
      status = 'Pending Payment';
      paidAmount = 0;
      balanceAmount = netTotal;
    } else if (i % 25 === 0) {
      status = 'Cancelled';
    }

    const items: CartItem[] = [
      {
        productId: p1.id,
        productCode: p1.code,
        barcode: p1.barcode,
        name: p1.name,
        unit: p1.unit,
        unitPrice: p1.sellingPrice,
        mrp: p1.mrp,
        purchasePrice: p1.purchasePrice,
        quantity: qty1,
        discountPercent: p1.discount,
        discountAmount: Math.round((p1.sellingPrice * qty1 * p1.discount) / 100),
        gstPercent: 18,
        gstAmount: Math.round(sub1 * 0.18),
        subtotal: sub1 + Math.round(sub1 * 0.18),
      },
      {
        productId: p2.id,
        productCode: p2.code,
        barcode: p2.barcode,
        name: p2.name,
        unit: p2.unit,
        unitPrice: p2.sellingPrice,
        mrp: p2.mrp,
        purchasePrice: p2.purchasePrice,
        quantity: qty2,
        discountPercent: p2.discount,
        discountAmount: Math.round((p2.sellingPrice * qty2 * p2.discount) / 100),
        gstPercent: 18,
        gstAmount: Math.round(sub2 * 0.18),
        subtotal: sub2 + Math.round(sub2 * 0.18),
      },
    ];

    const rx: OpticalPrescription | undefined = i % 5 === 0 ? {
      doctorName: 'Dr. Meera Vasudevan (MD Optom)',
      prescriptionNo: `RX-2026-${i}`,
      prescriptionDate: '2026-07-20',
      sphRight: '-1.50',
      cylRight: '-0.50',
      axisRight: '90',
      sphLeft: '-1.25',
      cylLeft: '-0.25',
      axisLeft: '180',
      addRight: '+1.50',
      addLeft: '+1.50',
      pd: '64mm',
      lensType: 'Blue Cut',
      frameType: 'Full Rim',
    } : undefined;

    result.push({
      id: `inv_${i}`,
      invoiceNo,
      date: `2026-07-${Math.max(1, 20 - (i % 20))}`,
      time: `${String(9 + (i % 10)).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}`,
      customerId: `cust_${(i % 500) + 1}`,
      customerName: custName,
      customerPhone: `98${Math.floor(10000000 + Math.random() * 90000000)}`,
      items,
      itemCount: items.length,
      totalQuantity: qty1 + qty2,
      subtotal: rawSubtotal,
      itemDiscountTotal: 0,
      billDiscountPercent: 0,
      billDiscountAmount: 0,
      taxableAmount: rawSubtotal,
      cgstTotal: Math.round(gst / 2),
      sgstTotal: Math.round(gst / 2),
      igstTotal: 0,
      roundOff: 0,
      netTotal,
      paidAmount,
      balanceAmount,
      changeReturn: 0,
      paymentMethod: pMethod,
      status,
      salesperson: i % 2 === 0 ? 'Priya Patel (Cashier)' : 'Rohan Deshmukh (Manager)',
      opticalPrescription: rx,
      createdAt: `2026-07-${Math.max(1, 20 - (i % 20))} 12:00`,
      updatedAt: `2026-07-20 21:00`,
    });
  }

  return result;
};

const DEFAULT_HOLDS: HoldBill[] = [
  {
    id: 'hold_1',
    holdNo: 'HLD-001',
    timestamp: '2026-07-20 20:15',
    customerId: 'cust_1',
    customerName: 'Aarav Sharma',
    items: [
      {
        productId: 'prod_1',
        productCode: 'PROD-0001',
        barcode: '890123400001',
        name: 'Ray-Ban Wayfarer Classic Sunglasses',
        unit: 'Pcs',
        unitPrice: 8500,
        mrp: 9990,
        purchasePrice: 5200,
        quantity: 1,
        discountPercent: 10,
        discountAmount: 850,
        gstPercent: 18,
        gstAmount: 1377,
        subtotal: 9027,
      },
    ],
    subtotal: 9027,
    notes: 'Customer left to retrieve credit card from vehicle.',
  },
];

const DEFAULT_QUOTATIONS: Quotation[] = [
  {
    id: 'quote_1',
    quotationNo: 'QTN-2026-001',
    date: '2026-07-18',
    validUntil: '2026-08-01',
    customerId: 'cust_3',
    customerName: 'Rohan Deshmukh',
    customerPhone: '9812345678',
    items: [],
    netTotal: 24500,
    status: 'Active',
    notes: 'Quotation for bulk corporate safety eyewear.',
  },
];

const DEFAULT_SHIFTS: DailyShiftClosing[] = [
  {
    id: 'shift_1',
    shiftDate: '2026-07-20',
    openedBy: 'Priya Patel (Cashier)',
    closedBy: 'Rohan Deshmukh (Manager)',
    openingCash: 5000,
    cashSales: 38400,
    upiSales: 64200,
    cardSales: 45000,
    otherSales: 0,
    totalExpenses: 1200,
    expectedClosingCash: 42200,
    actualClosingCash: 42200,
    cashDifference: 0,
    status: 'Closed',
    notes: 'Night shift closed smoothly with zero cash variance.',
  },
];

class BillingService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.INVOICES)) {
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(generateSeedInvoices()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.HOLDS)) {
      localStorage.setItem(STORAGE_KEYS.HOLDS, JSON.stringify(DEFAULT_HOLDS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.QUOTATIONS)) {
      localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(DEFAULT_QUOTATIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SHIFTS)) {
      localStorage.setItem(STORAGE_KEYS.SHIFTS, JSON.stringify(DEFAULT_SHIFTS));
    }
  }

  // Invoices & Checkout
  getInvoices(): BillInvoice[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.INVOICES) || '[]');
  }

  getInvoiceById(id: string): BillInvoice | undefined {
    return this.getInvoices().find((inv) => inv.id === id || inv.invoiceNo === id);
  }

  createInvoice(data: Omit<BillInvoice, 'id' | 'invoiceNo' | 'createdAt' | 'updatedAt'>): BillInvoice {
    const invoices = this.getInvoices();
    const invNum = String(invoices.length + 1).padStart(4, '0');
    const invoiceNo = `INV-2026-${invNum}`;
    const newId = `inv_${Date.now()}`;
    const now = new Date().toLocaleString();

    const newInvoice: BillInvoice = {
      ...data,
      id: newId,
      invoiceNo,
      createdAt: now,
      updatedAt: now,
    };

    // 1. Trigger Stock Deductions & Inventory Audit Logs
    newInvoice.items.forEach((item) => {
      try {
        inventoryService.recordStockMovement(
          item.productId,
          'stock_out',
          item.quantity,
          `Sales Invoice #${invoiceNo}`,
          invoiceNo,
          `POS Checkout for ${newInvoice.customerName}`,
          newInvoice.salesperson || 'Cashier'
        );
      } catch (err) {
        console.error('Stock deduction error:', err);
      }
    });

    // 2. Update Customer Purchases & Due Balances if credit checkout
    if (newInvoice.customerId) {
      try {
        const cust = customerService.getCustomerById(newInvoice.customerId);
        if (cust) {
          customerService.updateCustomer(newInvoice.customerId, {
            totalPurchases: cust.totalPurchases + newInvoice.netTotal,
            outstandingBalance: cust.outstandingBalance + newInvoice.balanceAmount,
            lastPurchaseDate: new Date().toISOString().split('T')[0],
          });
        }
      } catch (err) {
        console.error('Customer balance update error:', err);
      }
    }

    const updated = [newInvoice, ...invoices];
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(updated));
    return newInvoice;
  }

  cancelInvoice(id: string): boolean {
    const invoices = this.getInvoices();
    const index = invoices.findIndex((i) => i.id === id);
    if (index === -1) return false;

    const target = invoices[index];
    target.status = 'Cancelled';
    target.updatedAt = new Date().toLocaleString();

    // Replenish stock
    target.items.forEach((item) => {
      try {
        inventoryService.recordStockMovement(
          item.productId,
          'stock_in',
          item.quantity,
          `Invoice #${target.invoiceNo} Cancelled`,
          target.invoiceNo,
          `Restocked cancelled POS bill`,
          'System'
        );
      } catch (err) {
        console.error('Stock replenish error:', err);
      }
    });

    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices));
    return true;
  }

  // Holds
  getHoldBills(): HoldBill[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.HOLDS) || '[]');
  }

  holdCart(data: Omit<HoldBill, 'id' | 'holdNo' | 'timestamp'>): HoldBill {
    const holds = this.getHoldBills();
    const newHold: HoldBill = {
      ...data,
      id: `hold_${Date.now()}`,
      holdNo: `HLD-${String(holds.length + 1).padStart(3, '0')}`,
      timestamp: new Date().toLocaleString(),
    };
    localStorage.setItem(STORAGE_KEYS.HOLDS, JSON.stringify([newHold, ...holds]));
    return newHold;
  }

  removeHoldBill(id: string) {
    const holds = this.getHoldBills();
    const filtered = holds.filter((h) => h.id !== id);
    localStorage.setItem(STORAGE_KEYS.HOLDS, JSON.stringify(filtered));
  }

  // Quotations
  getQuotations(): Quotation[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.QUOTATIONS) || '[]');
  }

  createQuotation(data: Omit<Quotation, 'id' | 'quotationNo'>): Quotation {
    const quotes = this.getQuotations();
    const newQuote: Quotation = {
      ...data,
      id: `quote_${Date.now()}`,
      quotationNo: `QTN-2026-${String(quotes.length + 1).padStart(3, '0')}`,
    };
    localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify([newQuote, ...quotes]));
    return newQuote;
  }

  // Shift Closing
  getDailyShiftClosings(): DailyShiftClosing[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SHIFTS) || '[]');
  }

  closeShift(data: Omit<DailyShiftClosing, 'id' | 'status'>): DailyShiftClosing {
    const shifts = this.getDailyShiftClosings();
    const newShift: DailyShiftClosing = {
      ...data,
      id: `shift_${Date.now()}`,
      status: 'Closed',
    };
    localStorage.setItem(STORAGE_KEYS.SHIFTS, JSON.stringify([newShift, ...shifts]));
    return newShift;
  }

  // Metrics
  getBillingDashboardMetrics(): BillingDashboardMetrics {
    const invoices = this.getInvoices();
    const activeInvoices = invoices.filter((i) => i.status !== 'Cancelled');

    const todaySalesTotal = activeInvoices.reduce((acc, i) => acc + i.netTotal, 0);
    const todayBillsCount = activeInvoices.length;
    const avgBillValue = todayBillsCount > 0 ? Math.round(todaySalesTotal / todayBillsCount) : 0;

    const cashCollectionTotal = activeInvoices.filter((i) => i.paymentMethod === 'Cash').reduce((acc, i) => acc + i.paidAmount, 0);
    const upiCollectionTotal = activeInvoices.filter((i) => i.paymentMethod === 'UPI').reduce((acc, i) => acc + i.paidAmount, 0);
    const cardCollectionTotal = activeInvoices.filter((i) => i.paymentMethod === 'Card').reduce((acc, i) => acc + i.paidAmount, 0);
    const pendingPaymentsTotal = activeInvoices.reduce((acc, i) => acc + i.balanceAmount, 0);
    const cancelledBillsCount = invoices.filter((i) => i.status === 'Cancelled').length;

    return {
      todaySalesTotal,
      todayBillsCount,
      avgBillValue,
      cashCollectionTotal,
      upiCollectionTotal,
      cardCollectionTotal,
      pendingPaymentsTotal,
      cancelledBillsCount,
    };
  }

  generateInvoiceNo(): string {
    const invoices = this.getInvoices();
    return `INV-2026-${String(invoices.length + 1).padStart(4, '0')}`;
  }
}

export const billingService = new BillingService();
