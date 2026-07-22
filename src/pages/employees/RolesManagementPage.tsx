import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useToast } from '../../context/ToastContext';
import type { Role, ModuleName } from '../../types';

const MODULES_LIST: { id: ModuleName; name: string }[] = [
  { id: 'dashboard', name: 'Dashboard' },
  { id: 'billing', name: 'Billing & POS' },
  { id: 'products', name: 'Product Catalog' },
  { id: 'inventory', name: 'Inventory & Barcodes' },
  { id: 'customers', name: 'Customers CRM' },
  { id: 'suppliers', name: 'Suppliers CRM' },
  { id: 'purchases', name: 'Purchases & Vendors' },
  { id: 'reports', name: 'Reports & Analytics' },
  { id: 'employees', name: 'Employees & HR' },
  { id: 'settings', name: 'Company Settings' },
];

export const RolesManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [roles, setRoles] = useState<Role[]>(() => employeeService.getRoles());
  const [selectedRoleId, setSelectedRoleId] = useState<string>(roles[0]?.id || '');

  const currentRole = roles.find((r) => r.id === selectedRoleId) || roles[0];

  const hasModulePermission = (mod: ModuleName) => {
    return currentRole?.permissions.some((p) => p.module === mod) || false;
  };

  const togglePermission = (mod: ModuleName) => {
    if (!currentRole) return;
    const exists = hasModulePermission(mod);
    let updatedPermissions = [...currentRole.permissions];

    if (exists) {
      updatedPermissions = updatedPermissions.filter((p) => p.module !== mod);
    } else {
      updatedPermissions.push({ module: mod, actions: ['read', 'create', 'update', 'delete', 'manage'] });
    }

    employeeService.updateRolePermissions(currentRole.id, updatedPermissions);
    setRoles(employeeService.getRoles());
    success(`Updated permissions for role ${currentRole.name}`);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/employees')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Role-Based Access Control (RBAC) Matrix
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Configure fine-grained module permissions and operational access control per staff role.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Roles List (4 Cols) */}
        <div className="lg:col-span-4 space-y-2">
          {roles.map((r) => (
            <div
              key={r.id}
              onClick={() => setSelectedRoleId(r.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                selectedRoleId === r.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/25'
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200/80 dark:border-slate-800 hover:border-indigo-500'
              }`}
            >
              <div className="font-bold text-sm">{r.name}</div>
              <div className={`text-xs mt-1 ${selectedRoleId === r.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                {r.description}
              </div>
            </div>
          ))}
        </div>

        {/* Permission Checkboxes Matrix (8 Cols) */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 flex items-center justify-between">
            <span>Module Access Permissions for {currentRole.name}</span>
            <span className="text-xs text-indigo-600 dark:text-cyan-400 font-mono font-normal">
              {currentRole.permissions.length} Modules Allowed
            </span>
          </h3>

          <div className="space-y-3">
            {MODULES_LIST.map((m) => {
              const checked = hasModulePermission(m.id);
              return (
                <div
                  key={m.id}
                  onClick={() => togglePermission(m.id)}
                  className="p-3.5 rounded-xl border flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{m.name}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {}}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
