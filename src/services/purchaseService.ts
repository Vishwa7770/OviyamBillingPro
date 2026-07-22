import type { 
  PurchaseEntry, 
  PurchaseItem, 
  PurchaseOrder, 
  PurchaseReturn, 
  SupplierPayment, 
  PurchaseDashboardMetrics
} from '../types';

import { productService } from './productService';
import { inventoryService } from './inventoryService';
import { supplierService } from './supplierService';

const STORAGE_KEYS = {
  PURCHASES: 'oviyam_purchases',
  ORDERS: 'oviyam_purchase_orders',
  RETURNS: 'oviyam_purchase_returns',
  PAYMENTS: 'oviyam_supplier_payments',
};

const SUPPLIERS_LIST = [
  'VisionMaster Electronics Ltd', 'Oviyam Tech Supplies Pvt Ltd', 'TitanHardware Systems',
  'NovaPrint Thermal Paper Mills', 'ConnectX Cables & Adapters', 'DuraMax Office Furniture Co.'
];

const generateSeedPurchases = (): PurchaseEntry[] => {
  const result: PurchaseEntry[] = [];
  const products = productService.getProducts().slice(0, 10);

  for (let i = 1; i <= 2000; i++) {
    const suppName = SUPPLIERS_LIST[(i - 1) % SUPPLIERS_LIST.length];
    const purNum = String(i).padStart(4, '0');
    const purchaseNo = `PUR-2026-${purNum}`;

    const p1 = products[(i - 1) % products.length];
    const p2 = products[(i + 3) % products.length];

    const qty1 = (i % 5) + 5;
    const qty2 = (i % 4) + 2;

    const sub1 = p1.purchasePrice * qty1;
    const sub2 = p2.purchasePrice * qty2;
    const subtotal = sub1 + sub2;
    const gstTotal = Math.round(subtotal * 0.18);
    const netAmount = subtotal + gstTotal;

    let paidAmount = netAmount;
    let outstandingPayable = 0;
    let paymentStatus: PurchaseEntry['paymentStatus'] = 'Paid';

    if (i % 3 === 0) {
      paidAmount = 0;
      outstandingPayable = netAmount;
      paymentStatus = 'Pending';
    }

    const items: PurchaseItem[] = [
      {
        productId: p1.id,
        productCode: p1.code,
        barcode: p1.barcode,
        name: p1.name,
        unit: p1.unit,
        quantity: qty1,
        batchNumber: `BAT-2026-${i}`,
        expiryDate: '2028-12-31',
        purchasePrice: p1.purchasePrice,
        sellingPrice: p1.sellingPrice,
        mrp: p1.mrp,
        gstPercent: 18,
        discountPercent: 0,
        discountAmount: 0,
        gstAmount: Math.round(sub1 * 0.18),
        subtotal: sub1 + Math.round(sub1 * 0.18),
        warehouse: 'Main WH-01',
      },
      {
        productId: p2.id,
        productCode: p2.code,
        barcode: p2.barcode,
        name: p2.name,
        unit: p2.unit,
        quantity: qty2,
        batchNumber: `BAT-2026-${i + 1}`,
        expiryDate: '2028-12-31',
        purchasePrice: p2.purchasePrice,
        sellingPrice: p2.sellingPrice,
        mrp: p2.mrp,
        gstPercent: 18,
        discountPercent: 0,
        discountAmount: 0,
        gstAmount: Math.round(sub2 * 0.18),
        subtotal: sub2 + Math.round(sub2 * 0.18),
        warehouse: 'Main WH-01',
      },
    ];

    result.push({
      id: `pur_${i}`,
      purchaseNo,
      supplierId: `supp_${(i % 100) + 1}`,
      supplierName: suppName,
      supplierGst: `29SUPP${1000 + (i % 9000)}F1Z5`,
      date: `2026-07-${Math.max(1, 20 - (i % 20))}`,
      expectedDeliveryDate: `2026-07-${Math.max(1, 20 - (i % 20))}`,
      warehouse: 'Main WH-01',
      items,
      itemCount: items.length,
      totalQuantity: qty1 + qty2,
      subtotal,
      discountTotal: 0,
      taxableAmount: subtotal,
      gstTotal,
      shippingCharges: 0,
      additionalCharges: 0,
      roundOff: 0,
      netAmount,
      paidAmount,
      outstandingPayable,
      paymentMethod: i % 2 === 0 ? 'Bank Transfer' : 'Cheque',
      paymentStatus,
      orderStatus: 'Received',
      receivedBy: 'Ananya Roy (Admin)',
      notes: 'GRN Inward verified and stocked into WH-01.',
      createdAt: `2026-07-${Math.max(1, 20 - (i % 20))} 10:00`,
      updatedAt: `2026-07-20 21:00`,
    });
  }

  return result;
};

