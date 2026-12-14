import { Component, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardService } from './dashboard.service';
import { Expense } from './expense.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  totalExpenses = 0;
  totalTransactions = 0;
  searchText = '';
  expenses: Expense[] = [];

  constructor(private readonly dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadExpenses();
  }

  private loadExpenses(): void {
    this.dashboardService.getExpenses().subscribe({
      next: (res) => {
        this.expenses = res.data ?? [];
        this.updateSummary(this.expenses);
      },
      error: (err) => {
        console.error('Failed to load expenses', err);
        this.expenses = [];
        this.updateSummary(this.expenses);
      },
    });
  }

  get filteredExpenses(): Expense[] {
    const query = this.searchText.trim().toLowerCase();
    if (!query) {
      return this.expenses;
    }

    return this.expenses.filter((item) =>
      [
        item.title,
        item.category,
        item.paymentMethod,
        item.description,
        String(item.amount),
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }

  onEdit(expense: Expense): void {
    console.log('Edit expense:', expense);
  }

  onDelete(expense: Expense): void {
    this.dashboardService.deleteExpense(expense.id).subscribe({
      next: () => this.loadExpenses(),
      error: (err) => console.error('Failed to delete expense', err),
    });
  }

  private updateSummary(expenses: Expense[]): void {
    this.totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    this.totalTransactions = expenses.length;
  }
}