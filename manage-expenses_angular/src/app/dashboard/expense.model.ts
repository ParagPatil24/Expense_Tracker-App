export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  paymentMethod: string;
  description: string;
}

export interface ExpensesApiResponse {
  status: string;
  code: number;
  data: Expense[];
}