import type { 
  Employee, 
  AttendanceRecord, 
  LeaveRequest, 
  PayrollRecord, 
  ActivityLog, 
  Role, 
  EmployeeDashboardMetrics,
  DepartmentName
} from '../types';

import { dbService } from './dbService';

const STORAGE_KEYS = {
  EMPLOYEES: 'oviyam_employees',
  ATTENDANCE: 'oviyam_attendance',
  LEAVES: 'oviyam_leaves',
  PAYROLL: 'oviyam_payroll',
  LOGS: 'oviyam_activity_logs',
  ROLES: 'oviyam_roles',
};

const FIRST_NAMES = ['Ananya', 'Rohan', 'Priya', 'Karthik', 'Siddharth', 'Meera', 'Vikram', 'Neha', 'Arjun', 'Divya'];
const LAST_NAMES = ['Roy', 'Deshmukh', 'Patel', 'Raja', 'Sharma', 'Nair', 'Singh', 'Gupta', 'Verma', 'Joshi'];
const DEPARTMENTS: DepartmentName[] = ['Management', 'Sales & POS', 'Inventory & Store', 'Accounts & Billing', 'Customer Support', 'IT & Systems'];

const generateSeedEmployees = (): Employee[] => {
  const result: Employee[] = [];

  for (let i = 1; i <= 100; i++) {
    const fn = FIRST_NAMES[(i - 1) % FIRST_NAMES.length];
    const ln = LAST_NAMES[(i - 1) % LAST_NAMES.length];
    const fullName = `${fn} ${ln}`;
    const empId = `EMP-${String(i).padStart(3, '0')}`;
    const dept = DEPARTMENTS[(i - 1) % DEPARTMENTS.length];

    let role: Employee['role'] = 'Staff';
    let designation = 'Store Staff';
    let salary = 25000 + (i % 5) * 5000;

    if (i <= 5) {
      role = 'Super Admin';
      designation = 'Chief Executive Officer';
      salary = 120000;
    } else if (i <= 15) {
      role = 'Admin';
      designation = 'General Manager';
      salary = 85000;
    } else if (i <= 35) {
      role = 'Manager';
      designation = 'Store Manager';
      salary = 55000;
    } else if (i <= 65) {
      role = 'Cashier';
      designation = 'Senior POS Cashier';
      salary = 35000;
    }

    result.push({
      id: `emp_${i}`,
      employeeId: empId,
      fullName,
      photoUrl: `https://images.unsplash.com/photo-${1534528741775 + i}?auto=format&fit=crop&w=150&q=80`,
      gender: i % 2 === 0 ? 'Female' : 'Male',
      dob: '1992-05-14',
      phone: `98765${String(10000 + i).slice(-5)}`,
      whatsapp: `98765${String(10000 + i).slice(-5)}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@oviyam.com`,
      address: '42 MG Road, Business District',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
      emergencyContact: '9876543210',
      department: dept,
      designation,
      role,
      joiningDate: `2024-01-${Math.max(1, (i % 28) + 1)}`,
      salary,
      employmentType: 'Full-Time',
      manager: 'Rohan Deshmukh (Manager)',
      branch: 'Main HQ Branch 01',
      status: i % 15 === 0 ? 'inactive' : 'active',
      aadhaarNumber: `5432 8765 ${1000 + i}`,
      panNumber: `ABCDE${1000 + i}F`,
      bankName: 'HDFC Bank',
      accountNumber: `50100234${1000 + i}`,
      ifscCode: 'HDFC0001234',
      salesTotal: (100 - i) * 15000,
      createdAt: '2024-01-01',
      updatedAt: '2026-07-20',
    });
  }

  return result;
};

const DEFAULT_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att_1', employeeId: 'emp_1', employeeName: 'Ananya Roy', date: '2026-07-21', checkIn: '09:00 AM', checkOut: '06:00 PM', status: 'Present' },
  { id: 'att_2', employeeId: 'emp_2', employeeName: 'Rohan Deshmukh', date: '2026-07-21', checkIn: '09:15 AM', checkOut: '06:00 PM', status: 'Present' },
  { id: 'att_3', employeeId: 'emp_3', employeeName: 'Priya Patel', date: '2026-07-21', checkIn: '09:45 AM', checkOut: '06:00 PM', status: 'Late' },
  { id: 'att_4', employeeId: 'emp_4', employeeName: 'Karthik Raja', date: '2026-07-21', checkIn: '-', checkOut: '-', status: 'On Leave' },
];

const DEFAULT_LEAVES: LeaveRequest[] = [
  {
    id: 'leave_1',
    employeeId: 'emp_4',
    employeeName: 'Karthik Raja',
    leaveType: 'Casual Leave',
    startDate: '2026-07-21',
    endDate: '2026-07-22',
    daysCount: 2,
    reason: 'Family function in hometown',
    status: 'Approved',
    appliedOn: '2026-07-18',
  },
];

const DEFAULT_PAYROLL: PayrollRecord[] = [
  {
    id: 'pay_1',
    employeeId: 'emp_3',
    employeeName: 'Priya Patel (Cashier)',
    month: 'June 2026',
    basicSalary: 35000,
    bonus: 2500,
    allowance: 1500,
    deduction: 1200,
    netSalary: 37800,
    paymentDate: '2026-07-01',
    paymentMethod: 'Bank Transfer',
    status: 'Paid',
  },
];

const DEFAULT_LOGS: ActivityLog[] = [
  { id: 'log_1', user: 'Ananya Roy', action: 'System Login', module: 'Auth', timestamp: '2026-07-21 09:00', role: 'Super Admin' },
  { id: 'log_2', user: 'Priya Patel', action: 'Generated POS Invoice #INV-2026-0892', module: 'Billing', timestamp: '2026-07-21 10:15', role: 'Cashier' },
  { id: 'log_3', user: 'Rohan Deshmukh', action: 'Inward Stock Purchase #PUR-2026-0042', module: 'Purchases', timestamp: '2026-07-21 11:00', role: 'Manager' },
];

