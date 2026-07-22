import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Search, Download, Printer, ArrowLeft } from 'lucide-react';
import { securityService } from '../../services/securityService';
import { useToast } from '../../context/ToastContext';
import type { DetailedAuditLog } from '../../types';

export const AuditLogsPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [logs] = useState<DetailedAuditLog[]>(() => securityService.getAuditLogs());
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(15);

  const filteredLogs = useMemo(() => {
    return logs.filter((l) => {
      const matchesSearch =
        l.user.toLowerCase().includes(search.toLowerCase()) ||
        l.action.toLowerCase().includes(search.toLowerCase()) ||
        l.ipAddress.toLowerCase().includes(search.toLowerCase());
      const matchesModule = moduleFilter === 'all' || l.module === moduleFilter;
      return matchesSearch && matchesModule;
    });
  }, [logs, search, moduleFilter]);

  const totalPages = Math.ceil(filteredLogs.length / pageSize) || 1;
  const paginatedLogs = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredLogs.slice(start, start + pageSize);
  }, [filteredLogs, currentPage, pageSize]);

  const handleExportCSV = () => {
    const headers = ['ID', 'User', 'Role', 'Action', 'Module', 'IP Address', 'Device', 'Status', 'Timestamp'];
    const rows = filteredLogs.map((l) => [
      l.id,
      `"${l.user}"`,
      l.role,
      `"${l.action}"`,
      l.module,
      l.ipAddress,
      `"${l.device}"`,
      l.status,
      l.timestamp,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = `Oviyam_Audit_Logs_Register_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    success('Audit logs register exported to CSV');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/security')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <History className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Master System Audit Register
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              10,000 security audit logs with user IP address, device specs, module tags, and operational history.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search user, action, IP address..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs text-slate-900 dark:text-white"
          />
        </div>

        <select
          value={moduleFilter}
          onChange={(e) => {
            setModuleFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs font-bold text-slate-900 dark:text-white"
        >
          <option value="all">All Modules</option>
          <option value="billing">Billing & POS</option>
          <option value="products">Products</option>
          <option value="inventory">Inventory</option>
          <option value="customers">Customers</option>
          <option value="suppliers">Suppliers</option>
          <option value="purchases">Purchases</option>
          <option value="reports">Reports</option>
          <option value="employees">Employees</option>
          <option value="settings">Settings</option>
        </select>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">User & Role</th>
                <th className="py-3 px-3">Action Description</th>
                <th className="py-3 px-3">Module</th>
                <th className="py-3 px-3">IP Address</th>
                <th className="py-3 px-3">Device Specs</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 font-mono">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedLogs.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{l.user}</div>
                    <div className="text-[10px] text-indigo-600 dark:text-cyan-400 font-bold">{l.role}</div>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-700 dark:text-slate-300">{l.action}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 uppercase text-slate-600 dark:text-slate-300">
                      {l.module}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-slate-500">{l.ipAddress}</td>
                  <td className="py-3 px-3 text-slate-400 text-[10px] truncate max-w-xs">{l.device}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        l.status === 'Success' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                      }`}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-400">{l.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-50/50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="text-slate-500">
            Showing <span className="font-bold text-slate-900 dark:text-white">{paginatedLogs.length}</span> of{' '}
            <span className="font-bold text-slate-900 dark:text-white">{filteredLogs.length}</span> audit logs
          </div>

          <div className="flex items-center gap-1">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border text-slate-700 dark:text-slate-300 font-bold disabled:opacity-50"
            >
              Prev
            </button>
            <span className="px-2 font-bold">{currentPage} / {totalPages}</span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border text-slate-700 dark:text-slate-300 font-bold disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
