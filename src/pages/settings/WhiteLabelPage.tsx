import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Palette, ArrowLeft, Save } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const WhiteLabelPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();

  const [brandName, setBrandName] = useState('Oviyam Billing Pro');
  const [tagline, setTagline] = useState('Smart Billing • Multi-Branch ERP');
  const [primaryColor, setPrimaryColor] = useState('#4f46e5');
  const [footerNote, setFooterNote] = useState('Thank you for your business! Goods once sold cannot be returned.');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    success('White-label brand settings saved!');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/settings')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Palette className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> White-Label Branding Engine
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Customize software name, color theme accent, logo preview, and custom invoice footer notes.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-4 text-xs">
        <h3 className="font-bold text-slate-900 dark:text-white border-b pb-2">Brand Identity Controls</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Custom Software Application Name</label>
            <input type="text" value={brandName} onChange={(e) => setBrandName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Brand Tagline / Header Text</label>
            <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Primary Theme Accent Color</label>
            <div className="flex items-center gap-2">
              <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-10 h-10 rounded-xl cursor-pointer border" />
              <input type="text" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono uppercase" />
            </div>
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Default POS Invoice Footer Terms & Notes</label>
          <textarea rows={3} value={footerNote} onChange={(e) => setFooterNote(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs" />
        </div>

        <div className="flex justify-end pt-3 border-t">
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow flex items-center gap-1.5">
            <Save className="w-4 h-4" /> Save White-Label Branding
          </button>
        </div>
      </form>
    </div>
  );
};
