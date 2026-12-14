import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddExpensesService } from './add-expenses.service';

@Component({
  selector: 'app-add-expenses',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-expenses.component.html',
  styleUrl: './add-expenses.component.scss'
})
export class AddExpensesComponent {
  private readonly fb = inject(FormBuilder);
  private readonly addExpensesService = inject(AddExpensesService);

  readonly paymentMethods = ['Cash', 'UPI', 'Card'] as const;
  readonly categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Other'] as const;

  responseMessage = '';
  isSuccess = false;
  isSaving = false;

  readonly expenseForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    amount: [null as number | null, [Validators.required, Validators.min(1)]],
    category: ['', Validators.required],
    paymentMethod: ['', Validators.required],
    description: [''],
  });

  isInvalid(controlName: string): boolean {
    const control = this.expenseForm.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  errorText(controlName: string): string {
    const control = this.expenseForm.get(controlName);
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    if (control.errors['required']) {
      return 'This field is required.';
    }

    if (control.errors['min']) {
      return 'Amount must be at least 1.';
    }

    return 'Please enter a valid value.';
  }

  onSubmit(): void {
    this.responseMessage = '';

    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      this.isSuccess = false;
      return;
    }

    const formValue = this.expenseForm.getRawValue();
    const payload = {
      title: formValue.title,
      amount: Number(formValue.amount),
      category: formValue.category,
      paymentMethod: formValue.paymentMethod,
      description: formValue.description,
    };

    this.isSaving = true;
    this.addExpensesService.addExpense(payload).subscribe({
      next: (res) => {
        if(res.status === 'success' && res.code === 200) {
          this.isSaving = false;
          this.isSuccess = true;
          this.responseMessage =  res.status || 'Expense saved.';
          this.expenseForm.reset();
        } else {
          this.isSaving = false;
          this.isSuccess = false;
          this.responseMessage = 'Could not save expense.';
        }
      },
      error: (err) => {
        this.isSaving = false;
        this.isSuccess = false;
        this.responseMessage = 'Could not save expense.';
      },
    });
  }
}
