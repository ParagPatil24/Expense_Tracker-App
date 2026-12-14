package com.expense.controller;

import com.expense.dto.ApiResponse;
import com.expense.dto.Request;
import com.expense.service.ExpenseService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @GetMapping("/expenses")
    public ResponseEntity<ApiResponse> getAllExpenses() {
        return ResponseEntity.ok(
              new ApiResponse("success", 200, expenseService.getAllExpenses()));
    }

    @PostMapping("/expenses-add")
    public ResponseEntity<ApiResponse> addExpense(
            @Valid @RequestBody Request request) {

        expenseService.addExpense(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ApiResponse("success", 200, null));
    }

    @PutMapping("/expenses/{id}")
    public ResponseEntity<ApiResponse> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody Request request) {

        return ResponseEntity.ok(
                new ApiResponse("success", 200, expenseService.updateExpense(id, request)));
    }

    @DeleteMapping("/expenses/{id}")
    public ResponseEntity<ApiResponse> deleteExpense(@PathVariable Long id) {
        expenseService.deleteExpense(id);
        return ResponseEntity.ok(
         new ApiResponse("success", 200, null));
    }
    //for filter
    @GetMapping("/expenses/category/{category}")
    public ResponseEntity<ApiResponse> getExpensesByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                new ApiResponse("success", 200, expenseService.getExpensesByCategory(category)));
    }
}
