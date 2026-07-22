import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, ArrowLeft, Send } from 'lucide-react';
import { smartService } from '../../services/smartService';

export const AutomationCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('9876543210');
  const [message, setMessage] = useState('Dear Customer, Thank you for visiting Oviyam Optics! Your cash receipt #INV-2026-0892 for ₹4,500 is generated.');

  const handleOpenWhatsApp = () => {
    const url = smartService.generateWhatsAppLink(phone, message);
    window.open(url, '_blank');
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
              <MessageSquare className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> WhatsApp & Email Automation Hub
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Generate pre-filled WhatsApp click-to-chat links (`wa.me`) for invoices, payment reminders, and prescription ready alerts.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b pb-3 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-emerald-600" /> WhatsApp Message Dispatcher
        </h3>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold mb-1">Customer Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Message Body</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
            />
          </div>

          <button
            onClick={handleOpenWhatsApp}
            className="w-full py-3 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> Dispatch via WhatsApp (wa.me)
          </button>
        </div>
      </div>
    </div>
  );
};
