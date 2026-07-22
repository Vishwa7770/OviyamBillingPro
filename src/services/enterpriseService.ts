import type { 
  CompanyEntity, 
  BranchEntity, 
  StockTransferOrder, 
  FranchiseEntity, 
  EnterpriseDashboardMetrics 
} from '../types';

const STORAGE_KEYS = {
  COMPANIES: 'oviyam_enterprise_companies',
  BRANCHES: 'oviyam_enterprise_branches',
  TRANSFERS: 'oviyam_enterprise_transfers',
  FRANCHISES: 'oviyam_enterprise_franchises',
  ACTIVE_BRANCH: 'oviyam_active_branch_id',
};

const COMPANY_NAMES = [
  'Oviyam Technologies Pvt Ltd',
  'Oviyam Optical Retails Network',
  'Oviyam Eyewear Solutions',
  'VisionCare Optics India',
  'Lumina Spectacles Group',
  'OptiMax Surgical & Frames',
  'Apex Vision Franchises',
  'Zenith Lens Manufacturing',
  'Spectrum Optical Stores',
  'Nova Eye Diagnostics'
];

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Kochi'];

const generateSeedCompanies = (): CompanyEntity[] => {
  return COMPANY_NAMES.map((name, i) => ({
    id: `comp_${i + 1}`,
    code: `COMP-${String(i + 1).padStart(2, '0')}`,
    name,
    businessName: `${name} (Holding Co)`,
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    gstNumber: `GSTIN29AAACO000${i + 1}A1Z5`,
    panNumber: `ABCDE${1000 + i}F`,
    regNumber: `U72200KA2024PTC${100000 + i}`,
    address: `${100 + i} Commercial Plaza`,
    city: CITIES[i % CITIES.length],
    state: 'Karnataka',
    country: 'India',
    pincode: '560001',
    phone: `98765${String(10000 + i).slice(-5)}`,
    email: `contact@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
    website: 'https://oviyamtech.com',
    currency: '₹',
    financialYear: '2025-2026',
    status: 'active',
    branchCount: 5,
    totalRevenue: 1850000 + i * 250000,
  }));
};

const generateSeedBranches = (): BranchEntity[] => {
  const branches: BranchEntity[] = [];
  let count = 1;
  const companies = generateSeedCompanies();

  for (const comp of companies) {
    for (let b = 1; b <= 5; b++) {
      branches.push({
        id: `branch_${count}`,
        companyId: comp.id,
        companyName: comp.name,
        code: `BR-${String(count).padStart(2, '0')}`,
        name: `${comp.name} - ${CITIES[(count - 1) % CITIES.length]} Outlet ${b}`,
        manager: `Manager ${count}`,
        phone: `98765${String(20000 + count).slice(-5)}`,
        email: `branch${count}@oviyam.com`,
        address: `${count * 10} Main Market Road`,
        city: CITIES[(count - 1) % CITIES.length],
        state: 'Karnataka',
        pincode: '560001',
        gstNumber: comp.gstNumber,
        warehouse: `WH-BR-${String(count).padStart(2, '0')}`,
        printerProfile: count % 2 === 0 ? '80mm Thermal' : 'A4',
        status: 'active',
        employeeCount: 10,
        salesToday: 45000 + (count % 7) * 5000,
        inventoryValuation: 850000 + (count % 5) * 120000,
      });
      count++;
    }
  }

  return branches;
};

const DEFAULT_TRANSFERS: StockTransferOrder[] = [
  {
    id: 'tr_1',
    transferNo: 'TR-2026-001',
    sourceBranchId: 'branch_1',
    sourceBranchName: 'Oviyam Technologies - Bengaluru Outlet 1',
    destBranchId: 'branch_2',
    destBranchName: 'Oviyam Technologies - Mumbai Outlet 2',
    productId: 'prod_1',
    productCode: 'SKU-LNS-001',
    productName: 'Ray-Ban Wayfarer Classic',
    quantity: 25,
    transferDate: '2026-07-21',
    status: 'In Transit',
    remarks: 'Inter-branch stock rebalancing for high demand',
    requestedBy: 'Rohan Deshmukh (Manager)',
  },
];

const DEFAULT_FRANCHISES: FranchiseEntity[] = [
  {
    id: 'fran_1',
    name: 'Oviyam Optics Indiranagar Franchise',
    ownerName: 'Vikram Sharma',
    location: 'Indiranagar 100ft Road, Bengaluru',
    licenseNo: 'FRAN-LIC-2026-089',
    status: 'Active',
    annualRevenue: 4500000,
    royaltyPercentage: 5.0,
    startDate: '2024-01-01',
    endDate: '2029-12-31',
    branchCount: 2,
  },
];

class EnterpriseService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.COMPANIES)) {
      localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(generateSeedCompanies()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BRANCHES)) {
      localStorage.setItem(STORAGE_KEYS.BRANCHES, JSON.stringify(generateSeedBranches()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.TRANSFERS)) {
      localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify(DEFAULT_TRANSFERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.FRANCHISES)) {
      localStorage.setItem(STORAGE_KEYS.FRANCHISES, JSON.stringify(DEFAULT_FRANCHISES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACTIVE_BRANCH)) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_BRANCH, 'branch_1');
    }
  }

  getCompanies(): CompanyEntity[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPANIES) || '[]');
  }

  createCompany(data: Omit<CompanyEntity, 'id' | 'code' | 'branchCount' | 'totalRevenue'>): CompanyEntity {
    const companies = this.getCompanies();
    const newCompany: CompanyEntity = {
      ...data,
      id: `comp_${Date.now()}`,
      code: `COMP-${String(companies.length + 1).padStart(2, '0')}`,
      branchCount: 0,
      totalRevenue: 0,
    };
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify([newCompany, ...companies]));
    return newCompany;
  }

  getBranches(): BranchEntity[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BRANCHES) || '[]');
  }

  createBranch(data: Omit<BranchEntity, 'id' | 'code' | 'employeeCount' | 'salesToday' | 'inventoryValuation'>): BranchEntity {
    const branches = this.getBranches();
    const newBranch: BranchEntity = {
      ...data,
      id: `branch_${Date.now()}`,
      code: `BR-${String(branches.length + 1).padStart(2, '0')}`,
      employeeCount: 5,
      salesToday: 0,
      inventoryValuation: 250000,
    };
    localStorage.setItem(STORAGE_KEYS.BRANCHES, JSON.stringify([newBranch, ...branches]));
    return newBranch;
  }

  getActiveBranchId(): string {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_BRANCH) || 'branch_1';
  }

  setActiveBranchId(id: string) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_BRANCH, id);
  }

  getStockTransfers(): StockTransferOrder[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSFERS) || '[]');
  }

  createStockTransfer(data: Omit<StockTransferOrder, 'id' | 'transferNo' | 'status' | 'transferDate'>): StockTransferOrder {
    const transfers = this.getStockTransfers();
    const newTransfer: StockTransferOrder = {
      ...data,
      id: `tr_${Date.now()}`,
      transferNo: `TR-2026-${String(transfers.length + 1).padStart(3, '0')}`,
      status: 'Pending Approval',
      transferDate: new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify([newTransfer, ...transfers]));
    return newTransfer;
  }

  updateTransferStatus(id: string, status: StockTransferOrder['status']) {
    const transfers = this.getStockTransfers();
    const updated = transfers.map((t) => (t.id === id ? { ...t, status } : t));
    localStorage.setItem(STORAGE_KEYS.TRANSFERS, JSON.stringify(updated));
  }

  getFranchises(): FranchiseEntity[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.FRANCHISES) || '[]');
  }

  createFranchise(data: Omit<FranchiseEntity, 'id' | 'branchCount'>): FranchiseEntity {
    const franchises = this.getFranchises();
    const newFranchise: FranchiseEntity = {
      ...data,
      id: `fran_${Date.now()}`,
      branchCount: 1,
    };
    localStorage.setItem(STORAGE_KEYS.FRANCHISES, JSON.stringify([newFranchise, ...franchises]));
    return newFranchise;
  }

  getEnterpriseMetrics(): EnterpriseDashboardMetrics {
    const companies = this.getCompanies();
    const branches = this.getBranches();

    const totalEnterpriseRevenue = companies.reduce((sum, c) => sum + c.totalRevenue, 0);
    const overallInventoryValuation = branches.reduce((sum, b) => sum + b.inventoryValuation, 0);

    return {
      totalCompaniesCount: companies.length,
      totalBranchesCount: branches.length,
      totalEmployeesCount: 500,
      totalCustomersCount: 5000,
      totalProductsCount: 1000,
      totalEnterpriseRevenue,
      totalPurchasesCost: totalEnterpriseRevenue * 0.55,
      overallInventoryValuation,
      totalReceivables: 1450000,
      totalPayables: 980000,
    };
  }
}

export const enterpriseService = new EnterpriseService();
