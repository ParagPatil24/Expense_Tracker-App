# Manage Expenses

Angular 18 app for listing, adding, and deleting expenses. Sidebar on the left. Dashboard and Add Expense on the right.

Backend expected at `http://localhost:8080`.

## Run the app

```bash
cd manage-expenses
npm install
ng serve --open
```

Open `http://localhost:4200/`. Default route is Dashboard.

Start the backend on port `8080` as well, or the table and save/delete calls will fail.

---

## What we built (step by step)

### 1. App layout

- Left sidebar at **270px**
- Remaining width is `<router-outlet>` for pages
- `app.component.html` holds sidebar + content
- Routes:
  - `/dashboard` → Dashboard
  - `/add-expenses` → Add Expense
  - `/` redirects to dashboard

### 2. Sidebar

- App logo + name **Manage Expenses**
- Two links: Dashboard and Add Expenses
- Active link highlight with `routerLinkActive`

### 3. Dashboard

- Two widgets: **Total Expenses** and **Total transactions**
- Expense table: Title, Amount, Category, Payment, Description, Actions
- Search box (filters rows)
- Actions: Edit ( Api done frontend UI only ), Delete (API)

### 4. Dummy data first, then real API

First we used dummy JSON in `dashboard.service.ts` to build the table.

Then we switched to HTTP:

| Action | Method | URL |
|--------|--------|-----|
| List expenses | GET | `http://localhost:8080/api/expenses` |
| Add expense | POST | `http://localhost:8080/api/expenses-add` |
| Delete expense | DELETE | `http://localhost:8080/api/expenses/{id}` |

`provideHttpClient()` is registered in `app.config.ts`.

List response shape:

```json
{
  "status": "success",
  "code": 200,
  "data": [
    {
      "id": 1,
      "title": "Lunch",
      "amount": 250.00,
      "category": "Food",
      "paymentMethod": "UPI",
      "description": "Office lunch"
    }
  ]
}
```

### 5. Add Expense form

Fields:

- Title (text, required)
- Amount (number, required, min 1)
- Category (dropdown, required)
- Payment method (Cash / UPI / Card, required)
- Description (optional)

Save POSTs this payload:

```json
{
  "title": "Lunch",
  "amount": 234,
  "category": "Food",
  "paymentMethod": "UPI",
  "description": "Office lunch"
}
```

Validation text shows under empty required fields. API success/error message shows to the right of **Save expense**.

### 6. Delete

Delete button on a row calls `DELETE /api/expenses/{id}` then reloads the list.

---

## Troubleshooting (issues we actually hit)

### 1. White gap / margin around the whole screen

**What we saw:** Sidebar and page did not touch the edges of the browser.

**Why:** Browsers add default margin on `body` (about 8px).

**Fix:** Reset it in `src/styles.scss`:

```scss
html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
}
```

Also set:

```scss
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Without `box-sizing: border-box`, padding on inputs can make fields look merged or overflow.

### 2. Images not loading (logo, edit, delete)

**What we saw:** Broken image or empty icon. Paths like `manage-expenses/src/imgs/total.svg` do not work in the browser.

**Why:** Angular only serves files listed as **assets**. `src/imgs` was not in `angular.json` at first. Also, HTML `src` must be a URL the server can serve, not a disk path.

**Fix:**

1. Put images in `src/imgs/` (and logo in `public/` if needed).
2. Register the folder in `angular.json`:

```json
{
  "glob": "**/*",
  "input": "src/imgs",
  "output": "/imgs"
}
```

3. Use this in HTML:

```html
<img src="imgs/total.svg" alt="Total Expenses" />
```

4. **Restart `ng serve`** after changing `angular.json`. Asset changes are not always picked up by a hot reload.

`public/` files are already served from `/` (example: `logo.svg`).

### 3. Form fields stuck together / merged

**What we saw:** Title and Amount looked like one long input. Rows had no gap.

**Why:** Grid gap was too small, and missing `box-sizing` made `width: 100%` + padding overflow.

**Fix:** Use `column-gap` / `row-gap` on the form grid, `minmax(0, 1fr)` columns, and `box-sizing: border-box` on inputs. Description uses `fieldFull` so it spans both columns.

### 4. Error: `Property 'fb' is used before its initialization`

**What we saw:** TypeScript error on `this.fb.nonNullable.group(...)`.

**Why:** Class fields run **before** the constructor. `FormBuilder` from the constructor was not ready yet.

**Fix:** Use `inject(FormBuilder)` at the top of the class, then build the form.


---

## Useful files

| File | Role |
|------|------|
| `src/app/app.component.html` | Sidebar + router layout |
| `src/app/app.routes.ts` | App routes |
| `src/app/sidebar/` | Left nav |
| `src/app/dashboard/` | Widgets, table, GET/DELETE |
| `src/app/add-expenses/` | Form, POST, validation |
| `src/styles.scss` | Global margin reset |
| `angular.json` | Asset folders for images |

