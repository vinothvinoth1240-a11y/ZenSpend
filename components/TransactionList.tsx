
import React from 'react';
import { Transaction, Category } from '../types';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const categoryIcons: Record<string, string> = {
  [Category.Food]: '🍕',
  [Category.Travel]: '🚗',
  [Category.Rent]: '🏠',
  [Category.Shopping]: '🛍️',
  [Category.EMI]: '💳',
  [Category.Salary]: '💰',
  [Category.Other]: '📦',
};

const TransactionList: React.FC<Props> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-slate-500 italic">No transactions recorded yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
      {transactions.map((t) => (
        <div 
          key={t.id} 
          className="group flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/[0.08] transition-all border border-transparent hover:border-white/10"
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 flex items-center justify-center text-xl rounded-xl ${
              t.type === 'income' ? 'bg-blue-500/10 text-blue-400' : 'bg-red-500/10 text-red-400'
            }`}>
              {categoryIcons[t.category] || '📎'}
            </div>
            <div>
              <p className="font-semibold text-slate-200">{t.description}</p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{t.category}</span>
                <span>•</span>
                <span>{new Date(t.date).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <p className={`font-bold text-lg ${t.type === 'income' ? 'text-green-400' : 'text-slate-200'}`}>
              {t.type === 'income' ? '+' : '-'}{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(t.amount)}
            </p>
            <button 
              onClick={() => onDelete(t.id)}
              className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-red-400 rounded-lg transition-all"
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
