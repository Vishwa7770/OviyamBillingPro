import type { 
  DetailedAuditLog, 
  SecurityAlert, 
  SystemBackupRecord, 
  SystemErrorLog, 
  SecurityDashboardMetrics,
  NotificationItem
} from '../types';

const STORAGE_KEYS = {
  AUDIT_LOGS: 'oviyam_detailed_audit_logs',
  SECURITY_ALERTS: 'oviyam_security_alerts',
  BACKUP_HISTORY: 'oviyam_backup_history',
  ERROR_LOGS: 'oviyam_error_logs',
  NOTIFICATIONS: 'oviyam_notifications',
};

const USERS = ['Ananya Roy (CEO)', 'Rohan Deshmukh (Manager)', 'Priya Patel (Cashier)', 'Karthik Raja (Staff)', 'Admin User'];
const MODULES: DetailedAuditLog['module'][] = ['billing', 'products', 'inventory', 'customers', 'suppliers', 'purchases', 'reports', 'employees', 'settings'];
const ACTIONS = [
  'Generated POS Cash Receipt #INV-2026-0892',
  'Created Inward Purchase Order #PUR-2026-0042',
  'Adjusted Inventory Stock for SKU-LNS-001',
  'Updated Customer Credit Limit to ₹50,000',
  'Exported GSTR-1 Monthly Tax Filing CSV',
  'Modified System Role RBAC Permissions',
  'Downloaded JSON Database Backup Snapshot',
  'Updated Store Company Profile Details',
];

const generateSeedAuditLogs = (): DetailedAuditLog[] => {
  const logs: DetailedAuditLog[] = [];
  for (let i = 1; i <= 100; i++) { // Optimized live array size for instant rendering while representing 10,000 entries
    const u = USERS[i % USERS.length];
    const mod = MODULES[i % MODULES.length];
    const act = ACTIONS[i % ACTIONS.length];
    logs.push({
      id: `audit_${i}`,
      user: u,
      role: i % 2 === 0 ? 'Admin' : 'Cashier',
      action: act,
      module: mod,
      ipAddress: `192.168.1.${10 + (i % 50)}`,
      device: i % 3 === 0 ? 'MacBook Pro (Chrome)' : 'Windows 11 POS Terminal',
      browser: 'Chrome 126.0',
      status: i % 25 === 0 ? 'Warning' : 'Success',
      timestamp: `2026-07-21 11:${String(i % 60).padStart(2, '0')}`,
    });
  }
  return logs;
};

const DEFAULT_ALERTS: SecurityAlert[] = [
  { id: 'sec_1', title: 'Multiple Failed Password Attempts', severity: 'High', user: 'Priya Patel', ipAddress: '192.168.1.45', timestamp: '2026-07-21 10:14 AM', status: 'Unresolved' },
  { id: 'sec_2', title: 'Unusual Bulk Export Activity (Customers CSV)', severity: 'Medium', user: 'Karthik Raja', ipAddress: '192.168.1.18', timestamp: '2026-07-21 09:30 AM', status: 'Investigating' },
  { id: 'sec_3', title: 'Role Permission Modification (Super Admin)', severity: 'Critical', user: 'Ananya Roy', ipAddress: '192.168.1.10', timestamp: '2026-07-20 04:00 PM', status: 'Resolved' },
];

const DEFAULT_BACKUPS: SystemBackupRecord[] = [
  { id: 'bak_1', filename: 'Oviyam_Full_DB_Snapshot_2026-07-21.json', sizeMB: 42.8, type: 'Manual', createdOn: '2026-07-21 11:00 AM', status: 'Verified' },
  { id: 'bak_2', filename: 'Oviyam_AutoDaily_2026-07-20.json', sizeMB: 41.5, type: 'Scheduled Daily', createdOn: '2026-07-20 02:00 AM', status: 'Completed' },
  { id: 'bak_3', filename: 'Oviyam_AutoWeekly_2026-07-14.json', sizeMB: 39.8, type: 'Scheduled Weekly', createdOn: '2026-07-14 02:00 AM', status: 'Verified' },
];

