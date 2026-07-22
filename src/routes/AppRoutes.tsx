import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '../pages/auth/LoginPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { MainLayout } from '../components/layout/MainLayout';

// Dashboard
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { ProtectedRoute } from './ProtectedRoute';

// Products Module Pages
import { ProductDashboardPage } from '../pages/products/ProductDashboardPage';
import { ProductListPage } from '../pages/products/ProductListPage';
import { ProductFormPage } from '../pages/products/ProductFormPage';
import { ProductDetailsPage } from '../pages/products/ProductDetailsPage';
import { CategoryManagementPage } from '../pages/products/CategoryManagementPage';
import { BrandManagementPage } from '../pages/products/BrandManagementPage';

// Inventory Module Pages
import { InventoryDashboardPage } from '../pages/inventory/InventoryDashboardPage';
import { StockMovementPage } from '../pages/inventory/StockMovementPage';
import { LowStockPage } from '../pages/inventory/LowStockPage';
import { BarcodeGeneratorPage } from '../pages/inventory/BarcodeGeneratorPage';
import { ImportExportPage } from '../pages/inventory/ImportExportPage';

// Customer Module Pages
import { CustomerDashboardPage } from '../pages/customers/CustomerDashboardPage';
import { CustomerListPage } from '../pages/customers/CustomerListPage';
import { CustomerFormPage } from '../pages/customers/CustomerFormPage';
import { CustomerProfilePage } from '../pages/customers/CustomerProfilePage';
import { CustomerFollowUpPage } from '../pages/customers/CustomerFollowUpPage';

// Supplier Module Pages
import { SupplierDashboardPage } from '../pages/suppliers/SupplierDashboardPage';
import { SupplierListPage } from '../pages/suppliers/SupplierListPage';
import { SupplierFormPage } from '../pages/suppliers/SupplierFormPage';
import { SupplierProfilePage } from '../pages/suppliers/SupplierProfilePage';

// Billing Module Pages
import { BillingDashboardPage } from '../pages/billing/BillingDashboardPage';
import { POSBillingScreen } from '../pages/billing/POSBillingScreen';
import { SalesHistoryPage } from '../pages/billing/SalesHistoryPage';
import { SalesReturnPage } from '../pages/billing/SalesReturnPage';
import { HoldBillsPage } from '../pages/billing/HoldBillsPage';
import { QuotationsPage } from '../pages/billing/QuotationsPage';
import { DailyClosingPage } from '../pages/billing/DailyClosingPage';

// Purchase Module Pages
import { PurchaseDashboardPage } from '../pages/purchases/PurchaseDashboardPage';
import { PurchaseFormPage } from '../pages/purchases/PurchaseFormPage';
import { PurchaseOrdersPage } from '../pages/purchases/PurchaseOrdersPage';
import { PurchaseHistoryPage } from '../pages/purchases/PurchaseHistoryPage';
import { PurchaseReturnPage } from '../pages/purchases/PurchaseReturnPage';
import { SupplierPaymentsPage } from '../pages/purchases/SupplierPaymentsPage';

// Reports Module Pages
import { ReportsDashboardPage } from '../pages/reports/ReportsDashboardPage';
import { SalesReportsPage } from '../pages/reports/SalesReportsPage';
import { PurchaseReportsPage } from '../pages/reports/PurchaseReportsPage';
import { InventoryReportsPage } from '../pages/reports/InventoryReportsPage';
import { FinancialReportsPage } from '../pages/reports/FinancialReportsPage';
import { GSTReportsPage } from '../pages/reports/GSTReportsPage';
import { CRMReportsPage } from '../pages/reports/CRMReportsPage';

// Employee Module Pages
import { EmployeeDashboardPage } from '../pages/employees/EmployeeDashboardPage';
import { EmployeeListPage } from '../pages/employees/EmployeeListPage';
import { EmployeeFormPage } from '../pages/employees/EmployeeFormPage';
import { EmployeeProfilePage } from '../pages/employees/EmployeeProfilePage';
import { RolesManagementPage } from '../pages/employees/RolesManagementPage';
import { AttendancePage } from '../pages/employees/AttendancePage';
import { LeaveManagementPage } from '../pages/employees/LeaveManagementPage';
import { PayrollPage } from '../pages/employees/PayrollPage';
import { ActivityLogsPage } from '../pages/employees/ActivityLogsPage';

