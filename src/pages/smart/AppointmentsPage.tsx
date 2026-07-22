import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowLeft, Plus } from 'lucide-react';
import { smartService } from '../../services/smartService';
import { useToast } from '../../context/ToastContext';
import type { AppointmentRecord } from '../../types';

export const AppointmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() => smartService.getAppointments());

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [appointmentType, setAppointmentType] = useState<'Eye Test' | 'Frame Fitting' | 'Lens Delivery Check'>('Eye Test');
  const [appointmentDate, setAppointmentDate] = useState('2026-07-22');
  const [appointmentTime, setAppointmentTime] = useState('11:00 AM');

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;

    smartService.createAppointment({
      customerName,
      phone,
      appointmentType,
      appointmentDate,
      appointmentTime,
      doctorOrOptician: 'Dr. Ramesh Optometrist',
    });

    setAppointments(smartService.getAppointments());
    setCustomerName('');
    setPhone('');
    success('Appointment scheduled!');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Calendar className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Optical Eye Test & Service Appointments
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Schedule eye doctor tests, optical frame fitting sessions, and lens delivery pickups.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <form onSubmit={handleBook} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-3 text-xs">
          <h3 className="font-bold text-slate-900 dark:text-white border-b pb-2">Schedule Appointment</h3>

          <div>
            <label className="block font-semibold mb-1">Customer Name</label>
            <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Phone Number</label>
            <input type="text" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Service Type</label>
            <select value={appointmentType} onChange={(e) => setAppointmentType(e.target.value as any)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold">
              <option value="Eye Test">Eye Test (Optometrist)</option>
              <option value="Frame Fitting">Frame Fitting Session</option>
              <option value="Lens Delivery Check">Lens Delivery Pickup</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Appointment Date</label>
            <input type="date" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Appointment Time</label>
            <input type="text" value={appointmentTime} onChange={(e) => setAppointmentTime(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
          </div>

          <button type="submit" className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow flex items-center justify-center gap-1">
            <Plus className="w-4 h-4" /> Book Appointment
          </button>
        </form>

        <div className="sm:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white border-b pb-2 text-xs">Scheduled Appointments</h3>
          <div className="space-y-2 text-xs">
            {appointments.map((a) => (
              <div key={a.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">{a.customerName} ({a.appointmentType})</span>
                  <div className="text-[10px] text-slate-400 font-mono">Date: {a.appointmentDate} at {a.appointmentTime} • {a.doctorOrOptician}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${a.status === 'Upcoming' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
