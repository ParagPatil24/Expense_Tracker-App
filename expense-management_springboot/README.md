# Expense Management API

Spring Boot backend for creating, listing, updating, deleting, and filtering expenses. Data is stored in MySQL. The frontend (Angular on `http://localhost:4200`) is allowed via CORS.

## What we built (step by step)

1. **Spring Boot project**  
   Java 21, Spring Web, Spring Data JPA, Validation, MySQL driver, Lombok.

2. **MySQL database**  
   App connects to database `expense_management` on port `3306`.  
   Installing MySQL on the machine failed (package/download would not complete), so MySQL was run in **Docker** instead. After that, the app started and tables were created.

3. **Entity — `Expense`**  
   Maps to table `expenses`: `id`, `title`, `amount`, `category`, `paymentMethod`, `description`.  
   `spring.jpa.hibernate.ddl-auto=update` creates/updates the table automatically.

4. **Repository — `ExpenseRepository`**  
   Extends `JpaRepository<Expense, Long>` (save, findAll, findById, delete).  
   Extra query: `findByCategoryIgnoreCase` for category filter.

5. **Request DTO — `Request`**  
   Incoming JSON for create/update, with validation (`title`, `amount`, `category`, `paymentMethod` required).

6. **Service — `ExpenseService`**  
   Business logic: map DTO to entity, save, update, delete, throw `ExpenseNotFoundException` when id is missing.

7. **Controller — `ExpenseController`**  
   REST endpoints under `/api`. Create uses `/api/expenses-add`.

8. **Common response — `ApiResponse`**  
   Every API returns:
   ```json
   { "status": "success", "code": 200, "data": ... }
   ```
   Errors: `"status": "error"`, matching HTTP code, `"data": null`.

9. **Exception handling**  
   `ExpenseNotFoundException` + `GlobalExceptionHandler` (404 for missing id, 400 for validation).

---

## How to run

### 1. Start MySQL (Docker)

If local MySQL install/download fails, use Docker:

```bash
docker run -d --name expense-mysql \
  -e MYSQL_ROOT_PASSWORD=root123 \
  -e MYSQL_DATABASE=expense_management \
  -p 3306:3306 \
  mysql:8
```

Check it is up:

```bash
docker ps
```

### 2. Config (`src/main/resources/application.properties`)

```
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/expense_management
spring.datasource.username=root
spring.datasource.password=root123
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

`show-sql=true` prints SQL in the console (useful while developing).

### 3. Start the app

```bash
./mvnw spring-boot:run
```

App: `http://localhost:8080`

---

## APIs

| Method | URL | Body |
|--------|-----|------|
| GET | `/api/expenses` | none |
| GET | `/api/expenses/category/{category}` | none |
| POST | `/api/expenses-add` | JSON (below) |
| PUT | `/api/expenses/{id}` | JSON (below) |
| DELETE | `/api/expenses/{id}` | none |

**POST / PUT payload**

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "paymentMethod": "UPI",
  "description": "Office lunch"
}
```

**Success examples**

- GET: `{ "status": "success", "code": 200, "data": [ ... ] }`
- POST / DELETE: `{ "status": "success", "code": 200, "data": null }`
- PUT: `{ "status": "success", "code": 200, "data": { ...updated expense... } }`

**Errors**

- Validation (POST/PUT): `{ "status": "error", "code": 400, "data": null }`
- Id not found (PUT/DELETE): `{ "status": "error", "code": 404, "data": null }`

---

## Troubleshooting

### MySQL would not install / download on the host

**Problem:** Native MySQL install or download stalled, so the app could not connect (`Communications link failure` / cannot connect to `localhost:3306`).

**Fix:** Run MySQL in Docker (command above). Map port `3306`, set root password `root123`, create database `expense_management` so it matches `application.properties`. After the container was running, development continued.

If the container already exists:

```bash
docker start expense-mysql
```

If port 3306 is already used, stop the other MySQL or change the mapped port.

### App starts but cannot connect to DB

- Container not running: `docker ps`
- Wrong password / database name vs `application.properties`
- Wait a few seconds after first Docker start — MySQL needs time to initialize

### Table not created

Need `spring.jpa.hibernate.ddl-auto=update`. After first successful start, table `expenses` should exist in `expense_management`.

### `ExceptionHandler is not an annotation type`

Do not name a class `ExceptionHandler`. Spring’s `@ExceptionHandler` then clashes with the class name. Use `GlobalExceptionHandler`.


### CORS (Angular on 4200)

Controller has `@CrossOrigin(origins = "http://localhost:4200")`. If the UI runs on another origin, update that value.



## Project layout

```
src/main/java/com/expense/
  ExpenseManagementApplication.java
  entity/Expense.java
  repo/ExpenseRepository.java
  dto/Request.java
  dto/ApiResponse.java
  service/ExpenseService.java
  controller/ExpenseController.java
  exception/ExpenseNotFoundException.java
  exception/GlobalExceptionHandler.java
src/main/resources/application.properties
```