class EmployeeService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.EMPLOYEES)) {
      localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(generateSeedEmployees()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ATTENDANCE)) {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(DEFAULT_ATTENDANCE));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LEAVES)) {
      localStorage.setItem(STORAGE_KEYS.LEAVES, JSON.stringify(DEFAULT_LEAVES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PAYROLL)) {
      localStorage.setItem(STORAGE_KEYS.PAYROLL, JSON.stringify(DEFAULT_PAYROLL));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LOGS)) {
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(DEFAULT_LOGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ROLES)) {
      localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(dbService.getRoles()));
    }
  }

  getEmployees(): Employee[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.EMPLOYEES) || '[]');
  }

  getEmployeeById(id: string): Employee | undefined {
    return this.getEmployees().find((e) => e.id === id || e.employeeId === id);
  }

  createEmployee(data: Omit<Employee, 'id' | 'employeeId' | 'createdAt' | 'updatedAt'>): Employee {
    const employees = this.getEmployees();
    const newEmpId = `EMP-${String(employees.length + 1).padStart(3, '0')}`;
    const newEmployee: Employee = {
      ...data,
      id: `emp_${Date.now()}`,
      employeeId: newEmpId,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify([newEmployee, ...employees]));
    this.logActivity('Admin', `Added new employee ${newEmployee.fullName}`, 'Employees', 'Admin');
    return newEmployee;
  }

  updateEmployee(id: string, data: Partial<Employee>): Employee {
    const employees = this.getEmployees();
    let updatedEmp: Employee | undefined;

    const updated = employees.map((e) => {
      if (e.id === id || e.employeeId === id) {
        updatedEmp = { ...e, ...data, updatedAt: new Date().toISOString().split('T')[0] };
        return updatedEmp;
      }
      return e;
    });

    if (!updatedEmp) throw new Error('Employee not found');
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(updated));
    this.logActivity('Admin', `Updated profile for ${updatedEmp.fullName}`, 'Employees', 'Admin');
    return updatedEmp;
  }

  deleteEmployee(id: string) {
    const employees = this.getEmployees();
    const filtered = employees.filter((e) => e.id !== id && e.employeeId !== id);
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(filtered));
  }

  // Attendance
  getAttendanceRecords(): AttendanceRecord[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ATTENDANCE) || '[]');
  }

  markAttendance(record: Omit<AttendanceRecord, 'id'>): AttendanceRecord {
    const records = this.getAttendanceRecords();
    const newRecord: AttendanceRecord = {
      ...record,
      id: `att_${Date.now()}`,
    };
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify([newRecord, ...records]));
    return newRecord;
  }

  // Leaves
  getLeaveRequests(): LeaveRequest[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LEAVES) || '[]');
  }

  createLeaveRequest(data: Omit<LeaveRequest, 'id' | 'status' | 'appliedOn'>): LeaveRequest {
    const requests = this.getLeaveRequests();
    const newRequest: LeaveRequest = {
      ...data,
      id: `leave_${Date.now()}`,
      status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(STORAGE_KEYS.LEAVES, JSON.stringify([newRequest, ...requests]));
    return newRequest;
  }

  updateLeaveStatus(id: string, status: LeaveRequest['status']) {
    const requests = this.getLeaveRequests();
    const updated = requests.map((l) => (l.id === id ? { ...l, status } : l));
    localStorage.setItem(STORAGE_KEYS.LEAVES, JSON.stringify(updated));
  }

  // Payroll
  getPayrollRecords(): PayrollRecord[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PAYROLL) || '[]');
  }

  // Roles & RBAC
  getRoles(): Role[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ROLES) || '[]');
  }

  updateRolePermissions(roleId: string, permissions: Role['permissions']) {
    const roles = this.getRoles();
    const updated = roles.map((r) => (r.id === roleId ? { ...r, permissions } : r));
    localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(updated));
  }

  // Activity Audit Logs
  getActivityLogs(): ActivityLog[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGS) || '[]');
  }

  logActivity(user: string, action: string, module: string, role: Employee['role']) {
    const logs = this.getActivityLogs();
    const now = new Date().toLocaleString();
    const newLog: ActivityLog = {
      id: `log_${Date.now()}`,
      user,
      action,
      module,
      timestamp: now,
      role,
    };
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify([newLog, ...logs.slice(0, 99)]));
  }

  getEmployeeDashboardMetrics(): EmployeeDashboardMetrics {
    const employees = this.getEmployees();
    const attendance = this.getAttendanceRecords();
    const leaves = this.getLeaveRequests();

    const activeEmployees = employees.filter((e) => e.status === 'active').length;
    const presentTodayCount = attendance.filter((a) => a.status === 'Present').length;
    const absentTodayCount = attendance.filter((a) => a.status === 'Absent').length;
    const lateArrivalsCount = attendance.filter((a) => a.status === 'Late').length;
    const onLeaveCount = leaves.filter((l) => l.status === 'Approved').length;

    const managersCount = employees.filter((e) => e.role === 'Manager').length;
    const cashiersCount = employees.filter((e) => e.role === 'Cashier').length;
    const administratorsCount = employees.filter((e) => e.role === 'Admin' || e.role === 'Super Admin').length;

    return {
      totalEmployees: employees.length,
      activeEmployees,
      presentTodayCount,
      absentTodayCount,
      lateArrivalsCount,
      managersCount,
      cashiersCount,
      administratorsCount,
      onLeaveCount,
    };
  }
}

export const employeeService = new EmployeeService();
