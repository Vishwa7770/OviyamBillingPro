import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Award, ArrowLeft, QrCode } from 'lucide-react';
import { smartService } from '../../services/smartService';
import { useToast } from '../../context/ToastContext';
import type { CustomerFeedback, LoyaltyAccount } from '../../types';

export const FeedbackLoyaltyPage: React.FC = () => {
  const navigate = useNavigate();
  const { success } = useToast();

  const [feedbackList, setFeedbackList] = useState<CustomerFeedback[]>(() => smartService.getFeedback());
  const [loyaltyList] = useState<LoyaltyAccount[]>(() => smartService.getLoyaltyAccounts());

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [billNo, setBillNo] = useState('INV-2026-0895');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const handleAddFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !reviewText.trim()) return;

    smartService.submitFeedback({
      customerName: name,
      customerPhone: phone,
      billNo,
      rating,
      reviewText,
    });

    setFeedbackList(smartService.getFeedback());
    setName('');
    setReviewText('');
    success('Thank you for your feedback!');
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
              <Star className="w-6 h-6 text-amber-500 fill-amber-500" /> Customer QR Feedback & Loyalty Rewards
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Collect bill ratings via QR scanner and manage Silver, Gold, Platinum loyalty tiers.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* QR Feedback Collector */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <QrCode className="w-4 h-4 text-indigo-600" /> Submit QR Customer Rating
          </h3>

          <form onSubmit={handleAddFeedback} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Customer Name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border" />
            </div>

            <div>
              <label className="block font-semibold mb-1">Phone Number</label>
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
            </div>

            <div>
              <label className="block font-semibold mb-1">Bill Number</label>
              <input type="text" value={billNo} onChange={(e) => setBillNo(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono" />
            </div>

            <div>
              <label className="block font-semibold mb-1">Rating (1 to 5 Stars)</label>
              <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold">
                <option value={5}>⭐⭐⭐⭐⭐ 5 Stars (Excellent)</option>
                <option value={4}>⭐⭐⭐⭐ 4 Stars (Good)</option>
                <option value={3}>⭐⭐⭐ 3 Stars (Average)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Feedback Comments</label>
              <textarea rows={2} required value={reviewText} onChange={(e) => setReviewText(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs" />
            </div>

            <button type="submit" className="w-full py-2.5 rounded-xl bg-amber-500 text-white font-extrabold text-xs shadow">
              Submit Customer Review
            </button>
          </form>

          <div className="space-y-2 border-t pt-3">
            <div className="text-[11px] font-bold text-slate-400">Recent QR Reviews ({feedbackList.length})</div>
            {feedbackList.map((fb) => (
              <div key={fb.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 text-[11px]">
                <div className="flex justify-between font-bold">
                  <span>{fb.customerName}</span>
                  <span className="text-amber-500 font-mono">{"⭐".repeat(fb.rating)}</span>
                </div>
                <p className="text-slate-500 mt-0.5">{fb.reviewText}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Loyalty Tier Accounts */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" /> Loyalty Reward Tier Accounts
          </h3>

          <div className="space-y-3 text-xs">
            {loyaltyList.map((l) => (
              <div key={l.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">{l.customerName}</span>
                  <div className="text-[10px] text-amber-600 font-bold">{l.tier} Tier Member</div>
                </div>
                <span className="font-bold font-mono text-indigo-600 dark:text-cyan-400">{l.pointsBalance} Pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
