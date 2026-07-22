import React, { useState } from 'react';
import { 
  Clock, 
  Plus, 
  Search, 
  MessageSquare, 
  CheckCircle2 
} from 'lucide-react';
import { customerService } from '../../services/customerService';
import { useToast } from '../../context/ToastContext';
import { Modal } from '../../components/common/Modal';
import type { FollowUpReminder, ReminderType, ReminderStatus } from '../../types';

export const CustomerFollowUpPage: React.FC = () => {
  const { success, error: toastError } = useToast();

  const [followUps, setFollowUps] = useState<FollowUpReminder[]>(() => customerService.getFollowUps());
  const customers = customerService.getCustomers();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [selectedCustId, setSelectedCustId] = useState(customers[0]?.id || '');
  const [reminderDate, setReminderDate] = useState('2026-07-25');
  const [reminderType, setReminderType] = useState<ReminderType>('WhatsApp');
  const [notes, setNotes] = useState('');

  const filteredFollowUps = followUps.filter((f) => {
    const matchesSearch =
      f.customerName.toLowerCase().includes(search.toLowerCase()) ||
      f.customerPhone.includes(search) ||
      f.notes.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || f.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === selectedCustId);
    if (!cust) return;

    try {
      customerService.addFollowUp({
        customerId: cust.id,
        customerName: cust.name,
        customerPhone: cust.phone,
        reminderDate,
        reminderType,
        notes,
        status: 'Pending',
      });
      setFollowUps(customerService.getFollowUps());
      setIsModalOpen(false);
      setNotes('');
      success('Follow-up reminder scheduled!');
    } catch {
      toastError('Failed to add reminder');
    }
  };

  const handleStatusToggle = (id: string, newStatus: ReminderStatus) => {
    customerService.updateFollowUpStatus(id, newStatus);
    setFollowUps(customerService.getFollowUps());
    success(`Reminder status updated to ${newStatus}`);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Clock className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> CRM Follow-up Reminders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Schedule and dispatch payment reminders, sales calls, and compliance tasks.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/25 flex items-center gap-1.5 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Schedule Reminder
        </button>
      </div>

      {/* Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search customer, phone, notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
        >
          <option value="all">All Reminders</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        {filteredFollowUps.length === 0 ? (
          <div className="p-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-slate-400 text-xs">
            No follow-up reminders found.
          </div>
        ) : (
          filteredFollowUps.map((f) => {
            const cust = customers.find((c) => c.id === f.customerId);
            const waUrl = cust ? customerService.getWhatsAppLink(cust.whatsapp, f.notes) : '#';

            return (
              <div
                key={f.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">{f.customerName}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        f.status === 'Completed'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600'
                          : f.status === 'Overdue'
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-600'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-600'
                      }`}
                    >
                      {f.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{f.notes}</p>
                  <div className="text-[10px] text-slate-400 font-mono flex items-center gap-3 pt-1">
                    <span>Due: {f.reminderDate}</span>
                    <span>Type: {f.reminderType}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {f.reminderType === 'WhatsApp' && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1 shadow"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                  )}
                  {f.status !== 'Completed' && (
                    <button
                      onClick={() => handleStatusToggle(f.id, 'Completed')}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-1 shadow"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mark Done
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Reminder Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Schedule CRM Follow-up Reminder"
        maxWidth="md"
      >
        <form onSubmit={handleAddReminder} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Customer <span className="text-rose-500">*</span>
            </label>
            <select
              value={selectedCustId}
              onChange={(e) => setSelectedCustId(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.phone}) - Outstanding: ₹{c.outstandingBalance}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Reminder Date</label>
              <input
                type="date"
                required
                value={reminderDate}
                onChange={(e) => setReminderDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Reminder Type</label>
              <select
                value={reminderType}
                onChange={(e) => setReminderType(e.target.value as ReminderType)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-bold"
              >
                <option value="WhatsApp">WhatsApp Message</option>
                <option value="Phone Call">Phone Call</option>
                <option value="Email">Email</option>
                <option value="In-Person Meeting">In-Person Meeting</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Notes / Instructions</label>
            <textarea
              rows={3}
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Call regarding pending bill balance..."
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500 shadow-md"
            >
              Schedule Reminder
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