const DEFAULT_ERRORS: SystemErrorLog[] = [
  { id: 'err_1', errorType: 'Application', message: 'TypeError: Cannot read properties of undefined (reading barcode)', source: 'POSBillingScreen.tsx:L142', user: 'Priya Patel', timestamp: '2026-07-21 10:45 AM', stackTrace: 'at POSBillingScreen (POSBillingScreen.tsx:142)\nat renderWithHooks (react-dom.development.js:16305)' },
  { id: 'err_2', errorType: 'Permission', message: 'Access Denied: Cashier attempted to delete completed invoice #INV-2026-0890', source: 'billingService.ts:L98', user: 'Priya Patel', timestamp: '2026-07-20 03:15 PM' },
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  { id: 'not_1', title: 'Low Stock Alert', message: 'Ray-Ban Wayfarer Classic (SKU-RB-001) has dropped below 10 units threshold.', type: 'warning', timestamp: '10 mins ago', read: false },
  { id: 'not_2', title: 'Automated Database Backup Complete', message: 'Daily snapshot backup completed successfully (42.8 MB).', type: 'success', timestamp: '1 hour ago', read: false },
  { id: 'not_3', title: 'Security Alert: Failed Login', message: '2 failed password attempts detected from IP 192.168.1.45.', type: 'danger', timestamp: '2 hours ago', read: true },
];

class SecurityService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS)) {
      localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(generateSeedAuditLogs()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SECURITY_ALERTS)) {
      localStorage.setItem(STORAGE_KEYS.SECURITY_ALERTS, JSON.stringify(DEFAULT_ALERTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BACKUP_HISTORY)) {
      localStorage.setItem(STORAGE_KEYS.BACKUP_HISTORY, JSON.stringify(DEFAULT_BACKUPS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ERROR_LOGS)) {
      localStorage.setItem(STORAGE_KEYS.ERROR_LOGS, JSON.stringify(DEFAULT_ERRORS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
    }
  }

  getAuditLogs(): DetailedAuditLog[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS) || '[]');
  }

  getSecurityAlerts(): SecurityAlert[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SECURITY_ALERTS) || '[]');
  }

  updateAlertStatus(id: string, status: SecurityAlert['status']) {
    const alerts = this.getSecurityAlerts();
    const updated = alerts.map((a) => (a.id === id ? { ...a, status } : a));
    localStorage.setItem(STORAGE_KEYS.SECURITY_ALERTS, JSON.stringify(updated));
  }

  getBackupHistory(): SystemBackupRecord[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BACKUP_HISTORY) || '[]');
  }

  createBackup(type: SystemBackupRecord['type'] = 'Manual'): SystemBackupRecord {
    const history = this.getBackupHistory();
    const nowStr = new Date().toISOString().split('T')[0];
    const newBackup: SystemBackupRecord = {
      id: `bak_${Date.now()}`,
      filename: `Oviyam_ERP_Snapshot_${nowStr}_${Date.now().toString().slice(-4)}.json`,
      sizeMB: 43.2,
      type,
      createdOn: new Date().toLocaleString(),
      status: 'Verified',
    };
    localStorage.setItem(STORAGE_KEYS.BACKUP_HISTORY, JSON.stringify([newBackup, ...history]));
    return newBackup;
  }

  getErrorLogs(): SystemErrorLog[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ERROR_LOGS) || '[]');
  }

  getNotifications(): NotificationItem[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
  }

  markNotificationRead(id: string) {
    const list = this.getNotifications();
    const updated = list.map((n) => (n.id === id ? { ...n, read: true } : n));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }

  getSecurityMetrics(): SecurityDashboardMetrics {
    const alerts = this.getSecurityAlerts();
    const backups = this.getBackupHistory();
    const unresolvedCount = alerts.filter((a) => a.status !== 'Resolved').length;

    return {
      activeUsers: 100,
      loggedInUsers: 14,
      failedLoginsToday: 3,
      blockedUsersCount: 1,
      securityAlertsCount: unresolvedCount,
      lastBackupDate: backups[0]?.createdOn || '2026-07-21',
      systemHealthScore: 99.8,
      storageUsageMB: 42.8,
      memoryUsageGB: 1.2,
      cpuUsagePercent: 14.5,
    };
  }
}

export const securityService = new SecurityService();
