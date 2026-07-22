import type { 
  Product, 
  Category, 
  Brand, 
  ProductDashboardMetrics, 
  CategoryDistribution 
} from '../types';

const STORAGE_KEYS = {
  PRODUCTS: 'oviyam_products',
  CATEGORIES: 'oviyam_categories',
  BRANDS: 'oviyam_brands',
};

// Initial Seed Data: 20 Categories
const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat_01', name: 'Laptops & Computers', code: 'CAT-LAP', description: 'Business laptops, workstations, desktop PCs', productCount: 14, createdAt: '2026-01-10' },
  { id: 'cat_02', name: 'Mobile & Accessories', code: 'CAT-MOB', description: 'Smartphones, covers, screen guards', productCount: 12, createdAt: '2026-01-10' },
  { id: 'cat_03', name: 'Printers & Scanners', code: 'CAT-PRN', description: 'Thermal receipt printers, laser printers, document scanners', productCount: 10, createdAt: '2026-01-11' },
  { id: 'cat_04', name: 'Barcode Equipment', code: 'CAT-BAR', description: 'Wireless 2D scanners, handheld scanners, label printers', productCount: 9, createdAt: '2026-01-12' },
  { id: 'cat_05', name: 'Office Furniture', code: 'CAT-FUR', description: 'Ergonomic chairs, executive desks, file cabinets', productCount: 8, createdAt: '2026-01-12' },
  { id: 'cat_06', name: 'Storage & Networking', code: 'CAT-NET', description: 'Wi-Fi 6 routers, NAS drives, network switches, Cat6 cables', productCount: 11, createdAt: '2026-01-14' },
  { id: 'cat_07', name: 'Point of Sale Systems', code: 'CAT-POS', description: 'POS touch terminals, cash drawers, customer displays', productCount: 7, createdAt: '2026-01-15' },
  { id: 'cat_08', name: 'Audio & Speakers', code: 'CAT-AUD', description: 'Conference speakers, Bluetooth headsets, soundbars', productCount: 8, createdAt: '2026-01-16' },
  { id: 'cat_09', name: 'Power & UPS', code: 'CAT-PWR', description: 'Line-interactive UPS, power banks, surge protectors', productCount: 6, createdAt: '2026-01-17' },
  { id: 'cat_10', name: 'Stationeries', code: 'CAT-STA', description: 'Pens, note pads, staplers, registers, files', productCount: 15, createdAt: '2026-01-18' },
  { id: 'cat_11', name: 'Thermal Papers', code: 'CAT-TP', description: '80mm & 58mm POS thermal rolls, sticker labels', productCount: 6, createdAt: '2026-01-19' },
  { id: 'cat_12', name: 'Packaging Materials', code: 'CAT-PKG', description: 'Bubble wrap, shipping boxes, sealing tapes', productCount: 7, createdAt: '2026-01-20' },
  { id: 'cat_13', name: 'Security Cameras', code: 'CAT-CAM', description: 'CCTV IP cameras, NVR recorders, dome cameras', productCount: 6, createdAt: '2026-01-21' },
  { id: 'cat_14', name: 'Consumables', code: 'CAT-CON', description: 'Ink cartridges, toner bottles, cleaning kits', productCount: 8, createdAt: '2026-01-22' },
  { id: 'cat_15', name: 'Tools & Hardware', code: 'CAT-TL', description: 'Screw drivers, cable crimpers, testing meters', productCount: 5, createdAt: '2026-01-23' },
  { id: 'cat_16', name: 'Cables & Adapters', code: 'CAT-CAB', description: 'HDMI 2.1, Type-C hubs, DisplayPort converters', productCount: 9, createdAt: '2026-01-24' },
  { id: 'cat_17', name: 'Computer Peripherals', code: 'CAT-PER', description: 'Wireless mouse, mechanical keyboards, webcams', productCount: 5, createdAt: '2026-01-25' },
  { id: 'cat_18', name: 'Smart Devices', code: 'CAT-SMT', description: 'Smart plugs, biometric attendance machines', productCount: 3, createdAt: '2026-01-26' },
  { id: 'cat_19', name: 'Software Licenses', code: 'CAT-SFT', description: 'Antivirus keys, OS licenses, billing software keys', productCount: 1, createdAt: '2026-01-27' },
  { id: 'cat_20', name: 'Display Monitors', code: 'CAT-MON', description: '4K IPS monitors, dual-screen setups', productCount: 1, createdAt: '2026-01-28' },
];

