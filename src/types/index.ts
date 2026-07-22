export type RoleName = 'Super Admin' | 'Admin' | 'Manager' | 'Cashier' | 'Staff';

export type ModuleName = 
  | 'dashboard'
  | 'billing'
  | 'products'
  | 'inventory'
  | 'customers'
  | 'suppliers'
  | 'purchases'
  | 'reports'
  | 'employees'
  | 'settings';

export type PermissionAction = 'read' | 'create' | 'update' | 'delete' | 'manage';

export interface Permission {
  module: ModuleName;
  actions: PermissionAction[];
}

export interface Role {
  id: string;
  name: RoleName;
  description: string;
  permissions: Permission[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleName;
  avatar?: string;
  status: 'active' | 'inactive';
  lastLogin: string;
  companyId: string;
}

export interface CompanyProfile {
  id: string;
  name: string;
  tagline: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  currency: string;
  taxId: string;
  website: string;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  lowStockThreshold: number;
  defaultTaxRate: number;
  invoicePrefix: string;
  quotationPrefix: string;
  purchasePrefix: string;
  returnPrefix: string;
  receiptPrefix: string;
  currencySymbol: string;
  dateFormat: string;
  enableNotifications: boolean;
  allowNegativeStock: boolean;
  autoBarcodeGeneration: boolean;
  expiryWarningDays: number;
  defaultWarehouse: string;
  defaultPrinterType: 'A4' | '80mm Thermal' | '58mm Thermal';
  autoPrintReceiptOnCheckout: boolean;
  termsAndConditions: string;
  invoiceFooterText: string;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  address: string;
  phone: string;
  email: string;
  manager: string;
  status: 'active' | 'inactive';
}

// ----------------------------------------------------
// PHASE 2 - PRODUCTS & INVENTORY TYPES
// ----------------------------------------------------

export type UnitType = 'Pcs' | 'Kg' | 'Ltr' | 'Box' | 'Set' | 'Mtr' | 'Packet' | 'Dozen';

export interface Category {
  id: string;
  name: string;
  code: string;
  description: string;
  productCount: number;
  icon?: string;
  createdAt: string;
}

export interface Brand {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  status: 'active' | 'inactive';
  productCount: number;
  createdAt: string;
}

export interface Product {
  id: string;
  code: string;
  barcode: string;
  sku: string;
  name: string;
  categoryId: string;
  categoryName: string;
  brandId: string;
  brandName: string;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  mrp: number;
  gstPercentage: number;
  discount: number;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: UnitType;
  warehouse: string;
  imageUrl: string;
  status: 'active' | 'inactive';
  isFeatured: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type StockMovementType = 
  | 'stock_in' 
  | 'stock_out' 
  | 'adjustment' 
  | 'transfer' 
  | 'damaged' 
  | 'lost';

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  productCode: string;
  type: StockMovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  referenceNo: string;
  remarks: string;
  performedBy: string;
  timestamp: string;
}

export interface PriceHistoryRecord {
  id: string;
  productId: string;
  oldPurchasePrice: number;
  newPurchasePrice: number;
  oldSellingPrice: number;
  newSellingPrice: number;
  changedBy: string;
  timestamp: string;
}

// ----------------------------------------------------
// PHASE 3 - CUSTOMER & SUPPLIER CRM TYPES
// ----------------------------------------------------

export type CustomerType = 'Retail' | 'Wholesale' | 'Corporate';
export type PaymentTerms = 'Immediate' | 'Net 15' | 'Net 30' | 'Net 45' | 'Net 60';
export type ReminderType = 'Phone Call' | 'WhatsApp' | 'Email' | 'In-Person Meeting';
export type ReminderStatus = 'Completed' | 'Pending' | 'Overdue';
export type DocumentType = 'GST Certificate' | 'PAN Card' | 'Business License' | 'Prescription' | 'ID Proof' | 'Supplier Contract';

export interface Customer {
  id: string;
  code: string;
  name: string;
  photoUrl: string;
  gender?: 'Male' | 'Female' | 'Other';
  dob?: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  panNumber: string;
  customerType: CustomerType;
  creditLimit: number;
  paymentTerms: PaymentTerms;
  openingBalance: number;
  outstandingBalance: number;
  totalPurchases: number;
  lastPurchaseDate: string;
  status: 'active' | 'inactive';
  isPremium?: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Supplier {
  id: string;
  code: string;
  companyName: string;
  contactPerson: string;
  logoUrl: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  panNumber: string;
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  openingBalance: number;
  outstandingPayable: number;
  totalPurchases: number;
  lastPurchaseDate: string;
  paymentTerms: PaymentTerms;
  creditDays: number;
  status: 'active' | 'inactive';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LedgerEntry {
  id: string;
  entityId: string;
  entityType: 'customer' | 'supplier';
  date: string;
  voucherType: 'Invoice' | 'Payment' | 'Credit Note' | 'Debit Note' | 'Opening Balance';
  voucherNo: string;
  description: string;
  debit: number;
  credit: number;
  runningBalance: number;
}

export interface CRMDocument {
  id: string;
  entityId: string;
  entityType: 'customer' | 'supplier';
  docType: DocumentType;
  fileName: string;
  fileSize: string;
  fileUrl: string;
  uploadedAt: string;
}

export interface FollowUpReminder {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  reminderDate: string;
  reminderType: ReminderType;
  notes: string;
  status: ReminderStatus;
  createdAt: string;
}

// ----------------------------------------------------
// PHASE 4 - PROFESSIONAL BILLING & POS TYPES
// ----------------------------------------------------

export type PaymentMethod = 
  | 'Cash' 
  | 'UPI' 
  | 'Card' 
  | 'Credit' 
  | 'Cheque' 
  | 'Bank Transfer' 
  | 'Split Payment' 
  | 'Store Credit' 
  | 'Gift Voucher';

export type InvoiceStatus = 
  | 'Draft' 
  | 'Completed' 
  | 'Cancelled' 
  | 'Returned' 
  | 'Pending Payment' 
  | 'Paid' 
  | 'Partially Paid';

export interface OpticalPrescription {
  doctorName?: string;
  prescriptionNo?: string;
  prescriptionDate?: string;
  sphRight?: string;
  cylRight?: string;
  axisRight?: string;
  sphLeft?: string;
  cylLeft?: string;
  axisLeft?: string;
  addRight?: string;
  addLeft?: string;
  pd?: string;
  lensType?: 'Single Vision' | 'Bifocal' | 'Progressive' | 'Blue Cut' | 'Anti-Glare' | 'Photochromic';
  frameType?: 'Full Rim' | 'Half Rim' | 'Rimless' | 'Sunglasses';
}

export interface CartItem {
  productId: string;
  productCode: string;
  barcode: string;
  name: string;
  unit: UnitType;
  unitPrice: number;
  mrp: number;
  purchasePrice: number;
  quantity: number;
  discountPercent: number;
  discountAmount: number;
  gstPercent: number;
  gstAmount: number;
  subtotal: number;
  notes?: string;
  prescription?: OpticalPrescription;
}

export interface SplitPaymentDetail {
  method: PaymentMethod;
  amount: number;
  referenceNo?: string;
}

export interface BillInvoice {
  id: string;
  invoiceNo: string;
  date: string;
  time: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerGst?: string;
  items: CartItem[];
  itemCount: number;
  totalQuantity: number;
  subtotal: number;
  itemDiscountTotal: number;
  billDiscountPercent: number;
  billDiscountAmount: number;
  taxableAmount: number;
  cgstTotal: number;
  sgstTotal: number;
  igstTotal: number;
  roundOff: number;
  netTotal: number;
  paidAmount: number;
  balanceAmount: number;
  changeReturn: number;
  paymentMethod: PaymentMethod;
  splitPayments?: SplitPaymentDetail[];
  status: InvoiceStatus;
  salesperson: string;
  notes?: string;
  opticalPrescription?: OpticalPrescription;
  holdReference?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SalesReturn {
  id: string;
  returnNo: string;
  invoiceId: string;
  invoiceNo: string;
  customerId: string;
  customerName: string;
  returnDate: string;
  items: {
    productId: string;
    productName: string;
    returnQty: number;
    unitPrice: number;
    refundAmount: number;
  }[];
  totalRefundAmount: number;
  refundMethod: PaymentMethod;
  reason: string;
  creditNoteNo?: string;
  performedBy: string;
}

export interface Quotation {
  id: string;
  quotationNo: string;
  date: string;
  validUntil: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: CartItem[];
  netTotal: number;
  status: 'Active' | 'Converted' | 'Expired';
  notes?: string;
}

export interface HoldBill {
  id: string;
  holdNo: string;
  timestamp: string;
  customerId: string;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  notes?: string;
}

export interface DailyShiftClosing {
  id: string;
  shiftDate: string;
  openedBy: string;
  closedBy: string;
  openingCash: number;
  cashSales: number;
  upiSales: number;
  cardSales: number;
  otherSales: number;
  totalExpenses: number;
  expectedClosingCash: number;
  actualClosingCash: number;
  cashDifference: number;
  status: 'Open' | 'Closed';
  notes?: string;
}

// ----------------------------------------------------
// PHASE 5 - PURCHASE & VENDOR TYPES
// ----------------------------------------------------

export type PurchaseOrderStatus = 'Draft' | 'Approved' | 'Rejected' | 'Converted' | 'Cancelled';
export type PurchaseStatus = 'Received' | 'Pending' | 'Partial' | 'Cancelled';
export type PurchasePaymentStatus = 'Paid' | 'Pending' | 'Partial' | 'Overdue';

export interface PurchaseItem {
  productId: string;
  productCode: string;
  barcode: string;
  name: string;
  unit: UnitType;
  quantity: number;
  batchNumber?: string;
  expiryDate?: string;
  purchasePrice: number;
  sellingPrice: number;
  mrp: number;
  gstPercent: number;
  discountPercent: number;
  discountAmount: number;
  gstAmount: number;
  subtotal: number;
  warehouse: string;
}

export interface PurchaseEntry {
  id: string;
  purchaseNo: string;
  purchaseOrderNo?: string;
  supplierId: string;
  supplierName: string;
  supplierGst?: string;
  date: string;
  expectedDeliveryDate?: string;
  warehouse: string;
  items: PurchaseItem[];
  itemCount: number;
  totalQuantity: number;
  subtotal: number;
  discountTotal: number;
  taxableAmount: number;
  gstTotal: number;
  shippingCharges: number;
  additionalCharges: number;
  roundOff: number;
  netAmount: number;
  paidAmount: number;
  outstandingPayable: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PurchasePaymentStatus;
  orderStatus: PurchaseStatus;
  receivedBy: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  supplierPhone: string;
  date: string;
  expectedDelivery: string;
  warehouse: string;
  items: PurchaseItem[];
  subtotal: number;
  gstTotal: number;
  netTotal: number;
  status: PurchaseOrderStatus;
  remarks?: string;
  createdAt: string;
}

export interface PurchaseReturn {
  id: string;
  returnNo: string;
  purchaseId: string;
  purchaseNo: string;
  supplierId: string;
  supplierName: string;
  date: string;
  items: {
    productId: string;
    productName: string;
    returnQty: number;
    purchasePrice: number;
    refundAmount: number;
  }[];
  totalRefundAmount: number;
  refundMethod: PaymentMethod;
  reason: string;
  creditNoteNo?: string;
  performedBy: string;
}

export interface SupplierPayment {
  id: string;
  paymentNo: string;
  supplierId: string;
  supplierName: string;
  date: string;
  amount: number;
  paymentMode: PaymentMethod;
  referenceNo: string;
  notes?: string;
  recordedBy: string;
}

// ----------------------------------------------------
// PHASE 6 - REPORTS, ANALYTICS & BI TYPES
// ----------------------------------------------------

export type ReportDateRange = 
  | 'Today' 
  | 'Yesterday' 
  | 'This Week' 
  | 'This Month' 
  | 'This Quarter' 
  | 'This Year' 
  | 'Custom';

export interface ExecutiveReportsMetrics {
  todaySalesTotal: number;
  monthlySalesTotal: number;
  annualSalesTotal: number;
  grossProfitTotal: number;
  netProfitTotal: number;
  purchaseCostTotal: number;
  inventoryValuation: number;
  outstandingReceivables: number;
  outstandingPayables: number;
  gstCollectedTotal: number;
  gstPaidTotal: number;
  avgBillValue: number;
  customerGrowthPercent: number;
  supplierGrowthPercent: number;
  lowStockCount: number;
}

export interface ProfitLossStatement {
  totalRevenue: number;
  costOfGoodsSold: number;
  grossProfit: number;
  grossMarginPercent: number;
  operatingExpenses: number;
  netProfit: number;
  netMarginPercent: number;
}

export interface GSTReportSummary {
  taxableSalesAmount: number;
  cgstCollected: number;
  sgstCollected: number;
  igstCollected: number;
  totalGstCollected: number;
  taxablePurchaseAmount: number;
  cgstPaid: number;
  sgstPaid: number;
  igstPaid: number;
  totalGstPaid: number;
  netGstPayable: number;
}

export interface CategoryPerformance {
  categoryName: string;
  itemsSold: number;
  revenue: number;
  profit: number;
  percentageShare: number;
}

// ----------------------------------------------------
// PHASE 7 - EMPLOYEE MANAGEMENT, HR & RBAC TYPES
// ----------------------------------------------------

export type DepartmentName = 
  | 'Management' 
  | 'Sales & POS' 
  | 'Inventory & Store' 
  | 'Accounts & Billing' 
  | 'Customer Support' 
  | 'IT & Systems';

export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Half Day' | 'WFH' | 'On Leave';
export type LeaveType = 'Casual Leave' | 'Sick Leave' | 'Annual Leave' | 'Emergency Leave';
export type LeaveStatus = 'Approved' | 'Pending' | 'Rejected';

export interface Employee {
  id: string;
  employeeId: string;
  fullName: string;
  photoUrl: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  emergencyContact: string;
  department: DepartmentName;
  designation: string;
  role: RoleName;
  joiningDate: string;
  salary: number;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract';
  manager: string;
  branch: string;
  status: 'active' | 'inactive';
  aadhaarNumber?: string;
  panNumber?: string;
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  salesTotal?: number;
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus;
  notes?: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  daysCount: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string;
  basicSalary: number;
  bonus: number;
  allowance: number;
  deduction: number;
  netSalary: number;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  status: 'Paid' | 'Pending';
}

export interface EmployeeDashboardMetrics {
  totalEmployees: number;
  activeEmployees: number;
  presentTodayCount: number;
  absentTodayCount: number;
  lateArrivalsCount: number;
  managersCount: number;
  cashiersCount: number;
  administratorsCount: number;
  onLeaveCount: number;
}

export interface PurchaseDashboardMetrics {
  todayPurchasesTotal: number;
  monthlyPurchasesTotal: number;
  pendingPurchaseOrdersCount: number;
  receivedOrdersCount: number;
  outstandingPayablesTotal: number;
  purchaseReturnTotal: number;
  inventoryValuation: number;
  lowStockItemsCount: number;
}

export interface BillingDashboardMetrics {
  todaySalesTotal: number;
  todayBillsCount: number;
  avgBillValue: number;
  cashCollectionTotal: number;
  upiCollectionTotal: number;
  cardCollectionTotal: number;
  pendingPaymentsTotal: number;
  cancelledBillsCount: number;
}

export interface CustomerDashboardMetrics {
  totalCustomers: number;
  activeCustomers: number;
  newThisMonth: number;
  premiumCustomers: number;
  dueBalanceCustomers: number;
  totalReceivable: number;
}

export interface SupplierDashboardMetrics {
  totalSuppliers: number;
  activeSuppliers: number;
  pendingPaymentsCount: number;
  purchaseValueTotal: number;
  outstandingPayablesTotal: number;
  newSuppliersThisMonth: number;
}

export interface ProductDashboardMetrics {
  totalProducts: number;
  activeProducts: number;
  outOfStock: number;
  lowStock: number;
  inventoryValue: number;
  totalCategories: number;
  totalBrands: number;
}

export interface InventoryDashboardMetrics {
  totalStockUnits: number;
  lowStockAlerts: number;
  outOfStockAlerts: number;
  totalInventoryValuation: number;
  fastMovingCount: number;
  slowMovingCount: number;
}

export interface DashboardMetrics {
  todaySales: number;
  todaySalesChange: number;
  monthlySales: number;
  monthlySalesChange: number;
  totalProducts: number;
  totalCustomers: number;
  totalSuppliers: number;
  lowStockCount: number;
  revenue: number;
  expenses: number;
}

export interface ChartDataPoint {
  date: string;
  sales: number;
  revenue: number;
  expenses: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
  color: string;
}

export interface RecentBill {
  id: string;
  invoiceNo: string;
  customerName: string;
  amount: number;
  itemCount: number;
  paymentStatus: 'paid' | 'pending' | 'partially_paid';
  date: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'danger';
  timestamp: string;
  read: boolean;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  module: string;
  timestamp: string;
  role: RoleName;
}

// ----------------------------------------------------
// PHASE 9 - SECURITY, AUDIT & SYSTEM ADMIN TYPES
// ----------------------------------------------------

export interface DetailedAuditLog {
  id: string;
  user: string;
  role: RoleName;
  action: string;
  module: ModuleName;
  ipAddress: string;
  device: string;
  browser: string;
  status: 'Success' | 'Warning' | 'Failed';
  timestamp: string;
  details?: string;
}

export interface SecurityAlert {
  id: string;
  title: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  user: string;
  ipAddress: string;
  timestamp: string;
  status: 'Unresolved' | 'Investigating' | 'Resolved';
}

export interface SystemBackupRecord {
  id: string;
  filename: string;
  sizeMB: number;
  type: 'Manual' | 'Scheduled Daily' | 'Scheduled Weekly';
  createdOn: string;
  status: 'Completed' | 'Verified';
}

export interface SystemErrorLog {
  id: string;
  errorType: 'System' | 'Application' | 'API' | 'Permission';
  message: string;
  source: string;
  user: string;
  timestamp: string;
  stackTrace?: string;
}

export interface SecurityDashboardMetrics {
  activeUsers: number;
  loggedInUsers: number;
  failedLoginsToday: number;
  blockedUsersCount: number;
  securityAlertsCount: number;
  lastBackupDate: string;
  systemHealthScore: number;
  storageUsageMB: number;
  memoryUsageGB: number;
  cpuUsagePercent: number;
}

// ----------------------------------------------------
// PHASE 10 - MULTI-BRANCH & FRANCHISE TYPES
// ----------------------------------------------------

export interface CompanyEntity {
  id: string;
  code: string;
  name: string;
  businessName: string;
  logoUrl: string;
  gstNumber: string;
  panNumber: string;
  regNumber: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  phone: string;
  email: string;
  website: string;
  currency: string;
  financialYear: string;
  status: 'active' | 'inactive';
  branchCount: number;
  totalRevenue: number;
}

export interface BranchEntity {
  id: string;
  companyId: string;
  companyName: string;
  code: string;
  name: string;
  manager: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  warehouse: string;
  printerProfile: 'A4' | '80mm Thermal' | '58mm Thermal';
  status: 'active' | 'inactive';
  employeeCount: number;
  salesToday: number;
  inventoryValuation: number;
}

export interface StockTransferOrder {
  id: string;
  transferNo: string;
  sourceBranchId: string;
  sourceBranchName: string;
  destBranchId: string;
  destBranchName: string;
  productId: string;
  productCode: string;
  productName: string;
  quantity: number;
  transferDate: string;
  status: 'Pending Approval' | 'In Transit' | 'Received' | 'Cancelled';
  remarks?: string;
  requestedBy: string;
}

export interface FranchiseEntity {
  id: string;
  name: string;
  ownerName: string;
  location: string;
  licenseNo: string;
  status: 'Active' | 'Under Review' | 'Expired';
  annualRevenue: number;
  royaltyPercentage: number;
  startDate: string;
  endDate: string;
  branchCount: number;
}

export interface EnterpriseDashboardMetrics {
  totalCompaniesCount: number;
  totalBranchesCount: number;
  totalEmployeesCount: number;
  totalCustomersCount: number;
  totalProductsCount: number;
  totalEnterpriseRevenue: number;
  totalPurchasesCost: number;
  overallInventoryValuation: number;
  totalReceivables: number;
  totalPayables: number;
}

// ----------------------------------------------------
// PHASE 11 - AI ASSISTANT, WHATSAPP & SMART ERP TYPES
// ----------------------------------------------------

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  dataSummary?: {
    type: 'sales' | 'inventory' | 'customers' | 'payments';
    metrics?: Record<string, string | number>;
  };
}

export interface CustomerFeedback {
  id: string;
  customerName: string;
  customerPhone: string;
  billNo: string;
  rating: number;
  reviewText: string;
  date: string;
}

export interface OCRScanResult {
  documentType: 'Purchase Invoice' | 'Prescription' | 'Business Card';
  supplierOrDoctorName: string;
  date: string;
  totalAmount?: number;
  extractedItems?: { name: string; qty: number; price: number }[];
  rawText: string;
}

export interface AppointmentRecord {
  id: string;
  customerName: string;
  phone: string;
  appointmentType: 'Eye Test' | 'Frame Fitting' | 'Lens Delivery Check';
  appointmentDate: string;
  appointmentTime: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  doctorOrOptician: string;
}

export interface LoyaltyAccount {
  id: string;
  customerId: string;
  customerName: string;
  pointsBalance: number;
  tier: 'Silver' | 'Gold' | 'Platinum';
  totalRedeemed: number;
}
