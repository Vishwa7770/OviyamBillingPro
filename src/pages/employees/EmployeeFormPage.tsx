import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, Users, CreditCard, ShieldCheck } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useCompany } from '../../context/CompanyContext';
import { useToast } from '../../context/ToastContext';
import type { DepartmentName, RoleName } from '../../types';

export const EmployeeFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const isEdit = Boolean(id);
  const { settings } = useCompany();
  const { success, error: toastError } = useToast();
  const symbol = settings.currencySymbol || '₹';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [department, setDepartment] = useState<DepartmentName>('Sales & POS');
  const [designation, setDesignation] = useState('Senior Sales Executive');
  const [role, setRole] = useState<RoleName>('Cashier');
  const [salary, setSalary] = useState<number>(35000);
  const [joiningDate, setJoiningDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<'active' | 'inactive'>('active');
  const [aadhaarNumber, setAadhaarNumber] = useState('5432 8765 4321');
  const [panNumber, setPanNumber] = useState('ABCDE1234F');
  const [bankName, setBankName] = useState('HDFC Bank');
  const [accountNumber, setAccountNumber] = useState('501002349871');
  const [ifscCode, setIfscCode] = useState('HDFC0001234');

  useEffect(() => {
    if (isEdit && id) {
      const emp = employeeService.getEmployeeById(id);
      if (emp) {
        setFullName(emp.fullName);
        setEmail(emp.email);
        setPhone(emp.phone);
        setGender(emp.gender);
        setDepartment(emp.department);
        setDesignation(emp.designation);
        setRole(emp.role);
        setSalary(emp.salary);
        setJoiningDate(emp.joiningDate);
        setStatus(emp.status);
        setAadhaarNumber(emp.aadhaarNumber || '');
        setPanNumber(emp.panNumber || '');
        setBankName(emp.bankName || '');
        setAccountNumber(emp.accountNumber || '');
        setIfscCode(emp.ifscCode || '');
      } else {
        toastError('Employee not found');
        navigate('/employees/list');
      }
    }
  }, [isEdit, id, navigate, toastError]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      toastError('Please fill in all required personal information fields');
      return;
    }

    try {
      if (isEdit && id) {
        employeeService.updateEmployee(id, {
          fullName,
          email,
          phone,
          gender,
          department,
          designation,
          role,
          salary,
          joiningDate,
          status,
          aadhaarNumber,
          panNumber,
          bankName,
          accountNumber,
          ifscCode,
        });
        success(`Updated profile for ${fullName}`);
      } else {
        employeeService.createEmployee({
          fullName,
          photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          gender,
          dob: '1995-08-20',
          phone,
          whatsapp: phone,
          email,
          address: 'Main Store Complex',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560001',
          emergencyContact: phone,
          department,
          designation,
          role,
          joiningDate,
          salary,
          employmentType: 'Full-Time',
          manager: 'Rohan Deshmukh (Manager)',
          branch: 'HQ Main Store',
          status,
          aadhaarNumber,
          panNumber,
          bankName,
          accountNumber,
          ifscCode,
        });
        success(`New employee ${fullName} added to system!`);
      }
      navigate('/employees/list');
    } catch {
      toastError('Failed to save employee profile');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/employees/list')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {isEdit ? `Edit Staff Profile - ${fullName}` : 'Onboard New Staff Employee'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personal info, department designation, RBAC role assignment, and bank details.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Details */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Personal Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Full Name <span className="text-rose-500">*</span></label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Email Address <span className="text-rose-500">*</span></label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Phone Number <span className="text-rose-500">*</span></label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Employment & Role Assignment */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Employment & RBAC Role
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as DepartmentName)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              >
                <option value="Management">Management</option>
                <option value="Sales & POS">Sales & POS</option>
                <option value="Inventory & Store">Inventory & Store</option>
                <option value="Accounts & Billing">Accounts & Billing</option>
                <option value="Customer Support">Customer Support</option>
                <option value="IT & Systems">IT & Systems</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Designation</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">System Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as RoleName)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold text-indigo-600 dark:text-cyan-400"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Cashier">Cashier</option>
                <option value="Staff">Staff</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Monthly Basic Salary ({symbol})</label>
              <input
                type="number"
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Date of Joining</label>
              <input
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Employment Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'active' | 'inactive')}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bank & Identity Documents */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-emerald-600" /> Identity & Bank Account Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Aadhaar Card Number</label>
              <input
                type="text"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">PAN Card Number</label>
              <input
                type="text"
                value={panNumber}
                onChange={(e) => setPanNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Bank Account Number</label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">IFSC Code</label>
              <input
                type="text"
                value={ifscCode}
                onChange={(e) => setIfscCode(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/employees/list')}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Save Employee Profile
          </button>
        </div>
      </form>
    </div>
  );
};