// Initial Seed Data: 15 Brands
const DEFAULT_BRANDS: Brand[] = [
  { id: 'br_01', name: 'TechPro', logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&auto=format&fit=crop&q=80', description: 'High-end laptops and computing hardware', status: 'active', productCount: 18, createdAt: '2026-01-05' },
  { id: 'br_02', name: 'CyberGear', logoUrl: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=80&auto=format&fit=crop&q=80', description: 'Premium mechanical keyboards and mice', status: 'active', productCount: 14, createdAt: '2026-01-05' },
  { id: 'br_03', name: 'Apex Systems', logoUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&auto=format&fit=crop&q=80', description: 'Enterprise networking & server racks', status: 'active', productCount: 12, createdAt: '2026-01-06' },
  { id: 'br_04', name: 'VisionMaster', logoUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=80&auto=format&fit=crop&q=80', description: 'Industrial barcode scanners and vision sensors', status: 'active', productCount: 10, createdAt: '2026-01-07' },
  { id: 'br_05', name: 'Oviyam Tech', logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80&auto=format&fit=crop&q=80', description: 'Smart POS hardware & receipt printers', status: 'active', productCount: 15, createdAt: '2026-01-08' },
  { id: 'br_06', name: 'OmniPulse', logoUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=80&auto=format&fit=crop&q=80', description: 'Smart audio headsets and conference cams', status: 'active', productCount: 8, createdAt: '2026-01-09' },
  { id: 'br_07', name: 'TitanHardware', logoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=80&auto=format&fit=crop&q=80', description: 'Heavy-duty cash drawers and safe locks', status: 'active', productCount: 9, createdAt: '2026-01-10' },
  { id: 'br_08', name: 'OptiScan', logoUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=80&auto=format&fit=crop&q=80', description: 'Laser & QR barcode readers', status: 'active', productCount: 11, createdAt: '2026-01-11' },
  { id: 'br_09', name: 'NextGen', logoUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=80&auto=format&fit=crop&q=80', description: 'Smart IoT devices & biometric readers', status: 'active', productCount: 7, createdAt: '2026-01-12' },
  { id: 'br_10', name: 'NovaPrint', logoUrl: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=80&auto=format&fit=crop&q=80', description: 'Thermal papers and billing roll supplies', status: 'active', productCount: 12, createdAt: '2026-01-13' },
  { id: 'br_11', name: 'ConnectX', logoUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=80&auto=format&fit=crop&q=80', description: 'High-speed cables & docking stations', status: 'active', productCount: 10, createdAt: '2026-01-14' },
  { id: 'br_12', name: 'DuraMax', logoUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=80&auto=format&fit=crop&q=80', description: 'Office ergonomic furniture & chairs', status: 'active', productCount: 7, createdAt: '2026-01-15' },
  { id: 'br_13', name: 'PulseLine', logoUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&auto=format&fit=crop&q=80', description: 'UPS power backups & power strips', status: 'active', productCount: 6, createdAt: '2026-01-16' },
  { id: 'br_14', name: 'ShieldVault', logoUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=80&auto=format&fit=crop&q=80', description: 'Security CCTV systems & NVRs', status: 'active', productCount: 8, createdAt: '2026-01-17' },
  { id: 'br_15', name: 'CoreEdge', logoUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=80&auto=format&fit=crop&q=80', description: 'Monitors, displays, and video walls', status: 'active', productCount: 5, createdAt: '2026-01-18' },
];

// Generator function to produce 150 realistic seed products
const generateSeedProducts = (): Product[] => {
  const images = [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=300&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&auto=format&fit=crop&q=80',
  ];

  const productTemplates = [
    { name: 'Wireless 2D Barcode Scanner PRO', cat: 'cat_04', catName: 'Barcode Equipment', brand: 'br_04', brandName: 'VisionMaster', cost: 2400, price: 3499, mrp: 4999, gst: 18 },
    { name: 'Thermal Receipt Printer 80mm USB+LAN', cat: 'cat_03', catName: 'Printers & Scanners', brand: 'br_05', brandName: 'Oviyam Tech', cost: 4200, price: 5999, mrp: 7999, gst: 18 },
    { name: 'Ergonomic Mesh High-Back Office Chair', cat: 'cat_05', catName: 'Office Furniture', brand: 'br_12', brandName: 'DuraMax', cost: 6500, price: 9499, mrp: 12999, gst: 18 },
    { name: 'Heavy Duty Metal Cash Drawer 410mm', cat: 'cat_07', catName: 'Point of Sale Systems', brand: 'br_07', brandName: 'TitanHardware', cost: 2800, price: 3999, mrp: 5499, gst: 18 },
    { name: 'Thermal Paper Roll 80mm x 50m (Pack of 50)', cat: 'cat_11', catName: 'Thermal Papers', brand: 'br_10', brandName: 'NovaPrint', cost: 950, price: 1450, mrp: 1800, gst: 12 },
    { name: 'Core i7 14th Gen Ultra Laptop 16GB/1TB', cat: 'cat_01', catName: 'Laptops & Computers', brand: 'br_01', brandName: 'TechPro', cost: 68000, price: 79999, mrp: 89999, gst: 18 },
    { name: 'Mechanical RGB Hot-Swap Keyboard', cat: 'cat_17', catName: 'Computer Peripherals', brand: 'br_02', brandName: 'CyberGear', cost: 2100, price: 3299, mrp: 4499, gst: 18 },
    { name: 'Gigabit 24-Port Managed PoE Switch', cat: 'cat_06', catName: 'Storage & Networking', brand: 'br_03', brandName: 'Apex Systems', cost: 12500, price: 16999, mrp: 21999, gst: 18 },
    { name: 'Line Interactive 1100VA UPS Backup', cat: 'cat_09', catName: 'Power & UPS', brand: 'br_13', brandName: 'PulseLine', cost: 3400, price: 4799, mrp: 6200, gst: 18 },
    { name: '4K Ultra HD IPS Monitor 27-inch', cat: 'cat_20', catName: 'Display Monitors', brand: 'br_15', brandName: 'CoreEdge', cost: 18500, price: 24999, mrp: 29999, gst: 18 },
  ];

  const result: Product[] = [];

  for (let i = 1; i <= 150; i++) {
    const tmpl = productTemplates[(i - 1) % productTemplates.length];
    const codeNum = String(i).padStart(4, '0');
    const code = `PROD-${codeNum}`;
    const barcode = `8901234${codeNum}`;
    const sku = `SKU-${tmpl.brandName.substring(0, 3).toUpperCase()}-${codeNum}`;

    let stock = Math.floor(Math.random() * 80);
    if (i % 8 === 0) stock = 0; // Out of stock items
    else if (i % 5 === 0) stock = Math.floor(Math.random() * 5) + 1; // Low stock items

    const minStock = 10;
    const maxStock = 100;

    result.push({
      id: `prod_${i}`,
      code,
      barcode,
      sku,
      name: i > 10 ? `${tmpl.name} (V${(i % 5) + 1})` : tmpl.name,
      categoryId: tmpl.cat,
      categoryName: tmpl.catName,
      brandId: tmpl.brand,
      brandName: tmpl.brandName,
      description: `High performance commercial grade ${tmpl.name.toLowerCase()} for enterprise and retail store automation.`,
      purchasePrice: tmpl.cost,
      sellingPrice: tmpl.price,
      mrp: tmpl.mrp,
      gstPercentage: tmpl.gst,
      discount: (i % 4) * 5,
      currentStock: stock,
      minStock,
      maxStock,
      unit: (i % 3 === 0 ? 'Box' : 'Pcs') as any,
      warehouse: (i % 2 === 0 ? 'Central Warehouse (WH-01)' : 'Retail Store Counter (WH-02)'),
      imageUrl: images[(i - 1) % images.length],
      status: i % 15 === 0 ? 'inactive' : 'active',
      isFeatured: i % 7 === 0,
      notes: 'Standard manufacturer warranty 1 year included.',
      createdAt: `2026-0${(i % 6) + 1}-15`,
      updatedAt: `2026-07-20 21:00`,
    });
  }

  return result;
};

class ProductService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BRANDS)) {
      localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify(DEFAULT_BRANDS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(generateSeedProducts()));
    }
  }

  // Products CRUD
  getProducts(): Product[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]');
  }

  getProductById(id: string): Product | undefined {
    return this.getProducts().find((p) => p.id === id);
  }

  addProduct(data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    const products = this.getProducts();
    const newId = `prod_${Date.now()}`;
    const now = new Date().toLocaleString();
    const newProduct: Product = {
      ...data,
      id: newId,
      createdAt: now,
      updatedAt: now,
    };
    const updated = [newProduct, ...products];
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
    this.recalculateCounts();
    return newProduct;
  }

  updateProduct(id: string, data: Partial<Product>): Product {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Product not found');

    const updatedProduct: Product = {
      ...products[index],
      ...data,
      updatedAt: new Date().toLocaleString(),
    };
    products[index] = updatedProduct;
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    this.recalculateCounts();
    return updatedProduct;
  }

  deleteProduct(id: string): boolean {
    const products = this.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
    this.recalculateCounts();
    return true;
  }

  bulkDeleteProducts(ids: string[]): boolean {
    const products = this.getProducts();
    const filtered = products.filter((p) => !ids.includes(p.id));
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
    this.recalculateCounts();
    return true;
  }

  bulkUpdateStatus(ids: string[], status: 'active' | 'inactive'): boolean {
    const products = this.getProducts();
    const updated = products.map((p) => (ids.includes(p.id) ? { ...p, status, updatedAt: new Date().toLocaleString() } : p));
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
    return true;
  }

  // Categories CRUD
  getCategories(): Category[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES) || '[]');
  }

  addCategory(name: string, description: string, code?: string): Category {
    const categories = this.getCategories();
    const newCat: Category = {
      id: `cat_${Date.now()}`,
      name,
      code: code || `CAT-${name.substring(0, 3).toUpperCase()}`,
      description,
      productCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newCat, ...categories];
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(updated));
    return newCat;
  }

  updateCategory(id: string, name: string, description: string): Category {
    const categories = this.getCategories();
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) throw new Error('Category not found');

    categories[index] = { ...categories[index], name, description };
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    return categories[index];
  }

  deleteCategory(id: string): boolean {
    const categories = this.getCategories();
    const filtered = categories.filter((c) => c.id !== id);
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(filtered));
    return true;
  }

  // Brands CRUD
  getBrands(): Brand[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BRANDS) || '[]');
  }

  addBrand(name: string, description: string, logoUrl?: string): Brand {
    const brands = this.getBrands();
    const newBrand: Brand = {
      id: `br_${Date.now()}`,
      name,
      logoUrl: logoUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&auto=format&fit=crop&q=80',
      description,
      status: 'active',
      productCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    const updated = [newBrand, ...brands];
    localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify(updated));
    return newBrand;
  }

  updateBrand(id: string, name: string, description: string, status: 'active' | 'inactive'): Brand {
    const brands = this.getBrands();
    const index = brands.findIndex((b) => b.id === id);
    if (index === -1) throw new Error('Brand not found');

    brands[index] = { ...brands[index], name, description, status };
    localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify(brands));
    return brands[index];
  }

  deleteBrand(id: string): boolean {
    const brands = this.getBrands();
    const filtered = brands.filter((b) => b.id !== id);
    localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify(filtered));
    return true;
  }

  // Metrics & Analytics
  getProductDashboardMetrics(): ProductDashboardMetrics {
    const products = this.getProducts();
    const categories = this.getCategories();
    const brands = this.getBrands();

    const activeProducts = products.filter((p) => p.status === 'active').length;
    const outOfStock = products.filter((p) => p.currentStock === 0).length;
    const lowStock = products.filter((p) => p.currentStock > 0 && p.currentStock <= p.minStock).length;
    const inventoryValue = products.reduce((acc, p) => acc + p.purchasePrice * p.currentStock, 0);

    return {
      totalProducts: products.length,
      activeProducts,
      outOfStock,
      lowStock,
      inventoryValue,
      totalCategories: categories.length,
      totalBrands: brands.length,
    };
  }

  getCategoryDistribution(): CategoryDistribution[] {
    const products = this.getProducts();

    const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6'];

    const countMap: Record<string, number> = {};
    products.forEach((p) => {
      countMap[p.categoryName] = (countMap[p.categoryName] || 0) + 1;
    });

    return Object.entries(countMap)
      .slice(0, 5)
      .map(([name, val], idx) => ({
        name,
        value: Math.round((val / products.length) * 100),
        color: colors[idx % colors.length],
      }));
  }

  private recalculateCounts() {
    const products = this.getProducts();
    const categories = this.getCategories();
    const brands = this.getBrands();

    const catCounts: Record<string, number> = {};
    const brandCounts: Record<string, number> = {};

    products.forEach((p) => {
      catCounts[p.categoryId] = (catCounts[p.categoryId] || 0) + 1;
      brandCounts[p.brandId] = (brandCounts[p.brandId] || 0) + 1;
    });

    const updatedCats = categories.map((c) => ({ ...c, productCount: catCounts[c.id] || 0 }));
    const updatedBrands = brands.map((b) => ({ ...b, productCount: brandCounts[b.id] || 0 }));

    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(updatedCats));
    localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify(updatedBrands));
  }

  // Code & Barcode auto generators
  generateNextCode(): string {
    const products = this.getProducts();
    return `PROD-${String(products.length + 1).padStart(4, '0')}`;
  }

  generateNextBarcode(): string {
    const random = Math.floor(10000000 + Math.random() * 90000000);
    return `890${random}`;
  }
}

export const productService = new ProductService();
