import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard.route').then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: 'add-expenses',
    loadChildren: () =>
      import('./add-expenses/add-expenses.route').then(
        (m) => m.ADD_EXPENSES_ROUTES,
      ),
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
];