const DEFAULT_ORDERS: PurchaseOrder[] = [
  {
    id: 'po_1',
    poNumber: 'PO-2026-001',
    supplierId: 'supp_1',
    supplierName: 'VisionMaster Electronics Ltd',
    supplierPhone: '9786543210',
    date: '2026-07-19',
    expectedDelivery: '2026-07-25',
    warehouse: 'Main WH-01',
    items: [],
    subtotal: 125000,
    gstTotal: 22500,
    netTotal: 147500,
    status: 'Approved',
    remarks: 'Approved PO for 25 Barcode Scanners and 10 Thermal Printers.',
    createdAt: '2026-07-19',
  },
];

const DEFAULT_RETURNS: PurchaseReturn[] = [
  {
    id: 'pr_1',
    returnNo: 'PR-2026-001',
    purchaseId: 'pur_1',
    purchaseNo: 'PUR-2026-0001',
    supplierId: 'supp_1',
    supplierName: 'VisionMaster Electronics Ltd',
    date: '2026-07-20',
    items: [
      {
        productId: 'prod_1',
        productName: 'Wireless 2D Barcode Scanner PRO',
        returnQty: 2,
        purchasePrice: 5200,
        refundAmount: 10400,
      },
    ],
    totalRefundAmount: 10400,
    refundMethod: 'Bank Transfer',
    reason: 'Defective charging dock pins',
    creditNoteNo: 'DN-SUPP-001',
    performedBy: 'Karthik Raja (Staff)',
  },
];

const DEFAULT_PAYMENTS: SupplierPayment[] = [
  {
    id: 'pay_1',
    paymentNo: 'PAY-2026-001',
    supplierId: 'supp_1',
    supplierName: 'VisionMaster Electronics Ltd',
    date: '2026-07-18',
    amount: 50000,
    paymentMode: 'Bank Transfer',
    referenceNo: 'NEFT98127341',
    notes: 'Advance bank transfer against upcoming PO-2026-001.',
    recordedBy: 'Ananya Roy (Admin)',
  },
];

