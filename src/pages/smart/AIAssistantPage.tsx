import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Send, ArrowLeft, Bot, User as UserIcon, TrendingUp, Boxes, Users, CreditCard } from 'lucide-react';
import { smartService } from '../../services/smartService';
import type { AIChatMessage } from '../../types';

export const AIAssistantPage: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<AIChatMessage[]>(() => smartService.getAIChatMessages());
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    "Show today's sales summary",
    "Which products are low in stock?",
    "Who are my top customers?",
    "Show pending supplier payments",
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || prompt;
    if (!query.trim()) return;

    setLoading(true);
    setPrompt('');
    smartService.sendAIMessage(query);
    setMessages(smartService.getAIChatMessages());
    setLoading(false);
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
              <Sparkles className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Oviyam AI Copilot Assistant
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Natural language intelligence answering sales queries, restock alerts, and financial insights.
            </p>
          </div>
        </div>

        <div className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> AI Health Score: 96/100
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(qp)}
            className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-700 transition-colors"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Chat Messages Feed */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 min-h-[360px] max-h-[500px] overflow-y-auto">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 text-xs ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'ai' && (
              <div className="p-2 rounded-xl bg-indigo-600 text-white h-fit shrink-0 shadow">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`p-4 rounded-2xl max-w-lg space-y-2 ${
              m.sender === 'user' ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border'
            }`}>
              <p>{m.text}</p>

              {m.dataSummary && (
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white border text-xs space-y-1">
                  <div className="font-bold uppercase text-[10px] text-indigo-600 dark:text-cyan-400 flex items-center gap-1">
                    {m.dataSummary.type === 'sales' && <TrendingUp className="w-3.5 h-3.5" />}
                    {m.dataSummary.type === 'inventory' && <Boxes className="w-3.5 h-3.5" />}
                    {m.dataSummary.type === 'customers' && <Users className="w-3.5 h-3.5" />}
                    {m.dataSummary.type === 'payments' && <CreditCard className="w-3.5 h-3.5" />}
                    Data Summary
                  </div>
                  {m.dataSummary.metrics && Object.entries(m.dataSummary.metrics).map(([k, v]) => (
                    <div key={k} className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-500">{k}:</span>
                      <span className="font-bold">{v}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="text-[10px] opacity-70 text-right font-mono">{m.timestamp}</div>
            </div>

            {m.sender === 'user' && (
              <div className="p-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 h-fit shrink-0">
                <UserIcon className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Prompt Box */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Ask AI Copilot anything about sales, low stock, top customers..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !prompt.trim()}
          className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-extrabold text-xs shadow disabled:opacity-50 flex items-center gap-1.5"
        >
          <Send className="w-4 h-4" /> Send Query
        </button>
      </div>
    </div>
  );
};