// Settings Module Pages
import { SettingsHubPage } from '../pages/settings/SettingsHubPage';
import { CompanySettingsPage } from '../pages/settings/CompanySettingsPage';
import { BillingSettingsPage } from '../pages/settings/BillingSettingsPage';
import { GSTSettingsPage } from '../pages/settings/GSTSettingsPage';
import { InventorySettingsPage } from '../pages/settings/InventorySettingsPage';
import { PrinterSettingsPage } from '../pages/settings/PrinterSettingsPage';
import { BranchSettingsPage } from '../pages/settings/BranchSettingsPage';
import { SecurityBackupPage } from '../pages/settings/SecurityBackupPage';
import { LicenseAboutPage } from '../pages/settings/LicenseAboutPage';
import { WhiteLabelPage } from '../pages/settings/WhiteLabelPage';
import { UpdateCenterPage } from '../pages/settings/UpdateCenterPage';

// Security Module Pages
import { SecurityDashboardPage } from '../pages/security/SecurityDashboardPage';
import { AuditLogsPage } from '../pages/security/AuditLogsPage';
import { ActivityTimelinePage } from '../pages/security/ActivityTimelinePage';
import { BackupCenterPage } from '../pages/security/BackupCenterPage';
import { NotificationCenterPage } from '../pages/security/NotificationCenterPage';
import { SystemMonitoringPage } from '../pages/security/SystemMonitoringPage';
import { ErrorLogsPage } from '../pages/security/ErrorLogsPage';
import { ActiveSessionsPage } from '../pages/security/ActiveSessionsPage';

// Enterprise Module Pages
import { SuperAdminDashboardPage } from '../pages/enterprise/SuperAdminDashboardPage';
import { CompaniesPage } from '../pages/enterprise/CompaniesPage';
import { BranchesPage } from '../pages/enterprise/BranchesPage';
import { StockTransfersPage } from '../pages/enterprise/StockTransfersPage';
import { FranchisePage } from '../pages/enterprise/FranchisePage';
import { ConsolidatedReportsPage } from '../pages/enterprise/ConsolidatedReportsPage';

// Smart ERP Module Pages
import { AIAssistantPage } from '../pages/smart/AIAssistantPage';
import { CustomerPortalPage } from '../pages/smart/CustomerPortalPage';
import { AutomationCenterPage } from '../pages/smart/AutomationCenterPage';
import { OCRScannerPage } from '../pages/smart/OCRScannerPage';
import { FeedbackLoyaltyPage } from '../pages/smart/FeedbackLoyaltyPage';
import { AppointmentsPage } from '../pages/smart/AppointmentsPage';

