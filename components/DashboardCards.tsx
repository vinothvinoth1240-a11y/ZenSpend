
import React from 'react';

interface Props {
  balance: number;
  income: number;
  expense: number;
}

const DashboardCards: React.FC<Props> = ({ balance, income, expense }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
      {/* Balance Card */}
      <div className="glass p-8 rounded-3xl relative overflow-hidden group glow-blue">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl transition-transform group-hover:scale-150 duration-500"></div>
        <p className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">Total Balance</p>
        <h2 className="text-4xl font-black text-white transition-all duration-300 transform group-hover:translate-x-1">
          {formatCurrency(balance)}
        </h2>
      </div>

      {/* Income Card */}
      <div className="glass p-8 rounded-3xl relative overflow-hidden group glow-green border-t-2 border-green-500/30">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl transition-transform group-hover:scale-150 duration-500"></div>
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
          </svg>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Income</p>
        </div>
        <h2 className="text-4xl font-black text-green-400 transition-all duration-300 transform group-hover:translate-x-1">
          {formatCurrency(income)}
        </h2>
      </div>

      {/* Expense Card */}
      <div className="glass p-8 rounded-3xl relative overflow-hidden group glow-red border-t-2 border-red-500/30">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl transition-transform group-hover:scale-150 duration-500"></div>
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
          </svg>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Expense</p>
        </div>
        <h2 className="text-4xl font-black text-red-400 transition-all duration-300 transform group-hover:translate-x-1">
          {formatCurrency(expense)}
        </h2>
      </div>
    </div>
  );
};

export default DashboardCards;
