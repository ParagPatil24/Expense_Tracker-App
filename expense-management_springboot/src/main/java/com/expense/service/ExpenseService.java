package com.expense.service;

import com.expense.dto.Request;
import com.expense.entity.Expense;
import com.expense.exception.ExpenseNotFoundException;
import com.expense.repo.ExpenseRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    // Get all
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }

    // get by ID
    public Expense getExpenseById(Long id) {
        return expenseRepository.findById(id)
                .orElseThrow(() -> new ExpenseNotFoundException("Expense not found"));
    }

    public Expense addExpense(Request request) {

        Expense expense = new Expense();

        expense.setTitle(request.getTitle());
        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setPaymentMethod(request.getPaymentMethod());
        expense.setDescription(request.getDescription());

        return expenseRepository.save(expense);
    }

    public Expense updateExpense(Long id, Request request) {

        Expense expense = getExpenseById(id);

        expense.setTitle(request.getTitle());
        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setPaymentMethod(request.getPaymentMethod());
        expense.setDescription(request.getDescription());

        return expenseRepository.save(expense);
    }

    public void deleteExpense(Long id) {

        Expense expense = getExpenseById(id);

        expenseRepository.delete(expense);
    }

    public List<Expense> getExpensesByCategory(String category) {

        return expenseRepository.findByCategoryIgnoreCase(category);
    }
}