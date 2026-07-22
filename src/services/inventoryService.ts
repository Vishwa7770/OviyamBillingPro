import type { 
  StockMovement, 
  StockMovementType, 
  Product, 
  InventoryDashboardMetrics 
} from '../types';
import { productService } from './productService';

const STORAGE_KEYS = {
  MOVEMENTS: 'oviyam_stock_movements',
};

const DEFAULT_MOVEMENTS: StockMovement[] = [
  {
    id: 'mov_01',
    productId: 'prod_1',
    productName: 'Wireless 2D Barcode Scanner PRO',
    productCode: 'PROD-0001',
    type: 'stock_in',
    quantity: 50,
    previousStock: 10,
    newStock: 60,
    reason: 'Purchase Inward GRN-2026-081',
    referenceNo: 'PO-9812',
    remarks: 'Received 50 units in WH-01 from VisionMaster vendor.',
    performedBy: 'Ananya Roy (Admin)',
    timestamp: '2026-07-20 18:30',
  },
  {
    id: 'mov_02',
    productId: 'prod_2',
    productName: 'Thermal Receipt Printer 80mm USB+LAN',
    productCode: 'PROD-0002',
    type: 'stock_out',
    quantity: 5,
    previousStock: 45,
    newStock: 40,
    reason: 'Counter Sale INV-2026-0891',
    referenceNo: 'INV-0891',
    remarks: 'Dispatched 5 thermal printers to Apex Logistics.',
    performedBy: 'Priya Patel (Cashier)',
    timestamp: '2026-07-20 17:15',
  },
  {
    id: 'mov_03',
    productId: 'prod_5',
    productName: 'Thermal Paper Roll 80mm x 50m (Pack of 50)',
    productCode: 'PROD-0005',
    type: 'adjustment',
    quantity: -2,
    previousStock: 18,
    newStock: 16,
    reason: 'Internal Store Consumption',
    referenceNo: 'ADJ-0042',
    remarks: 'Used 2 rolls for billing counter printing.',
    performedBy: 'Rohan Deshmukh (Manager)',
    timestamp: '2026-07-20 14:00',
  },
  {
    id: 'mov_04',
    productId: 'prod_3',
    productName: 'Ergonomic Mesh High-Back Office Chair',
    productCode: 'PROD-0003',
    type: 'damaged',
    quantity: -1,
    previousStock: 12,
    newStock: 11,
    reason: 'Transit Damage',
    referenceNo: 'DMG-0012',
    remarks: 'Mesh torn during unloading.',
    performedBy: 'Karthik Raja (Staff)',
    timestamp: '2026-07-19 11:20',
  },
];

