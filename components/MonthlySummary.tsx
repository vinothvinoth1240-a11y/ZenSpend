
import React, { useMemo } from 'react';
import { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
}

const MonthlySummary: React.FC<Props> = ({ transactions }) => {
  const summary = useMemo(() => {
    const months: Record<string, { income: number; expense: number }> = {};
    
    transactions.forEach(t => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (!months[key]) months[key] = { income: 0, expense: 0 };
      
      if (t.type === 'income') months[key].income += t.amount;
      else months[key].expense += t.amount;
    });

    return Object.entries(months)
      .sort((a, b) => b[0].localeCompare(a[0]))
      .slice(0, 4);
  }, [transactions]);

  const getMonthName = (key: string) => {
    const [year, month] = key.split('-');
    return new Date(parseInt(year), parseInt(month) - 1).toLocaleString('default', { month: 'short' });
  };

  if (summary.length === 0) {
    return <div className="h-48 flex items-center justify-center text-slate-500 text-sm italic">Waiting for data...</div>;
  }

  return (
    <div className="space-y-4">
      {summary.map(([key, vals]) => {
        const savings = vals.income - vals.expense;
        const isPositive = savings >= 0;

        return (
          <div key={key} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <div>
              <p className="text-sm font-bold text-white">{getMonthName(key)} {key.split('-')[0]}</p>
              <div className="flex gap-2 text-[10px] uppercase tracking-tighter text-slate-500 mt-1">
                <span className="text-green-500/80">In: ${vals.income.toFixed(0)}</span>
                <span className="text-red-500/80">Out: ${vals.expense.toFixed(0)}</span>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-bold ${isPositive ? 'text-blue-400' : 'text-pink-400'}`}>
                {isPositive ? '+' : ''}{new Intl.NumberFormat('en-US', { notation: 'compact' }).format(savings)}
              </p>
              <p className="text-[10px] text-slate-600 uppercase">Savings</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MonthlySummary;
