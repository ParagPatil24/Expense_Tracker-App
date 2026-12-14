import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExpensesApiResponse } from './expense.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly expensesUrl = 'http://localhost:8080/api/expenses';

  constructor(private readonly http: HttpClient) {}

  getExpenses(): Observable<ExpensesApiResponse> {
    return this.http.get<ExpensesApiResponse>(this.expensesUrl);
  }

  deleteExpense(id: number): Observable<unknown> {
    return this.http.delete(`${this.expensesUrl}/${id}`);
  }
}
