
import React, { useState, useEffect, useMemo } from 'react';
import { Transaction, Category, TransactionType } from './types';
import DashboardCards from './components/DashboardCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import MonthlySummary from './components/MonthlySummary';
import StatsChart from './components/StatsChart';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('zen_spend_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('zen_spend_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (data: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now()
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    if (window.confirm('Delete this transaction?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const resetData = () => {
    if (window.confirm('Are you sure you want to clear ALL data? This action cannot be undone.')) {
      setTransactions([]);
    }
  };

  const totals = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      if (curr.type === 'income') {
        acc.totalIncome += curr.amount;
        acc.balance += curr.amount;
      } else {
        acc.totalExpense += curr.amount;
        acc.balance -= curr.amount;
      }
      return acc;
    }, { balance: 0, totalIncome: 0, totalExpense: 0 });
  }, [transactions]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 min-h-screen">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in">
        <div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
            ZenSpend
          </h1>
          <p className="text-slate-400 mt-1">Intelligent personal finance tracker</p>
        </div>
        <button 
          onClick={resetData}
          className="px-4 py-2 rounded-lg glass text-slate-400 hover:text-red-400 transition-colors text-sm font-medium self-start md:self-center"
        >
          Reset All Data
        </button>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Stats and Charts */}
        <div className="lg:col-span-8 space-y-6">
          <DashboardCards 
            balance={totals.balance}
            income={totals.totalIncome}
            expense={totals.totalExpense}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Spending Distribution
              </h3>
              <StatsChart transactions={transactions} />
            </div>
            <div className="glass p-6 rounded-2xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                Monthly Insights
              </h3>
              <MonthlySummary transactions={transactions} />
            </div>
          </div>

          <div className="glass p-6 rounded-2xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Recent Activity</h3>
              <span className="text-xs px-2 py-1 rounded bg-white/5 text-slate-400 uppercase tracking-wider">History</span>
            </div>
            <TransactionList transactions={transactions} onDelete={deleteTransaction} />
          </div>
        </div>

        {/* Right Column: Entry Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass p-6 rounded-2xl sticky top-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-xl font-bold mb-6">Add Transaction</h3>
            <TransactionForm onSubmit={addTransaction} />
          </div>
        </div>
      </main>

      <footer className="mt-16 text-center text-slate-500 text-sm animate-fade-in" style={{ animationDelay: '0.5s' }}>
        &copy; {new Date().getFullYear()} ZenSpend - Secure Offline Finance Management
      </footer>
    </div>
  );
};

export default App;
