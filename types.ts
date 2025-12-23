
export type TransactionType = 'income' | 'expense';

export enum Category {
  Food = 'Food',
  Travel = 'Travel',
  Rent = 'Rent',
  Shopping = 'Shopping',
  EMI = 'EMI',
  Salary = 'Salary',
  Other = 'Other'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  category: Category;
  amount: number;
  date: string;
  description: string;
  createdAt: number;
}

export interface FinancialSummary {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}