class PurchaseService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.PURCHASES)) {
      localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(generateSeedPurchases()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.RETURNS)) {
      localStorage.setItem(STORAGE_KEYS.RETURNS, JSON.stringify(DEFAULT_RETURNS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PAYMENTS)) {
      localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(DEFAULT_PAYMENTS));
    }
  }

  // Purchases CRUD & Auto Integrations
  getPurchases(): PurchaseEntry[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PURCHASES) || '[]');
  }

  getPurchaseById(id: string): PurchaseEntry | undefined {
    return this.getPurchases().find((p) => p.id === id || p.purchaseNo === id);
  }

  createPurchase(data: Omit<PurchaseEntry, 'id' | 'purchaseNo' | 'createdAt' | 'updatedAt'>): PurchaseEntry {
    const purchases = this.getPurchases();
    const purNum = String(purchases.length + 1).padStart(4, '0');
    const purchaseNo = `PUR-2026-${purNum}`;
    const newId = `pur_${Date.now()}`;
    const now = new Date().toLocaleString();

    const newPurchase: PurchaseEntry = {
      ...data,
      id: newId,
      purchaseNo,
      createdAt: now,
      updatedAt: now,
    };

    // 1. Auto Inventory Stock Increment & Movement Logging
    newPurchase.items.forEach((item) => {
      try {
        inventoryService.recordStockMovement(
          item.productId,
          'stock_in',
          item.quantity,
          `Purchase GRN #${purchaseNo}`,
          purchaseNo,
          `Inward stock received from ${newPurchase.supplierName}`,
          newPurchase.receivedBy || 'Admin'
        );

        // Update Product Purchase Price & MRP if changed
        productService.updateProduct(item.productId, {
          purchasePrice: item.purchasePrice,
          sellingPrice: item.sellingPrice,
          mrp: item.mrp,
        });
      } catch (err) {
        console.error('Stock inward error:', err);
      }
    });

    // 2. Auto Supplier Payable & Total Purchases Update
    if (newPurchase.supplierId) {
      try {
        const supp = supplierService.getSupplierById(newPurchase.supplierId);
        if (supp) {
          supplierService.updateSupplier(newPurchase.supplierId, {
            totalPurchases: supp.totalPurchases + newPurchase.netAmount,
            outstandingPayable: supp.outstandingPayable + newPurchase.outstandingPayable,
            lastPurchaseDate: new Date().toISOString().split('T')[0],
          });
        }
      } catch (err) {
        console.error('Supplier balance update error:', err);
      }
    }

    const updated = [newPurchase, ...purchases];
    localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(updated));
    return newPurchase;
  }

  // Purchase Orders
  getPurchaseOrders(): PurchaseOrder[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
  }

  createPurchaseOrder(data: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdAt'>): PurchaseOrder {
    const orders = this.getPurchaseOrders();
    const newOrder: PurchaseOrder = {
      ...data,
      id: `po_${Date.now()}`,
      poNumber: `PO-2026-${String(orders.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([newOrder, ...orders]));
    return newOrder;
  }

  updatePOStatus(id: string, status: PurchaseOrder['status']) {
    const orders = this.getPurchaseOrders();
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
  }

  // Purchase Returns
  getPurchaseReturns(): PurchaseReturn[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.RETURNS) || '[]');
  }

  createPurchaseReturn(data: Omit<PurchaseReturn, 'id' | 'returnNo'>): PurchaseReturn {
    const returns = this.getPurchaseReturns();
    const retNum = String(returns.length + 1).padStart(3, '0');
    const returnNo = `PR-2026-${retNum}`;

    const newReturn: PurchaseReturn = {
      ...data,
      id: `pr_${Date.now()}`,
      returnNo,
    };

    // Stock Out movement for returned items
    newReturn.items.forEach((item) => {
      try {
        inventoryService.recordStockMovement(
          item.productId,
          'stock_out',
          item.returnQty,
          `Purchase Return #${returnNo}`,
          returnNo,
          `Returned defective items to vendor ${newReturn.supplierName}`,
          newReturn.performedBy
        );
      } catch (err) {
        console.error('Purchase return stock out error:', err);
      }
    });

    localStorage.setItem(STORAGE_KEYS.RETURNS, JSON.stringify([newReturn, ...returns]));
    return newReturn;
  }

  // Supplier Payments
  getSupplierPayments(): SupplierPayment[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYMENTS) || '[]');
  }

  recordSupplierPayment(data: Omit<SupplierPayment, 'id' | 'paymentNo'>): SupplierPayment {
    const payments = this.getSupplierPayments();
    const newPayment: SupplierPayment = {
      ...data,
      id: `pay_${Date.now()}`,
      paymentNo: `PAY-2026-${String(payments.length + 1).padStart(3, '0')}`,
    };

    // Update supplier outstanding payables balance
    if (newPayment.supplierId) {
      try {
        const supp = supplierService.getSupplierById(newPayment.supplierId);
        if (supp) {
          const newBal = Math.max(0, supp.outstandingPayable - newPayment.amount);
          supplierService.updateSupplier(newPayment.supplierId, {
            outstandingPayable: newBal,
          });
        }
      } catch (err) {
        console.error('Supplier payment update error:', err);
      }
    }

    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify([newPayment, ...payments]));
    return newPayment;
  }

  // Dashboard Metrics
  getPurchaseDashboardMetrics(): PurchaseDashboardMetrics {
    const purchases = this.getPurchases();
    const orders = this.getPurchaseOrders();
    const returns = this.getPurchaseReturns();

    const todayPurchasesTotal = purchases.reduce((acc, p) => acc + p.netAmount, 0);
    const monthlyPurchasesTotal = purchases.reduce((acc, p) => acc + p.netAmount, 0);
    const pendingPurchaseOrdersCount = orders.filter((o) => o.status === 'Approved' || o.status === 'Draft').length;
    const receivedOrdersCount = purchases.filter((p) => p.orderStatus === 'Received').length;
    const outstandingPayablesTotal = purchases.reduce((acc, p) => acc + p.outstandingPayable, 0);
    const purchaseReturnTotal = returns.reduce((acc, r) => acc + r.totalRefundAmount, 0);

    const prods = productService.getProducts();
    const inventoryValuation = prods.reduce((acc, p) => acc + p.currentStock * p.purchasePrice, 0);
    const lowStockItemsCount = prods.filter((p) => p.currentStock <= p.minStock).length;

    return {
      todayPurchasesTotal,
      monthlyPurchasesTotal,
      pendingPurchaseOrdersCount,
      receivedOrdersCount,
      outstandingPayablesTotal,
      purchaseReturnTotal,
      inventoryValuation,
      lowStockItemsCount,
    };
  }

  generatePurchaseNo(): string {
    const purchases = this.getPurchases();
    return `PUR-2026-${String(purchases.length + 1).padStart(4, '0')}`;
  }
}

export const purchaseService = new PurchaseService();
