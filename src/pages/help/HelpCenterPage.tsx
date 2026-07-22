import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, Search, ArrowLeft, BookOpen, Command, ChevronDown, PhoneCall } from 'lucide-react';

export const HelpCenterPage: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const shortcuts = [
    { key: 'Ctrl + K', desc: 'Global ERP Search across products, invoices, customers' },
    { key: 'F2', desc: 'Open POS Counter billing screen' },
    { key: 'F4', desc: 'Hold current cart bill' },
    { key: 'Alt + S', desc: 'Complete checkout and print invoice' },
    { key: 'Esc', desc: 'Close open modal dialogs' },
  ];

  const faqs = [
    { q: 'How do I perform an inter-branch stock transfer?', a: 'Navigate to Enterprise > Stock Transfers, click "+ New Transfer Order", select the source branch, destination branch, product SKU, and quantity, then click Submit.' },
    { q: 'How do I generate GST GSTR-1 tax return reports?', a: 'Go to Reports > GST Tax Returns to view B2B, B2C, and HSN summary tables, then click "Export JSON for GST Portal".' },
    { q: 'How do I dispatch an invoice via WhatsApp?', a: 'In the Billing History or Smart Automation page, click "WhatsApp Share" to open a pre-filled wa.me click-to-chat message link.' },
    { q: 'How do I set up custom role-based access permissions (RBAC)?', a: 'Navigate to Employees > Roles & RBAC to edit module permissions for Manager, Cashier, and Accountant roles.' },
  ];

  const filteredFaqs = faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()));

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
              <HelpCircle className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Help Center & Knowledgebase
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              User manuals, keyboard shortcut cheatsheets, FAQ documentation, and support contacts.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search documentation, guides, FAQs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Keyboard Shortcuts Cheatsheet */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b pb-2">
            <Command className="w-4 h-4 text-indigo-600" /> Keyboard Shortcuts Guide
          </h3>
          <div className="space-y-2 text-xs">
            {shortcuts.map((sc, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                <span className="text-slate-600 dark:text-slate-300">{sc.desc}</span>
                <kbd className="px-2 py-0.5 rounded font-mono font-bold bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-cyan-400 text-[10px]">
                  {sc.key}
                </kbd>
              </div>
            ))}
          </div>
        </div>

        {/* Support Contact */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b pb-2">
            <PhoneCall className="w-4 h-4 text-emerald-600" /> Commercial Enterprise Support
          </h3>
          <p className="text-xs text-slate-500">Need assistance with local deployment or custom white-labeling?</p>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 space-y-1 text-xs font-mono">
            <div>Support Email: <span className="font-bold text-indigo-600 dark:text-cyan-400">support@oviyamtech.com</span></div>
            <div>Toll-Free Phone: <span className="font-bold">+91 (800) 555-0199</span></div>
            <div>Operating Hours: <span className="font-bold">Mon - Sat (9:00 AM - 8:00 PM IST)</span></div>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b pb-2">
          <BookOpen className="w-4 h-4 text-purple-600" /> Frequently Asked Questions ({filteredFaqs.length})
        </h3>
        <div className="space-y-2 text-xs">
          {filteredFaqs.map((f, idx) => (
            <div key={idx} className="border rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-3 text-left font-bold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/60 flex justify-between items-center"
              >
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="p-3 text-slate-600 dark:text-slate-300 border-t bg-white dark:bg-slate-900">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