class InventoryService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.MOVEMENTS)) {
      localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify(DEFAULT_MOVEMENTS));
    }
  }

  getStockMovements(): StockMovement[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MOVEMENTS) || '[]');
  }

  recordStockMovement(
    productId: string,
    type: StockMovementType,
    quantity: number,
    reason: string,
    referenceNo: string,
    remarks: string,
    performedBy: string
  ): StockMovement {
    const product = productService.getProductById(productId);
    if (!product) throw new Error('Product not found');

    const previousStock = product.currentStock;
    let newStock = previousStock;

    if (type === 'stock_in') {
      newStock += Math.abs(quantity);
    } else if (['stock_out', 'damaged', 'lost'].includes(type)) {
      newStock -= Math.abs(quantity);
      if (newStock < 0) newStock = 0;
    } else if (type === 'adjustment') {
      newStock = previousStock + quantity;
      if (newStock < 0) newStock = 0;
    }

    // Update product stock in DB
    productService.updateProduct(productId, { currentStock: newStock });

    // Record movement log
    const movement: StockMovement = {
      id: `mov_${Date.now()}`,
      productId,
      productName: product.name,
      productCode: product.code,
      type,
      quantity,
      previousStock,
      newStock,
      reason,
      referenceNo,
      remarks,
      performedBy,
      timestamp: new Date().toLocaleString(),
    };

    const movements = this.getStockMovements();
    const updated = [movement, ...movements];
    localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify(updated));

    return movement;
  }

  getLowStockProducts(): Product[] {
    const products = productService.getProducts();
    return products.filter((p) => p.currentStock <= p.minStock);
  }

  getInventoryMetrics(): InventoryDashboardMetrics {
    const products = productService.getProducts();
    const totalStockUnits = products.reduce((acc, p) => acc + p.currentStock, 0);
    const lowStockAlerts = products.filter((p) => p.currentStock > 0 && p.currentStock <= p.minStock).length;
    const outOfStockAlerts = products.filter((p) => p.currentStock === 0).length;
    const totalInventoryValuation = products.reduce((acc, p) => acc + p.purchasePrice * p.currentStock, 0);
    const fastMovingCount = products.filter((p) => p.currentStock > 40).length;
    const slowMovingCount = products.filter((p) => p.currentStock > 0 && p.currentStock <= 15).length;

    return {
      totalStockUnits,
      lowStockAlerts,
      outOfStockAlerts,
      totalInventoryValuation,
      fastMovingCount,
      slowMovingCount,
    };
  }

  // Import / Export Helpers
  exportToCSV(products: Product[]) {
    const headers = [
      'Product Code',
      'Barcode',
      'SKU',
      'Product Name',
      'Category',
      'Brand',
      'Purchase Price',
      'Selling Price',
      'MRP',
      'GST %',
      'Current Stock',
      'Min Stock',
      'Unit',
      'Status',
    ];

    const rows = products.map((p) => [
      p.code,
      p.barcode,
      p.sku,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.categoryName}"`,
      `"${p.brandName}"`,
      p.purchasePrice,
      p.sellingPrice,
      p.mrp,
      p.gstPercentage,
      p.currentStock,
      p.minStock,
      p.unit,
      p.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Oviyam_Products_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  getSampleTemplateCSV(): string {
    const headers = ['Code', 'Barcode', 'SKU', 'Name', 'CategoryName', 'BrandName', 'PurchasePrice', 'SellingPrice', 'MRP', 'GST', 'OpeningStock', 'MinStock', 'Unit'];
    const sampleRow = ['PROD-9901', '89012349901', 'SKU-VIC-9901', 'Wireless Mouse Pro 2.4G', 'Computer Peripherals', 'CyberGear', '450', '799', '999', '18', '25', '5', 'Pcs'];
    return [headers.join(','), sampleRow.join(',')].join('\n');
  }

  importFromCSV(csvText: string): { successCount: number; errors: string[] } {
    const lines = csvText.split('\n').filter((l) => l.trim().length > 0);
    if (lines.length <= 1) {
      return { successCount: 0, errors: ['CSV file is empty or missing headers.'] };
    }

    const categories = productService.getCategories();
    const brands = productService.getBrands();

    let successCount = 0;
    const errors: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      try {
        const cols = lines[i].split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
        if (cols.length < 5) continue;

        const name = cols[3] || `Imported Item ${i}`;
        const catName = cols[4] || 'General';
        const brandName = cols[5] || 'Generic';

        const category = categories.find((c) => c.name.toLowerCase() === catName.toLowerCase()) || categories[0];
        const brand = brands.find((b) => b.name.toLowerCase() === brandName.toLowerCase()) || brands[0];

        productService.addProduct({
          code: cols[0] || productService.generateNextCode(),
          barcode: cols[1] || productService.generateNextBarcode(),
          sku: cols[2] || `SKU-IMP-${i}`,
          name,
          categoryId: category.id,
          categoryName: category.name,
          brandId: brand.id,
          brandName: brand.name,
          description: `Imported product record #${i}`,
          purchasePrice: Number(cols[6]) || 100,
          sellingPrice: Number(cols[7]) || 150,
          mrp: Number(cols[8]) || 200,
          gstPercentage: Number(cols[9]) || 18,
          discount: 0,
          currentStock: Number(cols[10]) || 10,
          minStock: Number(cols[11]) || 5,
          maxStock: 100,
          unit: (cols[12] as any) || 'Pcs',
          warehouse: 'Central Warehouse (WH-01)',
          imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&auto=format&fit=crop&q=80',
          status: 'active',
          isFeatured: false,
        });

        successCount++;
      } catch (err: unknown) {
        if (err instanceof Error) {
          errors.push(`Row ${i}: ${err.message}`);
        } else {
          errors.push(`Row ${i}: Failed to import line.`);
        }
      }
    }

    return { successCount, errors };
  }
}

export const inventoryService = new InventoryService();
