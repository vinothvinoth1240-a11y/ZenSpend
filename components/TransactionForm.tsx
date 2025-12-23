
import React, { useState } from 'react';
import { Category, TransactionType } from '../types';

interface Props {
  onSubmit: (data: {
    type: TransactionType;
    category: Category;
    amount: number;
    date: string;
    description: string;
  }) => void;
}

const TransactionForm: React.FC<Props> = ({ onSubmit }) => {
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<Category>(Category.Food);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      alert('Please enter a valid positive amount.');
      return;
    }
    onSubmit({ type, category, amount: numAmount, date, description });
    setAmount('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
        <button
          type="button"
          onClick={() => {
            setType('income');
            setCategory(Category.Salary);
          }}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
            type === 'income' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
          }`}
        >
          Income
        </button>
        <button
          type="button"
          onClick={() => {
            setType('expense');
            setCategory(Category.Food);
          }}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
            type === 'expense' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
          }`}
        >
          Expense
        </button>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What was this for?"
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white placeholder-slate-600"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white appearance-none"
        >
          {Object.values(Category).map((cat) => (
            <option key={cat} value={cat} className="bg-slate-900">{cat}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className={`w-full py-4 rounded-xl font-bold text-white shadow-xl transition-all active:scale-[0.98] ${
          type === 'income' 
          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-blue-500/25' 
          : 'bg-gradient-to-r from-red-600 to-pink-600 hover:shadow-red-500/25'
        } shadow-lg`}
      >
        Save Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