// Help & Fallback Pages
import { HelpCenterPage } from '../pages/help/HelpCenterPage';
import { NotFoundPage } from '../pages/error/NotFoundPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected Main Layout */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute module="dashboard">
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        {/* HELP CENTER ROUTE */}
        <Route
          path="help"
          element={
            <ProtectedRoute module="dashboard">
              <HelpCenterPage />
            </ProtectedRoute>
          }
        />

        {/* SMART ERP MODULE ROUTES */}
        <Route
          path="smart/ai"
          element={
            <ProtectedRoute module="dashboard">
              <AIAssistantPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="smart/portal"
          element={
            <ProtectedRoute module="customers">
              <CustomerPortalPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="smart/automation"
          element={
            <ProtectedRoute module="billing">
              <AutomationCenterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="smart/ocr"
          element={
            <ProtectedRoute module="inventory">
              <OCRScannerPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="smart/feedback"
          element={
            <ProtectedRoute module="customers">
              <FeedbackLoyaltyPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="smart/appointments"
          element={
            <ProtectedRoute module="customers">
              <AppointmentsPage />
            </ProtectedRoute>
          }
        />

        {/* BILLING MODULE ROUTES */}
        <Route
          path="billing"
          element={
            <ProtectedRoute module="billing">
              <BillingDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="billing/pos"
          element={
            <ProtectedRoute module="billing">
              <POSBillingScreen />
            </ProtectedRoute>
          }
        />
        <Route
          path="billing/history"
          element={
            <ProtectedRoute module="billing">
              <SalesHistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="billing/returns"
          element={
            <ProtectedRoute module="billing">
              <SalesReturnPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="billing/hold"
          element={
            <ProtectedRoute module="billing">
              <HoldBillsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="billing/quotations"
          element={
            <ProtectedRoute module="billing">
              <QuotationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="billing/closing"
          element={
            <ProtectedRoute module="billing">
              <DailyClosingPage />
            </ProtectedRoute>
          }
        />

        {/* PRODUCTS MODULE ROUTES */}
        <Route
          path="products"
          element={
            <ProtectedRoute module="products">
              <ProductDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="products/list"
          element={
            <ProtectedRoute module="products">
              <ProductListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="products/new"
          element={
            <ProtectedRoute module="products">
              <ProductFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="products/edit/:id"
          element={
            <ProtectedRoute module="products">
              <ProductFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="products/:id"
          element={
            <ProtectedRoute module="products">
              <ProductDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="products/categories"
          element={
            <ProtectedRoute module="products">
              <CategoryManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="products/brands"
          element={
            <ProtectedRoute module="products">
              <BrandManagementPage />
            </ProtectedRoute>
          }
        />

        {/* INVENTORY MODULE ROUTES */}
        <Route
          path="inventory"
          element={
            <ProtectedRoute module="inventory">
              <InventoryDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="inventory/movements"
          element={
            <ProtectedRoute module="inventory">
              <StockMovementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="inventory/low-stock"
          element={
            <ProtectedRoute module="inventory">
              <LowStockPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="inventory/barcodes"
          element={
            <ProtectedRoute module="inventory">
              <BarcodeGeneratorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="inventory/import-export"
          element={
            <ProtectedRoute module="inventory">
              <ImportExportPage />
            </ProtectedRoute>
          }
        />

        {/* CUSTOMERS MODULE ROUTES */}
        <Route
          path="customers"
          element={
            <ProtectedRoute module="customers">
              <CustomerDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="customers/list"
          element={
            <ProtectedRoute module="customers">
              <CustomerListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="customers/new"
          element={
            <ProtectedRoute module="customers">
              <CustomerFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="customers/edit/:id"
          element={
            <ProtectedRoute module="customers">
              <CustomerFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="customers/:id"
          element={
            <ProtectedRoute module="customers">
              <CustomerProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="customers/followups"
          element={
            <ProtectedRoute module="customers">
              <CustomerFollowUpPage />
            </ProtectedRoute>
          }
        />

        {/* SUPPLIERS MODULE ROUTES */}
        <Route
          path="suppliers"
          element={
            <ProtectedRoute module="suppliers">
              <SupplierDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="suppliers/list"
          element={
            <ProtectedRoute module="suppliers">
              <SupplierListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="suppliers/new"
          element={
            <ProtectedRoute module="suppliers">
              <SupplierFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="suppliers/edit/:id"
          element={
            <ProtectedRoute module="suppliers">
              <SupplierFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="suppliers/:id"
          element={
            <ProtectedRoute module="suppliers">
              <SupplierProfilePage />
            </ProtectedRoute>
          }
        />

        {/* PURCHASES MODULE ROUTES */}
        <Route
          path="purchases"
          element={
            <ProtectedRoute module="purchases">
              <PurchaseDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="purchases/new"
          element={
            <ProtectedRoute module="purchases">
              <PurchaseFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="purchases/edit/:id"
          element={
            <ProtectedRoute module="purchases">
              <PurchaseFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="purchases/orders"
          element={
            <ProtectedRoute module="purchases">
              <PurchaseOrdersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="purchases/history"
          element={
            <ProtectedRoute module="purchases">
              <PurchaseHistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="purchases/returns"
          element={
            <ProtectedRoute module="purchases">
              <PurchaseReturnPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="purchases/payments"
          element={
            <ProtectedRoute module="purchases">
              <SupplierPaymentsPage />
            </ProtectedRoute>
          }
        />

        {/* REPORTS MODULE ROUTES */}
        <Route
          path="reports"
          element={
            <ProtectedRoute module="reports">
              <ReportsDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="reports/sales"
          element={
            <ProtectedRoute module="reports">
              <SalesReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="reports/purchases"
          element={
            <ProtectedRoute module="reports">
              <PurchaseReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="reports/inventory"
          element={
            <ProtectedRoute module="reports">
              <InventoryReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="reports/financial"
          element={
            <ProtectedRoute module="reports">
              <FinancialReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="reports/gst"
          element={
            <ProtectedRoute module="reports">
              <GSTReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="reports/crm"
          element={
            <ProtectedRoute module="reports">
              <CRMReportsPage />
            </ProtectedRoute>
          }
        />

        {/* EMPLOYEES MODULE ROUTES */}
        <Route
          path="employees"
          element={
            <ProtectedRoute module="employees">
              <EmployeeDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/list"
          element={
            <ProtectedRoute module="employees">
              <EmployeeListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/new"
          element={
            <ProtectedRoute module="employees">
              <EmployeeFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/edit/:id"
          element={
            <ProtectedRoute module="employees">
              <EmployeeFormPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/:id"
          element={
            <ProtectedRoute module="employees">
              <EmployeeProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/roles"
          element={
            <ProtectedRoute module="employees">
              <RolesManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/attendance"
          element={
            <ProtectedRoute module="employees">
              <AttendancePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/leaves"
          element={
            <ProtectedRoute module="employees">
              <LeaveManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/payroll"
          element={
            <ProtectedRoute module="employees">
              <PayrollPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="employees/activity"
          element={
            <ProtectedRoute module="employees">
              <ActivityLogsPage />
            </ProtectedRoute>
          }
        />

        {/* SETTINGS MODULE ROUTES */}
        <Route
          path="settings"
          element={
            <ProtectedRoute module="settings">
              <SettingsHubPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/company"
          element={
            <ProtectedRoute module="settings">
              <CompanySettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/billing"
          element={
            <ProtectedRoute module="settings">
              <BillingSettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/gst"
          element={
            <ProtectedRoute module="settings">
              <GSTSettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/inventory"
          element={
            <ProtectedRoute module="settings">
              <InventorySettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/printer"
          element={
            <ProtectedRoute module="settings">
              <PrinterSettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/branches"
          element={
            <ProtectedRoute module="settings">
              <BranchSettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/security"
          element={
            <ProtectedRoute module="settings">
              <SecurityBackupPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/whitelabel"
          element={
            <ProtectedRoute module="settings">
              <WhiteLabelPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/updates"
          element={
            <ProtectedRoute module="settings">
              <UpdateCenterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings/about"
          element={
            <ProtectedRoute module="settings">
              <LicenseAboutPage />
            </ProtectedRoute>
          }
        />

        {/* SECURITY MODULE ROUTES */}
        <Route
          path="security"
          element={
            <ProtectedRoute module="settings">
              <SecurityDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="security/audit"
          element={
            <ProtectedRoute module="settings">
              <AuditLogsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="security/timeline"
          element={
            <ProtectedRoute module="settings">
              <ActivityTimelinePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="security/backup"
          element={
            <ProtectedRoute module="settings">
              <BackupCenterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="security/notifications"
          element={
            <ProtectedRoute module="settings">
              <NotificationCenterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="security/monitoring"
          element={
            <ProtectedRoute module="settings">
              <SystemMonitoringPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="security/errors"
          element={
            <ProtectedRoute module="settings">
              <ErrorLogsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="security/sessions"
          element={
            <ProtectedRoute module="settings">
              <ActiveSessionsPage />
            </ProtectedRoute>
          }
        />

        {/* ENTERPRISE MODULE ROUTES */}
        <Route
          path="enterprise"
          element={
            <ProtectedRoute module="settings">
              <SuperAdminDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="enterprise/companies"
          element={
            <ProtectedRoute module="settings">
              <CompaniesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="enterprise/branches"
          element={
            <ProtectedRoute module="settings">
              <BranchesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="enterprise/transfers"
          element={
            <ProtectedRoute module="settings">
              <StockTransfersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="enterprise/franchise"
          element={
            <ProtectedRoute module="settings">
              <FranchisePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="enterprise/reports"
          element={
            <ProtectedRoute module="settings">
              <ConsolidatedReportsPage />
            </ProtectedRoute>
          }
        />

        {/* Fallback 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};
