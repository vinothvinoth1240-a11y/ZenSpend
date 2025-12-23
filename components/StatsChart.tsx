
import React, { useMemo } from 'react';
import { Transaction, Category } from '../types';

interface Props {
  transactions: Transaction[];
}

const StatsChart: React.FC<Props> = ({ transactions }) => {
  const data = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

    // Explicitly casting to [string, number][] to fix arithmetic errors on b[1] - a[1]
    const sorted = (Object.entries(totals) as [string, number][]).sort((a, b) => b[1] - a[1]);
    
    // Explicitly casting to number[] and typing reduce parameters to fix unknown + unknown error
    const grandTotal = (Object.values(totals) as number[]).reduce((a: number, b: number) => a + b, 0);

    // Typing map parameters to ensure 'amount' is treated as a number for division
    return sorted.map(([category, amount]: [string, number]) => ({
      category,
      amount,
      percentage: grandTotal ? (amount / grandTotal) * 100 : 0
    }));
  }, [transactions]);

  if (data.length === 0) {
    return <div className="h-48 flex items-center justify-center text-slate-500 text-sm">No expense data</div>;
  }

  // Visualizing top categories as progress bars for simplicity and high responsiveness
  return (
    <div className="space-y-4">
      {data.slice(0, 5).map((item, idx) => {
        const colors = [
          'bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-slate-500'
        ];
        return (
          <div key={item.category} className="space-y-1">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-slate-300">{item.category}</span>
              <span className="text-slate-500">{item.percentage.toFixed(1)}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div 
                className={`h-full ${colors[idx % colors.length]} transition-all duration-1000 ease-out`}
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsChart;
