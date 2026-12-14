import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AddExpensePayload {
  title: string;
  amount: number;
  category: string;
  paymentMethod: string;
  description: string;
}

export interface AddExpenseResponse {
  status?: string;
  code?: number;
  message?: string;
  data?: unknown;
}

@Injectable({
  providedIn: 'root',
})
export class AddExpensesService {
  private readonly addExpenseUrl = 'http://localhost:8080/api/expenses-add';

  constructor(private readonly http: HttpClient) {}

  addExpense(payload: AddExpensePayload): Observable<AddExpenseResponse> {
    return this.http.post<AddExpenseResponse>(this.addExpenseUrl, payload);
  }
}
